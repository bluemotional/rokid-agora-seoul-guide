import './prepare-agent.js';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, cp, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = fileURLToPath(new URL('../examples/agent/', import.meta.url));
const output = path.resolve(process.argv[2] || 'seoul-guide.aix');
const stage = await mkdtemp(path.join(tmpdir(), 'seoul-guide-'));
try {
  for (const name of [
    'app.js',
    'app.json',
    'package.json',
    'pages',
    'workers',
    'assets',
    'lib/agora-aiui',
  ]) {
    await cp(path.join(app, name), path.join(stage, name), { recursive: true });
  }
  const local = path.join(app, 'configuration.local.js');
  await copyFile(
    existsSync(local) ? local : path.join(app, 'configuration.js'),
    path.join(stage, 'configuration.js'),
  );
  const cli = fileURLToPath(import.meta.resolve('@yodaos-pkg/aix-cli'));
  execFileSync(process.execPath, [cli, 'pack', stage, '-o', output, '-O'], { stdio: 'inherit' });
} finally {
  await rm(stage, { recursive: true, force: true });
}
