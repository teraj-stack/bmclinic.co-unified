import https from "node:https";
import http from "node:http";
import net from "node:net";
import fs from "node:fs";
import path from "node:path";

const TARGET_HOST = "127.0.0.1";
const TARGET_PORT = 3030;
const LISTEN_PORT = 3443;
const INTERNAL_TLS_PORT = 3444;
const INTERNAL_HTTP_PORT = 3445;

const certDir = path.resolve(process.cwd(), ".local-certs");

const tlsServer = https.createServer(
  {
    key: fs.readFileSync(path.join(certDir, "key.pem")),
    cert: fs.readFileSync(path.join(certDir, "cert.pem")),
  },
  (req, res) => {
    const proxyReq = http.request(
      {
        hostname: TARGET_HOST,
        port: TARGET_PORT,
        path: req.url,
        method: req.method,
        headers: { ...req.headers, host: `${TARGET_HOST}:${TARGET_PORT}` },
      },
      (proxyRes) => {
        res.writeHead(proxyRes.statusCode || 500, proxyRes.headers);
        proxyRes.pipe(res);
      },
    );
    proxyReq.on("error", (err) => {
      res.writeHead(502);
      res.end("Proxy error: " + err.message);
    });
    req.pipe(proxyReq);
  },
);

tlsServer.on("upgrade", (req, clientSocket, head) => {
  const targetSocket = net.connect(TARGET_PORT, TARGET_HOST, () => {
    targetSocket.write(
      `${req.method} ${req.url} HTTP/${req.httpVersion}\r\n` +
        Object.entries(req.headers)
          .map(([k, v]) => `${k}: ${v}`)
          .join("\r\n") +
        "\r\n\r\n",
    );
    if (head.length) targetSocket.write(head);
    clientSocket.pipe(targetSocket).pipe(clientSocket);
  });
  targetSocket.on("error", () => clientSocket.destroy());
  clientSocket.on("error", () => targetSocket.destroy());
});

// Plain HTTP handler on :3443 -> redirects localhost:3443 cleanly to http://localhost:3030/myskincode (no cert warning on desktop!)
const httpRedirectServer = http.createServer((req, res) => {
  const hostHeader = req.headers.host || "localhost:3443";
  const hostname = hostHeader.split(":")[0] || "localhost";
  const dest =
    hostname === "localhost" || hostname === "127.0.0.1"
      ? `http://${hostname}:3030${req.url === "/" ? "/myskincode" : req.url}`
      : `https://${hostname}:${LISTEN_PORT}${req.url || "/myskincode-tool"}`;
  res.writeHead(302, { Location: dest });
  res.end();
});

tlsServer.listen(INTERNAL_TLS_PORT, "127.0.0.1");
httpRedirectServer.listen(INTERNAL_HTTP_PORT, "127.0.0.1");

// TCP multiplexer on :3443: byte 0 === 0x16 -> TLS HTTPS, otherwise -> HTTP redirect
const mux = net.createServer((socket) => {
  socket.once("readable", () => {
    const chunk = socket.read(1);
    if (!chunk) {
      socket.destroy();
      return;
    }
    const isTls = chunk[0] === 0x16;
    const upstreamPort = isTls ? INTERNAL_TLS_PORT : INTERNAL_HTTP_PORT;
    const upstream = net.connect(upstreamPort, "127.0.0.1", () => {
      upstream.write(chunk);
      socket.pipe(upstream).pipe(socket);
    });
    upstream.on("error", () => socket.destroy());
    socket.on("error", () => upstream.destroy());
  });
});

mux.listen(LISTEN_PORT, "0.0.0.0", () => {
  console.log(`Dual HTTP+HTTPS mobile proxy listening on 0.0.0.0:${LISTEN_PORT}`);
});
