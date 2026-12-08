// Minimal standards-compliant PKZIP (Store + CRC32) ESM implementation compatible with JSZip API
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();
function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
class JSZipFolder {
  constructor(root, prefix) { this.root = root; this.prefix = prefix; }
  file(name, data) { this.root.file(this.prefix + name, data); return this; }
  folder(name) { return new JSZipFolder(this.root, this.prefix + name.replace(/\/?$/, '/')); }
}
class JSZip {
  constructor() { this._files = new Map(); }
  file(name, data) {
    const enc = new TextEncoder();
    const bytes = data instanceof Uint8Array ? data : enc.encode(typeof data === 'string' ? data : String(data ?? ''));
    this._files.set(name.replace(/^\/+/, ''), bytes);
    return this;
  }
  folder(name) { return new JSZipFolder(this, name.replace(/^\/+/, '').replace(/\/?$/, '/')); }
  async generateAsync(opts = {}) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    const now = new Date();
    const dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xffff;
    const dosDate = ((((Math.max(1980, now.getFullYear()) - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate())) & 0xffff;
    for (const [name, data] of this._files.entries()) {
      const nameBytes = enc.encode(name);
      const crc = crc32(data);
      const lfh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lfh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lfh.set(nameBytes, 30);
      localParts.push(lfh, data);

      const cdh = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cdh.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cdh.set(nameBytes, 46);
      centralParts.push(cdh);
      offset += lfh.length + data.length;
    }
    let cdSize = 0;
    for (const p of centralParts) cdSize += p.length;
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, this._files.size, true);
    ev.setUint16(10, this._files.size, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);
    const blob = new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
    if (opts.type === 'uint8array') return new Uint8Array(await blob.arrayBuffer());
    return blob;
  }
}
export default { __esModule: true, default: JSZip };
export { JSZip };
