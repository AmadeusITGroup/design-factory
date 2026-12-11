import {
  AST,
  ASTWithSource,
  BindingType,
  Conditional,
  LiteralArray,
  LiteralMap,
  LiteralPrimitive,
  parseTemplate,
  RecursiveAstVisitor,
  TmplAstElement,
  TmplAstNode,
  TmplAstTemplate
} from '@angular/compiler';
import { editStandaloneComponentImports } from '../shared/component-imports';
import { flattenControlFlowChildren, isWhitespaceTextNode } from '../shared/control-flow';
import { migrateLegacyStyleSelectors } from '../shared/style-todos';
import {
  applyTemplateEdits,
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findTextAttribute,
  getDescendantElements,
  getStartTagInsertOffset,
  getStaticOrInterpolatedClassTokens,
  hasAttributeOrInput,
  removeTextAttribute,
  TemplateEdit,
  TemplateElementMatch,
  visitTemplateNodes
} from '../shared/template-edits';
import { createTemplateMigrationResult } from '../shared/template-result';
import { editTemplateTodos, MigrationTodo } from '../shared/todo-comments';
import { ComponentMigrationDefinition, StandaloneImportRequirement } from '../shared/types';

const IMPORT_MODULE = '@design-factory/angular/card';
const ROOT_CLASSES = new Set(['card', 'card-group', 'card-deck', 'df-accordion-card']);
const PART_CLASSES = new Set([
  'card-body',
  'card-title',
  'card-subtitle',
  'card-text',
  'card-img',
  'card-img-top',
  'card-link',
  'card-header'
]);
const HUMAN_CLASSES = new Set(['card-header-end', 'card-footer', 'card-img-bottom', 'card-img-overlay']);
const BUTTON_CLASSES = new Set(['btn', 'btn-outline-primary', 'p-0']);
/** Background utilities that are not a presentation decision: they stay on the new host and keep applying. */
const NEUTRAL_BACKGROUNDS = new Set(['bg-white', 'bg-transparent']);
/** Attribute directives and test attributes that keep working when their `div` host becomes an Angular component. */
const PORTABLE_HOST_BINDINGS = new Set([
  'formGroup',
  'formGroupName',
  'formArrayName',
  'ngbScrollSpyFragment',
  'qa-id',
  'name'
]);
/** Attributes that conflict with the Angular card directive on a native clickable host, which manages them itself. */
const NATIVE_HOST_CONFLICTS = new Set(['dfButton', 'dfIconButton', 'dfLinkButton', 'tabindex', 'aria-disabled']);
const PHRASING_ELEMENTS = new Set([
  'span',
  'i',
  'b',
  'strong',
  'em',
  'small',
  's',
  'u',
  'sub',
  'sup',
  'br',
  'img',
  'svg',
  'path'
]);
/** Native hosts that keep their tag: the Angular card is an attribute component on them. */
const CLICKABLE_HOSTS = new Set(['button', 'a']);

export type CardMigrationCategory = 'schematic' | 'ai' | 'human';

export interface CardMigrationCase {
  element: TmplAstElement;
  category: CardMigrationCategory;
  todo?: MigrationTodo;
}

function classes(element: TmplAstElement): string[] {
  return getStaticOrInterpolatedClassTokens(element);
}

class ClassLiteralVisitor extends RecursiveAstVisitor {
  readonly tokens = new Set<string>();

  override visitLiteralPrimitive(ast: LiteralPrimitive, context: unknown) {
    if (typeof ast.value === 'string') {
      ast.value.split(/\s+/).forEach((token) => this.tokens.add(token));
    }
    return super.visitLiteralPrimitive(ast, context);
  }

  override visitLiteralMap(ast: LiteralMap, context: unknown) {
    for (const property of ast.keys) {
      if ('key' in property) {
        property.key.split(/\s+/).forEach((token) => this.tokens.add(token));
      }
    }
    return super.visitLiteralMap(ast, context);
  }
}

function classEvidence(element: TmplAstElement): string[] {
  const visitor = new ClassLiteralVisitor();
  classes(element).forEach((token) => visitor.tokens.add(token));
  findTextAttribute(element, 'ngClass')
    ?.value.split(/\s+/)
    .forEach((token) => visitor.tokens.add(token));
  for (const input of element.inputs) {
    if (input.type === BindingType.Class) {
      visitor.tokens.add(input.name);
    } else if (input.name === 'class' || input.name === 'ngClass') {
      input.value.visit(visitor);
    }
  }
  return [...visitor.tokens];
}

function isCardRelatedClass(name: string): boolean {
  return (
    ROOT_CLASSES.has(name) ||
    PART_CLASSES.has(name) ||
    HUMAN_CLASSES.has(name) ||
    ['border-0', 'df-card-selected'].includes(name) ||
    ['bg-', 'btn', 'df-btn-'].some((prefix) => name.startsWith(prefix))
  );
}

/** Classes a binding can produce, or `undefined` when a non-literal value can reach the class list. */
function boundClassLiterals(ast: AST): string[] | undefined {
  if (ast instanceof ASTWithSource) {
    return ast.ast ? boundClassLiterals(ast.ast) : undefined;
  }
  if (ast instanceof LiteralPrimitive) {
    return typeof ast.value === 'string' ? ast.value.split(/\s+/) : [];
  }
  if (ast instanceof LiteralMap) {
    // Only the keys are classes; the values are conditions.
    return ast.keys.every((property) => 'key' in property)
      ? ast.keys.flatMap((property) => ('key' in property ? property.key.split(/\s+/) : []))
      : undefined;
  }
  const branches =
    ast instanceof Conditional
      ? [ast.trueExp, ast.falseExp]
      : ast instanceof LiteralArray
        ? ast.expressions
        : undefined;
  const literals = branches?.map(boundClassLiterals);
  return literals?.every(Boolean) ? (literals.flat() as string[]) : undefined;
}

/** True when a class binding may add or remove a Card class. Bindings of unrelated literal classes are kept as is. */
function hasDynamicCardClasses(element: TmplAstElement): boolean {
  if (findTextAttribute(element, 'ngClass')?.value.split(/\s+/).some(isCardRelatedClass)) {
    return true;
  }
  return element.inputs.some((input) => {
    if (input.type === BindingType.Class) {
      return isCardRelatedClass(input.name);
    }
    if (input.name !== 'class' && input.name !== 'ngClass') {
      return false;
    }
    const literals = boundClassLiterals(input.value);
    return !literals || literals.some(isCardRelatedClass);
  });
}

function isLegacyCard(element: TmplAstElement): boolean {
  if (element.name.startsWith('df-card')) {
    return false;
  }
  return (
    classEvidence(element).some((name) => ROOT_CLASSES.has(name)) ||
    hasAttributeOrInput(element, 'dfManageCardSelected')
  );
}

/** True when the TODO comments directly preceding the node include a `[human]` Card marker. */
function hasHumanTodo(node: TmplAstNode): boolean {
  const before = node.sourceSpan.start.file.content.slice(0, node.sourceSpan.start.offset);
  const todoBlock = /(?:<!--\s*TODO\(df-migration [^)]+\):(?:(?!-->)[^])*-->\s*)+$/.exec(before)?.[0] ?? '';
  return /TODO\(df-migration card\.[^)]+\):\s*\[human\]/.test(todoBlock);
}

function isLegacyPart(element: TmplAstElement): boolean {
  return classEvidence(element).some(
    (name) => ROOT_CLASSES.has(name) || PART_CLASSES.has(name) || HUMAN_CLASSES.has(name)
  );
}

/**
 * A separate body can only give up its title when it has nothing that applies to its content. This is an allowlist,
 * so events, bindings, translation scopes and directives such as `formGroupName` all keep the title in place.
 */
function carriesBehavior(element: TmplAstElement): boolean {
  return (
    !!element.i18n ||
    element.outputs.length > 0 ||
    element.references.length > 0 ||
    element.inputs.some((input) => input.type !== BindingType.Property || !['id', 'title'].includes(input.name)) ||
    element.attributes.some(
      (attribute) =>
        !['class', 'id', 'title', 'ngProjectAs'].includes(attribute.name) &&
        !attribute.name.startsWith('data-') &&
        !attribute.name.startsWith('aria-')
    )
  );
}

function isCardHost(element: TmplAstElement): boolean {
  return classes(element).includes('card');
}

function isCardBody(element: TmplAstElement): boolean {
  return classes(element).includes('card-body');
}

function hasEndTag(element: TmplAstElement): boolean {
  return !!element.endSourceSpan && element.endSourceSpan.start.offset !== element.startSourceSpan.start.offset;
}

interface HeaderPlan {
  title: TmplAstElement;
  subtitle?: TmplAstElement;
  /** Body the header is lifted out of. Absent when the title already sits directly in the card. */
  body?: TmplAstElement;
  /** The header is the only body content, so lifting it would leave an empty body section. */
  emptiesBody?: boolean;
}

function leavesBodyEmpty({ title, subtitle, body }: HeaderPlan): boolean {
  if (!body?.endSourceSpan) {
    return false;
  }
  const content = title.sourceSpan.start.file.content;
  const before = content.slice(body.startSourceSpan.end.offset, title.sourceSpan.start.offset);
  const after = content.slice((subtitle ?? title).sourceSpan.end.offset, body.endSourceSpan.start.offset);
  return `${before}${after}`.trim() === '';
}

/** A body without classes, attributes or bindings of its own, which can be dropped without losing anything. */
function isBareBody(body: TmplAstElement): boolean {
  return (
    classes(body).length === 1 &&
    body.attributes.length === 1 &&
    body.inputs.length === 0 &&
    body.outputs.length === 0 &&
    body.references.length === 0
  );
}

interface CardLayout {
  headers: HeaderPlan[];
  /** Legacy `.card-header` bands that become `df-card-header` in place. */
  bands: TmplAstElement[];
  /** A `.card-header` holds controls or block content, or does not sit directly in its card. */
  unsupportedBand: boolean;
  ancestors: Map<TmplAstElement, TmplAstElement[]>;
  /** A title, subtitle or image sits where the Angular sibling-section layout cannot be derived mechanically. */
  unsupported: boolean;
}

function siblingsAround(parent: TmplAstElement, element: TmplAstElement) {
  const index = parent.children.indexOf(element);
  return {
    leading: parent.children.slice(0, index).every(isWhitespaceTextNode),
    next: parent.children.slice(index + 1).find((node) => !isWhitespaceTextNode(node))
  };
}

/**
 * Maps legacy title, subtitle and image positions onto the Angular layout, where `df-card-header` (holding the
 * subtitle) and `dfCardMedia` are direct children of the card and siblings of `df-card-body`.
 */
function analyzeLayout(root: TmplAstElement): CardLayout {
  const parents = new Map<TmplAstElement, unknown>();
  const ancestors = new Map<TmplAstElement, TmplAstElement[]>();
  visitTemplateNodes([root], (node, nodeAncestors, parent) => {
    if (node instanceof TmplAstElement) {
      parents.set(node, parent);
      ancestors.set(node, nodeAncestors);
    }
  });
  const elements = [root, ...getDescendantElements(root)];
  const headers: HeaderPlan[] = [];
  const subtitles = new Set<TmplAstElement>();
  const headerOwners: TmplAstElement[] = [];
  const bands: TmplAstElement[] = [];
  let unsupported = false;
  let unsupportedBand = false;

  for (const band of elements.filter((element) => classes(element).includes('card-header'))) {
    const parent = parents.get(band);
    const content = getDescendantElements(band);
    if (
      band.name !== 'div' ||
      !(parent instanceof TmplAstElement) ||
      !isCardHost(parent) ||
      isCardBody(parent) ||
      headerOwners.includes(parent) ||
      content.some(isLegacyPart) ||
      !content.every((child) => PHRASING_ELEMENTS.has(child.name) || /^h[1-6]$/.test(child.name))
    ) {
      unsupportedBand = true;
      continue;
    }
    headerOwners.push(parent);
    bands.push(band);
  }

  for (const title of elements.filter((element) => classes(element).includes('card-title') && !isCardHost(element))) {
    const parent = parents.get(title);
    // An implicitly closed element (e.g. a `<p>` ended by a following `<div>`) has no span to move or wrap.
    if (
      !(parent instanceof TmplAstElement) ||
      !title.endSourceSpan ||
      !parent.endSourceSpan ||
      getDescendantElements(title).some(isLegacyPart)
    ) {
      unsupported = true;
      continue;
    }
    const { leading, next } = siblingsAround(parent, title);
    let plan: HeaderPlan;
    let owner: unknown;
    if (isCardHost(parent) && !isCardBody(parent)) {
      plan = { title };
      owner = parent;
    } else if (isCardBody(parent) && leading && (isCardHost(parent) || !carriesBehavior(parent))) {
      owner = isCardHost(parent) ? parent : parents.get(parent);
      plan = { title, body: parent };
    } else {
      unsupported = true;
      continue;
    }
    if (!(owner instanceof TmplAstElement) || !isCardHost(owner) || headerOwners.includes(owner)) {
      unsupported = true;
      continue;
    }
    headerOwners.push(owner);
    if (next instanceof TmplAstElement && classes(next).includes('card-subtitle')) {
      if (!next.endSourceSpan || getDescendantElements(next).some(isLegacyPart)) {
        unsupported = true;
        continue;
      }
      plan.subtitle = next;
      subtitles.add(next);
    }
    if (plan.body && leavesBodyEmpty(plan)) {
      if (!isCardHost(plan.body) && !isBareBody(plan.body)) {
        unsupported = true;
        continue;
      }
      plan.emptiesBody = true;
    }
    headers.push(plan);
  }

  for (const element of elements) {
    const tokens = classes(element);
    const parent = parents.get(element);
    if (tokens.includes('card-subtitle') && !subtitles.has(element) && !isCardHost(element)) {
      unsupported = true;
    }
    if (
      tokens.some((name) => name === 'card-img' || name === 'card-img-top') &&
      !(parent instanceof TmplAstElement && isCardHost(parent) && !isCardBody(parent))
    ) {
      unsupported = true;
    }
  }
  return { headers, bands, ancestors, unsupported, unsupportedBand };
}

function getElements(template: string): TemplateElementMatch[] {
  const parsed = parseTemplate(template, 'card-migration.html', { preserveWhitespaces: true });
  if (parsed.errors?.length) {
    throw new Error(`Cannot migrate Card template: ${parsed.errors.map((error) => error.toString()).join('\n')}`);
  }
  const elements: TemplateElementMatch[] = [];
  visitTemplateNodes(parsed.nodes, (node, ancestors, parent) => {
    if (node instanceof TmplAstElement) {
      elements.push({
        element: node,
        ancestors,
        hasStructuralDirective:
          parent instanceof TmplAstTemplate &&
          parent.tagName === node.name &&
          parent.sourceSpan.start.offset === node.sourceSpan.start.offset
      });
    }
  });
  return elements;
}

/** `*ngFor` or `*ngIf` on a group child parses as a template wrapping the element; look through it like `@for`. */
function unwrapStructuralDirectives(nodes: TmplAstNode[]): TmplAstNode[] {
  return nodes.flatMap((node) =>
    node instanceof TmplAstTemplate && node.tagName !== 'ng-template'
      ? unwrapStructuralDirectives(node.children)
      : [node]
  );
}

function decision(element: TmplAstElement, category: 'ai' | 'human', code: string, message: string): CardMigrationCase {
  return {
    element,
    category,
    todo: { code: `card.${code}`, message, ...(category === 'human' ? { marker: 'human' } : {}) }
  };
}

/** A separate body whose rendered parent is not the card host, ignoring `ng-container` and structural directives. */
function hasBodyUnderWrapper(root: TmplAstElement): boolean {
  let found = false;
  visitTemplateNodes([root], (node, ancestors) => {
    if (node instanceof TmplAstElement && isCardBody(node) && !isCardHost(node)) {
      const parent = [...ancestors].reverse().find((ancestor) => ancestor.name !== 'ng-container');
      found ||= !!parent && !isCardHost(parent);
    }
  });
  return found;
}

function classifyRoot(
  root: TmplAstElement,
  ancestors: TmplAstElement[],
  structuralHosts: Set<TmplAstElement>
): CardMigrationCase {
  const elements = [root, ...getDescendantElements(root)];
  if ([...ancestors, ...elements].some(hasHumanTodo)) {
    return { element: root, category: 'human' };
  }
  const legacyElements = elements.filter(
    (element) =>
      isLegacyCard(element) || classEvidence(element).some((name) => PART_CLASSES.has(name) || HUMAN_CLASSES.has(name))
  );
  const cardHosts = elements.filter(isLegacyCard);

  if (elements.some((element) => classEvidence(element).includes('card-deck'))) {
    return decision(
      root,
      'human',
      'unsupported-layout',
      'Card decks have no Angular equivalent. Leave this entire subtree unchanged for human review.'
    );
  }
  if (
    legacyElements.some((element) =>
      classEvidence(element).some(
        (name) => HUMAN_CLASSES.has(name) || (name.startsWith('bg-') && !NEUTRAL_BACKGROUNDS.has(name))
      )
    )
  ) {
    return decision(
      root,
      'human',
      'unsupported-presentation',
      'Legacy footers, image overlays, bottom images and background variants need a design decision. Leave this entire subtree unchanged.'
    );
  }
  if (cardHosts.some((element) => !['div', 'label', ...CLICKABLE_HOSTS].includes(element.name))) {
    return decision(
      root,
      'human',
      'custom-host',
      'Card styling or selection is on a semantic or custom-component host. Preserve its contract and leave this entire subtree unchanged.'
    );
  }
  if (
    cardHosts.some(
      (element) =>
        CLICKABLE_HOSTS.has(element.name) &&
        getDescendantElements(element).some(
          (child) =>
            ['button', 'a', 'select', 'textarea'].includes(child.name) ||
            (child.name === 'input' && !['radio', 'checkbox'].includes(findTextAttribute(child, 'type')?.value ?? ''))
        )
    )
  ) {
    return decision(
      root,
      'human',
      'nested-interactions',
      'A clickable card contains independent controls. A human must choose the interaction structure; leave this entire subtree unchanged.'
    );
  }
  if (
    cardHosts.some((element) => {
      if (!classEvidence(element).includes('card-group')) {
        return false;
      }
      const children = flattenControlFlowChildren(unwrapStructuralDirectives(element.children));
      return (
        children.unsupported ||
        children.elements.some(({ element: child }) => !classEvidence(child).includes('card')) ||
        getDescendantElements(element).some((child) =>
          hasAttributeOrInput(child, new Set(['dfManageCardSelected', 'ngTemplateOutlet']))
        )
      );
    })
  ) {
    return decision(
      root,
      'human',
      'group-layout',
      'The card group is not a simple joined group of static cards. Leave this entire subtree unchanged until its layout is confirmed.'
    );
  }
  if (
    legacyElements.some((element) =>
      classes(element).some(
        (name) =>
          (name.startsWith('btn') || name.startsWith('df-btn-')) &&
          !(
            BUTTON_CLASSES.has(name) &&
            (CLICKABLE_HOSTS.has(element.name) ||
              (isLegacyCard(element) && hasAttributeOrInput(element, 'dfManageCardSelected')))
          )
      )
    )
  ) {
    return decision(
      root,
      'human',
      'unsupported-button-style',
      'This card uses an unsupported button appearance. Leave this entire subtree unchanged until the intended appearance is confirmed.'
    );
  }
  if (elements.some((element) => classEvidence(element).includes('df-accordion-card'))) {
    return decision(
      root,
      'ai',
      'expandable',
      'Expandable cards are an accordion pattern. Migrate to df-accordion when the toggle and collapse state map cleanly.'
    );
  }
  if (
    cardHosts.some(
      (element) =>
        // A label card is a hand-built choice card, even without the legacy selection directive.
        element.name === 'label' ||
        hasAttributeOrInput(element, 'dfManageCardSelected') ||
        classEvidence(element).includes('df-card-selected')
    )
  ) {
    return decision(
      root,
      'ai',
      'selection',
      'Inspect native checkbox/radio bindings, group ownership and accessible names. Convert to Angular choice cards only when behavior is clear; preserve legacy imports until all uses are resolved.'
    );
  }
  if (legacyElements.some(hasDynamicCardClasses)) {
    return decision(
      root,
      'ai',
      'dynamic-classes',
      'Resolve dynamic Card classes to the Angular structure or inputs using the full template and component source. Preserve unrelated dynamic classes.'
    );
  }
  if (legacyElements.some((element) => classes(element).includes('card-link'))) {
    return decision(
      root,
      'ai',
      'actions',
      'Group independent card links in DfCardActions after checking content order and interaction ownership.'
    );
  }
  const layout = analyzeLayout(root);
  if (
    legacyElements.some(
      (element) =>
        (isCardBody(element) && element.name !== 'div' && !isCardHost(element)) ||
        (classes(element).some((name) => name === 'card-img' || name === 'card-img-top') && element.name !== 'img') ||
        (classes(element).some((name) => name === 'card-title' || name === 'card-subtitle') &&
          structuralHosts.has(element))
    ) ||
    layout.unsupported
  ) {
    return decision(
      root,
      'ai',
      'part-host',
      'Preserve semantic hosts and conditional structure when introducing Angular Card parts. The header and media must become direct children of the card, siblings of the body.'
    );
  }
  if (layout.unsupportedBand) {
    return decision(
      root,
      'ai',
      'header-content',
      'Move the legacy header title into df-card-header as a direct child of the card. Independent controls go in df-card-actions; keep their order and behavior.'
    );
  }
  if (
    cardHosts.some(
      (element) =>
        !CLICKABLE_HOSTS.has(element.name) &&
        (element.outputs.length > 0 || hasAttributeOrInput(element, new Set(['tabindex', 'role', 'dfTriggerClick'])))
    )
  ) {
    return decision(
      root,
      'ai',
      'interactive-container',
      'Inspect this interactive container and its keyboard behavior. Choose a button, link, choice card or static container from the existing behavior, without inventing semantics.'
    );
  }
  if (
    cardHosts.some(
      (element) =>
        CLICKABLE_HOSTS.has(element.name) &&
        getDescendantElements(element).some(
          (child) => !PHRASING_ELEMENTS.has(child.name) && !(child.name === 'div' && isCardBody(child))
        )
    )
  ) {
    return decision(
      root,
      'ai',
      'button-content',
      'Rewrite block or projected content as phrasing content for the clickable card. Preserve labels, bindings and behavior; do not nest independent controls.'
    );
  }
  if (
    legacyElements.some((element) => {
      if (CLICKABLE_HOSTS.has(element.name)) {
        // The native button or anchor stays in place, so only a template reference changes meaning.
        // Another component on the same host, such as dfButton, would conflict with the Angular card directive.
        return (
          isCardHost(element) && (element.references.length > 0 || hasAttributeOrInput(element, NATIVE_HOST_CONFLICTS))
        );
      }
      const changesHost = isLegacyCard(element) || isCardBody(element) || classes(element).includes('card-header');
      return (
        changesHost &&
        (element.references.length > 0 ||
          element.attributes.some(
            (attribute) =>
              !attribute.name.startsWith('data-') &&
              !attribute.name.startsWith('aria-') &&
              !['class', 'id', 'title', 'style', 'hidden', 'ngProjectAs'].includes(attribute.name) &&
              !PORTABLE_HOST_BINDINGS.has(attribute.name)
          ) ||
          element.inputs.some(
            (input) =>
              input.type === BindingType.Property &&
              !['hidden', 'id', 'title', 'class', 'ngClass'].includes(input.name) &&
              !PORTABLE_HOST_BINDINGS.has(input.name)
          ))
      );
    })
  ) {
    return decision(
      root,
      'ai',
      'host-contract',
      'Inspect template references, directives and host property bindings before replacing native elements with Angular components.'
    );
  }
  if (hasBodyUnderWrapper(root)) {
    return decision(
      root,
      'ai',
      'part-host',
      'A card body sits inside a wrapper element, so it is not a direct section of the card. Check the block spacing and section layout before converting it.'
    );
  }
  if (
    legacyElements.some((element) => {
      const structural = classes(element).filter(
        (name) => (ROOT_CLASSES.has(name) || PART_CLASSES.has(name)) && name !== 'card-text'
      );
      const splittable = structural.length === 2 && structural.includes('card') && structural.includes('card-body');
      return structural.length > 1 && !(splittable && hasEndTag(element));
    })
  ) {
    return decision(
      root,
      'ai',
      'combined-structure',
      'Multiple Card structural classes share a host. Split the Angular structure only after checking spacing and content ownership.'
    );
  }
  return { element: root, category: 'schematic' };
}

/** Source ranges of every node (element, `<ng-template>` or control-flow block) carrying a `[human]` Card marker. */
function getHumanProtectedRanges(template: string): Array<[number, number]> {
  const parsed = parseTemplate(template, 'card-migration.html', { preserveWhitespaces: true });
  const ranges: Array<[number, number]> = [];
  visitTemplateNodes(parsed.nodes, (node) => {
    if (hasHumanTodo(node)) {
      ranges.push([node.sourceSpan.start.offset, node.sourceSpan.end.offset]);
    }
  });
  return ranges;
}

export function classifyCardTemplate(template: string): CardMigrationCase[] {
  const elements = getElements(template);
  const protectedRanges = getHumanProtectedRanges(template);
  const structuralHosts = new Set(
    elements.filter((match) => match.hasStructuralDirective).map((match) => match.element)
  );
  return elements
    .filter(({ element, ancestors }) => isLegacyCard(element) && !ancestors.some(isLegacyCard))
    .map(({ element, ancestors }): CardMigrationCase =>
      protectedRanges.some(
        ([start, end]) => element.sourceSpan.start.offset >= start && element.sourceSpan.end.offset <= end
      )
        ? { element, category: 'human' }
        : classifyRoot(element, ancestors, structuralHosts)
    );
}

function rename(element: TmplAstElement, name: string, edits: TemplateEdit[]) {
  editStartTagName(element, name, edits);
  if (element.endSourceSpan?.start.offset !== element.startSourceSpan.start.offset) {
    editEndTagName(element, name, edits);
  }
}

/** Re-renders an element moved into a lifted header, without its legacy Card classes. */
function renderMoved(template: string, element: TmplAstElement): string {
  const start = element.sourceSpan.start.offset;
  const local: TemplateEdit[] = [];
  editStaticClassTokens(element, new Set(['card-title', 'card-subtitle', 'card-text']), local);
  return applyTemplateEdits(
    template.slice(start, element.sourceSpan.end.offset),
    local.map((edit) => ({ ...edit, start: edit.start - start, end: edit.end - start }))
  );
}

function lineIndentBefore(template: string, offset: number): string {
  return /\n[ \t]*$/.exec(template.slice(0, offset))?.[0] ?? '';
}

function migrateRoot(
  template: string,
  root: TmplAstElement,
  rootAncestors: TmplAstElement[],
  edits: TemplateEdit[],
  addImport: (symbolName: string) => void
) {
  const layout = analyzeLayout(root);
  const inserts = new Map<number, string>();
  const insert = (offset: number, text: string) => inserts.set(offset, `${inserts.get(offset) ?? ''}${text}`);
  const moved = new Set<TmplAstElement>();
  const emptiedBodies = new Set<TmplAstElement>();

  // Headers first, so a lifted header lands before the `<df-card-body>` opened at the same offset.
  for (const { title, subtitle, body, emptiesBody } of layout.headers) {
    addImport('DfCardHeader');
    if (subtitle) {
      addImport('DfCardSubtitle');
    }
    const last = subtitle ?? title;
    if (!body) {
      // Keep the original heading or paragraph so its semantics and attributes survive.
      insert(title.sourceSpan.start.offset, '<df-card-header>');
      if (subtitle) {
        insert(subtitle.sourceSpan.start.offset, '<df-card-subtitle>');
        insert(subtitle.sourceSpan.end.offset, '</df-card-subtitle>');
      }
      insert(last.sourceSpan.end.offset, '</df-card-header>');
      continue;
    }
    const gap = subtitle ? template.slice(title.sourceSpan.end.offset, subtitle.sourceSpan.start.offset) : '';
    const header =
      `<df-card-header>${renderMoved(template, title)}` +
      (subtitle ? `${gap}<df-card-subtitle>${renderMoved(template, subtitle)}</df-card-subtitle>` : '') +
      '</df-card-header>';
    moved.add(title);
    if (subtitle) {
      moved.add(subtitle);
    }
    if (emptiesBody) {
      emptiedBodies.add(body);
    }
    if (emptiesBody && !isCardHost(body)) {
      // Nothing else is left in the body, so the header replaces it rather than leaving an empty section.
      edits.push({ start: body.sourceSpan.start.offset, end: body.sourceSpan.end.offset, text: header });
      moved.add(body);
      continue;
    }
    const trailing = /^\s*/.exec(template.slice(last.sourceSpan.end.offset))?.[0].length ?? 0;
    edits.push({ start: title.sourceSpan.start.offset, end: last.sourceSpan.end.offset + trailing, text: '' });
    if (isCardHost(body)) {
      insert(body.startSourceSpan.end.offset, header);
    } else {
      insert(body.sourceSpan.start.offset, `${header}${lineIndentBefore(template, body.sourceSpan.start.offset)}`);
    }
  }

  for (const element of [root, ...getDescendantElements(root)]) {
    // A moved element is re-rendered as a whole, so neither it nor its content can take edits at its old position.
    if (moved.has(element) || layout.ancestors.get(element)?.some((ancestor) => moved.has(ancestor))) {
      continue;
    }
    const tokens = classes(element);
    const removable = new Set<string>();
    const addAttributes: string[] = [];
    if (tokens.includes('card-group')) {
      rename(element, 'df-card-group', edits);
      removable.add('card-group');
      addImport('DfCardGroup');
    } else if (tokens.includes('card')) {
      removable.add('card');
      if (element.name === 'button') {
        addAttributes.push('dfCardButton');
        addImport('DfCardButton');
        removable.add('btn');
        removable.add('btn-outline-primary');
        const type = findTextAttribute(element, 'type');
        const ancestors = [...rootAncestors, ...(layout.ancestors.get(element) ?? [])];
        if (type?.value === 'button') {
          // DfCardButton already defaults the native type to "button".
          edits.push(removeTextAttribute(type));
        } else if (
          !type &&
          !element.inputs.some((input) => input.name === 'type') &&
          (ancestors.some((parent) => parent.name === 'form') || hasAttributeOrInput(element, 'form'))
        ) {
          // An untyped native button submits its form, but DfCardButton defaults the type to "button".
          addAttributes.push('type="submit"');
        }
      } else if (element.name === 'a') {
        addAttributes.push('dfCardLink');
        addImport('DfCardLink');
        removable.add('btn');
        removable.add('btn-outline-primary');
      } else {
        rename(element, 'df-card', edits);
        addImport('DfCard');
      }
      if (tokens.includes('border-0')) {
        removable.add('border-0');
        addAttributes.push('borderless');
      }
      if (tokens.includes('card-body')) {
        removable.add('card-body');
      }
      if (tokens.includes('card-body') && !emptiedBodies.has(element)) {
        // `card card-body` on one host splits into the card and a body holding the original content.
        addImport('DfCardBody');
        insert(element.startSourceSpan.end.offset, '<df-card-body>');
        insert(element.endSourceSpan!.start.offset, '</df-card-body>');
      }
    } else if (tokens.includes('card-body')) {
      rename(element, 'df-card-body', edits);
      removable.add('card-body');
      addImport('DfCardBody');
    } else if (tokens.includes('card-header')) {
      rename(element, 'df-card-header', edits);
      removable.add('card-header');
      addImport('DfCardHeader');
      editTemplateTodos(
        element,
        [
          {
            code: 'card.header-background',
            message:
              'The legacy grey header band is gone: df-card-header renders on the white card background, without the band divider. Confirm the color change with design.'
          }
        ],
        edits
      );
    } else if (tokens.includes('card-title') || tokens.includes('card-subtitle')) {
      // Wrapped in place by its header plan; only the legacy class goes.
      removable.add('card-title');
      removable.add('card-subtitle');
    } else if (element.name === 'img' && (tokens.includes('card-img') || tokens.includes('card-img-top'))) {
      removable.add('card-img');
      removable.add('card-img-top');
      addAttributes.push('dfCardMedia');
      addImport('DfCardMedia');
    }
    if (tokens.includes('card-text')) {
      removable.add('card-text');
    }
    editStaticClassTokens(element, removable, edits);
    if (addAttributes.length > 0) {
      const offset = getStartTagInsertOffset(element);
      const selfClosing = template[offset] === '/';
      edits.push({
        start: offset,
        end: offset,
        text: `${/\s/.test(template[offset - 1]) ? '' : ' '}${addAttributes.join(' ')}${selfClosing ? ' ' : ''}`
      });
    }
  }
  for (const [offset, text] of inserts) {
    edits.push({ start: offset, end: offset, text });
  }
}

function migrateCardTemplate(template: string) {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];
  const addImport = (symbolName: string) => standaloneImports.push({ moduleName: IMPORT_MODULE, symbolName });
  // Keyed by offset: classifyCardTemplate parses the template again, so its element nodes are different objects.
  const rootAncestors = new Map(
    getElements(template).map(({ element, ancestors }) => [element.sourceSpan.start.offset, ancestors])
  );

  for (const result of classifyCardTemplate(template)) {
    if (result.category !== 'schematic') {
      if (result.todo) {
        editTemplateTodos(result.element, [result.todo], edits);
      }
      continue;
    }
    migrateRoot(
      template,
      result.element,
      rootAncestors.get(result.element.sourceSpan.start.offset) ?? [],
      edits,
      addImport
    );
    editTemplateTodos(
      result.element,
      [
        {
          code: 'card.review',
          message:
            'This Card subtree was migrated automatically. Verify layout, custom CSS dependencies and accessible names.'
        }
      ],
      edits
    );
  }
  return createTemplateMigrationResult(template, edits, standaloneImports);
}

export const cardMigration: ComponentMigrationDefinition = {
  id: 'card',
  countLegacyTemplateUsages: (template) => getElements(template).filter(({ element }) => isLegacyCard(element)).length,
  migrateTemplate: migrateCardTemplate,
  migrateStyle: (context) =>
    migrateLegacyStyleSelectors(context, {
      componentId: 'card',
      classes: new Set([...ROOT_CLASSES, ...PART_CLASSES, ...HUMAN_CLASSES, 'df-card-selected']),
      attributes: new Set(['dfManageCardSelected'])
    }),
  migrateSourceFile: (context) =>
    editStandaloneComponentImports(context, IMPORT_MODULE, {
      code: 'card.indirect-component-imports',
      message: 'Inspect the indirect imports value and add the required standalone Card parts.'
    })
};
