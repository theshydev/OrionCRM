const fs = require('fs');
const path = require('path');

const dirs = [
  'packages/shared/src',
  'apps/web',
  'apps/api',
  'apps/api/src',
  'apps/api/prisma'
];

dirs.forEach(dir => {
  fs.mkdirSync(dir, { recursive: true });
  console.log(`Created: ${dir}`);
});

console.log('All directories created successfully!');
