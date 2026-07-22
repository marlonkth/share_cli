import { parseArgs } from 'util';
import { launchServer } from './api';

const { values } = parseArgs({
  args: Bun.argv,
  options: {
    port: {
      type: 'string',
    },
  },
  strict: true,
  allowPositionals: true,
});

launchServer(Number(values.port));
