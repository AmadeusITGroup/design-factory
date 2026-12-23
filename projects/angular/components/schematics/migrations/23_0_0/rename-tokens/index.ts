import type { DirEntry, Rule } from '@angular-devkit/schematics';

const RENAMED_TOKENS: Record<string, string> = {
  'df-color-backdrop-background': 'df-color-backdrop-main-background'
};

const EXTENSIONS = ['.css', '.scss', '.sass', '.less', '.html', '.ts'];
const IGNORED_DIRECTORIES = new Set(['node_modules', 'dist', '.angular', '.git']);

// Matches `--name` (CSS) and `$name` (SCSS) as whole names, not as part of a longer name.
const TOKEN_PATTERN = new RegExp(`(?<![\\w-])(--|\\$)(${Object.keys(RENAMED_TOKENS).join('|')})(?![\\w-])`, 'g');

function* findFiles(dir: DirEntry): Generator<string> {
  for (const file of dir.subfiles) {
    if (EXTENSIONS.some((extension) => file.endsWith(extension))) {
      yield `${dir.path}/${file}`.replace(/^\/\//, '/');
    }
  }
  for (const subdir of dir.subdirs) {
    if (!IGNORED_DIRECTORIES.has(subdir)) {
      yield* findFiles(dir.dir(subdir));
    }
  }
}

export default function renameTokens(): Rule {
  return (tree, context) => {
    let changedFiles = 0;
    for (const path of findFiles(tree.root)) {
      const content = tree.readText(path);
      const renames = new Map<string, number>();
      const updated = content.replace(TOKEN_PATTERN, (match, prefix: string, name: string) => {
        const rename = `${match} -> ${prefix}${RENAMED_TOKENS[name]}`;
        renames.set(rename, (renames.get(rename) ?? 0) + 1);
        return prefix + RENAMED_TOKENS[name];
      });
      if (updated !== content) {
        tree.overwrite(path, updated);
        changedFiles++;
        for (const [rename, count] of renames) {
          context.logger.info(`${path}: ${rename} (${count})`);
        }
      }
    }
    if (changedFiles > 0) {
      context.logger.info(`Renamed removed Design Factory tokens in ${changedFiles} files.`);
    }
  };
}
