import {
  TmplAstBoundAttribute,
  TmplAstBoundEvent,
  TmplAstElement,
  TmplAstReference,
  TmplAstTextAttribute
} from '@angular/compiler';
import { ComponentMigrationTemplateResult, StandaloneImportRequirement } from '../../shared/types';
import {
  findBoundEvent,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getElementInnerSource,
  getStaticClassTokens,
  hasAttributeOrInput,
  hasDynamicClassBinding,
  replaceElement,
  TemplateEdit,
  TemplateElementMatch
} from '../../shared/template-edits';
import { createTemplateMigrationResult } from '../../shared/template-result';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { ACCORDION_IMPORTS, LEGACY_HOST_CLASSES } from '../constants';
import { migrateTitleContent } from './title-content';

interface RenderedAttribute {
  start: number;
  text: string;
}

interface AccordionItemParts {
  header: TmplAstElement;
  titleButton: TmplAstElement;
  collapse?: TmplAstElement;
  body: TmplAstElement;
}

interface AccordionItemRenderResult {
  text: string;
  todos: MigrationTodo[];
  hasNumber: boolean;
  subtitleType: 'inline' | 'block' | null;
}

function isLegacyAccordionHost(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, 'ngbAccordion');
}

function isLegacyAccordionItem(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, 'ngbAccordionItem');
}

function getAccordionMatches(template: string): TemplateElementMatch[] {
  return findTemplateElementsWithAncestors(
    template,
    (element) => isLegacyAccordionHost(element) || isLegacyAccordionItem(element)
  );
}

function getNearestAccordionHost(match: TemplateElementMatch): TmplAstElement | null {
  return [...match.ancestors].reverse().find(isLegacyAccordionHost) ?? null;
}

function getSourceText(
  attribute: TmplAstTextAttribute | TmplAstBoundAttribute | TmplAstBoundEvent | TmplAstReference
): string {
  const content = attribute.sourceSpan.start.file.content;
  return content.slice(attribute.sourceSpan.start.offset, attribute.sourceSpan.end.offset);
}

function getEventHandlerText(output: TmplAstBoundEvent): string {
  const content = output.sourceSpan.start.file.content;
  return content.slice(output.handlerSpan.start.offset, output.handlerSpan.end.offset);
}

function renderEventSource(name: string, handler: string): string {
  return `(${name})="${handler}"`;
}

function combineEventHandlers(first: TmplAstBoundEvent, second?: TmplAstBoundEvent): string {
  return [first, second]
    .filter((output): output is TmplAstBoundEvent => !!output)
    .map(getEventHandlerText)
    .join('; ');
}

function renameAttributeSource(source: string, oldName: string, newName: string): string {
  const index = source.indexOf(oldName);
  return index === -1 ? source : `${source.slice(0, index)}${newName}${source.slice(index + oldName.length)}`;
}

function renderAttributes(attributes: RenderedAttribute[]): string {
  return attributes
    .sort((a, b) => a.start - b.start)
    .map((attribute) => attribute.text)
    .filter(Boolean)
    .join(' ');
}

function getLineIndent(content: string, offset: number): string {
  const lineStart = content.lastIndexOf('\n', offset - 1) + 1;
  const prefix = content.slice(lineStart, offset);
  return /^\s*$/.test(prefix) ? prefix : '';
}

function editEndTagName(element: TmplAstElement, name: string): TemplateEdit | null {
  if (!element.endSourceSpan) {
    return null;
  }

  return {
    start: element.endSourceSpan.start.offset + 2,
    end: element.endSourceSpan.start.offset + 2 + element.name.length,
    text: name
  };
}

function replaceStartTag(element: TmplAstElement, name: string, attributes: RenderedAttribute[]): TemplateEdit {
  const renderedAttributes = renderAttributes(attributes);
  return {
    start: element.startSourceSpan.start.offset,
    end: element.startSourceSpan.end.offset,
    text: `<${name}${renderedAttributes ? ` ${renderedAttributes}` : ''}>`
  };
}

function getDirectChildElements(element: TmplAstElement): TmplAstElement[] {
  return element.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
}

function findDirectChildElement(
  element: TmplAstElement,
  predicate: (candidate: TmplAstElement) => boolean
): TmplAstElement | undefined {
  return getDirectChildElements(element).find(predicate);
}

function hasOnlyAttributes(element: TmplAstElement, names: Set<string>): boolean {
  return (
    element.attributes.every((attribute) => names.has(attribute.name)) &&
    element.inputs.length === 0 &&
    element.outputs.length === 0 &&
    element.references.length === 0
  );
}

function getHeaderLevel(header: TmplAstElement): number | null {
  const headingMatch = /^h([1-6])$/.exec(header.name);
  if (headingMatch) {
    return Number(headingMatch[1]);
  }

  const ariaLevel = findTextAttribute(header, 'aria-level')?.value;
  return ariaLevel && /^[1-6]$/.test(ariaLevel) ? Number(ariaLevel) : null;
}

function getItemParts(item: TmplAstElement): AccordionItemParts | null {
  const header = findDirectChildElement(item, (child) => hasAttributeOrInput(child, 'ngbAccordionHeader'));
  const titleButton = header
    ? findDirectChildElement(header, (child) => hasAttributeOrInput(child, 'ngbAccordionButton'))
    : undefined;
  const collapse = findDirectChildElement(item, (child) => hasAttributeOrInput(child, 'ngbAccordionCollapse'));
  const body =
    (collapse && findDirectChildElement(collapse, (child) => hasAttributeOrInput(child, 'ngbAccordionBody'))) ??
    findDirectChildElement(item, (child) => hasAttributeOrInput(child, 'ngbAccordionBody'));

  return header && titleButton && body ? { header, titleButton, collapse, body } : null;
}

function hasNonI18nButtonAttributes(button: TmplAstElement): boolean {
  return (
    button.attributes.some(
      (attribute) => attribute.name !== 'ngbAccordionButton' && !attribute.name.startsWith('i18n')
    ) ||
    button.inputs.length > 0 ||
    button.outputs.length > 0 ||
    button.references.length > 0
  );
}

function hasNonCanonicalStructure(parts: AccordionItemParts): boolean {
  const allowedHeaderAttributes = new Set(['ngbAccordionHeader', 'aria-level']);
  return (
    !hasOnlyAttributes(parts.header, allowedHeaderAttributes) ||
    hasNonI18nButtonAttributes(parts.titleButton) ||
    (!!parts.collapse && !hasOnlyAttributes(parts.collapse, new Set(['ngbAccordionCollapse']))) ||
    !hasOnlyAttributes(parts.body, new Set(['ngbAccordionBody']))
  );
}

function hasOutput(element: TmplAstElement, name: string): boolean {
  return !!findBoundEvent(element, name);
}

function hasPreEventConflict(element: TmplAstElement): boolean {
  return (
    (hasOutput(element, 'show') && hasOutput(element, 'shown')) ||
    (hasOutput(element, 'hide') && hasOutput(element, 'hidden'))
  );
}

function getLegacyReference(element: TmplAstElement, value: string): TmplAstReference | undefined {
  return element.references.find((reference) => reference.value === value);
}

function hasSelectablePattern(host: TmplAstElement): boolean {
  const classes = getStaticClassTokens(host);
  const hostSource = host.sourceSpan.start.file.content.slice(host.sourceSpan.start.offset, host.sourceSpan.end.offset);
  return (
    classes.includes('df-accordion-radio') ||
    findTextAttribute(host, 'role')?.value === 'radiogroup' ||
    /\btype\s*=\s*["']radio["']/.test(hostSource)
  );
}

function hasCustomHostClass(host: TmplAstElement): boolean {
  return getStaticClassTokens(host).some((className) => !LEGACY_HOST_CLASSES.has(className));
}

function getHostTodos(host: TmplAstElement, itemParts: Array<AccordionItemParts | null>): MigrationTodo[] {
  const todos: MigrationTodo[] = [
    {
      code: 'accordion.review',
      message: 'This accordion was migrated automatically. Verify behavior and visual appearance.'
    }
  ];

  if (hasDynamicClassBinding(host)) {
    todos.push({
      code: 'accordion.dynamic-class',
      message: 'Dynamic accordion classes were preserved. Verify they do not depend on legacy accordion markup.'
    });
  }

  if (hasCustomHostClass(host)) {
    todos.push({
      code: 'accordion.custom-classes',
      message: 'Custom accordion classes were preserved. Verify that they still target the new DOM structure.'
    });
  }

  if (getLegacyReference(host, 'ngbAccordion')) {
    todos.push({
      code: 'accordion.programmatic-api',
      marker: 'human',
      message: 'Template reference export was removed. Verify programmatic calls because the new API returns promises.'
    });
  }

  if (hasOutput(host, 'show') || hasOutput(host, 'hide')) {
    todos.push({
      code: 'accordion.pre-event',
      marker: 'human',
      message: 'Legacy show/hide pre-events were mapped to post-change outputs. Verify timing-sensitive behavior.'
    });
  }

  if (hasPreEventConflict(host)) {
    todos.push({
      code: 'accordion.event-conflict',
      marker: 'human',
      message: 'Pre-event and post-event handlers were combined on the same output. Verify timing-sensitive behavior.'
    });
  }

  if (itemParts.some((parts) => !parts)) {
    todos.push({
      code: 'accordion.non-canonical-structure',
      marker: 'human',
      message: 'Some accordion items do not use the canonical ngbAccordion header/body structure and were not migrated.'
    });
  }

  return todos;
}

function getHardStopHostTodos(host: TmplAstElement, itemParts: Array<AccordionItemParts | null>): MigrationTodo[] {
  const todos: MigrationTodo[] = [];

  if (hasSelectablePattern(host)) {
    todos.push({
      code: 'accordion.selectable-pattern',
      marker: 'human',
      message: 'Selectable/radio accordion markup was not migrated. Convert it to df-accordion-selectable manually.'
    });
  }

  if (itemParts.length === 0 || itemParts.some((parts) => !parts)) {
    todos.push({
      code: 'accordion.non-canonical-structure',
      marker: 'human',
      message: 'Accordion items do not use the canonical ngbAccordion header/body structure and were not migrated.'
    });
  }

  if (itemParts.some((parts) => parts && hasNonCanonicalStructure(parts))) {
    todos.push({
      code: 'accordion.non-canonical-structure',
      marker: 'human',
      message: 'Accordion header/body attributes were not migrated. Convert this structure manually.'
    });
  }

  return todos;
}

function getHostHeadingLevel(itemParts: AccordionItemParts[], todos: MigrationTodo[]): number {
  const levels = itemParts
    .map(({ header }) => getHeaderLevel(header))
    .filter((level): level is number => level !== null);
  const uniqueLevels = new Set(levels);

  if (uniqueLevels.size === 1 && levels.length === itemParts.length) {
    return levels[0];
  }

  todos.push({
    code: 'accordion.heading-level',
    marker: 'human',
    message: 'itemHeadingLevel was set to 2 because legacy header levels were missing or inconsistent.'
  });
  return 2;
}

function getStaticClassAttributeText(attribute: TmplAstTextAttribute): string {
  const tokens = attribute.value.split(/\s+/).filter(Boolean);
  const remainingTokens = tokens.filter((className) => !LEGACY_HOST_CLASSES.has(className));

  return remainingTokens.length > 0 ? `class="${remainingTokens.join(' ')}"` : '';
}

function getHostAttributes(
  host: TmplAstElement,
  headingLevel: number,
  itemResults: AccordionItemRenderResult[]
): RenderedAttribute[] {
  const attributes: RenderedAttribute[] = [];
  const classes = getStaticClassTokens(host);
  const showOutput = findBoundEvent(host, 'show');
  const shownOutput = findBoundEvent(host, 'shown');
  const hideOutput = findBoundEvent(host, 'hide');
  const hiddenOutput = findBoundEvent(host, 'hidden');
  const subtitleTypes = itemResults
    .map(({ subtitleType }) => subtitleType)
    .filter((subtitleType): subtitleType is 'inline' | 'block' => subtitleType !== null);

  for (const reference of host.references) {
    attributes.push({
      start: reference.sourceSpan.start.offset,
      text: reference.value === 'ngbAccordion' ? `#${reference.name}` : getSourceText(reference)
    });
  }

  for (const attribute of host.attributes) {
    if (attribute.name === 'ngbAccordion') {
      continue;
    }
    if (attribute.name === 'class') {
      attributes.push({
        start: attribute.sourceSpan.start.offset,
        text: getStaticClassAttributeText(attribute)
      });
      continue;
    }
    attributes.push({ start: attribute.sourceSpan.start.offset, text: getSourceText(attribute) });
  }

  for (const input of host.inputs) {
    const source = getSourceText(input);
    if (input.name === 'ngbAccordion') {
      continue;
    }
    if (input.name === 'destroyOnHide') {
      attributes.push({
        start: input.sourceSpan.start.offset,
        text: renameAttributeSource(source, 'destroyOnHide', 'itemDestroyOnHide')
      });
      continue;
    }
    if (input.name === 'animation') {
      attributes.push({
        start: input.sourceSpan.start.offset,
        text: renameAttributeSource(source, 'animation', 'animated')
      });
      continue;
    }
    attributes.push({ start: input.sourceSpan.start.offset, text: source });
  }

  for (const output of host.outputs) {
    const source = getSourceText(output);
    if (output.name === 'show') {
      attributes.push({
        start: output.sourceSpan.start.offset,
        text: renderEventSource('itemShown', combineEventHandlers(output, shownOutput))
      });
      continue;
    }
    if (output.name === 'shown') {
      if (showOutput) {
        continue;
      }
      attributes.push({
        start: output.sourceSpan.start.offset,
        text: renameAttributeSource(source, 'shown', 'itemShown')
      });
      continue;
    }
    if (output.name === 'hide') {
      attributes.push({
        start: output.sourceSpan.start.offset,
        text: renderEventSource('itemHidden', combineEventHandlers(output, hiddenOutput))
      });
      continue;
    }
    if (output.name === 'hidden') {
      if (hideOutput) {
        continue;
      }
      attributes.push({
        start: output.sourceSpan.start.offset,
        text: renameAttributeSource(source, 'hidden', 'itemHidden')
      });
      continue;
    }
    attributes.push({ start: output.sourceSpan.start.offset, text: source });
  }

  attributes.push({ start: host.startSourceSpan.end.offset, text: `itemHeadingLevel="${headingLevel}"` });
  if (classes.includes('df-accordion-sm')) {
    attributes.push({ start: host.startSourceSpan.end.offset, text: 'size="sm"' });
  }
  if (classes.includes('df-accordion-lg')) {
    attributes.push({ start: host.startSourceSpan.end.offset, text: 'size="lg"' });
  }
  if (classes.includes('df-accordion-withsep')) {
    attributes.push({ start: host.startSourceSpan.end.offset, text: 'separator' });
  }
  if (classes.includes('df-accordion-reverse')) {
    attributes.push({ start: host.startSourceSpan.end.offset, text: 'arrowPosition="start"' });
  }
  if (itemResults.some(({ hasNumber }) => hasNumber)) {
    attributes.push({ start: host.startSourceSpan.end.offset, text: 'addon="number"' });
  }
  if (subtitleTypes.length > 0) {
    attributes.push({
      start: host.startSourceSpan.end.offset,
      text: `subtitleType="${subtitleTypes.includes('block') ? 'block' : 'inline'}"`
    });
  }

  return attributes;
}

function getExpression(attribute: TmplAstBoundAttribute): string {
  return attribute.valueSpan?.toString() ?? '';
}

function getExpandedAttribute(input: TmplAstBoundAttribute, todos: MigrationTodo[]): string {
  const expression = getExpression(input).trim();

  if (expression === 'false') {
    return 'expanded="true"';
  }
  if (expression === 'true') {
    return 'expanded="false"';
  }

  todos.push({
    code: 'accordion.dynamic-collapsed',
    message: 'Dynamic collapsed state was inverted to expanded. Verify the expression still matches the intended state.'
  });
  return `[expanded]="!(${expression})"`;
}

function getStaticExpandedAttribute(attribute: TmplAstTextAttribute, todos: MigrationTodo[]): string {
  if (attribute.value === 'false') {
    return 'expanded="true"';
  }
  if (attribute.value === 'true') {
    return 'expanded="false"';
  }

  todos.push({
    code: 'accordion.dynamic-collapsed',
    marker: 'human',
    message: 'Static collapsed value was not a boolean literal. Verify the migrated expanded input manually.'
  });
  return renameAttributeSource(getSourceText(attribute), 'collapsed', 'expanded');
}

function getItemAttributes(item: TmplAstElement, todos: MigrationTodo[]): RenderedAttribute[] {
  const attributes: RenderedAttribute[] = [];

  for (const reference of item.references) {
    if (reference.value === 'ngbAccordionItem') {
      todos.push({
        code: 'accordion.programmatic-api',
        marker: 'human',
        message:
          'Item template reference export was removed. Verify programmatic calls because the new API returns promises.'
      });
      attributes.push({ start: reference.sourceSpan.start.offset, text: `#${reference.name}` });
    } else {
      attributes.push({ start: reference.sourceSpan.start.offset, text: getSourceText(reference) });
    }
  }

  for (const attribute of item.attributes) {
    if (attribute.name === 'ngbAccordionItem') {
      if (attribute.value) {
        attributes.push({
          start: attribute.sourceSpan.start.offset,
          text: renameAttributeSource(getSourceText(attribute), 'ngbAccordionItem', 'id')
        });
      }
      continue;
    }
    if (attribute.name === 'collapsed') {
      attributes.push({ start: attribute.sourceSpan.start.offset, text: getStaticExpandedAttribute(attribute, todos) });
      continue;
    }
    if (attribute.name === 'class') {
      todos.push({
        code: 'accordion.custom-classes',
        message: 'Custom accordion item classes were preserved. Verify that they still target the new DOM structure.'
      });
    }
    attributes.push({ start: attribute.sourceSpan.start.offset, text: getSourceText(attribute) });
  }

  for (const input of item.inputs) {
    const source = getSourceText(input);
    if (input.name === 'ngbAccordionItem') {
      attributes.push({
        start: input.sourceSpan.start.offset,
        text: renameAttributeSource(source, 'ngbAccordionItem', 'id')
      });
      continue;
    }
    if (input.name === 'collapsed') {
      attributes.push({ start: input.sourceSpan.start.offset, text: getExpandedAttribute(input, todos) });
      continue;
    }
    attributes.push({ start: input.sourceSpan.start.offset, text: source });
  }

  for (const output of item.outputs) {
    const source = getSourceText(output);
    if (output.name === 'show') {
      todos.push({
        code: 'accordion.pre-event',
        marker: 'human',
        message:
          'Legacy show pre-event was mapped to shown. Verify the behavior because the new output fires after expansion.'
      });
      attributes.push({ start: output.sourceSpan.start.offset, text: renameAttributeSource(source, 'show', 'shown') });
      continue;
    }
    if (output.name === 'hide') {
      todos.push({
        code: 'accordion.pre-event',
        marker: 'human',
        message:
          'Legacy hide pre-event was mapped to hidden. Verify the behavior because the new output fires after collapse.'
      });
      attributes.push({ start: output.sourceSpan.start.offset, text: renameAttributeSource(source, 'hide', 'hidden') });
      continue;
    }
    attributes.push({ start: output.sourceSpan.start.offset, text: source });
  }

  return attributes;
}

function unwrapBodyTemplate(source: string): string {
  const trimmed = source.trim();
  const match = /^<ng-template\s*>([\s\S]*)<\/ng-template>$/.exec(trimmed);
  return match ? match[1] : source;
}

function indentContent(content: string, indentation: string): string {
  return content
    .split(/\r?\n/)
    .map((line) => (line.trim() ? `${indentation}${line.trimEnd()}` : line))
    .join('\n');
}

function renderTemplateBlock(attribute: string, content: string, itemIndent: string, extraAttributes = ''): string {
  const trimmed = content.trim();
  const attributes = `${attribute}${extraAttributes ? ` ${extraAttributes}` : ''}`;

  if (!trimmed.includes('\n')) {
    return `${itemIndent}  <ng-template ${attributes}>${trimmed}</ng-template>`;
  }

  return `${itemIndent}  <ng-template ${attributes}>\n${indentContent(trimmed, `${itemIndent}    `)}\n${itemIndent}  </ng-template>`;
}

function getTitleTemplateAttributes(button: TmplAstElement): string {
  return button.attributes
    .filter((attribute) => attribute.name.startsWith('i18n'))
    .map(getSourceText)
    .join(' ');
}

function escapeAttributeValue(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function renderAccordionItem(item: TmplAstElement, parts: AccordionItemParts): AccordionItemRenderResult {
  const todos: MigrationTodo[] = [];
  const content = item.sourceSpan.start.file.content;
  const itemIndent = getLineIndent(content, item.sourceSpan.start.offset);
  const itemAttributes = getItemAttributes(item, todos);
  const title = getElementInnerSource(parts.titleButton);
  const migratedTitle = migrateTitleContent(title, parts.titleButton);
  const body = unwrapBodyTemplate(getElementInnerSource(parts.body));

  if (!migratedTitle.subtitle && migratedTitle.hasRemainingLegacySubtitle) {
    todos.push({
      code: 'accordion.subtitle',
      marker: 'human',
      message:
        'Legacy .df-subtitle markup was preserved because the subtitle content is complex. Convert it to the item subtitle input manually.'
    });
  }

  if (migratedTitle.number) {
    itemAttributes.push({
      start: item.startSourceSpan.end.offset,
      text: `number="${escapeAttributeValue(migratedTitle.number)}"`
    });
  }
  if (migratedTitle.subtitle) {
    itemAttributes.push({
      start: item.startSourceSpan.end.offset,
      text: `subtitle="${escapeAttributeValue(migratedTitle.subtitle)}"`
    });
  }

  const titleTemplate = renderTemplateBlock(
    'dfAccordionItemTitle',
    migratedTitle.title,
    itemIndent,
    getTitleTemplateAttributes(parts.titleButton)
  );
  const bodyTemplate = renderTemplateBlock('dfAccordionItemBody', body, itemIndent);
  const renderedItemAttributes = renderAttributes(itemAttributes);

  return {
    text: `<df-accordion-item${renderedItemAttributes ? ` ${renderedItemAttributes}` : ''}>\n${titleTemplate}\n${bodyTemplate}\n${itemIndent}</df-accordion-item>`,
    todos,
    hasNumber: !!migratedTitle.number,
    subtitleType: migratedTitle.subtitleType
  };
}

export function migrateAccordionTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];
  const matches = getAccordionMatches(template);
  const hostMatches = matches.filter(({ element }) => isLegacyAccordionHost(element));
  const itemMatches = matches.filter(({ element }) => isLegacyAccordionItem(element));

  for (const hostMatch of hostMatches) {
    const hostItems = itemMatches.filter((itemMatch) => getNearestAccordionHost(itemMatch) === hostMatch.element);
    const itemParts = hostItems.map(({ element }) => getItemParts(element));
    const hardStopTodos = getHardStopHostTodos(hostMatch.element, itemParts);

    if (hardStopTodos.length > 0) {
      editTemplateTodos(hostMatch.element, hardStopTodos, edits);
      continue;
    }

    const canonicalItemParts = itemParts as AccordionItemParts[];
    const itemResults = hostItems.map(({ element }, index) => renderAccordionItem(element, canonicalItemParts[index]));
    const hostTodos = getHostTodos(hostMatch.element, canonicalItemParts);
    const headingLevel = getHostHeadingLevel(canonicalItemParts, hostTodos);
    const hostAttributes = getHostAttributes(hostMatch.element, headingLevel, itemResults);
    editTemplateTodos(hostMatch.element, hostTodos, edits);

    edits.push(replaceStartTag(hostMatch.element, 'df-accordion', hostAttributes));
    const endTagEdit = editEndTagName(hostMatch.element, 'df-accordion');
    if (endTagEdit) {
      edits.push(endTagEdit);
    }

    for (const [index, itemMatch] of hostItems.entries()) {
      const result = itemResults[index];
      editTemplateTodos(itemMatch.element, result.todos, edits);
      edits.push(replaceElement(itemMatch.element, result.text));
    }

    standaloneImports.push(...ACCORDION_IMPORTS);
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

export function countLegacyAccordionUsages(template: string): number {
  return getAccordionMatches(template).filter(({ element }) => isLegacyAccordionHost(element)).length;
}
