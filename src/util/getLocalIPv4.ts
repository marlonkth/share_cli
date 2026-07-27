import { networkInterfaces } from 'node:os';

function getLocalIPv4(): string | undefined {
  const interfaces = networkInterfaces();

  for (const addresses of Object.values(interfaces)) {
    for (const address of addresses ?? []) {
      if (address.family === 'IPv4' && !address.internal) {
        return address.address;
      }
    }
  }

  return undefined;
}

export { getLocalIPv4 };
