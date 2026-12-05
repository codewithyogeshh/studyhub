const fs = require('fs');
const version = process.argv[2];
if (!version) {
  console.error('Usage: node scripts/bump-version.js <versionName> [versionCode]');
  process.exit(1);
}
const code = process.argv[3] || String(Date.now()).slice(-6);

const pkgPath = 'package.json';
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.version = version;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

const gradlePath = 'android/app/build.gradle';
if (fs.existsSync(gradlePath)) {
  let g = fs.readFileSync(gradlePath, 'utf8');
  g = g.replace(/versionCode\s+\d+/, `versionCode ${code}`);
  g = g.replace(/versionName\s+"[^"]*"/, `versionName "${version}"`);
  fs.writeFileSync(gradlePath, g);
}

console.log(`Bumped to versionName=${version}, versionCode=${code}`);
