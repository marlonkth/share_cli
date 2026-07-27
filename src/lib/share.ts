import { customAlphabet } from 'nanoid';
import QRCode from 'qrcode';
import { getLocalIPv4 } from '../util/getLocalIPv4.ts';

async function share({
  path,
  port,
  id,
}: {
  path: string;
  port: number;
  id?: string;
}) {
  const file = Bun.file(path);

  if (!(await file.exists())) {
    console.error('File does not exist');
    return process.exit(1);
  }

  // Either generate routeId or use passed arg id
  const nanoid = customAlphabet('1234567890abcdef', 5);
  const routeId = id ?? nanoid();

  const route = `api/v1/share/${routeId}`;
  const ip = getLocalIPv4();

  if (!ip) {
    console.error('Could not get local IP address');
    return process.exit(1);
  }

  const server = Bun.serve({
    hostname: '0.0.0.0',
    port: port,
    routes: {
      [`/${route}`]: {
        GET: () => {
          // Stop server after first request comes in.
          setTimeout(async () => {
            await server.stop();
            return process.exit(0);
          }, 10);

          return new Response(file, {
            status: 200,
            headers: {
              'Content-Disposition': `attachment; filename="${file.name}"`,
            },
          });
        },
      },
    },
  });

  console.log(`Server running at http://${ip}:${port}/${route}`);

  QRCode.toString(`http://${ip}:${port}/${route}`, {
    type: 'utf8',
    margin: 2,
  }).then((url) => {
    console.log(url);
  });
}

export { share };
