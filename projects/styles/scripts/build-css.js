import fs from 'fs/promises';
import * as sass from 'sass';
import { join } from 'path';

try {
  const dist = join(import.meta.dirname, '../dist');
  await fs.mkdir(dist, { recursive: true });
  for (const entry of ['bundle', 'amadeus-font', 'source-sans-pro-font', 'core', 'icons', 'bootstrap']) {
    const { css } = await sass.compileAsync(join(import.meta.dirname, `../scss/${entry}.scss`), {
      loadPaths: ['../../node_modules'],
      style: 'compressed'
    });
    await fs.writeFile(join(dist, `${entry}.css`), css.replaceAll(/(\.\.\/)+assets/gi, './assets'));
  }

  console.log('\x1b[32m%s\x1b[0m', 'CSS generation is a success!');
} catch (err) {
  console.error('\x1b[31m%s\x1b[0m', err);
  process.exit(1);
}
