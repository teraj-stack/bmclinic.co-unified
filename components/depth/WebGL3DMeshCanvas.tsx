'use client';

import React, { useEffect, useRef } from 'react';

export type MeshRenderMode = 'wireframe' | 'surface' | 'points';

export interface WebGLGridData {
  kind: 'grid';
  raw: ArrayBuffer;
  width: number;
  height: number;
  rotatePortrait: boolean;
  minMm: number;
  maxMm: number;
  validCount: number;
}

export interface WebGLArkMeshData {
  kind: 'arkit_mesh';
  raw: ArrayBuffer;
  vertexCount: number;
  indexCount: number;
  triangleCount: number;
  minMm: number;
  maxMm: number;
}

export type WebGLSceneData = WebGLGridData | WebGLArkMeshData | null;

interface Props {
  data: WebGLSceneData;
  renderMode: MeshRenderMode;
  colorMode: 'depth' | 'rgb';
  yaw: number;
  pitch: number;
  zoom: number;
  showMidline: boolean;
  onDragDelta: (dx: number, dy: number) => void;
  onZoomDelta: (delta: number) => void;
}

const VERT_SRC = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aCol;
layout(location = 2) in float aDepthNorm;

uniform mat4 uMvp;
uniform int uColorMode;   // 0 = depth turbo/cyan, 1 = true RGB
uniform int uWireOverride; // 0 = surface/points, 1 = wireframe tint
uniform float uPointSize;

out vec3 vColor;
out float vDepthNorm;

vec3 clinicalPalette(float t) {
  float c = clamp(t, 0.0, 1.0);
  vec3 c0 = vec3(0.42, 1.00, 0.94); // closest: ice cyan
  vec3 c1 = vec3(0.10, 0.88, 0.72); // near: emerald
  vec3 c2 = vec3(0.22, 0.62, 1.00); // mid: sapphire
  vec3 c3 = vec3(0.62, 0.36, 0.98); // mid-far: violet
  vec3 c4 = vec3(0.95, 0.32, 0.50); // far: coral
  if (c < 0.25) return mix(c0, c1, c / 0.25);
  if (c < 0.50) return mix(c1, c2, (c - 0.25) / 0.25);
  if (c < 0.78) return mix(c2, c3, (c - 0.50) / 0.28);
  return mix(c3, c4, (c - 0.78) / 0.22);
}

void main() {
  gl_Position = uMvp * vec4(aPos, 1.0);
  gl_PointSize = uPointSize;
  vDepthNorm = aDepthNorm;
  vec3 baseCol = (uColorMode == 1) ? clamp(aCol * 1.12, 0.0, 1.0) : clinicalPalette(aDepthNorm);
  if (uWireOverride == 1) {
    vColor = mix(baseCol, vec3(0.45, 0.96, 1.0), 0.52);
  } else {
    vColor = baseCol;
  }
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec3 vColor;
in float vDepthNorm;
uniform float uAlpha;
uniform int uIsPoint;
out vec4 fragColor;

void main() {
  if (uIsPoint == 1) {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    if (dot(p, p) > 1.0) discard;
  }
  float shade = mix(1.05, 0.62, vDepthNorm);
  fragColor = vec4(min(vColor * shade, vec3(1.0)), uAlpha);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error('[WebGL2] Shader error:', gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function mat4Perspective(fovY: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1.0 / Math.tan(fovY * 0.5);
  const nf = 1 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / Math.max(0.1, aspect);
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function mat4Multiply(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      out[col * 4 + row] =
        a[0 * 4 + row] * b[col * 4 + 0] +
        a[1 * 4 + row] * b[col * 4 + 1] +
        a[2 * 4 + row] * b[col * 4 + 2] +
        a[3 * 4 + row] * b[col * 4 + 3];
    }
  }
  return out;
}

function mat4Translate(x: number, y: number, z: number): Float32Array {
  const out = new Float32Array(16);
  out[0] = 1; out[5] = 1; out[10] = 1; out[15] = 1;
  out[12] = x; out[13] = y; out[14] = z;
  return out;
}

function mat4RotateX(a: number): Float32Array {
  const c = Math.cos(a), s = Math.sin(a);
  const out = new Float32Array(16);
  out[0] = 1; out[15] = 1;
  out[5] = c; out[6] = s;
  out[9] = -s; out[10] = c;
  return out;
}

function mat4RotateY(a: number): Float32Array {
  const c = Math.cos(a), s = Math.sin(a);
  const out = new Float32Array(16);
  out[5] = 1; out[15] = 1;
  out[0] = c; out[2] = -s;
  out[8] = s; out[10] = c;
  return out;
}

interface GLState {
  gl: WebGL2RenderingContext;
  prog: WebGLProgram;
  vao: WebGLVertexArrayObject;
  vbo: WebGLBuffer;
  triEbo: WebGLBuffer;
  lineEbo: WebGLBuffer;
  uMvp: WebGLUniformLocation | null;
  uColorMode: WebGLUniformLocation | null;
  uWireOverride: WebGLUniformLocation | null;
  uPointSize: WebGLUniformLocation | null;
  uAlpha: WebGLUniformLocation | null;
  uIsPoint: WebGLUniformLocation | null;
  vertexCount: number;
  triIndexCount: number;
  lineIndexCount: number;
  sceneRadius: number;
}

export default function WebGL3DMeshCanvas({
  data,
  renderMode,
  colorMode,
  yaw,
  pitch,
  zoom,
  showMidline,
  onDragDelta,
  onZoomDelta,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glRef = useRef<GLState | null>(null);
  const draggingRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });
  const renderParamsRef = useRef({ renderMode, colorMode, yaw, pitch, zoom });
  renderParamsRef.current = { renderMode, colorMode, yaw, pitch, zoom };

  const drawScene = () => {
    const st = glRef.current;
    const canvas = canvasRef.current;
    if (!st || !canvas) return;
    const { gl } = st;
    const { renderMode: rm, colorMode: cm, yaw: y, pitch: p, zoom: z } = renderParamsRef.current;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.024, 0.035, 0.062, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    if (st.vertexCount === 0) return;

    const aspect = canvas.width / Math.max(1, canvas.height);
    const camDist = Math.max(0.35, st.sceneRadius * 2.15) / Math.max(0.35, z * 0.62);
    const proj = mat4Perspective(Math.PI / 3.4, aspect, 0.03, 35.0);
    const view = mat4Translate(0, 0, -camDist);
    const mvp = mat4Multiply(mat4Multiply(proj, view), mat4Multiply(mat4RotateX(p), mat4RotateY(y)));

    gl.useProgram(st.prog);
    gl.bindVertexArray(st.vao);
    gl.uniformMatrix4fv(st.uMvp, false, mvp);
    gl.uniform1i(st.uColorMode, cm === 'rgb' ? 1 : 0);

    if (rm === 'points') {
      gl.uniform1i(st.uWireOverride, 0);
      gl.uniform1f(st.uPointSize, Math.max(2.0, Math.min(4.8, z * 1.5)));
      gl.uniform1f(st.uAlpha, 0.95);
      gl.uniform1i(st.uIsPoint, 1);
      gl.drawArrays(gl.POINTS, 0, st.vertexCount);
    } else if (rm === 'surface') {
      gl.uniform1i(st.uWireOverride, 0);
      gl.uniform1f(st.uAlpha, 0.98);
      gl.uniform1i(st.uIsPoint, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, st.triEbo);
      gl.drawElements(gl.TRIANGLES, st.triIndexCount, gl.UNSIGNED_INT, 0);
    } else {
      // Triangular wireframe + subtle translucent shaded surface underneath
      gl.uniform1i(st.uIsPoint, 0);
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(1.0, 1.0);
      gl.uniform1i(st.uWireOverride, 0);
      gl.uniform1f(st.uAlpha, 0.42);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, st.triEbo);
      gl.drawElements(gl.TRIANGLES, st.triIndexCount, gl.UNSIGNED_INT, 0);
      gl.disable(gl.POLYGON_OFFSET_FILL);

      gl.uniform1i(st.uWireOverride, 1);
      gl.uniform1f(st.uAlpha, 0.92);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, st.lineEbo);
      gl.drawElements(gl.LINES, st.lineIndexCount, gl.UNSIGNED_INT, 0);
    }
  };

  // Initialize WebGL2 once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[WebGL2] Link error:', gl.getProgramInfoLog(prog));
      return;
    }

    const vao = gl.createVertexArray()!;
    const vbo = gl.createBuffer()!;
    const triEbo = gl.createBuffer()!;
    const lineEbo = gl.createBuffer()!;

    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    const stride = 7 * 4; // x, y, z, r, g, b, depthNorm
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, stride, 24);
    gl.bindVertexArray(null);

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    glRef.current = {
      gl,
      prog,
      vao,
      vbo,
      triEbo,
      lineEbo,
      uMvp: gl.getUniformLocation(prog, 'uMvp'),
      uColorMode: gl.getUniformLocation(prog, 'uColorMode'),
      uWireOverride: gl.getUniformLocation(prog, 'uWireOverride'),
      uPointSize: gl.getUniformLocation(prog, 'uPointSize'),
      uAlpha: gl.getUniformLocation(prog, 'uAlpha'),
      uIsPoint: gl.getUniformLocation(prog, 'uIsPoint'),
      vertexCount: 0,
      triIndexCount: 0,
      lineIndexCount: 0,
      sceneRadius: 0.5,
    };

    drawScene();

    return () => {
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(triEbo);
      gl.deleteBuffer(lineEbo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      glRef.current = null;
    };
  }, []);

  // Upload geometry whenever new binary frame/mesh arrives
  useEffect(() => {
    const st = glRef.current;
    if (!st) return;
    const { gl } = st;

    if (!data) {
      st.vertexCount = 0;
      st.triIndexCount = 0;
      st.lineIndexCount = 0;
      drawScene();
      return;
    }

    if (data.kind === 'arkit_mesh') {
      const { raw, vertexCount, indexCount } = data;
      const dv = new DataView(raw);
      const bytes = new Uint8Array(raw);
      const verts = new Float32Array(vertexCount * 7);

      // Compute centroid & bounding radius so accumulated world mesh stays centered
      let sumX = 0, sumY = 0, sumZ = 0;
      let minY = Infinity, maxY = -Infinity;
      for (let i = 0; i < vertexCount; i++) {
        const off = 8 + i * 16;
        const x = dv.getFloat32(off, true);
        const y = dv.getFloat32(off + 4, true);
        const z = dv.getFloat32(off + 8, true);
        sumX += x;
        sumY += y;
        sumZ += z;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      const cx = vertexCount > 0 ? sumX / vertexCount : 0;
      const cy = vertexCount > 0 ? sumY / vertexCount : 0;
      const cz = vertexCount > 0 ? sumZ / vertexCount : 0;
      const ySpan = Math.max(0.15, maxY - minY);

      let maxR2 = 0.04;
      for (let i = 0; i < vertexCount; i++) {
        const off = 8 + i * 16;
        const px = dv.getFloat32(off, true) - cx;
        const py = dv.getFloat32(off + 4, true) - cy;
        const pz = dv.getFloat32(off + 8, true) - cz;
        const r2 = px * px + py * py + pz * pz;
        if (r2 > maxR2) maxR2 = r2;
        const vo = i * 7;
        verts[vo] = px;
        verts[vo + 1] = py;
        verts[vo + 2] = pz;
        verts[vo + 3] = bytes[off + 12] / 255;
        verts[vo + 4] = bytes[off + 13] / 255;
        verts[vo + 5] = bytes[off + 14] / 255;
        verts[vo + 6] = Math.max(0, Math.min(1, 1 - (dv.getFloat32(off + 4, true) - minY) / ySpan));
      }

      const idxStart = 8 + vertexCount * 16;
      const triIndices = new Uint32Array(indexCount);
      for (let i = 0; i < indexCount; i++) {
        triIndices[i] = dv.getUint32(idxStart + i * 4, true);
      }

      // Build wireframe edge indices from triangle list
      const triCount = Math.floor(indexCount / 3);
      const lineIndices = new Uint32Array(triCount * 6);
      for (let t = 0; t < triCount; t++) {
        const a = triIndices[t * 3];
        const b = triIndices[t * 3 + 1];
        const c = triIndices[t * 3 + 2];
        const lo = t * 6;
        lineIndices[lo] = a; lineIndices[lo + 1] = b;
        lineIndices[lo + 2] = b; lineIndices[lo + 3] = c;
        lineIndices[lo + 4] = c; lineIndices[lo + 5] = a;
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, st.vbo);
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, st.triEbo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triIndices, gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, st.lineEbo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, lineIndices, gl.DYNAMIC_DRAW);

      st.vertexCount = vertexCount;
      st.triIndexCount = indexCount;
      st.lineIndexCount = lineIndices.length;
      st.sceneRadius = Math.max(0.35, Math.min(3.5, Math.sqrt(maxR2)));
      drawScene();
      return;
    }

    // Live raw depth grid -> real-time triangular mesh + wireframe
    const { raw, width: W, height: H, rotatePortrait, minMm, maxMm } = data;
    const total = W * H;
    const dv = new DataView(raw);
    const rgbBase = 28 + total * 2;
    const bytes = new Uint8Array(raw);

    const minM = Math.max(0.08, minMm / 1000);
    const maxM = Math.max(minM + 0.08, maxMm / 1000);
    const centerZ = (minM + maxM) * 0.5;
    const invSpan = 1 / (maxM - minM);
    const fx = W * 0.88;
    const fy = W * 0.88;
    const cx = W * 0.5;
    const cy = H * 0.5;

    const verts = new Float32Array(total * 7);
    const depthM = new Float32Array(total);
    let maxR2 = 0.04;

    for (let y = 0; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) {
        const idx = row + x;
        const dRaw = dv.getUint16(28 + idx * 2, true);
        const z = dRaw > 0 ? dRaw * 0.0001 : 0;
        depthM[idx] = z;
        const vo = idx * 7;
        if (z <= 0) {
          verts[vo] = 0; verts[vo + 1] = 0; verts[vo + 2] = 999;
          continue;
        }
        const xs = ((x - cx) * z) / fx;
        const ys = ((y - cy) * z) / fy;
        const px = rotatePortrait ? -ys : xs;
        const py = rotatePortrait ? -xs : -ys;
        const pz = -(z - centerZ);
        const r2 = px * px + py * py + pz * pz;
        if (r2 > maxR2 && r2 < 9) maxR2 = r2;

        const cOff = rgbBase + idx * 3;
        verts[vo] = px;
        verts[vo + 1] = py;
        verts[vo + 2] = pz;
        verts[vo + 3] = bytes[cOff] / 255;
        verts[vo + 4] = bytes[cOff + 1] / 255;
        verts[vo + 5] = bytes[cOff + 2] / 255;
        verts[vo + 6] = Math.max(0, Math.min(1, (z - minM) * invSpan));
      }
    }

    // Build crisp triangular surface indices (step=2 for ultra-clean visible wireframe triangles & 30 FPS)
    const step = W >= 240 ? 2 : 1;
    const maxTris = Math.ceil(W / step) * Math.ceil(H / step) * 2;
    const triIndices = new Uint32Array(maxTris * 3);
    const lineIndices = new Uint32Array(maxTris * 6);
    let ti = 0;
    let li = 0;
    const maxJump = 0.09; // 9 cm discontinuity cutoff -> zero stretched air triangles

    for (let y = 0; y < H - step; y += step) {
      const row0 = y * W;
      const row1 = (y + step) * W;
      for (let x = 0; x < W - step; x += step) {
        const i00 = row0 + x;
        const i10 = row0 + x + step;
        const i01 = row1 + x;
        const i11 = row1 + x + step;
        const d00 = depthM[i00];
        const d10 = depthM[i10];
        const d01 = depthM[i01];
        const d11 = depthM[i11];

        if (d00 > 0 && d10 > 0 && d01 > 0) {
          const dMin = Math.min(d00, d10, d01);
          const dMax = Math.max(d00, d10, d01);
          if (dMax - dMin < maxJump) {
            triIndices[ti++] = i00; triIndices[ti++] = i10; triIndices[ti++] = i01;
            lineIndices[li++] = i00; lineIndices[li++] = i10;
            lineIndices[li++] = i10; lineIndices[li++] = i01;
            lineIndices[li++] = i01; lineIndices[li++] = i00;
          }
        }
        if (d10 > 0 && d11 > 0 && d01 > 0) {
          const dMin = Math.min(d10, d11, d01);
          const dMax = Math.max(d10, d11, d01);
          if (dMax - dMin < maxJump) {
            triIndices[ti++] = i10; triIndices[ti++] = i11; triIndices[ti++] = i01;
            lineIndices[li++] = i10; lineIndices[li++] = i11;
            lineIndices[li++] = i11; lineIndices[li++] = i01;
            lineIndices[li++] = i01; lineIndices[li++] = i10;
          }
        }
      }
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, st.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, st.triEbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triIndices.subarray(0, ti), gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, st.lineEbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, lineIndices.subarray(0, li), gl.DYNAMIC_DRAW);

    st.vertexCount = total;
    st.triIndexCount = ti;
    st.lineIndexCount = li;
    st.sceneRadius = Math.max(0.28, Math.min(2.2, Math.sqrt(maxR2)));
    drawScene();
  }, [data]);

  // Redraw immediately on orbit/zoom/mode change (60 FPS)
  useEffect(() => {
    drawScene();
  }, [renderMode, colorMode, yaw, pitch, zoom]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={860}
        height={450}
        onMouseDown={(e) => {
          draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
        }}
        onMouseMove={(e) => {
          if (!draggingRef.current.active) return;
          const dx = e.clientX - draggingRef.current.x;
          const dy = e.clientY - draggingRef.current.y;
          draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
          onDragDelta(dx, dy);
        }}
        onMouseUp={() => {
          draggingRef.current.active = false;
        }}
        onMouseLeave={() => {
          draggingRef.current.active = false;
        }}
        onWheel={(e) => {
          e.preventDefault();
          onZoomDelta(e.deltaY);
        }}
        className="w-full rounded-2xl border border-white/10 bg-[#060910] cursor-grab active:cursor-grabbing select-none"
      />
      {showMidline && (
        <div
          className="pointer-events-none absolute top-4 bottom-4 left-1/2 -translate-x-1/2 border-l border-dashed border-[#e7c667]/50"
          aria-hidden="true"
        />
      )}
      {!data && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-slate-400">
          Oczekiwanie na skan LiDAR / ARKit z iPhone’a lub kliknij „Wygeneruj próbny skan 3D”
        </div>
      )}
    </div>
  );
}
