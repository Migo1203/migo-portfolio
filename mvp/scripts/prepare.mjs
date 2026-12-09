import { cpSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const output = fileURLToPath(new URL('.public/', root));
const generator = fileURLToPath(new URL('../脚本/生成线框发布文件.py', root));
const python = process.env.MIGO_PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
const result = spawnSync(python, ['-X', 'utf8', generator, '--assets-only', '--output', output], { stdio: 'inherit' });
if (result.error || result.status !== 0) {
  console.error(result.error?.message || 'NED assets could not be prepared.');
  process.exit(1);
}

cpSync(fileURLToPath(new URL('public/', root)), output, { recursive: true });
writeFileSync(new URL('.public/.nojekyll', root), '');
