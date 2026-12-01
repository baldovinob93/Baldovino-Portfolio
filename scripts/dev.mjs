import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, watch } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
// Each build runs in a fresh process so changes to src/data are always picked up,
// and builds are serialized so two of them never write to dist/ at the same time.
const runBuild = () => new Promise(resolve => {
  const child = spawn(process.execPath, [path.join(root, 'scripts/build.mjs')], { cwd: root, stdio: 'inherit' });
  child.on('exit', resolve);
});
let building = null;
let pending = false;
async function build() {
  if (building) { pending = true; return building; }
  building = runBuild();
  await building;
  building = null;
  if (pending) { pending = false; await build(); }
}
await build();

let timer;
for (const folder of ['src', 'public']) {
  watch(path.join(root, folder), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(build, 180);
  });
}

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webm': 'video/webm', '.png': 'image/png', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8' };
const port = Number(process.env.PORT || 4173);
createServer(async (request, response) => {
  try {
    const rawPath = decodeURIComponent(new URL(request.url, `http://localhost:${port}`).pathname);
    const clean = path.normalize(rawPath).replace(/^([/\\]|\.\.(?:[/\\]|$))+/, '');
    let target = path.resolve(dist, clean);
    if (!target.startsWith(`${dist}${path.sep}`) && target !== dist) throw Error('Forbidden');
    if (existsSync(target) && !path.extname(target)) target = path.join(target, 'index.html');
    const body = await readFile(target);
    const headers = { 'Content-Type': types[path.extname(target)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes' };
    // Range requests let browsers stream and loop video.
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '');
    if (range) {
      const start = range[1] ? Number(range[1]) : Math.max(0, body.length - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
      if (start > end || start >= body.length) {
        response.writeHead(416, { 'Content-Range': `bytes */${body.length}` });
        return response.end();
      }
      response.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${body.length}`, 'Content-Length': end - start + 1 });
      return response.end(body.subarray(start, end + 1));
    }
    response.writeHead(200, headers);
    response.end(body);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('No encontrado');
  }
}).listen(port, '127.0.0.1', () => console.log(`Portfolio listo en http://127.0.0.1:${port}/`));
