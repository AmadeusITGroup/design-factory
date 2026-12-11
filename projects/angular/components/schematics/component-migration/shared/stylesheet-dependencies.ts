import { Tree } from '@angular-devkit/schematics';
import { posix } from 'path';
import { parse } from 'postcss-scss';

const QUOTED_SPECIFIER = /(['"])([^'"]+)\1/g;
const URL_SPECIFIER = /url\(\s*(?:(['"])(.*?)\1|([^\s)]+))\s*\)/gi;

function getAtRuleSpecifiers(name: string, params: string): string[] {
  const specifiers = new Set<string>();

  QUOTED_SPECIFIER.lastIndex = 0;
  for (const match of params.matchAll(QUOTED_SPECIFIER)) {
    specifiers.add(match[2]);
    if (name !== 'import') {
      break;
    }
  }

  if (name === 'import') {
    URL_SPECIFIER.lastIndex = 0;
    for (const match of params.matchAll(URL_SPECIFIER)) {
      specifiers.add(match[2] ?? match[3]);
    }
  }

  return [...specifiers];
}

function getImportSpecifiers(content: string, filePath: string): string[] {
  try {
    const root = parse(content, { from: filePath });
    const specifiers: string[] = [];

    root.walkAtRules((atRule) => {
      const name = atRule.name.toLowerCase();
      if (name === 'use' || name === 'forward' || name === 'import') {
        specifiers.push(...getAtRuleSpecifiers(name, atRule.params));
      }
    });

    return specifiers;
  } catch {
    return [];
  }
}

function getUnresolvedPaths(importingFilePath: string, specifier: string, includePaths: Iterable<string>): string[] {
  const localSpecifier = specifier.split(/[?#]/, 1)[0].replaceAll('\\', '/');
  if (
    !localSpecifier ||
    localSpecifier.includes('#{') ||
    localSpecifier.startsWith('/') ||
    localSpecifier.startsWith('~') ||
    /^[a-z][a-z\d+.-]*:/i.test(localSpecifier)
  ) {
    return [];
  }

  const roots = localSpecifier.startsWith('.')
    ? [posix.dirname(importingFilePath)]
    : [posix.dirname(importingFilePath), ...includePaths];

  return [...new Set(roots.map((root) => posix.normalize(posix.join(root, localSpecifier))))].filter(
    (unresolvedPath) => unresolvedPath !== '..' && !unresolvedPath.startsWith('../')
  );
}

function getFileCandidates(unresolvedPath: string): string[] {
  const extension = posix.extname(unresolvedPath).toLowerCase();
  if (extension && extension !== '.css' && extension !== '.scss') {
    return [];
  }

  const directory = posix.dirname(unresolvedPath);
  const basename = posix.basename(unresolvedPath, extension);
  if (extension) {
    return [unresolvedPath, posix.join(directory, `_${basename}${extension}`)];
  }

  return [
    `${unresolvedPath}.scss`,
    posix.join(directory, `_${basename}.scss`),
    `${unresolvedPath}.css`,
    posix.join(directory, `_${basename}.css`),
    posix.join(unresolvedPath, '_index.scss'),
    posix.join(unresolvedPath, 'index.scss'),
    posix.join(unresolvedPath, '_index.css'),
    posix.join(unresolvedPath, 'index.css')
  ];
}

function isScannableStylesheet(filePath: string): boolean {
  return (
    /\.(?:css|scss)$/i.test(filePath) &&
    !/\.min\.css$/i.test(filePath) &&
    !filePath.startsWith('node_modules/') &&
    !filePath.includes('/node_modules/')
  );
}

/** Resolves workspace-local CSS and SCSS imports without loading package or remote stylesheets. */
export function resolveLocalStylesheetImports(
  tree: Tree,
  importingFilePath: string,
  content: string,
  includePaths: Iterable<string> = []
): string[] {
  const imports = new Set<string>();

  for (const specifier of getImportSpecifiers(content, importingFilePath)) {
    const resolvedPath = getUnresolvedPaths(importingFilePath, specifier, includePaths)
      .flatMap(getFileCandidates)
      .find((candidatePath) => isScannableStylesheet(candidatePath) && tree.exists(candidatePath));
    if (resolvedPath) {
      imports.add(resolvedPath);
    }
  }

  return [...imports];
}

export function isScannableStylesheetPath(filePath: string): boolean {
  return isScannableStylesheet(filePath);
}
