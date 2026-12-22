import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const version = process.argv[2] || execFileSync('npm', ['view', '@plocks/ui', 'version'], { encoding: 'utf8' }).trim();
if (!/^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/.test(version)) throw new Error('Invalid release version');
for (const file of ['package.json', 'example/package.json', 'package/package.json']) {
  if (!existsSync(file)) continue;
  const pkg = JSON.parse(readFileSync(file, 'utf8'));
  for (const group of ['dependencies', 'devDependencies', 'peerDependencies']) {
    for (const name of Object.keys(pkg[group] || {})) {
      if (name.startsWith('@plocks/')) pkg[group][name] = `^${version}`;
    }
  }
  writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
}
console.log(version);
