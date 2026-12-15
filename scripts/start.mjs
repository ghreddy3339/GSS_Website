import { spawn } from 'node:child_process';
import path from 'node:path';

const rootDir = process.cwd();
const serverPath = path.resolve(rootDir, '.next/standalone/server.js');

const child = spawn(process.execPath, [serverPath], {
  cwd: path.resolve(rootDir, '.next/standalone'),
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production',
    HOSTNAME: '0.0.0.0',
    PORT: process.env.PORT || '3000',
    NEXT_TELEMETRY_DISABLED: '1',
  },
});

const forwardSignal = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on('SIGTERM', () => forwardSignal('SIGTERM'));
process.on('SIGINT', () => forwardSignal('SIGINT'));

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
