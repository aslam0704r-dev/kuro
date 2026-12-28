import { existsSync, cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const rootDir = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const distDir = path.join(rootDir, 'dist');
const backupDir = path.join(rootDir, 'web-export');

const REQUIRED_DIST_FILES = [
  'index.html',
  'provider-registry.json',
  'catalogue-core.js',
  'catalogue-bridge.js',
  'catalogue-model.mjs',
  'catalogue-runtime.mjs',
  'provider-state.mjs',
  'provider-directory.js',
  'profile-editor.js',
  'profile-editor.css',
  path.join('.well-known', 'android-signing-cert.der'),
];

let didEnsureDist = false;

export function ensureDistSync() {
  if (didEnsureDist) return;
  didEnsureDist = true;
  if (!existsSync(backupDir)) return;
  mkdirSync(distDir, { recursive: true });
  if (
    !existsSync(path.join(distDir, 'index.html')) ||
    !existsSync(path.join(distDir, 'provider-registry.json')) ||
    !existsSync(path.join(distDir, 'catalogue-core.js')) ||
    !existsSync(path.join(distDir, 'catalogue-model.mjs')) ||
    !existsSync(path.join(distDir, 'catalogue-runtime.mjs')) ||
    !existsSync(path.join(distDir, 'provider-state.mjs')) ||
    !existsSync(path.join(distDir, 'provider-directory.js')) ||
    !existsSync(path.join(distDir, 'profile-editor.js')) ||
    !existsSync(path.join(distDir, 'profile-editor.css')) ||
    !existsSync(path.join(distDir, '.well-known', 'android-signing-cert.der'))
  ) {
    cpSync(backupDir, distDir, { recursive: true, force: false });
  }
  for (const rel of REQUIRED_DIST_FILES) {
    const src = path.join(backupDir, rel);
    const dest = path.join(distDir, rel);
    if (!existsSync(dest) && existsSync(src)) {
      mkdirSync(path.dirname(dest), { recursive: true });
      cpSync(src, dest, { force: true });
    }
  }
  const fontTargetDir = path.join(distDir, 'assets', 'vendor', '@expo', 'vector-icons', 'build', 'vendor', 'react-native-vector-icons', 'Fonts');
  const fontBackupDir = path.join(backupDir, 'assets', 'vendor', 'expo-vector-icons');
  if (!existsSync(path.join(fontTargetDir, 'AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf')) && existsSync(fontBackupDir)) {
    mkdirSync(fontTargetDir, { recursive: true });
    cpSync(fontBackupDir, fontTargetDir, { recursive: true, force: false });
  }
}

ensureDistSync();
