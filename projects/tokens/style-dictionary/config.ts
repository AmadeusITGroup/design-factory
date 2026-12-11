import StyleDictionary, { type TransformedToken } from 'style-dictionary';
import { transforms as sdTransforms, transformTypes } from 'style-dictionary/enums';
import { fileHeader, sortByReference, usesReferences } from 'style-dictionary/utils';
import { EOL, splitTokens, Tier3Key, tier3ScopingMap } from './utils';

const FONT_WEIGHT_FIGMA2CSS: Record<string, string> = {
  light: '300',
  regular: '400',
  medium: '500',
  bold: '700'
};

/**
 * Design Factory custom Style-Dictionary transforms
 */
export const transforms = {
  /**
   * Transform used to quote wrap font-family tokens.
   * This is required as the font-family tokens exported from the Figma Plugin do not have the proper $type.
   */
  fontFamily: '@design-factory/font-family',
  /**
   * Transform used to map font-weight tokens into useable css values.
   * This is required as the font-weight tokens exported from the Figma Plugin do not have the proper $type.
   */
  fontWeight: '@design-factory/font-weight',
  /**
   * Transform used to create token names based on DF token naming convention.
   */
  tokenName: '@design-factory/token-name'
} as const;

/**
 * Design Factory custom Style-Dictionary transform group
 */
export const transformGroups = {
  /**
   * Transform group that applies standard scss transforms and custom Design Factory transforms.
   */
  designFactory: '@design-factory'
} as const;

/**
 * Design Factory custom Style-Dictionary filters
 */
export const filters = {
  /**
   * Filter removing invalid font-weight tokens. Should be used with {@link formats.scssVars}
   */
  scssVars: '@design-factory/scss-vars-filter',
  /**
   * Filter removing invalid font-weight tokens and t0 tokens. Should be used with {@link formats.cssRoot}
   */
  cssRoot: '@design-factory/root-filter'
} as const;

/**
 * Design Factory custom Style-Dictionary formats
 */
export const formats = {
  /**
   * Format to print a sass file containing tokens as sass variables. Should be used with {@link filters.scssVars}
   */
  scssVars: '@design-factory/scss-vars',
  /**
   * Format to print a css file printing tokens as css variables. Should be used with {@link filters.cssRoot}
   */
  cssRoot: '@design-factory/css-root'
} as const;

/**
 * Registers Design Factory custom transforms, formats and filters with Style Dictionary.
 */
export const registerDf = (): void => {
  /**
   * Our font-family tokens do not have the expected $type font-family property, so we have to manage them manually
   **/
  StyleDictionary.registerTransform({
    name: transforms.fontFamily,
    type: transformTypes.value,
    filter: (token) =>
      token.name.includes('-font-') && (token.name.includes('family') || token.name.includes('Family')),
    transform: (token) => `'${token.$value}'`
  });
  /**
   * Our font tokens do not have the expected $type property, so we have to manage them manually
   **/
  StyleDictionary.registerTransform({
    name: transforms.fontWeight,
    type: transformTypes.value,
    filter: (token) => token.name.startsWith('df-typo-weight-'),
    transform: (token) => FONT_WEIGHT_FIGMA2CSS[token.$value.trim().toLowerCase()] || token.$value
  });

  /**
   * Cannot use style-dictionary camelCase transform as we have some a specific naming convention for our tokens
   **/
  StyleDictionary.registerTransform({
    name: transforms.tokenName,
    type: transformTypes.name,
    transform: (token) => token.path.join('-')
  });

  /**
   * This is the Design Factory transform group, including DF custom transforms.
   */
  StyleDictionary.registerTransformGroup({
    name: transformGroups.designFactory,
    transforms: [
      sdTransforms.attributeCti,
      transforms.tokenName,
      sdTransforms.timeSeconds,
      sdTransforms.htmlIcon,
      sdTransforms.sizeRem,
      sdTransforms.sizePxToRem,
      sdTransforms.colorCss,
      sdTransforms.assetUrl,
      transforms.fontFamily,
      transforms.fontWeight,
      sdTransforms.cubicBezierCss,
      // object-value tokens
      sdTransforms.strokeStyleCssShorthand,
      sdTransforms.borderCssShorthand,
      sdTransforms.typographyCssShorthand,
      sdTransforms.transitionCssShorthand,
      sdTransforms.shadowCssShorthand
    ]
  });

  /**
   * This filter removes tokens ending with 'Italic' as italic styles are handled completely differently.
   */
  StyleDictionary.registerFilter({
    name: filters.scssVars,
    filter: (token) => !token.name.endsWith('Italic')
  });
  /**
   * This filter removes colorPalette tokens from the dictionary.
   * To be used with the @design-factory/css-root format.
   */
  StyleDictionary.registerFilter({
    name: filters.cssRoot,
    filter: (token) => !token.name.endsWith('Italic') && !token.name.startsWith('df-colorPalette')
  });

  /**
   * Then we register the DF custom formats
   */

  /**
   * This format generates a SCSS file with all the tokens as sass variables.
   * For references, it will not map to the original token sass var, but to the original token as a CSS var.
   */
  StyleDictionary.registerFormat({
    name: formats.scssVars,
    format: async ({ dictionary, options, file }) => {
      const { usesDtcg, withDefault, outputReferences } = options;
      const header = await fileHeader({
        file,
        formatting: { lineSeparator: EOL, header: `/**${EOL}`, footer: `${EOL} */${EOL}${EOL}` }
      });

      const tokens = dictionary.tokens;
      let allTokens = dictionary.allTokens;
      allTokens = [...allTokens]
        .filter((token) => !token.name.startsWith('internal-'))
        .sort(sortByReference(tokens, { unfilteredTokens: dictionary.unfilteredTokens, usesDtcg }));

      return (
        header +
        allTokens.reduce((acc, token) => {
          let value = token.$value;
          if (outputReferences && usesReferences(token.original.$value)) {
            let originalValue = token.original.$value;
            while (originalValue.startsWith('{internal.df.')) {
              originalValue = dictionary.tokenMap.get(originalValue)!.original.$value;
            }
            value = `var(--${originalValue.slice(1, -1).replace(/\./g, '-')})`;
          }
          return `${acc}$${token.name}: ${value}${withDefault ? ' !default' : ''};${EOL}`;
        }, '')
      );
    }
  });
  /**
   * This format generates a CSS file with all tokens applied in root.
   * Should be used with the @design-factory/root-filter filter.
   */
  StyleDictionary.registerFormat({
    name: formats.cssRoot,
    format: async ({ dictionary, options, file }) => {
      const { usesDtcg, outputReferences, selector = 'html:root' } = options;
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

      const getValueName = (token: TransformedToken) => {
        let value = token.$value;
        if (outputReferences && usesReferences(token.original.$value)) {
          let originalValue = token.original.$value;
          while (originalValue.startsWith('{internal.df.')) {
            originalValue = dictionary.tokenMap.get(originalValue)!.original.$value;
          }
          value = `var(--${originalValue.slice(1, -1).replace(/\./g, '-')})`;
        }
        return { value, name: token.name };
      };
      const colorScheme = dictionary.tokenMap.get('{internal.scheme}');

      return (
        `${header}${selector} {${EOL}` +
        (colorScheme?.$value ? `  color-scheme: ${colorScheme.$value};${EOL}${EOL}` : '') +
        rootTokens.reduce((acc, token) => {
          const { value, name } = getValueName(token);
          return `${acc}  --${name}: ${value};${EOL}`;
        }, '') +
        (Object.keys(groupedT3).length
          ? `${EOL}  /* Tier 3 Scoped tokens */${EOL}` +
            Object.entries(groupedT3).reduce((acc, [key, tokens]) => {
              return (
                `${acc}  ${tier3ScopingMap[key as Tier3Key]} {${EOL}` +
                tokens.reduce((innerAcc, token) => {
                  const { value, name } = getValueName(token);
                  return `${innerAcc}    --${name}: ${value};${EOL}`;
                }, '') +
                `  }${EOL}`
              );
            }, '')
          : '') +
        `}${EOL}`
      );
    }
  });
};
