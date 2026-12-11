import StyleDictionary from 'style-dictionary';
import { filters, formats, registerDf, transformGroups } from '../style-dictionary/config';
import { fileHeader, sortByReference } from 'style-dictionary/utils';
import { EOL, splitTokens, Tier3Key, tier3ScopingMap } from '../style-dictionary/utils';

registerDf();

/**
 * This format generates a SCSS file with all tokens applied in root.
 * For references, it will not map to the original token sass var, but to the original token as a CSS var.
 * Should be used with the @design-factory/root-filter filter.
 */
StyleDictionary.registerFormat({
  name: '@design-factory/lib-scss-root',
  format: async ({ dictionary, options, file }) => {
    const { usesDtcg } = options;
    const header = await fileHeader({
      file,
      formatting: { lineSeparator: EOL, header: `/**${EOL}`, footer: `${EOL} */${EOL}${EOL}` }
    });

    const tokens = dictionary.tokens;
    let allTokens = dictionary.allTokens;
    allTokens = [...allTokens]
      .filter((token) => !token.name.startsWith('internal-'))
      .sort(sortByReference(tokens, { unfilteredTokens: dictionary.unfilteredTokens, usesDtcg }));
    const { rootTokens, groupedT3 } = splitTokens(allTokens);

    return (
      `${header}:root {${EOL}` +
      rootTokens.reduce((acc, token) => {
        return `${acc}  --${token.name}: #{$${token.name}};${EOL}`;
      }, '') +
      `  // Tier 3 Scoped tokens ${EOL}` +
      Object.entries(groupedT3).reduce((acc, [key, tokens]) => {
        return (
          `${acc}  ${tier3ScopingMap[key as Tier3Key]} {${EOL}` +
          tokens.reduce((innerAcc, token) => {
            return `${innerAcc}    --${token.name}: #{$${token.name}};${EOL}`;
          }, '') +
          `  }${EOL}`
        );
      }, '') +
      `}`
    );
  }
});

/**
 * This preprocessor adds an italic style to the dictionary.
 */
StyleDictionary.registerPreprocessor({
  name: '@design-factory/add-italic-style',
  preprocessor: (dictionary: any) => {
    dictionary.df.typo.style = {
      italic: {
        $type: 'string',
        $value: 'italic'
      }
    };
    return dictionary;
  }
});

// compute light values
let sd = new StyleDictionary({
  source: ['figma/t0.json', 'figma/t1.json', 'figma/t2-light.json', 'figma/t3.json'],
  platforms: {
    scss: {
      transformGroup: transformGroups.designFactory,
      preprocessors: ['@design-factory/add-italic-style'],
      files: [
        {
          destination: 'scss/vars-light.scss',
          format: formats.scssVars,
          filter: filters.scssVars,
          options: {
            withDefault: true,
            outputReferences: true
          }
        },
        {
          destination: 'scss/root.scss',
          format: '@design-factory/lib-scss-root',
          filter: filters.cssRoot
        },
        {
          destination: 'css/root-light.css',
          format: formats.cssRoot,
          filter: filters.cssRoot
        }
      ]
    }
  }
});
void sd.buildAllPlatforms();

// compute dark values
sd = new StyleDictionary({
  source: ['figma/t0.json', 'figma/t1.json', 'figma/t2-dark.json', 'figma/t3.json'],
  platforms: {
    scss: {
      transformGroup: transformGroups.designFactory,
      preprocessors: ['@design-factory/add-italic-style'],
      files: [
        {
          destination: 'scss/vars-dark.scss',
          format: formats.scssVars,
          filter: filters.scssVars,
          options: {
            withDefault: true,
            outputReferences: true
          }
        },
        {
          destination: 'css/root-dark.css',
          format: formats.cssRoot,
          filter: filters.cssRoot,
          options: {
            selector: "html:root[data-df-theme='dark']"
          }
        }
      ]
    }
  }
});
void sd.buildAllPlatforms();
