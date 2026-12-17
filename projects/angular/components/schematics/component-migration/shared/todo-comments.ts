import { ParseSourceSpan, TmplAstElement } from '@angular/compiler';
import * as ts from 'typescript';
import { TemplateEdit } from './template-edits';

export interface MigrationTodo {
  code: string;
  message: string;
  marker?: 'human';
}

function getLineStart(content: string, offset: number): number {
  return content.lastIndexOf('\n', offset - 1) + 1;
}

function getLineIndent(content: string, lineStart: number, offset: number): string {
  const prefix = content.slice(lineStart, offset);
  return /^\s*$/.test(prefix) ? prefix : '';
}

export function getTemplateElementIndent(element: TmplAstElement): string {
  const content = element.sourceSpan.start.file.content;
  const offset = element.sourceSpan.start.offset;
  if (offset === 0) {
    return '    ';
  }
  return getLineIndent(content, getLineStart(content, offset), offset);
}

function hasNearbyTodo(content: string, offset: number, code: string): boolean {
  return getLeadingTodoBlock(content, offset).includes(`TODO(df-migration ${code})`);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasSourceHeaderTodo(sourceFile: ts.SourceFile, code: string): boolean {
  const firstNonImportStatement = sourceFile.statements.find((statement) => !ts.isImportDeclaration(statement));
  const headerEnd = firstNonImportStatement?.getFullStart() ?? sourceFile.text.length;
  return sourceFile.text.slice(0, headerEnd).includes(`TODO(df-migration ${code})`);
}

function isSourceHeaderTodoTarget(sourceFile: ts.SourceFile, node: ts.Node): boolean {
  return node === sourceFile || ts.isImportDeclaration(node);
}

function getLeadingTodoBlock(content: string, offset: number): string {
  const lines = content.slice(0, offset).split('\n');
  const block: string[] = [];

  for (let index = lines.length - 1; index >= 0; index--) {
    const line = lines[index];
    if (/^\s*$/.test(line)) {
      continue;
    }

    if (/^\s*(?:<!--\s*)?TODO\(df-migration [^)]+\):/.test(line)) {
      block.unshift(line);
      continue;
    }

    if (/^\s*\/\/\s*TODO\(df-migration [^)]+\):/.test(line)) {
      block.unshift(line);
      continue;
    }

    break;
  }

  return block.join('\n');
}

export function editTemplateTodos(
  element: { sourceSpan: ParseSourceSpan },
  todos: MigrationTodo[],
  edits: TemplateEdit[]
) {
  const content = element.sourceSpan.start.file.content;
  const offset = element.sourceSpan.start.offset;
  const lineStart = getLineStart(content, offset);
  const lineIndentation = getLineIndent(content, lineStart, offset);
  const newTodos = todos.filter((todo) => !hasNearbyTodo(content, offset, todo.code));

  if (newTodos.length === 0) {
    return;
  }

  const isTemplateStart = lineStart === 0 && offset === 0;
  const insertAtLineStart = isTemplateStart || lineIndentation !== '' || lineStart === offset;
  const inlinePrefix = content.slice(lineStart, offset);
  const inlineIndentation = inlinePrefix.match(/^(\s*)>\s*$/)?.[1] ?? '';
  const indentation = insertAtLineStart ? lineIndentation : inlineIndentation;
  edits.push({
    start: insertAtLineStart ? lineStart : offset,
    end: insertAtLineStart ? lineStart : offset,
    text:
      (insertAtLineStart ? '' : '\n') +
      newTodos
        .map(
          (todo) =>
            `${isTemplateStart ? '' : indentation}<!-- TODO(df-migration ${todo.code}): ${formatTodoMessage(todo)} -->\n`
        )
        .join('') +
      (isTemplateStart ? '    ' : insertAtLineStart ? '' : indentation)
  });
}

export function removeTemplateTodo(element: TmplAstElement, code: string): TemplateEdit | null {
  const content = element.sourceSpan.start.file.content;
  const offset = element.sourceSpan.start.offset;
  if (!hasNearbyTodo(content, offset, code)) {
    return null;
  }

  const prefix = content.slice(0, offset);
  const todoPattern = new RegExp(
    `^[\\t ]*<!--\\s*TODO\\(df-migration ${escapeRegExp(code)}\\):[^\\r\\n]*-->[\\t ]*(?:\\r?\\n|$)`,
    'gm'
  );
  let match = todoPattern.exec(prefix);
  let lastMatch: RegExpExecArray | null = null;
  while (match) {
    lastMatch = match;
    match = todoPattern.exec(prefix);
  }

  return lastMatch ? { start: lastMatch.index, end: lastMatch.index + lastMatch[0].length, text: '' } : null;
}

function formatTodoMessage(todo: MigrationTodo): string {
  return `${todo.marker ? `[${todo.marker}] ` : ''}${todo.message}`;
}

export function editSourceTodo(sourceFile: ts.SourceFile, node: ts.Node, todo: MigrationTodo): TemplateEdit | null {
  const content = sourceFile.text;
  const offset = node.getStart(sourceFile);
  const lineStart = getLineStart(content, offset);

  if (isSourceHeaderTodoTarget(sourceFile, node) && hasSourceHeaderTodo(sourceFile, todo.code)) {
    return null;
  }

  if (hasNearbyTodo(content, offset, todo.code)) {
    return null;
  }

  return {
    start: lineStart,
    end: lineStart,
    text: `${getLineIndent(content, lineStart, offset)}// TODO(df-migration ${todo.code}): ${formatTodoMessage(todo)}\n`
  };
}
