import type { NextConfig } from 'next';

const appUrlHost = (() => {
  try {
    return process.env.APP_URL ? new URL(process.env.APP_URL).hostname : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    '*.run.app',
    '*.a.run.app',
    'ais-dev-epkbzspvtlktpkzyr7syny-132173963149.asia-east1.run.app',
    'ais-pre-epkbzspvtlktpkzyr7syny-132173963149.asia-east1.run.app',
    'localhost',
    '127.0.0.1',
    ...(appUrlHost ? [appUrlHost] : []),
  ],
};

export default nextConfig;
