import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const read = (p) => readFile(resolve(root, p), 'utf8');
const stripExports = (s) => s.replace(/^export\s+/gm, '');
const stripImports = (s) => s.replace(/^import\s+\{[^\n]+\}\s+from\s+'\.\/[\w-]+\.js';\s*$/gm, '');
const wrap = (title, body) => `/* Sasol AI Indaba 2.0 - ${title} v1.1.0 */\n(() => {\n${body}\n})();\n`;
await mkdir(resolve(root, 'dist'), { recursive: true });

// 1. Venue map
const data = stripExports(await read('src/map-data.js'));
const mapSrc = await read('src/ai-indaba-map.js');
const component = stripImports(mapSrc).replace(/^export\s+\{\s*AiIndabaMap\s*\};?\s*$/m, '');
const mapBundle = wrap('self-contained 3D venue map', `${data}\n${component}`);
await writeFile(resolve(root, 'dist/ai-indaba-map.js'), mapBundle);
await writeFile(resolve(root, 'dist/ai-indaba-map.iife.js'), mapBundle);
console.log(`Built dist/ai-indaba-map.js (${Math.round(mapBundle.length / 1024)} KB)`);

// 2. Hackathon room - reuses the map's CSS and WebGL engine
const css = mapSrc.slice(mapSrc.indexOf('const css = `'), mapSrc.indexOf('`;', mapSrc.indexOf('const css = `')) + 2);
const engine = mapSrc.slice(mapSrc.indexOf('/* ENGINE START'), mapSrc.indexOf('/* ENGINE END */'));
if (!css || !engine) throw new Error('Could not find the shared CSS or ENGINE markers in src/ai-indaba-map.js');
const hackData = stripExports(await read('src/hackathon-data.js'));
const room = stripImports(await read('src/hackathon-room.js'))
  .replace('/* @engine */', `${css}\n${engine}`)
  .replace(/^export\s+\{\s*HackathonRoom\s*\};?\s*$/m, '');
const roomBundle = wrap('3D hackathon room', `${data}\n${hackData}\n${room}`);
await writeFile(resolve(root, 'dist/hackathon-room.js'), roomBundle);
console.log(`Built dist/hackathon-room.js (${Math.round(roomBundle.length / 1024)} KB)`);
