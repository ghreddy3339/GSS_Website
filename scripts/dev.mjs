import { spawn } from 'node:child_process';
import path from 'node:path';

const args = process.argv.slice(2);
let port = process.env.PORT || '3000';
let host = '0.0.0.0';

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  const next = args[i + 1];

  if (arg.startsWith('--port=')) {
    const val = arg.slice('--port='.length);
    if (val) port = val;
  } else if ((arg === '--port' || arg === '-p') && next && !next.startsWith('-')) {
    port = next;
    i++;
  } else if (arg.startsWith('--host=')) {
    const val = arg.slice('--host='.length);
    if (val) host = val === 'true' ? '0.0.0.0' : val;
  } else if (arg.startsWith('--hostname=')) {
    const val = arg.slice('--hostname='.length);
    if (val) host = val === 'true' ? '0.0.0.0' : val;
  } else if (arg === '--host' || arg === '-H' || arg === '--hostname') {
    if (next && !next.startsWith('-')) {
      host = next === 'true' ? '0.0.0.0' : next;
      i++;
    } else {
      host = '0.0.0.0';
    }
  }
}

const nextBin = path.resolve(
  process.cwd(),
  'node_modules/next/dist/bin/next'
);
const child = spawn(process.execPath, [
  nextBin,
  'dev',
  '-H', host,
  '-p', String(port)
], {
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'development', NEXT_TELEMETRY_DISABLED: '1' },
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
