import StyleDictionary from 'style-dictionary';
import { filters, formats, registerDf, transformGroups } from '../config';
import { describe, expect, it } from 'vitest';
import { readFile } from 'fs/promises';

const rootTesting = `style-dictionary/testing`;
const rootInputs = `${rootTesting}/inputs`;
const rootOutputs = `${rootTesting}/outputs`;
const rootExpected = `${rootTesting}/expected`;

registerDf();

async function testStyleDictionary(testName: string, outputReferences = false) {
  const sd = new StyleDictionary({
    source: [`${rootInputs}/${testName}.json`],
    platforms: {
      scss: {
        transformGroup: transformGroups.designFactory,
        buildPath: `${rootOutputs}/${testName}`,
        files: [
          {
            destination: 'sass-vars.scss',
            format: formats.scssVars,
            filter: filters.scssVars,
            options: {
              outputReferences
            }
          },
          {
            destination: 'css-root.css',
            format: formats.cssRoot,
            filter: filters.cssRoot,
            options: {
              outputReferences
            }
          }
        ]
      }
    }
  });
  await sd.buildAllPlatforms();
  const expectedSassVars = await readFile(`${rootExpected}/${testName}/sass-vars.scss`, 'utf-8');
  const expectedCssRoot = await readFile(`${rootExpected}/${testName}/css-root.css`, 'utf-8');
  const generatedSassVars = await readFile(`${rootOutputs}/${testName}/sass-vars.scss`, 'utf-8');
  const generatedCssRoot = await readFile(`${rootOutputs}/${testName}/css-root.css`, 'utf-8');
  expect(expectedSassVars).toBe(generatedSassVars);
  expect(expectedCssRoot).toBe(generatedCssRoot);
}

describe('Custom DF style-dictionary', () => {
  it('should handle font-families', async () => {
    await testStyleDictionary('font-family');
  });

  it('should handle font weight', async () => {
    await testStyleDictionary('font-weight');
  });

  it('should respect our token name convention', async () => {
    await testStyleDictionary('name-convention');
  });

  it('should handle tier3 scoping', async () => {
    await testStyleDictionary('tier3-scoping', true);
  });

  it('should handle internal', async () => {
    await testStyleDictionary('internal', true);
  });
});
