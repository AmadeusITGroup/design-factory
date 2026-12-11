/**
 * Extracts the font awesome class names from the all.css file provided by Font Awesome.
 * usage: npm run font-awesome-extract <path-to-all.css-input-file>
 */

import { createReadStream, createWriteStream } from 'fs';
import { createInterface } from 'readline';

const inputFWFilePath = process.argv[2];

const outputPathMap: Record<string, string> = {
  baseIcons: './src/app/components/handmade/icon/demos/font/font-awesome-icon-list.ts',
  baseIconsContent: './projects/styles/scss/components/fonts/_font-awesome-icons.scss',
  brandIcons: './src/app/components/handmade/icon/demos/font/font-awesome-icon-list-brands.ts',
  brandIconsContent: './projects/styles/scss/components/fonts/_font-awesome-icons-brands.scss'
};

let isClosingLine = false;
let isBrand = false;
const classNames: string[] = [];
const classNamesBrand: string[] = [];
const contentLines: string[] = [];
const brandContentLines: string[] = [];
const readStream = createReadStream(inputFWFilePath);

readStream.on('error', () => {
  console.error('Extract classes script failed on reading the input file');
});

const readLine = createInterface({
  input: readStream,
  crlfDelay: Infinity
});

readLine.on('line', (line) => {
  if (line.startsWith('.')) {
    const classNameBase = line.match('(?<=.)[^:]+(?=::before)')?.[0];
    const blacklistedWords = ['fad', 'fa-duotone'];
    const classNameBrand = line.match('(?<=.)[^:]+(?=(?<!:):before)')?.[0];
    if (classNameBase && !blacklistedWords.some((word) => classNameBase.includes(word))) {
      classNames.push(`'${classNameBase}',`);
      contentLines.push(line);
      isClosingLine = true;
      isBrand = false;
    } else if (classNameBrand) {
      classNamesBrand.push(`'${classNameBrand}',`);
      brandContentLines.push(line);
      isClosingLine = true;
      isBrand = true;
    }
  } else if (isClosingLine && !isBrand) {
    contentLines.push(line);
    isClosingLine = false;
  } else if (isClosingLine && isBrand) {
    brandContentLines.push(line);
    isClosingLine = false;
  }
});

readLine.on('close', () => {
  updateTsOutputFile(classNames, 'fontAwesomeIconList');
  writeFile(outputPathMap['baseIcons'], classNames);
  writeFile(outputPathMap['baseIconsContent'], contentLines);
  updateTsOutputFile(classNamesBrand, 'fontAwesomeIconListBrands');
  writeFile(outputPathMap['brandIcons'], classNamesBrand);
  writeFile(outputPathMap['brandIconsContent'], brandContentLines);
});

function writeFile(filePath: string, content: string[]) {
  const output = createWriteStream(filePath);
  output.write('/**\n * Automatically generated Font Awesome icons content. Do not modify by hand. \n */\n\n');
  content.forEach((v) => {
    output.write(`${v}\n`);
  });
  output.end();
}

function updateTsOutputFile(classList: string[], arrayName: string) {
  classList.unshift(`export const ${arrayName}: string[] = [`);
  classList[classList.length - 1] = classList[classList.length - 1].replace(',', '');
  classList.push('];');
}
