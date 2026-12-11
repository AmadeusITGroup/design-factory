import fs from 'fs/promises';
import { glob } from 'glob';
import * as sass from 'sass';
import { join } from 'path';

const sassVersion = sass.info.match(/^dart-sass\t([^\t\n]+)/)?.[1];

if (!sassVersion) {
  throw new Error(`Unable to determine Dart Sass version from sass.info: ${sass.info}`);
}

try {
  const allSassFiles = await glob('**/*.scss', {
    cwd: join(import.meta.dirname, '..'),
    ignore: ['*.mixins.scss', '*.mixin.scss', '**/_*.scss']
  });
  const content = allSassFiles.map((file) => `@use "${file.replaceAll('\\', '/')}";`).join('\n');

  const result = await sass.compileStringAsync(content, {
    style: 'expanded',
    loadPaths: [join(import.meta.dirname, '..'), join(import.meta.dirname, '../../../../node_modules')],
    fatalDeprecations: [sass.Version.parse(sassVersion)]
  });
  // Keep one empty line between adjacent block comments so generated CSS passes stylelint.
  const normalizedCss = result.css.replaceAll('*/\n/**', '*/\n\n/**');
  await fs.writeFile(join(import.meta.dirname, './validation.gen.css'), normalizedCss);
  console.log('\x1b[32m%s\x1b[0m', 'CSS generation is a success!');
} catch (err) {
  console.error('\x1b[31m%s\x1b[0m', err);
  process.exit(1);
}
