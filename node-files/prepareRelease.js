import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../package.json', import.meta.url);
const source = readFileSync(file, 'utf8');
const pkg = JSON.parse(source);
const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(pkg.name)}/latest`, { signal: AbortSignal.timeout(15000) });
if (!response.ok) throw new Error(`Не удалось получить версию из npm (HTTP ${response.status})`);

const { version: latest } = await response.json();
const match = /^(\d+\.\d+)\.(\d+)$/.exec(latest);
if (!match) throw new Error(`Ожидалась стабильная версия npm, получено ${latest}`);

const next = `${match[1]}.${Number(match[2]) + 1}`;
console.log(`${pkg.name} — npm ${latest}, локально ${pkg.version}, к публикации ${next}`);

if (pkg.version !== next && !process.argv.includes('--dry-run')) {
    pkg.version = next;
    writeFileSync(file, `${JSON.stringify(pkg, null, 4)}\n`);
}
