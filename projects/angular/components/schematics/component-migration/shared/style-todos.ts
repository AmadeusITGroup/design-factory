import selectorParser from 'postcss-selector-parser';
import type { Root, Rule } from 'postcss';
import { parse } from 'postcss-scss';
import { ComponentMigrationStyleContext, ComponentMigrationStyleResult } from './types';

interface LegacyStyleSelectors {
  componentId: string;
  classes: ReadonlySet<string>;
  classPrefixes?: ReadonlySet<string>;
  attributes?: ReadonlySet<string>;
  elements?: ReadonlySet<string>;
}

interface StyleEdit {
  start: number;
  text: string;
}

function getLegacySelectorParts(selector: string, legacy: LegacyStyleSelectors): string[] {
  const parts = new Set<string>();
  const classPrefixes = [...(legacy.classPrefixes ?? [])];

  selectorParser((selectors) => {
    selectors.walkClasses((className) => {
      if (legacy.classes.has(className.value) || classPrefixes.some((prefix) => className.value.startsWith(prefix))) {
        parts.add(`.${className.value}`);
      }
    });
    selectors.walkAttributes((attribute) => {
      if (legacy.attributes?.has(attribute.attribute.toLowerCase())) {
        parts.add(`[${attribute.attribute}]`);
      }
    });
    selectors.walkTags((element) => {
      if (legacy.elements?.has(element.value.toLowerCase())) {
        parts.add(element.value);
      }
    });
  }).processSync(selector);

  return [...parts];
}

function normalizeHtmlNames(names?: ReadonlySet<string>): ReadonlySet<string> | undefined {
  return names && new Set([...names].map((name) => name.toLowerCase()));
}

function hasStyleTodo(rule: Rule, todoCode: string): boolean {
  let previous = rule.prev();
  while (previous?.type === 'comment') {
    if (previous.text.includes(todoCode)) {
      return true;
    }
    previous = previous.prev();
  }
  return false;
}

function createStyleTodoEdit(
  content: string,
  offset: number,
  selectorParts: string[],
  inline: boolean,
  componentId: string,
  todoCode: string
): StyleEdit {
  const references = selectorParts.join(', ');
  const comment = `/* ${todoCode}: [human] Legacy ${componentId} selector uses ${references}. Review the style mapping in .df-migration/${componentId}/guide.md. */`;

  if (inline) {
    return { start: offset, text: `${comment} ` };
  }

  const lineStart = content.lastIndexOf('\n', offset - 1) + 1;
  const indentation = content.slice(lineStart, offset);
  if (/^\s*$/.test(indentation)) {
    return { start: lineStart, text: `${indentation}${comment}\n` };
  }

  return { start: offset, text: `${comment} ` };
}

function applyStyleEdits(content: string, edits: StyleEdit[]): string {
  return edits
    .sort((a, b) => b.start - a.start)
    .reduce((result, edit) => result.slice(0, edit.start) + edit.text + result.slice(edit.start), content);
}

export function migrateLegacyStyleSelectors(
  context: ComponentMigrationStyleContext,
  legacy: LegacyStyleSelectors
): ComponentMigrationStyleResult {
  let root: Root;
  try {
    root = parse(context.content, { from: context.filePath });
  } catch {
    return { content: context.content, changes: 0 };
  }

  const todoCode = `TODO(df-migration ${legacy.componentId}.style)`;
  const normalizedLegacy = {
    ...legacy,
    attributes: normalizeHtmlNames(legacy.attributes),
    elements: normalizeHtmlNames(legacy.elements)
  };
  const edits: StyleEdit[] = [];
  root.walkRules((rule) => {
    if (hasStyleTodo(rule, todoCode)) {
      return;
    }

    let selectorParts: string[];
    try {
      selectorParts = getLegacySelectorParts(rule.selector, normalizedLegacy);
    } catch {
      return;
    }
    if (selectorParts.length === 0 || rule.source?.start?.offset === undefined) {
      return;
    }

    edits.push(
      createStyleTodoEdit(
        context.content,
        rule.source.start.offset,
        selectorParts,
        context.inline,
        legacy.componentId,
        todoCode
      )
    );
  });

  return {
    content: applyStyleEdits(context.content, edits),
    changes: edits.length
  };
}
