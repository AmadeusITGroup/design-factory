import { copyFileSync, globSync, readFileSync, writeFileSync } from 'node:fs';

copyFileSync('package.json', 'dist/package.json');
copyFileSync('../README.md', 'dist/README.md');
copyFileSync('../../../LICENSE', 'dist/LICENSE');

// Vite compiles component SCSS into CSS; these imports have no public types to resolve.
for (const file of globSync('dist/**/*.d.ts')) {
  const declarations = readFileSync(file, 'utf8');
  writeFileSync(file, declarations.replace(/^import ['"][^'"]+\.scss['"];\r?\n/gm, ''));
}
