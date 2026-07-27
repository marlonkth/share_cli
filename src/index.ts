#!/usr/bin/env bun

import { parseArgs } from 'util';
import { Commands } from './types';
import { share } from './lib/share.ts';

const HELP = `
Usage:
  share <path> [options]

Arguments:
  <path>                  File or directory to share

Options:
  -h, --help              Show help
  -z, --zip               Archive a directory before sharing
  -p, --port <number>     Port to listen on, default: 8787
  -i, --id <string>       Custom route ID, default: random
      --once              Stop after one successful download
      --expires <time>    Stop after a duration, such as 10m or 1h

Examples:
  share report.pdf
  share ./photos --zip
  share build.zip --port 9000 --once
`;

let args;

try {
  args = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      help: {
        type: 'boolean',
        short: 'h',
      },
      port: {
        type: 'string',
        default: '3333',
        short: 'p',
      },
      id: {
        type: 'string',
        short: 'i',
      },
    },
    strict: true,
    allowPositionals: true,
  });
} catch {
  console.error('Invalid arguments');
  process.exit(1);
}

const path = args.positionals;
const port = Number(args.values.port);

if (args.values.help) {
  console.log(HELP);
  process.exit(0);
}

if (path.length === 0) {
  console.error('Please provide a path to share');
  process.exit(1);
}

if (path[0] === Commands.RECEIVE) {
  console.log('Starting receive server...');
}

if (path[0]) {
  share({ path: path[0], port: port, id: args.values.id }).finally();
}

//launchServer(port);
