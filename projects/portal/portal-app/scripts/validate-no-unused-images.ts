import { readFile } from 'fs/promises';
import { extname, join, relative, sep } from 'path';
import { glob } from 'glob';

const PORTAL_ROOT = join(import.meta.dirname, '..');
const PAGES_ROOT = join(PORTAL_ROOT, 'pages/components');
const DEMOS_ROOT = join(PORTAL_ROOT, '../demos');
const COMPONENT_IMAGES_ROOT = join(PORTAL_ROOT, 'assets/img/components');
const MARKDOWN_GLOB = join(PAGES_ROOT, '**/*.md');
const DEMO_SOURCE_GLOB = join(DEMOS_ROOT, '**/*.{css,html,scss,ts}');
const COMPONENT_IMAGE_GLOB = join(COMPONENT_IMAGES_ROOT, '**/*');
const SUPPORTED_IMAGE_EXTENSIONS = new Set(['.gif', '.jpeg', '.jpg', '.png', '.svg', '.webp']);

async function main() {
  const [markdownFiles, demoSourceFiles, imageFiles] = await Promise.all([
    glob(MARKDOWN_GLOB, { absolute: true }),
    glob(DEMO_SOURCE_GLOB, { absolute: true }),
    glob(COMPONENT_IMAGE_GLOB, { absolute: true, nodir: true, ignore: [join(COMPONENT_IMAGES_ROOT, 'overview/*')] })
  ]);
  const referencedFileContents = await Promise.all(
    [...markdownFiles, ...demoSourceFiles].map((file) => readFile(file, 'utf8'))
  );
  const unusedImages = imageFiles
    .filter((file) => SUPPORTED_IMAGE_EXTENSIONS.has(extname(file).toLowerCase()))
    .filter((file) => {
      const imagePath = relative(PORTAL_ROOT, file).split(sep).join('/');
      return !referencedFileContents.some((content) => content.includes(imagePath));
    })
    .sort();

  if (unusedImages.length > 0) {
    console.error(`Unused component image validation failed with ${unusedImages.length} issue(s):`);
    for (const imageFile of unusedImages) {
      console.error(`- ${relative('.', imageFile)}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `Validated ${imageFiles.length} component image(s) against ${markdownFiles.length} markdown file(s) and ${demoSourceFiles.length} demo source file(s).`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
