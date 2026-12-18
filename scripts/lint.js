import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
for (const file of files) {
  if (file.endsWith('.js')) execFileSync(process.execPath, ['--check', '--', file]);
  if (!/\.(?:js|json|css|html|ya?ml|sh|toml|md)$/.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  if (text.includes('\r') || /[ \t]+$/m.test(text) || !text.endsWith('\n')) {
    console.error(`${file} must use LF, a final newline and no trailing whitespace`);
    process.exitCode = 1;
  }
}
