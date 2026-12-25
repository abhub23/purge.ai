import os from 'os';

function getLocalIP() {
  const netInterface = os.networkInterfaces();
  const IP = Object.values(netInterface).flat(1)[1]?.address as string;
  return IP;
}

export const localIP = getLocalIP();

const isProd = process.env.NODE_ENV == 'production';

export const BACKEND_URL = isProd ? process.env.NEXT_PUBLIC_BACKEND_URL : 'http://localhost:4000';
export const FRONTEND_URL = isProd
  ? process.env.NEXT_PUBLIC_FRONTEND_URL
  : typeof window !== 'undefined'
    ? window.location.origin
    : 'http://localhost:3000';
