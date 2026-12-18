import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 3000;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
};

/** Directories (relative to the project root) that may be served. */
const servedDirs = ['public', 'src'];

/**
 * Map a request URL path to a file path on disk, or null if not allowed.
 * @param {string} pathname
 * @returns {string | null}
 */
function resolveFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes('\0') || decoded.split(/[\\/]/).includes('..')) return null;
  if (decoded === '/') return path.join(root, 'public', 'index.html');

  const segments = decoded.split('/').filter(Boolean);
  let rel;
  if (servedDirs.includes(segments[0])) {
    rel = segments.join('/');
  } else {
    rel = path.posix.join('public', ...segments);
  }
  const file = path.resolve(root, rel);
  const allowed = servedDirs.some((d) => file.startsWith(path.join(root, d) + path.sep));
  return allowed ? file : null;
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  const file = resolveFile(pathname);
  if (!file) {
    res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }
  try {
    const body = await readFile(file);
    const type = types[path.extname(file)] ?? 'application/octet-stream';
    res.writeHead(200, { 'content-type': type });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`listening on http://localhost:${port}`);
});
