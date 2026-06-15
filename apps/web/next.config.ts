import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  allowedDevOrigins: [
    'localhost:3000',
    '0.0.0.0',
    'cork-gooey-thus.ngrok-free.dev',
    'bookbuddy.pepperlabsai.com',
    ...(process.env.ALLOWED_DEV_ORIGIN ? [process.env.ALLOWED_DEV_ORIGIN] : [])
  ],
  devIndicators: false
};

export default nextConfig;
