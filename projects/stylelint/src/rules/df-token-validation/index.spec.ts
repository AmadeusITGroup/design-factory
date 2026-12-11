import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import stylelint from 'stylelint';

const extensionTokensFixture = fileURLToPath(new URL('./fixtures/extension-tokens.json', import.meta.url));
const relativeExtensionTokensFixture = relative(process.cwd(), extensionTokensFixture);

const config = {
  plugins: ['@design-factory/stylelint-plugins'],
  rules: {
    '@design-factory/df-token-validation': true
  }
};

const configCssVarOnly = {
  plugins: ['./dist/index.js'],
  rules: {
    '@design-factory/df-token-validation': [true, { cssVarOnly: true }]
  }
};

const configIgnoreBootstrapCssVars = {
  plugins: ['./dist/index.js'],
  rules: {
    '@design-factory/df-token-validation': [true, { ignoreBootstrapCssVars: true }]
  }
};

const configIgnoreT1Tokens = {
  plugins: ['./dist/index.js'],
  rules: {
    '@design-factory/df-token-validation': [true, { ignoreT1ThemeTokens: true }]
  }
};

const configExtensions = {
  plugins: ['./dist/index.js'],
  rules: {
    '@design-factory/df-token-validation': [
      true,
      {
        extensions: {
          prefixes: ['--product-'],
          tokens: ['--product-inline-brand-color']
        }
      }
    ]
  }
};

const configExtensionsFile = {
  plugins: ['./dist/index.js'],
  rules: {
    '@design-factory/df-token-validation': [
      true,
      {
        extensions: {
          prefixes: ['--product-'],
          tokensFile: relativeExtensionTokensFixture
        }
      }
    ]
  }
};

describe('@design-factory/df-token-validation', () => {
  describe('CSS variables', () => {
    it('accepts valid DF CSS variable', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-color-neutral-main-default-foreground); }', config });
      expect(warnings).toHaveLength(0);
    });

    it('rejects invalid DF CSS variable', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-invalid-var); }', config });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });

    it('ignores non-DF CSS variables', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--seco-color); }', config });
      expect(warnings).toHaveLength(0);
    });

    it('rejects Bootstrap CSS variables with Design Factory prefix by default', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-body-color); }', config });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });

    it('accepts known Bootstrap CSS variables with Design Factory prefix when ignoreBootstrapCssVars is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-body-color); }', config: configIgnoreBootstrapCssVars });
      expect(warnings).toHaveLength(0);
    });

    it('ignores Bootstrap CSS variables with the default Bootstrap prefix', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--bs-unknown-token); }', config: configIgnoreBootstrapCssVars });
      expect(warnings).toHaveLength(0);
    });

    it('rejects unknown Design Factory-prefixed CSS variables when ignoreBootstrapCssVars is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: 'a { color: var(--df-unknown-bootstrap-token); }',
        config: configIgnoreBootstrapCssVars
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });

    it('rejects df-theme CSS variables (internal tokens)', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-theme-neutral-0); }', config });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });

    it('accepts valid DF CSS variable in any property', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: var(--df-spacing-1); }', config });
      expect(warnings).toHaveLength(0);
    });

    it('ignores computed (interpolated) DF CSS variables', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-token-#{$val}-bla); }', config });
      expect(warnings).toHaveLength(0);
    });
  });

  describe('Sass variables (default mode)', () => {
    it('accepts valid DF Sass variable', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: $df-color-neutral-main-default-foreground; }', config });
      expect(warnings).toHaveLength(0);
    });

    it('accepts valid DF Sass variable with namespace', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: df-vars.$df-color-neutral-main-default-foreground; }', config });
      expect(warnings).toHaveLength(0);
    });

    it('rejects invalid DF Sass variable', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: $df-nonexistent-token; }', config });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });

    it('rejects invalid DF Sass variable with namespace', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: tokens.$df-nonexistent-token; }', config });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });

    it('ignores non-DF Sass variables', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: $my-custom-var; }', config });
      expect(warnings).toHaveLength(0);
    });

    it('rejects df-theme Sass variables (internal tokens)', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: $df-theme-neutral-0; }', config });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });
  });

  describe('cssVarOnly option', () => {
    it('rejects valid DF Sass variable when cssVarOnly is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: 'a { color: $df-color-neutral-main-default-foreground; }',
        config: configCssVarOnly
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Sass variable');
      expect(warnings[0].text).toContain('is not allowed');
    });

    it('rejects valid DF Sass variable with namespace when cssVarOnly is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: 'a { color: df-vars.$df-color-neutral-main-default-foreground; }',
        config: configCssVarOnly
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Sass variable');
    });

    it('accepts valid DF CSS variable when cssVarOnly is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: var(--df-spacing-1); }', config: configCssVarOnly });
      expect(warnings).toHaveLength(0);
    });

    it('still rejects invalid DF CSS variables when cssVarOnly is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: var(--df-nonexistent); }', config: configCssVarOnly });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });

    it('ignores non-DF Sass variables when cssVarOnly is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: $my-custom-var; }', config: configCssVarOnly });
      expect(warnings).toHaveLength(0);
    });
  });

  describe('ignoreT1ThemeTokens option', () => {
    it('ignores T1 CSS variables when ignoreT1ThemeTokens is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-theme-neutral-0); }', config: configIgnoreT1Tokens });
      expect(warnings).toHaveLength(0);
    });

    it('ignores T1 Sass variables when ignoreT1ThemeTokens is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: $df-theme-neutral-0; }', config: configIgnoreT1Tokens });
      expect(warnings).toHaveLength(0);
    });

    it('still rejects non-T1 invalid CSS variables when ignoreT1ThemeTokens is true', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-nonexistent); }', config: configIgnoreT1Tokens });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });
  });

  describe('extensions option', () => {
    let invalidFixturesDirectory: string;

    const configWithOptions = (options: Record<string, unknown>) => ({
      plugins: ['./dist/index.js'],
      rules: {
        '@design-factory/df-token-validation': [true, options]
      }
    });

    beforeAll(async () => {
      invalidFixturesDirectory = await mkdtemp(join(tmpdir(), 'df-stylelint-extension-tokens-'));
      await Promise.all([
        writeFile(join(invalidFixturesDirectory, 'invalid-json.json'), '{'),
        writeFile(join(invalidFixturesDirectory, 'not-an-array.json'), '{"tokens": []}'),
        writeFile(join(invalidFixturesDirectory, 'non-string-token.json'), '["--product-valid-token", 42]'),
        writeFile(join(invalidFixturesDirectory, 'invalid-token-name.json'), '["product-invalid-token"]'),
        writeFile(join(invalidFixturesDirectory, 'wrong-prefix.json'), '["--other-token"]')
      ]);
    });

    afterAll(async () => {
      await rm(invalidFixturesDirectory, { recursive: true, force: true });
    });

    it('accepts inline extension tokens in CSS and Sass', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            color: var(--product-inline-brand-color);
            background: $product-inline-brand-color;
            border-color: tokens.$product-inline-brand-color;
          }
        `,
        config: configExtensions
      });
      expect(warnings).toHaveLength(0);
    });

    it('accepts file-backed extension tokens in CSS and Sass', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            color: var(--product-file-brand-color);
            height: $product-file-header-height;
          }
        `,
        config: configExtensionsFile
      });
      expect(warnings).toHaveLength(0);
    });

    it('merges built-in, inline, and file-backed tokens', async () => {
      const combinedConfig = configWithOptions({
        extensions: {
          prefixes: ['--product-'],
          tokens: ['--product-inline-brand-color'],
          tokensFile: extensionTokensFixture
        }
      });
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            padding: var(--df-spacing-1);
            color: var(--product-inline-brand-color);
            height: var(--product-file-header-height);
          }
        `,
        config: combinedConfig
      });
      expect(warnings).toHaveLength(0);
    });

    it('rejects unknown tokens that match an extension prefix', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            color: var(--product-inline-brand-colour);
            height: $product-file-header-heigh;
          }
        `,
        config: configWithOptions({
          extensions: {
            prefixes: ['--product-'],
            tokens: ['--product-inline-brand-color'],
            tokensFile: extensionTokensFixture
          }
        })
      });
      expect(warnings).toHaveLength(2);
      expect(warnings.every(({ text }) => text.includes('is not a supported extension token'))).toBe(true);
    });

    it('continues to ignore variables outside configured prefixes', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            color: var(--other-unknown-token);
            height: $other-unknown-token;
          }
        `,
        config: configExtensions
      });
      expect(warnings).toHaveLength(0);
    });

    it('supports more than one extension prefix', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            color: var(--product-brand-color);
            height: $feature-header-height;
            width: var(--feature-unknown-width);
          }
        `,
        config: configWithOptions({
          extensions: {
            prefixes: ['--product-', '--feature-'],
            tokens: ['--product-brand-color', '--feature-header-height']
          }
        })
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('--feature-unknown-width');
    });

    it('keeps cssVarOnly precedence for extension Sass tokens', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            color: var(--product-inline-brand-color);
            background: $product-inline-brand-color;
            height: $product-file-header-height;
          }
        `,
        config: configWithOptions({
          cssVarOnly: true,
          extensions: {
            prefixes: ['--product-'],
            tokens: ['--product-inline-brand-color'],
            tokensFile: extensionTokensFixture
          }
        })
      });
      expect(warnings).toHaveLength(2);
      expect(warnings.every(({ text }) => text.includes('Sass variable'))).toBe(true);
    });

    it('skips extension Sass validation when checkSassVars is false', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            color: $product-unknown-token;
            background: var(--product-unknown-token);
          }
        `,
        config: configWithOptions({
          checkSassVars: false,
          extensions: {
            prefixes: ['--product-'],
            tokens: ['--product-inline-brand-color']
          }
        })
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('--product-unknown-token');
    });

    it('keeps ignore as a CSS-only validation bypass for extension prefixes', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: `
          a {
            color: var(--product-inline-brand-color);
            background: var(--product-legacy-unknown);
            border-color: $product-legacy-unknown;
          }
        `,
        config: configWithOptions({
          extensions: {
            prefixes: ['--product-'],
            tokens: ['--product-inline-brand-color']
          },
          ignore: ['--product-legacy-*']
        })
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('$product-legacy-unknown');
    });

    it.each([
      {
        name: 'prefixes is empty',
        extensions: { prefixes: [], tokens: ['--product-token'] }
      },
      {
        name: 'a prefix is not a CSS custom property prefix',
        extensions: { prefixes: ['product-'], tokens: ['--product-token'] }
      },
      {
        name: 'neither tokens nor tokensFile is provided',
        extensions: { prefixes: ['--product-'] }
      },
      {
        name: 'an inline token does not match a configured prefix',
        extensions: { prefixes: ['--product-'], tokens: ['--other-token'] }
      },
      {
        name: 'a prefix contains a wildcard',
        extensions: { prefixes: ['--product-*'], tokens: ['--product-token'] }
      },
      {
        name: 'an inline token contains a wildcard',
        extensions: { prefixes: ['--product-'], tokens: ['--product-*'] }
      },
      {
        name: 'tokensFile is empty',
        extensions: { prefixes: ['--product-'], tokens: ['--product-token'], tokensFile: '' }
      }
    ])('reports an invalid option when $name', async ({ extensions }) => {
      const {
        results: [{ invalidOptionWarnings }]
      } = await stylelint.lint({
        code: 'a { color: var(--product-token); }',
        config: configWithOptions({ extensions })
      });
      expect(invalidOptionWarnings).toHaveLength(1);
    });

    it('does not leak extension tokens into other configurations', async () => {
      await stylelint.lint({
        code: 'a { color: var(--product-inline-brand-color); }',
        config: configExtensions
      });

      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: 'a { color: var(--product-inline-brand-color); }',
        config: configWithOptions({
          extensions: {
            prefixes: ['--product-'],
            tokens: ['--product-other-token']
          }
        })
      });
      expect(warnings).toHaveLength(1);
    });

    it.each([
      {
        name: 'a missing file',
        fileName: 'missing.json',
        expectedMessage: 'cannot read extension tokens file'
      },
      {
        name: 'invalid JSON',
        fileName: 'invalid-json.json',
        expectedMessage: 'contains invalid JSON'
      },
      {
        name: 'a non-array JSON value',
        fileName: 'not-an-array.json',
        expectedMessage: 'must contain an array'
      },
      {
        name: 'a non-string entry',
        fileName: 'non-string-token.json',
        expectedMessage: 'entry 1'
      },
      {
        name: 'an invalid token name',
        fileName: 'invalid-token-name.json',
        expectedMessage: 'entry 0'
      },
      {
        name: 'a token outside configured prefixes',
        fileName: 'wrong-prefix.json',
        expectedMessage: 'does not match any configured extension prefix'
      }
    ])('fails clearly for $name', async ({ fileName, expectedMessage }) => {
      await expect(
        stylelint.lint({
          code: 'a { color: var(--product-unknown-token); }',
          config: configWithOptions({
            extensions: {
              prefixes: ['--product-'],
              tokensFile: join(invalidFixturesDirectory, fileName)
            }
          })
        })
      ).rejects.toThrow(expectedMessage);
    });

    it('reloads the extension tokens file on a later lint run', async () => {
      const filePath = join(invalidFixturesDirectory, 'changing-tokens.json');
      const changingFileConfig = configWithOptions({
        extensions: {
          prefixes: ['--product-'],
          tokensFile: filePath
        }
      });
      await writeFile(filePath, '["--product-first-token"]');

      const {
        results: [{ warnings: firstWarnings }]
      } = await stylelint.lint({
        code: 'a { color: var(--product-first-token); }',
        config: changingFileConfig
      });
      expect(firstWarnings).toHaveLength(0);

      await writeFile(filePath, '["--product-second-token"]');
      const {
        results: [{ warnings: secondWarnings }]
      } = await stylelint.lint({
        code: 'a { color: var(--product-first-token); }',
        config: changingFileConfig
      });
      expect(secondWarnings).toHaveLength(1);
    });

    it('retries a file after a failed load', async () => {
      const filePath = join(invalidFixturesDirectory, 'recovered-tokens.json');
      const recoveredFileConfig = configWithOptions({
        extensions: {
          prefixes: ['--product-'],
          tokensFile: filePath
        }
      });
      await writeFile(filePath, '{');
      await expect(
        stylelint.lint({
          code: 'a { color: var(--product-recovered-token); }',
          config: recoveredFileConfig
        })
      ).rejects.toThrow('contains invalid JSON');

      await writeFile(filePath, '["--product-recovered-token"]');
      const {
        results: [{ warnings }]
      } = await stylelint.lint({
        code: 'a { color: var(--product-recovered-token); }',
        config: recoveredFileConfig
      });
      expect(warnings).toHaveLength(0);
    });
  });

  describe('ignore option', () => {
    const configWithIgnore = {
      plugins: ['./dist/index.js'],
      rules: {
        '@design-factory/df-token-validation': [true, { ignore: ['--df-token', '--df-token-ignored-*'] }]
      }
    };

    it('ignores exact match from ignore list', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-token); }', config: configWithIgnore });
      expect(warnings).toHaveLength(0);
    });

    it('ignores wildcard match from ignore list', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-token-ignored-bla); }', config: configWithIgnore });
      expect(warnings).toHaveLength(0);
    });

    it('still rejects non-matching invalid tokens', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { color: var(--df-token-bla); }', config: configWithIgnore });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });

    it('does not affect valid tokens', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: var(--df-spacing-1); }', config: configWithIgnore });
      expect(warnings).toHaveLength(0);
    });
  });

  describe('checkSassVars option', () => {
    const configNoSassCheck = {
      plugins: ['./dist/index.js'],
      rules: {
        '@design-factory/df-token-validation': [true, { checkSassVars: false }]
      }
    };

    it('does not check Sass vars when checkSassVars is false', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: $df-nonexistent-token; }', config: configNoSassCheck });
      expect(warnings).toHaveLength(0);
    });

    it('does not check namespaced Sass vars when checkSassVars is false', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: tokens.$df-nonexistent-token; }', config: configNoSassCheck });
      expect(warnings).toHaveLength(0);
    });

    it('still checks CSS vars when checkSassVars is false', async () => {
      const {
        results: [{ warnings }]
      } = await stylelint.lint({ code: 'a { padding: var(--df-nonexistent); }', config: configNoSassCheck });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('is not a valid Design Factory token');
    });
  });
});
