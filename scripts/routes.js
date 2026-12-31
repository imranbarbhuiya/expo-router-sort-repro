// Usage: node scripts/routes.js 400. Writes that many screens next to app/index.tsx, in the root layout.
const fs = require('node:fs');
const path = require('node:path');

const count = Number(process.argv[2] ?? 400);
const app = path.join(__dirname, '..', 'app');
for (const file of fs.readdirSync(app)) {
  if (/^screen-\d+\.tsx$/.test(file)) fs.rmSync(path.join(app, file));
}
for (let i = 0; i < count; i++) {
  fs.writeFileSync(path.join(app, `screen-${i}.tsx`), "export { default } from '../Opened';\n");
}
console.log(`${count} screens in the root layout`);
