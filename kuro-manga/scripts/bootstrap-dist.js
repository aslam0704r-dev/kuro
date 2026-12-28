import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { ensureDistSync } from '../server/ensure-dist.mjs';

ensureDistSync();

const rootDir = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const distDir = path.join(rootDir, 'dist');
const required = [
  'index.html',
  'provider-registry.json',
  'catalogue-core.js',
  'catalogue-bridge.js',
  'catalogue-model.mjs',
  'catalogue-runtime.mjs',
  'provider-state.mjs',
  'provider-directory.js',
  'profile-editor.js',
];

for (const file of required) {
  if (!existsSync(path.join(distDir, file))) {
    throw new Error(`Missing required dist file after bootstrap: ${file}`);
  }
}
