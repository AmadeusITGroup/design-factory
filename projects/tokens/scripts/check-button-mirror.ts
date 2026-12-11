import fs from 'node:fs';
import path from 'node:path';

const tokensDirectory = path.join(import.meta.dirname, '../figma');
const themes = ['light', 'dark'];
const buttonAppearances = ['solid', 'outline', 'text'];
const buttonVariants = ['primary', 'danger', 'neutral', 'disabled'];

interface TokenLeaf {
  $value: string;
}

interface TokenMap {
  [key: string]: TokenNode;
}

type TokenNode = TokenLeaf | TokenMap;

function readJson(fileName: string) {
  return JSON.parse(fs.readFileSync(path.join(tokensDirectory, fileName), 'utf8'));
}

function mergeTokens(...sources: TokenMap[]) {
  const result: TokenMap = {};

  for (const source of sources) {
    mergeInto(result, source);
  }

  return result;
}

function mergeInto(target: TokenMap, source: TokenMap) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object' && !('$value' in value)) {
      target[key] ??= {};
      mergeInto(target[key] as TokenMap, value);
    } else {
      target[key] = value;
    }
  }
}

function createResolver(theme: string) {
  const tokens = mergeTokens(
    readJson('t0.json'),
    readJson('t1.json'),
    readJson(`t2-${theme}.json`),
    readJson('t3.json')
  );
  const resolved = new Map<string, string>();

  function resolve(tokenPath: string): string {
    let value = resolved.get(tokenPath);

    if (!value) {
      let token: TokenNode | undefined = tokens;
      for (const part of tokenPath.split('.')) {
        token = (token as TokenMap | undefined)?.[part];
      }

      if (!token || typeof token.$value !== 'string') {
        throw new Error(`Token reference not found: ${tokenPath}`);
      }

      const reference = /^\{(.+)\}$/.exec(token.$value);
      value = reference ? resolve(reference[1]) : token.$value;
      resolved.set(tokenPath, value);
    }
    return value;
  }

  return resolve;
}

function leafPaths(value: Record<string, any>, prefix: string[] = []): string[] {
  if ('$value' in value) {
    return [prefix.join('.')];
  }

  return Object.entries(value).flatMap(([key, child]) => leafPaths(child, [...prefix, key]));
}

const buttons = readJson('t3.json').df.button;
const resolvers = Object.fromEntries(themes.map((mode) => [mode, createResolver(mode)]));
const errors = [];

for (const theme of themes) {
  const otherTheme = theme === 'light' ? 'dark' : 'light';

  for (const style of buttonAppearances) {
    const mirror = buttons[style].mirror.color;
    const normal = buttons[style].basic.color;

    for (const group of buttonVariants) {
      const mirrorLeafPaths = new Set([...leafPaths(mirror[group])]);
      const normalLeafPaths = new Set([...leafPaths(normal[group])]);
      const allLeafPaths = new Set([...mirrorLeafPaths, ...normalLeafPaths]);

      for (const property of allLeafPaths) {
        const mirrorPath = `df.button.${style}.mirror.color.${group}.${property}`;
        const normalPath = `df.button.${style}.basic.color.${group}.${property}`;

        if (!mirrorLeafPaths.has(property)) {
          errors.push(
            `Missing property:\n    not found in theme ${theme}: ${mirrorPath}\n    should match in theme ${otherTheme}: ${normalPath}`
          );
          continue;
        }
        if (!normalLeafPaths.has(property)) {
          errors.push(
            `Missing property:\n    not found in theme ${otherTheme}: ${normalPath}\n    should match in theme ${theme}: ${mirrorPath}`
          );
          continue;
        }

        const mirrorValue = resolvers[theme](mirrorPath);
        const normalValue = resolvers[otherTheme](normalPath);

        if (mirrorValue !== normalValue) {
          errors.push(
            `Value mismatch:\n    ${mirrorValue} in theme ${theme} ${mirrorPath}\n    ${normalValue} in theme ${otherTheme} ${normalPath}`
          );
        }
      }
    }
  }
}

if (errors.length > 0) {
  process.exitCode = 1;
  console.error(`Button mirror token check failed with ${errors.length} mismatch(es):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
} else {
  console.log('Button mirror token check passed for light and dark modes.');
}
