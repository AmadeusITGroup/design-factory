import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import stylelint from 'stylelint';
import bootstrapCssVars from './bootstrap-css-vars.gen';
import { tokens, themeTokens } from './tokens.gen';

const {
  createPlugin,
  utils: { report, ruleMessages, validateOptions }
} = stylelint;

export const ruleName = '@design-factory/df-token-validation';

export const messages = ruleMessages(ruleName, {
  invalidDfToken: (token: string) => `"${token}" is not a valid Design Factory token`,
  invalidExtensionToken: (token: string) => `"${token}" is not a supported extension token`,
  sassVarForbidden: (token: string) =>
    `Sass variable "$${token}" is not allowed. Use the CSS variable "var(--${token})" instead`
});

export const meta: stylelint.RuleMeta = {
  // TODO set github URL when repo is public
  url: ''
};

const validTokens = new Set<string>(tokens.map((token) => token.replace(/^--/, '')));
const t1Tokens = new Set<string>(themeTokens.map((token) => token.replace(/^--/, '')));
const bootstrapCssVarSet = new Set<string>(bootstrapCssVars);
const extensionTokensFileLoads = new Map<string, Promise<readonly string[]>>();

export interface TokenExtensionsOptions {
  prefixes: string[];
  tokens?: string[];
  tokensFile?: string;
}

export interface RuleOptions {
  cssVarOnly?: boolean;
  checkSassVars?: boolean;
  extensions?: TokenExtensionsOptions;
  ignoreBootstrapCssVars?: boolean;
  ignoreT1ThemeTokens?: boolean;
  ignore?: string[];
}

const cssVarRegex = /var\(\s*--([^,)]+)/g;
const sassVarRegex = /(?:^|[^-\w])(?:[\w-]+\.)?\$([a-zA-Z][\w-]*)/g;
const cssCustomPropertyNameRegex = /^--[a-zA-Z][a-zA-Z0-9_-]*$/;

function isCssCustomPropertyName(value: unknown): value is string {
  return typeof value === 'string' && cssCustomPropertyNameRegex.test(value);
}

function matchesPrefix(token: string, prefixes: readonly string[]): boolean {
  return prefixes.some((prefix) => token.startsWith(prefix));
}

function isValidTokenExtensionsOptions(value: unknown): boolean {
  const { prefixes, tokens = [], tokensFile } = value as TokenExtensionsOptions;
  return (
    prefixes.length > 0 &&
    prefixes.every(isCssCustomPropertyName) &&
    tokens.every(isCssCustomPropertyName) &&
    tokens.every((token) => matchesPrefix(token, prefixes)) &&
    (tokensFile === undefined || tokensFile.trim().length > 0) &&
    (tokens.length > 0 || Boolean(tokensFile))
  );
}

function normalizeTokenNames(tokensToNormalize: readonly string[]): ReadonlySet<string> {
  return new Set(tokensToNormalize.map((token) => token.slice(2)));
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function readExtensionTokensFile(resolvedPath: string): Promise<readonly string[]> {
  let content: string;
  try {
    content = await readFile(resolvedPath, 'utf8');
  } catch (error) {
    throw new Error(`${ruleName}: cannot read extension tokens file "${resolvedPath}": ${errorMessage(error)}`, {
      cause: error
    });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch (error) {
    throw new Error(
      `${ruleName}: extension tokens file "${resolvedPath}" contains invalid JSON: ${errorMessage(error)}`,
      { cause: error }
    );
  }

  if (!Array.isArray(parsed)) {
    throw new Error(
      `${ruleName}: extension tokens file "${resolvedPath}" must contain an array of exact CSS custom property names`
    );
  }

  const invalidIndex = parsed.findIndex((token) => !isCssCustomPropertyName(token));
  if (invalidIndex >= 0) {
    throw new Error(
      `${ruleName}: entry ${invalidIndex} in extension tokens file "${resolvedPath}" must be an exact CSS custom property name beginning with "--"; received ${JSON.stringify(parsed[invalidIndex])}`
    );
  }

  return parsed;
}

function loadExtensionTokensFile(resolvedPath: string): Promise<readonly string[]> {
  const currentLoad = extensionTokensFileLoads.get(resolvedPath);
  if (currentLoad) {
    return currentLoad;
  }

  const load = readExtensionTokensFile(resolvedPath);
  extensionTokensFileLoads.set(resolvedPath, load);
  void load.then(
    () => extensionTokensFileLoads.delete(resolvedPath),
    () => extensionTokensFileLoads.delete(resolvedPath)
  );
  return load;
}

async function loadTokenExtensions(options: TokenExtensionsOptions): Promise<{
  prefixes: readonly string[];
  tokens: ReadonlySet<string>;
}> {
  const extensionTokens = [...(options.tokens ?? [])];
  if (options.tokensFile) {
    const resolvedPath = resolve(process.cwd(), options.tokensFile);
    const fileTokens = await loadExtensionTokensFile(resolvedPath);
    const invalidIndex = fileTokens.findIndex((token) => !matchesPrefix(token, options.prefixes));
    if (invalidIndex >= 0) {
      throw new Error(
        `${ruleName}: entry ${invalidIndex} in extension tokens file "${resolvedPath}" does not match any configured extension prefix; received "${fileTokens[invalidIndex]}"`
      );
    }
    extensionTokens.push(...fileTokens);
  }

  return {
    prefixes: options.prefixes.map((prefix) => prefix.slice(2)),
    tokens: normalizeTokenNames(extensionTokens)
  };
}

function isTokenInScope(token: string, extensionPrefixes: readonly string[]): boolean {
  return token.startsWith('df-') || extensionPrefixes.some((prefix) => token.startsWith(prefix));
}

function isValidToken(token: string, extensionTokens: ReadonlySet<string>): boolean {
  return validTokens.has(token) || extensionTokens.has(token);
}

function invalidTokenMessage(token: string, tokenName: string): string {
  return tokenName.startsWith('df-') ? messages.invalidDfToken(token) : messages.invalidExtensionToken(token);
}

function wildcardToRegex(pattern: string): RegExp {
  const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  return new RegExp(`^${escaped}$`);
}

function isIgnored(token: string, ignorePatterns: RegExp[]): boolean {
  return ignorePatterns.some((re) => re.test(token));
}

function extractCssVars(value: string): string[] {
  const results: string[] = [];
  for (const match of value.matchAll(cssVarRegex)) {
    const varName = match[1].trim();
    if (!varName.includes('#{')) {
      results.push(varName);
    }
  }
  return results;
}

function isIgnoredCssVar(token: string, ignorePatterns: RegExp[], ignoreBootstrapCssVars: boolean): boolean {
  return isIgnored(token, ignorePatterns) || (ignoreBootstrapCssVars && bootstrapCssVarSet.has(token));
}

function isT1Token(token: string): boolean {
  return t1Tokens.has(token);
}

function extractSassVars(value: string): string[] {
  const results: string[] = [];
  for (const match of value.matchAll(sassVarRegex)) {
    results.push(match[1]);
  }
  return results;
}

const ruleFunction: stylelint.Rule<true, RuleOptions> = (primary, secondaryOptions) => {
  return async (root, result) => {
    const validOptions = validateOptions(
      result,
      ruleName,
      {
        actual: primary,
        possible: [true]
      },
      {
        actual: secondaryOptions,
        possible: {
          cssVarOnly: [true, false],
          checkSassVars: [true, false],
          extensions: [() => true],
          ignoreBootstrapCssVars: [true, false],
          ignoreT1ThemeTokens: [true, false],
          ignore: [(value: unknown) => typeof value === 'string']
        },
        optional: true
      },
      {
        actual: secondaryOptions?.extensions,
        possible: isValidTokenExtensionsOptions,
        optional: true
      }
    );

    if (!validOptions) {
      return;
    }

    const cssVarOnly = secondaryOptions?.cssVarOnly ?? false;
    const checkSassVars = secondaryOptions?.checkSassVars ?? true;
    const ignoreBootstrapCssVars = secondaryOptions?.ignoreBootstrapCssVars ?? false;
    const ignoreT1ThemeTokens = secondaryOptions?.ignoreT1ThemeTokens ?? false;
    const ignorePatterns = (secondaryOptions?.ignore ?? []).map(wildcardToRegex);
    const extensions = secondaryOptions?.extensions
      ? await loadTokenExtensions(secondaryOptions.extensions)
      : { prefixes: [], tokens: new Set<string>() };

    root.walkDecls((decl) => {
      const value = decl.value;

      const cssVars = extractCssVars(value);
      for (const varName of cssVars) {
        if (!isTokenInScope(varName, extensions.prefixes)) {
          continue;
        }
        const token = `--${varName}`;
        if (
          !isValidToken(varName, extensions.tokens) &&
          !(ignoreT1ThemeTokens && isT1Token(varName)) &&
          !isIgnoredCssVar(token, ignorePatterns, ignoreBootstrapCssVars)
        ) {
          report({
            message: invalidTokenMessage(token, varName),
            node: decl,
            result,
            ruleName
          });
        }
      }

      if (!checkSassVars) return;
      const sassVars = extractSassVars(value);
      for (const varName of sassVars) {
        if (!isTokenInScope(varName, extensions.prefixes)) {
          continue;
        }
        if (ignoreT1ThemeTokens && isT1Token(varName)) {
          continue;
        } else if (cssVarOnly) {
          report({
            message: messages.sassVarForbidden(varName),
            node: decl,
            result,
            ruleName
          });
        } else if (!isValidToken(varName, extensions.tokens)) {
          report({
            message: invalidTokenMessage(`$${varName}`, varName),
            node: decl,
            result,
            ruleName
          });
        }
      }
    });
  };
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
ruleFunction.meta = meta;

export default createPlugin(ruleName, ruleFunction);
