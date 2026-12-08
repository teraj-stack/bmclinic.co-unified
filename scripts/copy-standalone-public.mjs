import fs from 'node:fs';
import path from 'node:path';

const standaloneDir = path.resolve('.next/standalone');
const publicDir = path.resolve('public');
const standalonePublicDir = path.join(standaloneDir, 'public');

if (fs.existsSync(standaloneDir) && fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, standalonePublicDir, { recursive: true, force: true });
  console.log('Copied public/ -> .next/standalone/public/');
}
