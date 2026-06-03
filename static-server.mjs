import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import contactHandler from "./api/contact.js";

const root = resolve(process.cwd());
const port = Number(process.env.PORT || 8001);

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp"
};

function resolvePath(url) {
  const pathname = decodeURIComponent(new URL(url, "http://localhost").pathname);
  const clean = normalize(pathname === "/" ? "/preview.html" : pathname).replace(/^(\.\.[/\\])+/, "");
  const filePath = join(root, clean);

  if (!filePath.startsWith(root)) {
    return null;
  }

  return filePath;
}

createServer((req, res) => {
  if (new URL(req.url || "/", "http://localhost").pathname === "/api/contact") {
    contactHandler(req, {
      status(code) {
        res.statusCode = code;
        return this;
      },
      setHeader(name, value) {
        res.setHeader(name, value);
      },
      json(data) {
        const body = JSON.stringify(data);
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Content-Length", Buffer.byteLength(body));
        res.end(body);
      }
    });
    return;
  }

  const filePath = resolvePath(req.url || "/");

  if (!filePath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  let stats;

  try {
    stats = statSync(filePath);
  } catch {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  const contentType = types[extname(filePath).toLowerCase()] || "application/octet-stream";
  const range = req.headers.range;

  if (range) {
    const size = stats.size;
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);

    if (!match) {
      res.writeHead(416, { "Content-Range": `bytes */${size}` });
      res.end();
      return;
    }

    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Number(match[2]) : size - 1;

    res.writeHead(206, {
      "Accept-Ranges": "bytes",
      "Content-Length": end - start + 1,
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Type": contentType
    });
    createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    "Accept-Ranges": "bytes",
    "Content-Length": stats.size,
    "Content-Type": contentType
  });
  createReadStream(filePath).pipe(res);
}).listen(port, "0.0.0.0", () => {
  console.log(`Preview server running at http://0.0.0.0:${port}/preview.html`);
});
