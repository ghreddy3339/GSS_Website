import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const nextDir = path.resolve(rootDir, '.next');
const standaloneDir = path.resolve(nextDir, 'standalone');
const staticDir = path.resolve(nextDir, 'static');
const publicDir = path.resolve(rootDir, 'public');
const outDir = path.resolve(rootDir, 'out');
const distDir = path.resolve(rootDir, 'dist');
const nextBin = path.resolve(rootDir, 'node_modules/.bin/next');

fs.rmSync(outDir, { recursive: true, force: true });
fs.rmSync(distDir, { recursive: true, force: true });
fs.rmSync(standaloneDir, { recursive: true, force: true });

const buildEnv = { ...process.env };
buildEnv.NODE_ENV = 'production';
buildEnv.NEXT_TELEMETRY_DISABLED = '1';

const result = spawnSync(nextBin, ['build'], {
  cwd: rootDir,
  stdio: 'inherit',
  env: buildEnv,
});

if (result.error) {
  console.error(result.error);
  process.exit(1);
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

const standaloneServer = path.resolve(standaloneDir, 'server.js');
if (!fs.existsSync(standaloneServer)) {
  console.error('Expected Next.js standalone server ".next/standalone/server.js" was not generated.');
  process.exit(1);
}

if (fs.existsSync(staticDir)) {
  fs.cpSync(staticDir, path.resolve(standaloneDir, '.next', 'static'), {
    recursive: true,
    force: true,
  });
}

if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, path.resolve(standaloneDir, 'public'), {
    recursive: true,
    force: true,
  });
}
