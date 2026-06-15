import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const requestedRoot = process.argv[2] ? resolve(projectRoot, process.argv[2]) : projectRoot;
const port = Number(process.argv[3] ?? process.env.PORT ?? 5173);

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

function resolveRequestPath(urlPath) {
  const decodedPath = decodeURIComponent(urlPath.split("?")[0]);
  const cleanPath = normalize(decodedPath).replace(/^([/\\])+/, "");
  const baseRoot = requestedRoot.endsWith(`${sep}dist`) ? requestedRoot : projectRoot;

  if (!requestedRoot.endsWith(`${sep}dist`) && cleanPath.startsWith("assets")) {
    return join(projectRoot, "public", cleanPath);
  }

  return join(baseRoot, cleanPath || "index.html");
}

const server = createServer(async (request, response) => {
  try {
    const filePath = resolveRequestPath(request.url ?? "/");
    const fileStat = await stat(filePath);
    const finalPath = fileStat.isDirectory() ? join(filePath, "index.html") : filePath;
    const contentType = mimeTypes[extname(finalPath).toLowerCase()] ?? "application/octet-stream";
    response.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": "no-store, max-age=0",
    });
    createReadStream(finalPath).pipe(response);
  } catch {
    response.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    });
    response.end("Not found");
  }
});

server.listen(port, () => {
  try {
    console.log(`Midjourney Reference Systems Playbook running at http://localhost:${port}`);
  } catch {
    // Some hidden Windows launches do not provide a writable console stream.
  }
});
