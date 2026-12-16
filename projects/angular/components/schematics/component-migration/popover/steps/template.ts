import {
  AST,
  ASTWithSource,
  Call,
  CombinedRecursiveAstVisitor,
  ImplicitReceiver,
  Interpolation,
  KeyedRead,
  LiteralArray,
  LiteralPrimitive,
  ParenthesizedExpression,
  PropertyRead,
  RecursiveAstVisitor,
  SafeCall,
  SafeKeyedRead,
  SafePropertyRead,
  TmplAstElement,
  TmplAstForLoopBlock,
  TmplAstIfBlock,
  TmplAstIfBlockBranch,
  TmplAstLetDeclaration,
  TmplAstNode,
  TmplAstTemplate,
  ThisReceiver
} from '@angular/compiler';
import * as ts from 'typescript';
import { getQueryName, isLegacyPopoverQuery } from './popover-query';
import { mapStaticPlacement } from '../../shared/static-placement';
import {
  findTemplateAttribute,
  getStartTagAttribute,
  isBoundTemplateAttribute,
  removeStartTagAttribute,
  removeTemplateAttribute,
  renameStartTagAttribute,
  renameTemplateAttribute,
  setTemplateAttributeValue,
  TemplateAttribute
} from '../../shared/template-attributes';
import { applyTemplateEdits, findTextAttribute, TemplateEdit, visitTemplateNodes } from '../../shared/template-edits';
import { getRawSourceText } from '../../shared/legacy-item-attributes';
import {
  classifyStaticTemplateContent,
  classifyTemplateExpression,
  isHTMLElementExpression,
  isUnknownTemplateExpression,
  TemplateExpressionType,
  unwrapAst
} from '../../shared/template-expression-types';
import {
  encloses,
  getEnclosingTemplateViewScope,
  isTemplatePositionInScope,
  ParsedTemplate,
  parseScopedTemplate
} from '../../shared/template-scopes';
import { getTemplateElementIndent, editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { createTemplateMigrationResult } from '../../shared/template-result';
import { unparse } from '../../shared/unparser';
import { ComponentMigrationTemplateContext, ComponentMigrationTemplateResult } from '../../shared/types';

interface TemplateReferenceResult {
  name: string;
  content: string;
  remove: TemplateEdit | null;
  useOutlet: boolean;
  inlineFirstLine: boolean;
}

interface TemplateReferenceMatch {
  name: string;
  node: TmplAstTemplate;
}

const POPOVER_REVIEW: MigrationTodo = {
  code: 'popover.review',
  message: 'This popover was migrated automatically. Verify behavior and visual appearance.'
};

const TOOLTIP_REVIEW: MigrationTodo = {
  code: 'popover.review',
  message:
    'This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press.'
};

const UNDECIDED_POPOVER_CONTENT: MigrationTodo = {
  code: 'popover.undecided-content',
  message:
    'Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration.'
};

const TODO_MESSAGES: Record<string, MigrationTodo> = {
  'popover.review': POPOVER_REVIEW,
  'popover.open-context': {
    code: 'popover.open-context',
    message: 'DfPopover.open() does not accept a context argument. Migrate this call and its template manually.'
  },
  'popover.undecided-content': {
    code: 'popover.undecided-content',
    message:
      'Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the dfTooltip or dfPopover branch that matches its real type.'
  },
  'popover.hover-trigger': {
    code: 'popover.hover-trigger',
    marker: 'human',
    message:
      'This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually.'
  },
  'popover.custom-trigger': {
    code: 'popover.custom-trigger',
    marker: 'human',
    message:
      'This popover used custom triggers and now opens on click (dfPopover only supports click). Verify and adjust the interaction manually.'
  },
  'popover.dynamic-triggers': {
    code: 'popover.dynamic-triggers',
    message: 'Dynamic triggers were removed. Verify the replacement interaction.'
  },
  'popover.custom-class': {
    code: 'popover.custom-class',
    marker: 'human',
    message: 'Unsupported popoverClass values were removed. Review the removed classes listed here.'
  },
  'popover.container': {
    code: 'popover.container',
    message: 'Only container="body" is supported; the other legacy container value was removed.'
  },
  'popover.dynamic-placement': {
    code: 'popover.dynamic-placement',
    message: 'Dynamic placement was migrated. Verify that it returns a supported placement.'
  },
  'popover.auto-close': {
    code: 'popover.auto-close',
    marker: 'human',
    message: 'Legacy autoClose behavior was removed. Verify inside-click behavior manually.'
  },
  'popover.open-close-delay': {
    code: 'popover.open-close-delay',
    marker: 'human',
    message: 'openDelay / closeDelay are not supported by DfPopover or DfTooltip and were removed.'
  },
  'popover.context': {
    code: 'popover.context',
    message: 'Popover context cannot be supplied at open time. Review the generated template outlet context.'
  },
  'popover.positioning': {
    code: 'popover.positioning',
    message: 'Legacy popperOptions was removed. Review custom positioning.'
  },
  'popover.position-target': {
    code: 'popover.position-target',
    marker: 'human',
    message:
      'Legacy positionTarget was removed. DfPopover requires an HTMLElement reference and DfTooltip does not support a separate target.'
  },
  'popover.template-outlet': {
    code: 'popover.template-outlet',
    message: 'The template was preserved with ngTemplateOutlet because moving it could change its scope.'
  }
};

function getPopoverClassDetails(value: string | null): { size: 'sm' | 'lg' | null; removedCustomClasses: string[] } {
  if (value === null) {
    return { size: null, removedCustomClasses: ['[dynamic]'] };
  }
  const classes = value.split(/\s+/).filter(Boolean);
  const sizeClass = classes.find((name) => name === 'popover-sm' || name === 'popover-lg');
  return {
    size: sizeClass === 'popover-sm' ? 'sm' : sizeClass === 'popover-lg' ? 'lg' : null,
    removedCustomClasses: classes.filter((name) => name !== 'popover-sm' && name !== 'popover-lg')
  };
}

function getTodoEntries(
  todoCodes: Set<string>,
  reviewTodo: MigrationTodo,
  removedCustomClasses: string[],
  undecidedTodo: MigrationTodo = TODO_MESSAGES['popover.undecided-content']
): MigrationTodo[] {
  return [...todoCodes].map((code) => {
    if (code === 'popover.review') {
      return reviewTodo;
    }
    if (code === 'popover.undecided-content') {
      return undecidedTodo;
    }
    if (code === 'popover.custom-class' && removedCustomClasses.length) {
      return {
        ...TODO_MESSAGES[code],
        message: `${TODO_MESSAGES[code].message} Removed: ${removedCustomClasses.join(', ')}.`
      };
    }
    return TODO_MESSAGES[code];
  });
}

function getPopoverAttribute(element: TmplAstElement): TemplateAttribute | undefined {
  return findTemplateAttribute(element, 'ngbPopover');
}

function hasSimpleManualClick(element: TmplAstElement, triggerValue: string | null): boolean {
  if (triggerValue?.trim() !== 'manual' || element.outputs.length !== 1) {
    return false;
  }
  const reference = element.references.find((item) => item.value === 'ngbPopover');
  const [output] = element.outputs;
  const handler = unwrapAst(output.handler);
  if (!reference || output.name !== 'click' || !(handler instanceof Call) || handler.args.length > 0) {
    return false;
  }
  const method = handler.receiver;
  const receiver = method instanceof PropertyRead ? method.receiver : null;
  return (
    method instanceof PropertyRead &&
    (method.name === 'open' || method.name === 'toggle') &&
    receiver instanceof PropertyRead &&
    receiver.name === reference.name &&
    receiver.receiver instanceof ImplicitReceiver
  );
}

function getAttribute(element: TmplAstElement, name: string): TemplateAttribute | undefined {
  return findTemplateAttribute(element, name);
}

function getBoundExpression(attribute: TemplateAttribute | undefined): string | null {
  if (!attribute || !isBoundTemplateAttribute(attribute)) {
    return null;
  }
  if (getSingleExpressionInterpolation(attribute)) {
    return getInterpolationExpressionSource(attribute);
  }
  const sourceValue = attribute.valueSpan ? getAttributeValueSource(attribute).trim() : '';
  return sourceValue || unparse(attribute.value);
}

function getAttributeValueSource(attribute: TemplateAttribute): string {
  if (!attribute.valueSpan) {
    return typeof attribute.value === 'string' ? attribute.value : unparse(attribute.value);
  }
  const source = attribute.sourceSpan.start.file.content;
  return source.slice(attribute.valueSpan.start.offset, attribute.valueSpan.end.offset);
}

function getInterpolation(attribute: TemplateAttribute): Interpolation | null {
  if (!isBoundTemplateAttribute(attribute) || !(attribute.value instanceof ASTWithSource)) {
    return null;
  }
  return attribute.value.ast instanceof Interpolation ? attribute.value.ast : null;
}

function getSingleExpressionInterpolation(attribute: TemplateAttribute): AST | null {
  const interpolation = getInterpolation(attribute);
  return interpolation &&
    interpolation.expressions.length === 1 &&
    interpolation.strings.every((value) => value.trim() === '')
    ? interpolation.expressions[0]
    : null;
}

function getInterpolationExpressionSource(attribute: TemplateAttribute): string {
  const value = getAttributeValueSource(attribute);
  const interpolationStart = value.indexOf('{{');
  const interpolationEnd = value.lastIndexOf('}}');
  return interpolationStart === -1 || interpolationEnd < interpolationStart
    ? value
    : value.slice(interpolationStart + 2, interpolationEnd).trim();
}

function getStaticAttributeValue(attribute: TemplateAttribute | undefined, allowPlacementArray = false): string | null {
  if (!attribute) {
    return null;
  }
  if (!isBoundTemplateAttribute(attribute)) {
    return attribute.value;
  }
  const ast = unwrapAst(attribute.value);
  if (
    allowPlacementArray &&
    ast instanceof LiteralArray &&
    ast.expressions.every(
      (expression) => expression instanceof LiteralPrimitive && typeof expression.value === 'string'
    )
  ) {
    return ast.expressions.map((expression) => (expression as LiteralPrimitive).value as string).join(' ');
  }
  return ast instanceof LiteralPrimitive &&
    (typeof ast.value === 'string' || typeof ast.value === 'number' || typeof ast.value === 'boolean')
    ? String(ast.value)
    : null;
}

function getStaticAttributeTruthiness(attribute: TemplateAttribute | undefined): boolean | null {
  if (!attribute) {
    return null;
  }
  if (!isBoundTemplateAttribute(attribute)) {
    return !!attribute.value;
  }
  const ast = unwrapAst(attribute.value);
  return ast instanceof LiteralPrimitive ? !!ast.value : null;
}

function isEmptyPopoverTitle(attribute: TemplateAttribute): boolean {
  const value = getStaticAttributeValue(attribute);
  return value !== null && value.trim() === '';
}

function makeAttributeStatic(attribute: TemplateAttribute, name: string, value: string, edits: TemplateEdit[]) {
  if (isBoundTemplateAttribute(attribute)) {
    const keySpan = attribute.keySpan;
    const source = attribute.sourceSpan.start.file.content;
    if (keySpan && source[keySpan.start.offset - 1] === '[') {
      edits.push({ start: keySpan.start.offset - 1, end: keySpan.start.offset, text: '' });
    }
    if (keySpan && source[keySpan.end.offset] === ']') {
      edits.push({ start: keySpan.end.offset, end: keySpan.end.offset + 1, text: '' });
    }
  }
  renameTemplateAttribute(attribute, name, edits);
  setTemplateAttributeValue(attribute, value, edits);
}

function makeAttributeBound(attribute: TemplateAttribute, name: string, value: string, edits: TemplateEdit[]) {
  const keySpan = attribute.keySpan;
  const source = attribute.sourceSpan.start.file.content;
  const hasBrackets = !!keySpan && source[keySpan.start.offset - 1] === '[' && source[keySpan.end.offset] === ']';
  renameTemplateAttribute(attribute, hasBrackets ? name : `[${name}]`, edits);
  setTemplateAttributeValue(attribute, value, edits);
}

function getContentType(
  attribute: TemplateAttribute,
  parsed: ParsedTemplate,
  context: ComponentMigrationTemplateContext | undefined
): TemplateExpressionType {
  const singleExpression = getSingleExpressionInterpolation(attribute);
  if (singleExpression) {
    const inner = classifyTemplateExpression(singleExpression, parsed, context);
    return singleExpression instanceof LiteralPrimitive &&
      singleExpression.value !== null &&
      singleExpression.value !== undefined
      ? { kind: 'text', nullable: singleExpression.value === '', nonString: false }
      : { ...inner, nonString: false };
  }
  if (getInterpolation(attribute)) {
    return { kind: 'text', nullable: false, nonString: false };
  }
  return isBoundTemplateAttribute(attribute)
    ? classifyTemplateExpression(attribute.value, parsed, context)
    : classifyStaticTemplateContent(attribute.value);
}

function isHoverOnly(triggers: TemplateAttribute | undefined): boolean {
  const value = getStaticAttributeValue(triggers);
  if (value === null) {
    return false;
  }
  const tokens = value.trim().split(/\s+/).filter(Boolean);
  const hoverTokens = new Set(['mouseenter:mouseleave', 'hover']);
  const supportedTokens = new Set([...hoverTokens, 'focus', 'focusin:focusout']);
  return tokens.some((token) => hoverTokens.has(token)) && tokens.every((token) => supportedTokens.has(token));
}

function componentClassesContainCall(
  component: ts.ClassDeclaration,
  typeChecker: ts.TypeChecker | undefined,
  predicate: (call: ts.CallExpression) => boolean
): boolean {
  return getComponentAndBaseClasses(component, typeChecker).some((candidate) => {
    let found = false;
    function visit(node: ts.Node) {
      if (found) {
        return;
      }
      if (ts.isCallExpression(node) && predicate(node)) {
        found = true;
        return;
      }
      ts.forEachChild(node, visit);
    }
    visit(candidate);
    return found;
  });
}

function componentHasPopoverTypeQuery(
  component: ts.ClassDeclaration,
  context: ComponentMigrationTemplateContext
): boolean {
  return componentClassesContainCall(component, context.typeChecker, (call) =>
    isLegacyPopoverQuery(call, context.typeChecker)
  );
}

function getI18nAttribute(element: TmplAstElement, legacyName: string, newName: string): string | null {
  const attribute = getStartTagAttribute(element, `i18n-${legacyName}`);
  return attribute?.text.replace(`i18n-${legacyName}`, newName) ?? null;
}

function removeI18nAttribute(element: TmplAstElement, legacyName: string, edits: TemplateEdit[]) {
  removeStartTagAttribute(element, `i18n-${legacyName}`, edits);
}

function renameI18nAttribute(element: TmplAstElement, legacyName: string, newName: string, edits: TemplateEdit[]) {
  renameStartTagAttribute(element, `i18n-${legacyName}`, `i18n-${newName}`, edits);
}

function findTemplateReference(parsed: ParsedTemplate, name: string, position: number): TmplAstTemplate | undefined {
  let result: TmplAstTemplate | undefined;
  let resultScopeSize = Infinity;
  visitTemplateNodes(parsed.nodes, (node) => {
    if (
      node instanceof TmplAstTemplate &&
      node.tagName === 'ng-template' &&
      node.references.some((reference) => reference.name === name)
    ) {
      const scope = getEnclosingTemplateViewScope(node, parsed.boundaries, parsed.template.length);
      const scopeSize = scope.end - scope.start;
      if (isTemplatePositionInScope(scope, position) && scopeSize < resultScopeSize) {
        result = node;
        resultScopeSize = scopeSize;
      }
    }
  });
  return result;
}

function getImplicitReads(nodes: TmplAstNode[]): Array<{ name: string; position: number }> {
  const reads: Array<{ name: string; position: number }> = [];
  class ImplicitReadVisitor extends CombinedRecursiveAstVisitor {
    override visitPropertyRead(ast: PropertyRead, context: unknown) {
      if (ast.receiver instanceof ImplicitReceiver && !(ast.receiver instanceof ThisReceiver)) {
        reads.push({ name: ast.name, position: ast.sourceSpan.start });
      }
      super.visitPropertyRead(ast, context);
    }
  }

  const visitor = new ImplicitReadVisitor();
  for (const node of nodes) {
    visitor.visit(node);
  }
  return reads;
}

function usesTemplateReference(
  attribute: TemplateAttribute | undefined,
  parsed: ParsedTemplate,
  trigger: TmplAstElement
): TemplateReferenceMatch | null {
  if (!attribute || !isBoundTemplateAttribute(attribute)) {
    return null;
  }
  const expression = getBoundExpression(attribute);
  if (!expression || !/^[A-Za-z_$][\w$]*$/.test(expression)) {
    return null;
  }
  const node = findTemplateReference(parsed, expression, trigger.sourceSpan.start.offset);
  return node ? { name: expression, node } : null;
}

function getComponentAndBaseClasses(
  component: ts.ClassDeclaration,
  typeChecker: ts.TypeChecker | undefined
): ts.ClassDeclaration[] {
  const classes = [component];
  if (!typeChecker) {
    return classes;
  }
  const visited = new Set(classes);
  let current = component;
  while (true) {
    const extendsClause = current.heritageClauses?.find((clause) => clause.token === ts.SyntaxKind.ExtendsKeyword);
    const expression = extendsClause?.types[0]?.expression;
    if (!expression) {
      break;
    }
    let symbol = typeChecker.getSymbolAtLocation(expression);
    if (!symbol) {
      break;
    }
    if (symbol.flags & ts.SymbolFlags.Alias) {
      symbol = typeChecker.getAliasedSymbol(symbol);
    }
    const baseClass = symbol.declarations?.find(ts.isClassDeclaration);
    if (!baseClass || visited.has(baseClass)) {
      break;
    }
    visited.add(baseClass);
    classes.push(baseClass);
    current = baseClass;
  }
  return classes;
}

function hasViewQuery(
  name: string,
  components: ts.ClassDeclaration[],
  typeChecker: ts.TypeChecker | undefined
): boolean {
  return components.some((component) =>
    componentClassesContainCall(component, typeChecker, (call) => {
      const queryName = getQueryName(call);
      const firstArgument = call.arguments[0];
      return (
        ['ViewChild', 'ViewChildren', 'viewChild', 'viewChildren'].includes(queryName) &&
        !!firstArgument &&
        ts.isStringLiteralLike(firstArgument) &&
        firstArgument.text === name
      );
    })
  );
}

function hasVariableScopeBetween(
  parsed: ParsedTemplate,
  templateNode: TmplAstTemplate,
  trigger: TmplAstElement,
  hasPopoverContext: boolean
) {
  const first = Math.min(templateNode.sourceSpan.end.offset, trigger.sourceSpan.start.offset);
  const last = Math.max(templateNode.sourceSpan.start.offset, trigger.sourceSpan.end.offset);
  const scopeNodes: Array<TmplAstForLoopBlock | TmplAstTemplate | TmplAstIfBlockBranch> = [];
  visitTemplateNodes(parsed.nodes, (node) => {
    if (node instanceof TmplAstIfBlock) {
      for (const branch of node.branches) {
        if (branch.expressionAlias !== null && encloses(branch, trigger) && !encloses(branch, templateNode)) {
          scopeNodes.push(branch);
        }
      }
    }
    if (
      (node instanceof TmplAstForLoopBlock || (node instanceof TmplAstTemplate && node.variables.length > 0)) &&
      encloses(node, trigger) &&
      !encloses(node, templateNode)
    ) {
      scopeNodes.push(node);
    }
  });

  const declaredNames = new Set<string>();
  const loopContextNames = ['$index', '$first', '$last', '$even', '$odd', '$count'];
  for (const scope of scopeNodes) {
    if (scope instanceof TmplAstForLoopBlock) {
      declaredNames.add(scope.item.name);
      for (const variable of scope.contextVariables) {
        declaredNames.add(variable.name);
      }
      loopContextNames.forEach((name) => declaredNames.add(name));
    } else if (scope instanceof TmplAstTemplate) {
      for (const variable of scope.variables) {
        declaredNames.add(variable.name);
      }
    } else if (scope.expressionAlias) {
      declaredNames.add(scope.expressionAlias.name);
    }

    visitTemplateNodes([scope], (node) => {
      if (node instanceof TmplAstElement || node instanceof TmplAstTemplate) {
        for (const reference of node.references) {
          declaredNames.add(reference.name);
        }
      } else if (node instanceof TmplAstLetDeclaration) {
        declaredNames.add(node.name);
      }
    });
  }

  visitTemplateNodes(parsed.nodes, (node) => {
    if (node instanceof TmplAstLetDeclaration) {
      const position = node.sourceSpan.start.offset;
      if ((position >= first && position < last) || scopeNodes.some((scope) => encloses(scope, node))) {
        declaredNames.add(node.name);
      }
    }
  });

  const usedNames = new Set(getImplicitReads(templateNode.children).map((read) => read.name));
  return hasPopoverContext || [...declaredNames].some((name) => usedNames.has(name));
}

function getTemplateContent(template: string, node: TmplAstTemplate): string {
  return template.slice(
    node.startSourceSpan.end.offset,
    node.endSourceSpan?.start.offset ?? node.sourceSpan.end.offset
  );
}

function getTemplateRemovalEdit(template: string, node: TmplAstTemplate): TemplateEdit {
  let start = node.sourceSpan.start.offset;
  let end = node.sourceSpan.end.offset;
  const lineStart = template.lastIndexOf('\n', start - 1) + 1;
  const lineEnd = template.indexOf('\n', end);
  const prefix = template.slice(lineStart, start);
  const suffix = template.slice(end, lineEnd === -1 ? template.length : lineEnd);
  if (/^[ \t]*$/.test(prefix) && /^[ \t]*$/.test(suffix)) {
    start = lineStart;
    end = lineEnd === -1 ? template.length : lineEnd + 1;
  }
  return { start, end, text: '' };
}

function templateContainsPopoverTrigger(node: TmplAstTemplate): boolean {
  let containsTrigger = false;
  visitTemplateNodes([node], (child) => {
    if (child instanceof TmplAstElement && getPopoverAttribute(child)) {
      containsTrigger = true;
    }
  });
  return containsTrigger;
}

function countTemplateReferenceUses(parsed: ParsedTemplate, name: string, templateNode: TmplAstTemplate): number {
  return getImplicitReads(parsed.nodes).filter(
    (read) => read.name === name && findTemplateReference(parsed, name, read.position) === templateNode
  ).length;
}

function getTemplateReferenceResult(
  reference: TemplateReferenceMatch,
  parsed: ParsedTemplate,
  trigger: TmplAstElement,
  context: ComponentMigrationTemplateContext | undefined,
  hasPopoverContext: boolean
): TemplateReferenceResult {
  const { name, node } = reference;
  const components = context?.components ?? [];
  const inline =
    node.references.length === 1 &&
    node.attributes.length === 0 &&
    node.inputs.length === 0 &&
    node.outputs.length === 0 &&
    node.templateAttrs.length === 0 &&
    node.variables.length === 0 &&
    countTemplateReferenceUses(parsed, name, node) === 1 &&
    !hasViewQuery(name, components, context?.typeChecker) &&
    !templateContainsPopoverTrigger(node) &&
    !encloses(node, trigger) &&
    !hasVariableScopeBetween(parsed, node, trigger, hasPopoverContext);
  if (inline) {
    const content = getTemplateContent(parsed.template, node);
    return {
      name,
      content,
      remove: getTemplateRemovalEdit(parsed.template, node),
      useOutlet: false,
      inlineFirstLine: !/^\s*(?:\r?\n)/.test(content) && !!content.split(/\r?\n/)[0]?.trim()
    };
  }

  return { name, content: '', remove: null, useOutlet: true, inlineFirstLine: false };
}

function getExpressionOrValue(attribute: TemplateAttribute): string {
  return isBoundTemplateAttribute(attribute) ? (getBoundExpression(attribute) ?? '') : attribute.value;
}

function getConditionExpression(attribute: TemplateAttribute, letName: string | null): string {
  return letName ?? (isBoundTemplateAttribute(attribute) ? getExpressionOrValue(attribute) : "''");
}

function getAttributeExpressionAst(attribute: TemplateAttribute): AST | null {
  return isBoundTemplateAttribute(attribute)
    ? (getSingleExpressionInterpolation(attribute) ?? unwrapAst(attribute.value))
    : null;
}

function formatOperand(expression: string, ast: AST | null): string {
  return ast instanceof PropertyRead ||
    ast instanceof SafePropertyRead ||
    ast instanceof KeyedRead ||
    ast instanceof SafeKeyedRead ||
    ast instanceof Call ||
    ast instanceof SafeCall ||
    ast instanceof ParenthesizedExpression
    ? expression
    : `(${expression})`;
}

function getTagAttributes(startTag: string): { tagName: string; attributes: string[]; closing: string } | null {
  const tagMatch = /^<([^\s/>]+)/.exec(startTag);
  if (!tagMatch) {
    return null;
  }

  let tagEnd = -1;
  let quote = '';
  for (let index = tagMatch[0].length; index < startTag.length; index++) {
    const character = startTag[index];
    if (quote) {
      if (character === quote) {
        quote = '';
      }
    } else if (character === '"' || character === "'") {
      quote = character;
    } else if (character === '>') {
      tagEnd = index;
      break;
    }
  }
  if (tagEnd === -1) {
    return null;
  }

  const selfClosing = /\/\s*$/.test(startTag.slice(0, tagEnd));
  const attributesEnd = selfClosing ? startTag.slice(0, tagEnd).trimEnd().length - 1 : tagEnd;
  const attributes: string[] = [];
  let cursor = tagMatch[0].length;
  while (cursor < attributesEnd) {
    while (/\s/.test(startTag[cursor] ?? '')) {
      cursor++;
    }
    if (cursor >= attributesEnd) {
      break;
    }
    const attributeStart = cursor;
    quote = '';
    while (cursor < attributesEnd) {
      const character = startTag[cursor];
      if (quote) {
        if (character === quote) {
          quote = '';
        }
      } else if (character === '"' || character === "'") {
        quote = character;
      } else if (/\s/.test(character)) {
        break;
      }
      cursor++;
    }
    attributes.push(startTag.slice(attributeStart, cursor));
  }

  return { tagName: tagMatch[1], attributes, closing: selfClosing ? ' />' : '>' };
}

function getStartTagAttributeName(attribute: string): string {
  return attribute.match(/^[^\s=]+/)?.[0] ?? attribute;
}

function formatStartTag(
  tagName: string,
  attributes: string[],
  closing: string,
  indentation: string,
  preserveMultiline = false
): string {
  const oneLine = `<${tagName}${attributes.length ? ` ${attributes.join(' ')}` : ''}${closing}`;
  if (
    ((!preserveMultiline || attributes.length < 2) && indentation.length + oneLine.length <= 120) ||
    attributes.length === 0
  ) {
    return oneLine;
  }
  const multilineClosing = closing === ' />' ? '/>' : closing;
  return `<${tagName}\n${attributes.map((attribute) => `${indentation}  ${attribute}`).join('\n')}\n${indentation}${multilineClosing}`;
}

function formatMigratedStartTags(template: string, elements: TmplAstElement[], edits: TemplateEdit[]) {
  const consumedEdits = new Set<TemplateEdit>();
  const childIndentationEdits: TemplateEdit[] = [];
  const startTagEdits = elements.flatMap((element) => {
    const start = element.startSourceSpan.start.offset;
    const end = element.startSourceSpan.end.offset;
    const structural = getStructuralDirective(element);
    if (structural) {
      let lineBreak = template.indexOf('\n', end);
      while (lineBreak !== -1 && lineBreak < element.sourceSpan.end.offset) {
        const lineStart = lineBreak + 1;
        const lineEnd = template.indexOf('\n', lineStart);
        const line = template.slice(lineStart, lineEnd === -1 ? element.sourceSpan.end.offset : lineEnd);
        if (line.trim()) {
          childIndentationEdits.push({ start: lineStart, end: lineStart, text: '  ' });
        }
        lineBreak = lineEnd === -1 ? -1 : lineEnd;
      }
    }
    const tagEdits = edits.filter(
      (edit) =>
        edit.start >= start && edit.end <= end && (edit.start < edit.end || (edit.start > start && edit.start < end))
    );
    tagEdits.forEach((edit) => consumedEdits.add(edit));
    const relativeEdits = tagEdits.map((edit) => ({
      ...edit,
      start: edit.start - start,
      end: edit.end - start
    }));
    const parsedTag = getTagAttributes(applyTemplateEdits(template.slice(start, end), relativeEdits));
    if (!parsedTag) {
      return [];
    }
    const popoverAttribute = getPopoverAttribute(element);
    const popoverAttributePosition = popoverAttribute?.sourceSpan.start.offset;
    const triggerAttributes = parsedTag.attributes.filter((attribute) =>
      ['[dfPopover]', '[dfPopoverDisabled]', 'dfTooltip', '[dfTooltip]', '[dfTooltipDisabled]'].includes(
        getStartTagAttributeName(attribute)
      )
    );
    let attributes = parsedTag.attributes;
    if (
      popoverAttribute &&
      popoverAttributePosition !== undefined &&
      triggerAttributes.some((attribute) => getStartTagAttributeName(attribute) === '[dfPopover]')
    ) {
      const grouped = [
        ...triggerAttributes.filter((attribute) => getStartTagAttributeName(attribute) === '[dfPopover]'),
        ...triggerAttributes.filter((attribute) => getStartTagAttributeName(attribute) === '[dfPopoverDisabled]'),
        ...triggerAttributes.filter((attribute) =>
          ['dfTooltip', '[dfTooltip]'].includes(getStartTagAttributeName(attribute))
        ),
        ...triggerAttributes.filter((attribute) => getStartTagAttributeName(attribute) === '[dfTooltipDisabled]')
      ];
      const remaining = parsedTag.attributes.filter((attribute) => !triggerAttributes.includes(attribute));
      const sourceAttributes = [...element.attributes, ...element.inputs, ...element.outputs, ...element.references];
      const insertionIndex = sourceAttributes.filter(
        (attribute) =>
          attribute.sourceSpan.end.offset <= popoverAttributePosition &&
          !tagEdits.some(
            (edit) =>
              edit.text === '' &&
              edit.start <= attribute.sourceSpan.start.offset &&
              edit.end >= attribute.sourceSpan.end.offset
          )
      ).length;
      remaining.splice(Math.min(insertionIndex, remaining.length), 0, ...grouped);
      attributes = remaining;
    }
    const indentation = `${getPopoverTemplateElementIndent(element)}${structural ? '  ' : ''}`;
    const preserveMultiline = template.slice(start, end).includes('\n');
    return [
      {
        start,
        end,
        text: formatStartTag(parsedTag.tagName, attributes, parsedTag.closing, indentation, preserveMultiline)
      }
    ];
  });

  for (let index = edits.length - 1; index >= 0; index--) {
    if (consumedEdits.has(edits[index])) {
      edits.splice(index, 1);
    }
  }
  edits.push(...startTagEdits, ...childIndentationEdits);
}

function getReferenceValue(element: TmplAstElement): string | null {
  const reference = element.references.find((item) => item.value === 'ngbPopover');
  return reference?.name ?? null;
}

function getPopoverTemplateElementIndent(element: TmplAstElement): string {
  return element.sourceSpan.start.offset === 0 ? '' : getTemplateElementIndent(element);
}

function wrapInStructuralContainer(
  element: TmplAstElement,
  structural: { text: string; start: number; end: number },
  edits: TemplateEdit[],
  before = '',
  after = ''
) {
  const indent = getPopoverTemplateElementIndent(element);
  edits.push({ start: structural.start, end: structural.end, text: '' });
  edits.push({
    start: element.sourceSpan.start.offset,
    end: element.sourceSpan.start.offset,
    text: `<ng-container ${structural.text}>\n${indent}  ${before}`
  });
  edits.push({
    start: element.sourceSpan.end.offset,
    end: element.sourceSpan.end.offset,
    text: `${after}\n${indent}</ng-container>`
  });
}

function getUniquePopoverName(reserved: Set<string>, baseName = 'popover'): string {
  let index = 0;
  let candidate = baseName;
  while (reserved.has(candidate)) {
    candidate = `${baseName}${++index}`;
  }
  reserved.add(candidate);
  return candidate;
}

function getStructuralDirective(
  element: TmplAstElement
): { text: string; start: number; end: number; value: string } | null {
  const content = element.sourceSpan.start.file.content;
  const start = element.startSourceSpan.start.offset;
  const end = element.startSourceSpan.end.offset;
  const startTag = content.slice(start, end);
  const match = /\s(\*[\w-]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s>]+))?/.exec(startTag);
  if (!match) {
    return null;
  }
  const fullStart = start + match.index;
  return {
    text: startTag.slice(match.index + 1, match.index + match[0].length),
    start: fullStart,
    end: fullStart + match[0].length,
    value: match[2]?.replace(/^['"]|['"]$/g, '') ?? ''
  };
}

function movePopoverAttribute(
  element: TmplAstElement,
  sourceName: string,
  destinationName: string,
  edits: TemplateEdit[],
  generated: string[]
) {
  const attribute = getAttribute(element, sourceName);
  if (!attribute) {
    return;
  }
  const staticValue = getStaticAttributeValue(attribute);
  if (staticValue !== null) {
    generated.push(`${destinationName}="${staticValue}"`);
    edits.push(removeTemplateAttribute(attribute));
    return;
  }
  const source = getRawSourceText(element, attribute);
  generated.push(
    source.replace(new RegExp(`^\\[?${sourceName}\\]?`), (name) => {
      const bracketed = name.startsWith('[');
      return bracketed ? `[${destinationName}]` : destinationName;
    })
  );
  edits.push(removeTemplateAttribute(attribute));
}

function movePopoverOutput(element: TmplAstElement, name: string, edits: TemplateEdit[], generated: string[]) {
  const output = element.outputs.find((event) => event.name === name);
  if (output) {
    generated.push(getRawSourceText(element, output));
    edits.push(removeTemplateAttribute(output));
  }
}

function renderContent(
  attribute: TemplateAttribute | undefined,
  type: TemplateExpressionType | null,
  templateReference: TemplateReferenceResult | null,
  template: string,
  isTitle: boolean,
  letName: string | null,
  contextExpression: string | null,
  todoCodes: Set<string>,
  imports: Set<string>,
  unknownType = false
): string {
  if (!attribute) {
    return '';
  }

  if (templateReference?.useOutlet) {
    todoCodes.add('popover.template-outlet');
    imports.add('NgTemplateOutlet');
    return `<ng-container [ngTemplateOutlet]="${templateReference.name}"${
      contextExpression ? ` [ngTemplateOutletContext]="${contextExpression}"` : ''
    } />`;
  }
  if (templateReference && !templateReference.useOutlet) {
    return templateReference.content;
  }

  if (letName && type?.kind === 'undecided') {
    todoCodes.add('popover.undecided-content');
    imports.add('NgTemplateOutlet');
    const reference = unknownType ? `$any(${letName})` : letName;
    if (isTitle) {
      return `@if (typeof ${letName} === 'object') {\n  <ng-container [ngTemplateOutlet]="${reference}" />\n} @else {\n  {{ ${letName} }}\n}`;
    }
    if (template === 'hover') {
      return `<ng-container [ngTemplateOutlet]="typeof ${letName} === 'object' ? ${reference} : null" />`;
    }
    return `@if (typeof ${letName} === 'object') {\n  <ng-container [ngTemplateOutlet]="${reference}" />\n} @else {\n  {{ ${letName} }}\n}`;
  }

  if (type?.kind === 'template') {
    imports.add('NgTemplateOutlet');
    const expression = getExpressionOrValue(attribute);
    const reference = unknownType
      ? `$any(${expression})`
      : formatOperand(expression, getAttributeExpressionAst(attribute));
    const outletExpression = type.nullable ? `${reference} || null` : reference;
    return `<ng-container [ngTemplateOutlet]="${outletExpression}"${
      contextExpression ? ` [ngTemplateOutletContext]="${contextExpression}"` : ''
    } />`;
  }

  if (getInterpolation(attribute)) {
    const expression = getSingleExpressionInterpolation(attribute);
    return expression ? `{{ ${getInterpolationExpressionSource(attribute)} }}` : getAttributeValueSource(attribute);
  }

  if (isBoundTemplateAttribute(attribute)) {
    return `{{ ${getExpressionOrValue(attribute)} }}`;
  }
  return escapePopoverText(getAttributeValueSource(attribute));
}

function escapePopoverText(value: string): string {
  return value.replace(/\{\{[\s\S]*?\}\}|[{}@<]/g, (match) => {
    if (match.startsWith('{{')) {
      return match;
    }
    return {
      '{': '&#123;',
      '}': '&#125;',
      '@': '&#64;',
      '<': '&lt;'
    }[match]!;
  });
}

function indentContent(content: string, indentation: string, inlineFirstLine = false): string {
  const lines = content.split(/\r?\n/);
  while (lines.length && !lines[0].trim()) {
    lines.shift();
    inlineFirstLine = false;
  }
  while (lines.length && !lines[lines.length - 1].trim()) {
    lines.pop();
  }
  const indentationLengths = lines
    .filter((line, index) => line.trim() && !(inlineFirstLine && index === 0))
    .map((line) => line.match(/^\s*/)?.[0].length ?? 0);
  const baseIndentation = indentationLengths.length ? Math.min(...indentationLengths) : 0;
  return lines
    .map((line, index) =>
      line.trim()
        ? `${indentation}${inlineFirstLine && index === 0 ? line.trimStart() : line.slice(baseIndentation)}`
        : ''
    )
    .join('\n');
}

function formatPopoverInnerContent(content: string, indentation: string, inlineFirstLine = false): string {
  const parsedTag = getTagAttributes(content);
  if (parsedTag?.tagName === 'ng-container') {
    const inline = `${indentation}${content}`;
    if (inline.length <= 120) {
      return inline;
    }
    return formatStartTag(parsedTag.tagName, parsedTag.attributes, parsedTag.closing, indentation)
      .split('\n')
      .map((line, index) => (index === 0 ? `${indentation}${line}` : line))
      .join('\n');
  }
  return indentContent(content, indentation, inlineFirstLine);
}

function renderPopoverContentElement(
  name: 'df-popover-header' | 'df-popover-body',
  i18n: string | null,
  content: string,
  indentation: string,
  inlineFirstLine = false
): string {
  const opening = `<${name}${i18n ? ` ${i18n}` : ''}`;
  const inline = `${indentation}${opening}>${content}</${name}>`;
  if (!content.includes('\n') && inline.length <= 120) {
    return inline;
  }
  return `${indentation}${opening}>\n${formatPopoverInnerContent(
    content,
    `${indentation}  `,
    inlineFirstLine
  )}\n${indentation}</${name}>`;
}

function removeDelayAttributes(element: TmplAstElement, edits: TemplateEdit[], todos: Set<string>) {
  const attributes = ['openDelay', 'closeDelay']
    .map((name) => getAttribute(element, name))
    .filter((attribute): attribute is TemplateAttribute => !!attribute);
  if (attributes.length) {
    todos.add('popover.open-close-delay');
    edits.push(...attributes.map((attribute) => removeTemplateAttribute(attribute)));
  }
}

function editTooltip(
  element: TmplAstElement,
  content: TemplateAttribute,
  contentType: TemplateExpressionType,
  context: ComponentMigrationTemplateContext | undefined,
  edits: TemplateEdit[],
  todos: Set<string>
) {
  todos.add('popover.review');
  const expressionAst = getAttributeExpressionAst(content);
  const literalValue = expressionAst instanceof LiteralPrimitive ? expressionAst.value : null;
  const isNonStringLiteral = typeof literalValue === 'number' || typeof literalValue === 'boolean';
  const isInterpolation = !!getInterpolation(content);

  if (
    isBoundTemplateAttribute(content) &&
    !isInterpolation &&
    (contentType.nonString || isNonStringLiteral) &&
    expressionAst
  ) {
    if (isNonStringLiteral) {
      makeAttributeStatic(content, 'dfTooltip', literalValue ? String(literalValue) : '', edits);
    } else {
      const expression = getExpressionOrValue(content);
      const formattedExpression = formatOperand(expression, expressionAst);
      const tooltipExpression = contentType.nullable
        ? `${formattedExpression} ? \`\${${formattedExpression}}\` : null`
        : `\`\${${formattedExpression}}\``;
      const renderedExpression = context?.inline
        ? tooltipExpression.replaceAll('`', '\\`').replaceAll('${', '\\${')
        : tooltipExpression;
      makeAttributeBound(content, 'dfTooltip', renderedExpression, edits);
    }
  } else {
    renameTemplateAttribute(content, 'dfTooltip', edits);
  }
  if (contentType.kind === 'undecided') {
    todos.add('popover.undecided-content');
  }
  renameI18nAttribute(element, 'ngbPopover', 'dfTooltip', edits);

  const placement = getAttribute(element, 'placement');
  const placementValue = getStaticAttributeValue(placement, true);
  if (placement && placementValue !== null) {
    const mapped = mapStaticPlacement(placementValue);
    if (mapped) {
      makeAttributeStatic(placement, 'dfTooltipPlacement', mapped, edits);
    } else {
      edits.push(removeTemplateAttribute(placement));
    }
  } else if (placement) {
    renameTemplateAttribute(placement, 'dfTooltipPlacement', edits);
    todos.add('popover.dynamic-placement');
  }

  let removedCustomClasses: string[] = [];
  const size = getAttribute(element, 'popoverClass');
  if (size) {
    const classDetails = getPopoverClassDetails(getStaticAttributeValue(size));
    if (classDetails.size) {
      makeAttributeStatic(size, 'dfTooltipSize', classDetails.size, edits);
    } else {
      edits.push(removeTemplateAttribute(size));
    }
    removedCustomClasses = classDetails.removedCustomClasses;
    if (removedCustomClasses.length) {
      todos.add('popover.custom-class');
    }
  }

  const disabled = getAttribute(element, 'disablePopover');
  if (disabled) {
    const truthy = getStaticAttributeTruthiness(disabled);
    if (truthy === null) {
      renameTemplateAttribute(disabled, 'dfTooltipDisabled', edits);
    } else if (truthy) {
      makeAttributeStatic(disabled, 'dfTooltipDisabled', 'true', edits);
    } else {
      edits.push(removeTemplateAttribute(disabled));
    }
  }
  const animation = getAttribute(element, 'animation');
  if (animation) {
    const value = getStaticAttributeValue(animation);
    if (value === null) {
      renameTemplateAttribute(animation, 'dfTooltipAnimated', edits);
    } else {
      makeAttributeStatic(animation, 'dfTooltipAnimated', value, edits);
    }
  }
  removeDelayAttributes(element, edits, todos);
  for (const name of ['popperOptions', 'positionTarget']) {
    const attribute = getAttribute(element, name);
    if (attribute) {
      todos.add(name === 'positionTarget' ? 'popover.position-target' : 'popover.positioning');
      edits.push(removeTemplateAttribute(attribute));
    }
  }
  for (const name of ['triggers', 'container', 'autoClose']) {
    const attribute = getAttribute(element, name);
    if (attribute) {
      edits.push(removeTemplateAttribute(attribute));
    }
  }
  removeI18nAttribute(element, 'popoverTitle', edits);

  const structural = getStructuralDirective(element);
  if (structural) {
    wrapInStructuralContainer(element, structural, edits);
  }
  editTemplateTodos(element, getTodoEntries(todos, TOOLTIP_REVIEW, removedCustomClasses), edits);
}

function editPopover(
  element: TmplAstElement,
  contentAttribute: TemplateAttribute,
  contentType: TemplateExpressionType,
  titleAttribute: TemplateAttribute | undefined,
  titleType: TemplateExpressionType | null,
  parsed: ParsedTemplate,
  context: ComponentMigrationTemplateContext | undefined,
  edits: TemplateEdit[],
  todos: Set<string>,
  imports: Set<string>,
  reservedReferences: Set<string>,
  dualHover: boolean
) {
  todos.add('popover.review');
  const structural = getStructuralDirective(element);
  const contextAttribute = getAttribute(element, 'popoverContext');
  const contentReference = usesTemplateReference(contentAttribute, parsed, element);
  const titleReference = usesTemplateReference(titleAttribute, parsed, element);
  const contentTemplate = contentReference
    ? getTemplateReferenceResult(contentReference, parsed, element, context, !!contextAttribute)
    : null;
  const titleTemplate = titleReference
    ? getTemplateReferenceResult(titleReference, parsed, element, context, !!contextAttribute)
    : null;
  if (contentTemplate?.remove) {
    edits.push(contentTemplate.remove);
  }
  if (titleTemplate?.remove && titleTemplate.remove !== contentTemplate?.remove) {
    edits.push(titleTemplate.remove);
  }

  const generatedPopoverAttributes: string[] = [];
  const existingReference = getReferenceValue(element);
  const popoverReference = existingReference ?? getUniquePopoverName(reservedReferences, 'popover');
  const generatedTriggerAttributes = [`[dfPopover]="${popoverReference}"`];
  for (const reference of element.references.filter((item) => item.value === 'ngbPopover')) {
    edits.push(removeTemplateAttribute(reference));
  }

  const contentAttributeRemoval = removeTemplateAttribute(contentAttribute);
  removeI18nAttribute(element, 'ngbPopover', edits);

  const titleI18n = getI18nAttribute(element, 'popoverTitle', 'i18n');
  const contentI18n = getI18nAttribute(element, 'ngbPopover', 'i18n');
  if (titleAttribute) {
    edits.push(removeTemplateAttribute(titleAttribute));
  }
  removeI18nAttribute(element, 'popoverTitle', edits);

  const placement = getAttribute(element, 'placement');
  const placementValue = getStaticAttributeValue(placement, true);
  if (placement) {
    if (placementValue === null) {
      const raw = getRawSourceText(element, placement);
      generatedPopoverAttributes.push(raw);
      todos.add('popover.dynamic-placement');
      edits.push(removeTemplateAttribute(placement));
    } else {
      const mapped = mapStaticPlacement(placementValue);
      if (mapped) {
        generatedPopoverAttributes.push(`placement="${mapped}"`);
      }
      edits.push(removeTemplateAttribute(placement));
    }
  }

  const positionTarget = getAttribute(element, 'positionTarget');
  if (positionTarget) {
    // ng-bootstrap also accepted CSS selectors. DF needs an element reference.
    if (isBoundTemplateAttribute(positionTarget) && isHTMLElementExpression(positionTarget.value, parsed, context)) {
      generatedPopoverAttributes.push(getRawSourceText(element, positionTarget));
    } else {
      todos.add('popover.position-target');
    }
    edits.push(removeTemplateAttribute(positionTarget));
  }

  const container = getAttribute(element, 'container');
  if (container) {
    const containerValue = getStaticAttributeValue(container);
    if (containerValue?.trim() === 'body') {
      generatedPopoverAttributes.push('container="body"');
    } else {
      todos.add('popover.container');
    }
    edits.push(removeTemplateAttribute(container));
  }

  const classAttribute = getAttribute(element, 'popoverClass');
  let removedCustomClasses: string[] = [];
  if (classAttribute) {
    const classDetails = getPopoverClassDetails(getStaticAttributeValue(classAttribute));
    if (classDetails.size) {
      generatedPopoverAttributes.push(`size="${classDetails.size}"`);
    }
    if (classDetails.removedCustomClasses.length) {
      todos.add('popover.custom-class');
    }
    removedCustomClasses = classDetails.removedCustomClasses;
    edits.push(removeTemplateAttribute(classAttribute));
  }

  movePopoverAttribute(element, 'animation', 'animated', edits, generatedPopoverAttributes);
  movePopoverOutput(element, 'shown', edits, generatedPopoverAttributes);
  movePopoverOutput(element, 'hidden', edits, generatedPopoverAttributes);

  const disabled = getAttribute(element, 'disablePopover');

  const triggers = getAttribute(element, 'triggers');
  const triggerValue = getStaticAttributeValue(triggers);
  const isManualTrigger = triggerValue?.trim() === 'manual';
  const simpleManualClick = hasSimpleManualClick(element, triggerValue);
  const isManual = isManualTrigger && !simpleManualClick;
  if (simpleManualClick) {
    const click = element.outputs[0];
    edits.push(removeTemplateAttribute(click));
  }
  const hover = isHoverOnly(triggers);
  if (triggers) {
    if (triggerValue === null) {
      todos.add('popover.dynamic-triggers');
    } else if (hover) {
      todos.add('popover.hover-trigger');
    } else if (
      !isManualTrigger &&
      !(triggerValue.trim().split(/\s+/).filter(Boolean).length === 1 && triggerValue.trim() === 'click')
    ) {
      todos.add('popover.custom-trigger');
    }
    edits.push(removeTemplateAttribute(triggers));
  }
  const autoClose = getAttribute(element, 'autoClose');
  if (autoClose) {
    const autoCloseValue = getStaticAttributeValue(autoClose);
    if (autoCloseValue === null || !['true', 'outside'].includes(autoCloseValue.trim())) {
      todos.add('popover.auto-close');
    }
    edits.push(removeTemplateAttribute(autoClose));
  }
  removeDelayAttributes(element, edits, todos);
  for (const name of ['popoverContext', 'popperOptions']) {
    const attribute = getAttribute(element, name);
    if (attribute) {
      todos.add(name === 'popoverContext' ? 'popover.context' : 'popover.positioning');
      edits.push(removeTemplateAttribute(attribute));
    }
  }

  let contentLet: string | null = null;
  let titleLet: string | null = null;
  let letDeclarations = '';
  if (contentType.kind === 'undecided') {
    contentLet = getUniquePopoverName(reservedReferences, 'popoverContent');
    letDeclarations += `@let ${contentLet} = ${getExpressionOrValue(contentAttribute)};\n`;
    todos.add('popover.undecided-content');
  }
  if (titleAttribute && titleType?.kind === 'undecided') {
    titleLet = getUniquePopoverName(reservedReferences, 'popoverTitle');
    letDeclarations += `@let ${titleLet} = ${getExpressionOrValue(titleAttribute)};\n`;
    todos.add('popover.undecided-content');
  }
  const contextExpression = contextAttribute ? getExpressionOrValue(contextAttribute) : null;
  const contentUnknown =
    isBoundTemplateAttribute(contentAttribute) && isUnknownTemplateExpression(contentAttribute.value, context);
  const titleUnknown =
    !!titleAttribute &&
    isBoundTemplateAttribute(titleAttribute) &&
    isUnknownTemplateExpression(titleAttribute.value, context);
  if (contextExpression) {
    todos.add('popover.context');
  }
  const body = renderContent(
    contentAttribute,
    contentType,
    contentTemplate,
    contentType.kind === 'undecided' && dualHover ? 'hover' : 'popover',
    false,
    contentLet,
    contextExpression,
    todos,
    imports,
    contentUnknown
  );
  const title = titleAttribute
    ? renderContent(
        titleAttribute,
        titleType,
        titleTemplate,
        'popover',
        true,
        titleLet,
        contextExpression,
        todos,
        imports,
        titleUnknown
      )
    : '';

  const indent = getPopoverTemplateElementIndent(element);
  const popoverIndent = structural ? `${indent}  ` : indent;
  const templateIndent = `${popoverIndent}  `;
  const contentElementIndent = `${templateIndent}  `;
  const headerCondition =
    titleAttribute && titleType?.nullable ? getConditionExpression(titleAttribute, titleLet) : null;
  const header = titleAttribute
    ? headerCondition
      ? `${contentElementIndent}@if (${headerCondition}) {\n${renderPopoverContentElement(
          'df-popover-header',
          titleI18n,
          title,
          `${contentElementIndent}  `,
          titleTemplate?.inlineFirstLine ?? false
        )}\n${contentElementIndent}}`
      : renderPopoverContentElement(
          'df-popover-header',
          titleI18n,
          title,
          contentElementIndent,
          titleTemplate?.inlineFirstLine ?? false
        )
    : '';
  const bodyElement = renderPopoverContentElement(
    'df-popover-body',
    contentI18n,
    body,
    contentElementIndent,
    contentTemplate?.inlineFirstLine ?? false
  );
  const disabledCondition =
    contentType.kind === 'undecided' && dualHover
      ? `!${contentLet} || typeof ${contentLet} !== 'object'`
      : titleAttribute
        ? contentType.nullable && titleType?.nullable
          ? `!(${getConditionExpression(contentAttribute, contentLet)}) && !(${getConditionExpression(
              titleAttribute,
              titleLet
            )})`
          : null
        : contentType.nullable
          ? `!(${getConditionExpression(contentAttribute, contentLet)})`
          : null;
  const staticDisabledValue = getStaticAttributeTruthiness(disabled);
  const disabledValue = isManual
    ? 'true'
    : disabled && staticDisabledValue === null
      ? getExpressionOrValue(disabled)
      : staticDisabledValue
        ? 'true'
        : null;
  if (disabled || isManual) {
    if (disabled) {
      edits.push(removeTemplateAttribute(disabled));
    }
    if (disabledValue && disabledCondition) {
      generatedTriggerAttributes.push(`[dfPopoverDisabled]="${disabledValue} || (${disabledCondition})"`);
    } else if (disabledValue) {
      generatedTriggerAttributes.push(`[dfPopoverDisabled]="${disabledValue}"`);
    } else if (disabledCondition) {
      generatedTriggerAttributes.push(`[dfPopoverDisabled]="${disabledCondition}"`);
    }
  } else if (disabledCondition) {
    generatedTriggerAttributes.push(`[dfPopoverDisabled]="${disabledCondition}"`);
  }
  if (contentType.kind === 'undecided' && dualHover) {
    imports.add('DfTooltip');
    const tooltipContent = contentUnknown ? `$any(${contentLet})` : contentLet;
    generatedTriggerAttributes.push(`[dfTooltip]="typeof ${contentLet} === 'object' ? null : ${tooltipContent}"`);
    if (disabled && disabledValue) {
      generatedTriggerAttributes.push(`[dfTooltipDisabled]="${disabledValue}"`);
    }
  }
  edits.push({ ...contentAttributeRemoval, text: ` ${generatedTriggerAttributes.join(' ')}` });
  const popoverStartTag = formatStartTag(
    'df-popover',
    [`#${popoverReference}`, ...generatedPopoverAttributes],
    '>',
    popoverIndent
  );
  const popoverMarkup = `\n${popoverIndent}${popoverStartTag}\n${templateIndent}<ng-template>\n${header ? `${header}\n` : ''}${bodyElement}\n${templateIndent}</ng-template>\n${popoverIndent}</df-popover>`;

  const structuralPrefix = letDeclarations ? letDeclarations.replace(/\n/g, `\n${indent}`) : '';
  if (structural) {
    wrapInStructuralContainer(
      element,
      structural,
      edits,
      letDeclarations.replace(/\n/g, `\n${indent}  `),
      popoverMarkup
    );
  } else {
    if (letDeclarations) {
      edits.push({
        start: element.sourceSpan.start.offset,
        end: element.sourceSpan.start.offset,
        text: structuralPrefix
      });
    }
    edits.push({
      start: element.sourceSpan.end.offset,
      end: element.sourceSpan.end.offset,
      text: popoverMarkup
    });
  }

  const hasUndecidedTitle = !!titleAttribute && titleType?.kind === 'undecided';
  const undecidedTodo =
    contentType.kind === 'undecided' && dualHover
      ? TODO_MESSAGES['popover.undecided-content']
      : hasUndecidedTitle
        ? {
            code: 'popover.undecided-content',
            message:
              contentType.kind === 'undecided'
                ? 'Content and title types were undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branches that match their real types and remove the @let declarations.'
                : 'Title type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration.'
          }
        : UNDECIDED_POPOVER_CONTENT;
  editTemplateTodos(element, getTodoEntries(todos, POPOVER_REVIEW, removedCustomClasses, undecidedTodo), edits);
  if (contentTemplate?.useOutlet || titleTemplate?.useOutlet) {
    imports.add('NgTemplateOutlet');
  }
}

export function isPopoverElement(element: TmplAstElement): boolean {
  return (
    !!getPopoverAttribute(element) ||
    !!getStartTagAttribute(element, 'i18n-ngbPopover') ||
    element.inputs.some((input) => input.name === 'ngbPopover')
  );
}

function callsPopoverOpenWithArguments(element: TmplAstElement, refNames: Set<string>): boolean {
  class OpenContextVisitor extends RecursiveAstVisitor {
    found = false;

    override visitCall(ast: Call, context: unknown) {
      const method = ast.receiver;
      const reference = method instanceof PropertyRead && method.name === 'open' ? method.receiver : null;
      if (
        ast.args.length > 0 &&
        reference instanceof PropertyRead &&
        reference.receiver instanceof ImplicitReceiver &&
        !(reference.receiver instanceof ThisReceiver) &&
        refNames.has(reference.name)
      ) {
        this.found = true;
      }
      if (!this.found) {
        super.visitCall(ast, context);
      }
    }
  }

  const visitor = new OpenContextVisitor();
  for (const output of element.outputs) {
    output.handler.visit(visitor);
  }
  return visitor.found;
}

function getAllReferenceNames(
  parsed: ParsedTemplate,
  reservedMemberNames: ReadonlySet<string> | undefined
): Set<string> {
  const names = new Set(reservedMemberNames);
  for (const identifier of parsed.template.matchAll(/\b[A-Za-z_$][\w$]*\b/g)) {
    names.add(identifier[0]);
  }
  return names;
}

export function migratePopoverTemplate(
  template: string,
  context?: ComponentMigrationTemplateContext
): ComponentMigrationTemplateResult {
  const parsed = parseScopedTemplate(template);
  const edits: TemplateEdit[] = [];
  const imports = new Set<string>();
  const migratedElements: TmplAstElement[] = [];
  const reservedReferences = getAllReferenceNames(parsed, context?.reservedMemberNames);
  const nonPopoverElements: TmplAstElement[] = [];
  const popoverElements: TmplAstElement[] = [];
  visitTemplateNodes(parsed.nodes, (node) => {
    if (node instanceof TmplAstElement) {
      if (isPopoverElement(node)) {
        popoverElements.push(node);
      } else {
        nonPopoverElements.push(node);
      }
    }
  });
  const popoverReferenceNames = new Set(
    popoverElements.flatMap((element) =>
      element.references.filter((reference) => reference.value === 'ngbPopover').map((reference) => reference.name)
    )
  );

  for (const element of popoverElements) {
    const contentAttribute = getPopoverAttribute(element);
    if (!contentAttribute) {
      removeStartTagAttribute(element, 'i18n-ngbPopover', edits);
      continue;
    }

    const contentType = getContentType(contentAttribute, parsed, context);
    const originalTitleAttribute = getAttribute(element, 'popoverTitle');
    const emptyTitle = !!originalTitleAttribute && isEmptyPopoverTitle(originalTitleAttribute);
    if (emptyTitle && originalTitleAttribute) {
      edits.push(removeTemplateAttribute(originalTitleAttribute));
    }
    const titleAttribute = emptyTitle ? undefined : originalTitleAttribute;
    const titleType = titleAttribute ? getContentType(titleAttribute, parsed, context) : null;
    const triggers = getAttribute(element, 'triggers');
    const hasTitle = !!titleAttribute || (!emptyTitle && !!findTextAttribute(element, 'i18n-popoverTitle'));
    const hasReference = element.references.some((reference) => reference.value === 'ngbPopover');
    const hasOutput = element.outputs.some((output) => output.name === 'shown' || output.name === 'hidden');
    const hasContext = !!getAttribute(element, 'popoverContext');
    const hasPopoverTypeQuery = !!context?.components.some((component) =>
      componentHasPopoverTypeQuery(component, context)
    );
    const dualHover =
      isHoverOnly(triggers) && !hasPopoverTypeQuery && !hasTitle && !hasReference && !hasOutput && !hasContext;
    const targetTooltip = dualHover && contentType.kind === 'text';

    const todos = new Set<string>();
    if (callsPopoverOpenWithArguments(element, popoverReferenceNames)) {
      todos.add('popover.review');
      todos.add('popover.open-context');
    }
    if (targetTooltip) {
      editTooltip(element, contentAttribute, contentType, context, edits, todos);
      migratedElements.push(element);
      if (isHoverOnly(triggers)) {
        imports.add('DfTooltip');
      }
    } else {
      editPopover(
        element,
        contentAttribute,
        contentType,
        titleAttribute,
        titleType,
        parsed,
        context,
        edits,
        todos,
        imports,
        reservedReferences,
        dualHover
      );
      migratedElements.push(element);
      imports.add('DfPopover');
      imports.add('DfPopoverAnchor');
      imports.add('DfPopoverBody');
      if (titleAttribute) {
        imports.add('DfPopoverHeader');
      }
    }
  }

  for (const node of nonPopoverElements) {
    if (callsPopoverOpenWithArguments(node, popoverReferenceNames)) {
      editTemplateTodos(node, [TODO_MESSAGES['popover.open-context']], edits);
    }
  }

  const standaloneImports = [...imports].map((symbolName) => ({
    moduleName:
      symbolName === 'DfTooltip'
        ? '@design-factory/angular/tooltip'
        : symbolName === 'NgTemplateOutlet'
          ? '@angular/common'
          : '@design-factory/angular/popover',
    symbolName
  }));
  formatMigratedStartTags(template, migratedElements, edits);
  return createTemplateMigrationResult(template, edits, standaloneImports);
}
