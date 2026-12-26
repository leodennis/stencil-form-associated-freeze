import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const port = process.env.PORT ?? 3333;
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json' };

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const file = pathname === '/' ? '/index.html' : pathname;
  try {
    // the component's chunk is missing, as it is for an old page after a new deployment
    if (file.endsWith('.entry.js')) {
      throw new Error('not found');
    }
    const body = await readFile(new URL(`./www${file}`, import.meta.url));
    res.writeHead(200, { 'content-type': types[file.split('.').pop()] ?? 'text/plain' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
