import { parseTemplate, TmplAstBoundEvent, TmplAstElement, TmplAstNode, TmplAstTemplate } from '@angular/compiler';
import { createTemplateMigrationResult } from '../../shared/template-result';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findBoundEvent,
  findTemplateElements,
  getDescendantElements,
  getStartTagInsertOffset,
  getStaticClassTokens,
  TemplateEdit,
  visitTemplateNodes
} from '../../shared/template-edits';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { ComponentMigrationTemplateResult, StandaloneImportRequirement } from '../../shared/types';

const MODAL_IMPORT = '@design-factory/angular/modal';
const LEGACY_SECTION_CLASSES = new Set(['modal-header', 'modal-body', 'modal-footer']);
const SECONDARY_ACTION_CLASSES = new Set(['me-auto', 'mr-auto']);

interface ModalTemplateGroup {
  closeNames: Set<string>;
  dismissNames: Set<string>;
  elements: TmplAstElement[];
  dynamicSections: TmplAstElement[];
  headers: TmplAstElement[];
  bodies: TmplAstElement[];
  footers: TmplAstElement[];
  newHeaders: TmplAstElement[];
}

interface HeaderAnalysis {
  closeButton: TmplAstElement;
  closeLabelTodo?: MigrationTodo;
  heading: TmplAstElement;
}

function hasStaticClass(element: TmplAstElement, className: string): boolean {
  return getStaticClassTokens(element).includes(className);
}

function isLegacyModalElement(element: TmplAstElement): boolean {
  return (
    getStaticClassTokens(element).some((className) => LEGACY_SECTION_CLASSES.has(className)) ||
    hasDynamicLegacySectionClass(element) ||
    element.attributes.some((attribute) => attribute.name === 'ngbAutofocus')
  );
}

function hasDynamicLegacySectionClass(element: TmplAstElement): boolean {
  const sectionClass = /(?:^|[^\w-])modal-(?:header|body|footer)(?=$|[^\w-])/;
  return element.inputs.some((input) => sectionClass.test(input.name) || sectionClass.test(getNodeText(input)));
}

export function countLegacyModalUsages(template: string): number {
  return findTemplateElements(template, isLegacyModalElement).length;
}

function getContainingTemplate(element: TmplAstElement, templates: TmplAstTemplate[]): TmplAstTemplate | undefined {
  return templates
    .filter(
      (template) =>
        template.sourceSpan.start.offset <= element.sourceSpan.start.offset &&
        template.sourceSpan.end.offset >= element.sourceSpan.end.offset
    )
    .sort(
      (left, right) =>
        left.sourceSpan.end.offset -
        left.sourceSpan.start.offset -
        (right.sourceSpan.end.offset - right.sourceSpan.start.offset)
    )[0];
}

function getModalTemplateGroups(template: string): ModalTemplateGroup[] {
  const parsed = parseTemplate(template, 'component-template.html', {
    preserveWhitespaces: true,
    preserveLineEndings: true
  });
  const templates: TmplAstTemplate[] = [];
  const elements: TmplAstElement[] = [];

  visitTemplateNodes(parsed.nodes, (node) => {
    if (node instanceof TmplAstTemplate) {
      templates.push(node);
    } else if (node instanceof TmplAstElement) {
      elements.push(node);
    }
  });

  const groups = new Map<TmplAstTemplate | null, TmplAstElement[]>();
  for (const element of elements) {
    const owner = getContainingTemplate(element, templates) ?? null;
    const ownerElements = groups.get(owner) ?? [];
    ownerElements.push(element);
    groups.set(owner, ownerElements);
  }

  return [...groups.entries()]
    .map(([owner, groupElements]) => ({
      closeNames: new Set([
        'close',
        ...(owner?.variables.filter((variable) => variable.value === 'close').map((variable) => variable.name) ?? [])
      ]),
      dismissNames: new Set([
        'dismiss',
        ...(owner?.variables.filter((variable) => variable.value === 'dismiss').map((variable) => variable.name) ?? [])
      ]),
      elements: groupElements,
      dynamicSections: groupElements.filter(hasDynamicLegacySectionClass),
      headers: groupElements.filter((element) => hasStaticClass(element, 'modal-header')),
      bodies: groupElements.filter((element) => hasStaticClass(element, 'modal-body')),
      footers: groupElements.filter((element) => hasStaticClass(element, 'modal-footer')),
      newHeaders: groupElements.filter((element) => element.name === 'df-modal-header')
    }))
    .filter(
      (group) =>
        group.dynamicSections.length > 0 ||
        group.headers.length > 0 ||
        group.bodies.length > 0 ||
        group.footers.length > 0
    );
}

function getNodeText(node: Pick<TmplAstNode, 'sourceSpan'>): string {
  return node.sourceSpan.start.file.content.slice(node.sourceSpan.start.offset, node.sourceSpan.end.offset);
}

function isAllowedHeading(heading: TmplAstElement): boolean {
  const allowedAttributes = new Set(['class', 'i18n']);
  return (
    /^h[1-6]$/.test(heading.name) &&
    getStaticClassTokens(heading).every((className) => className === 'modal-title') &&
    heading.attributes.every((attribute) => allowedAttributes.has(attribute.name)) &&
    heading.inputs.length === 0 &&
    heading.outputs.length === 0
  );
}

function getClickSource(click: TmplAstBoundEvent): string {
  const content = click.sourceSpan.start.file.content;
  return content.slice(click.handlerSpan.start.offset, click.handlerSpan.end.offset).trim();
}

function getModalAction(
  expression: string,
  closeNames: Set<string>,
  dismissNames: Set<string>
): { kind: 'close' | 'dismiss'; argument: string } | null {
  const match = expression.match(/^(?:(?:this\.)?([A-Za-z_$][\w$]*)\.)?([A-Za-z_$][\w$]*)\s*\(([\s\S]*)\)\s*;?$/);
  if (!match) {
    return null;
  }

  const [, owner, method, argument] = match;
  if (owner) {
    return method === 'close' || method === 'dismiss' ? { kind: method, argument: argument.trim() } : null;
  }
  if (closeNames.has(method)) {
    return { kind: 'close', argument: argument.trim() };
  }
  return dismissNames.has(method) ? { kind: 'dismiss', argument: argument.trim() } : null;
}

function isStandardCloseButton(element: TmplAstElement, group: ModalTemplateGroup): boolean {
  const classes = getStaticClassTokens(element);
  const click = findBoundEvent(element, 'click');
  const action = click ? getModalAction(getClickSource(click), group.closeNames, group.dismissNames) : null;
  const allowedAttributes = new Set(['aria-label', 'class', 'title', 'type']);

  return (
    element.name === 'button' &&
    classes.some((className) => className === 'close' || className === 'btn-close') &&
    action?.kind === 'dismiss' &&
    isStandardDismissArgument(action.argument) &&
    element.attributes.every((attribute) => allowedAttributes.has(attribute.name)) &&
    element.inputs.length === 0 &&
    element.outputs.length === 1
  );
}

function analyzeHeader(header: TmplAstElement, group: ModalTemplateGroup): HeaderAnalysis | null {
  if (
    getStaticClassTokens(header).some((className) => className !== 'modal-header') ||
    header.attributes.some((attribute) => attribute.name !== 'class') ||
    header.inputs.length > 0 ||
    header.outputs.length > 0
  ) {
    return null;
  }

  const directElements = header.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
  const headings = directElements.filter(isAllowedHeading);
  const closeButtons = directElements.filter((element) => isStandardCloseButton(element, group));
  const hasOtherElements = directElements.some(
    (element) => !headings.includes(element) && !closeButtons.includes(element)
  );
  const hasOtherContent = header.children.some(
    (child) => !(child instanceof TmplAstElement) && getNodeText(child).trim() !== ''
  );

  if (headings.length !== 1 || closeButtons.length !== 1 || hasOtherElements || hasOtherContent) {
    return null;
  }

  const [closeButton] = closeButtons;
  const ariaLabel = closeButton.attributes.find((attribute) => attribute.name === 'aria-label');
  const hasCustomCloseLabel =
    closeButton.attributes.some((attribute) => attribute.name === 'title') ||
    (ariaLabel !== undefined && ariaLabel.value.trim().toLowerCase() !== 'close');
  return {
    closeButton,
    heading: headings[0],
    closeLabelTodo: hasCustomCloseLabel
      ? {
          code: 'modal.close-label',
          message:
            'The legacy close button label was replaced by the standardized modal header button. Move any required custom label to ariaCloseButtonLabel.'
        }
      : undefined
  };
}

function removeAttributeEdit(
  element: TmplAstElement,
  attribute: { sourceSpan: { start: { offset: number }; end: { offset: number } } }
): TemplateEdit {
  const content = element.sourceSpan.start.file.content;
  const start = attribute.sourceSpan.start.offset;
  return {
    start: /\s/.test(content[start - 1] ?? '') ? start - 1 : start,
    end: attribute.sourceSpan.end.offset,
    text: ''
  };
}

function insertAttributeEdit(element: TmplAstElement, text: string): TemplateEdit {
  const offset = getStartTagInsertOffset(element);
  return { start: offset, end: offset, text: ` ${text}` };
}

function editSectionElement(element: TmplAstElement, className: string, tagName: string, edits: TemplateEdit[]) {
  editStartTagName(element, tagName, edits);
  editEndTagName(element, tagName, edits);
  editStaticClassTokens(element, new Set([className]), edits);
}

function editHeader(header: TmplAstElement, analysis: HeaderAnalysis, edits: TemplateEdit[]) {
  editSectionElement(header, 'modal-header', 'df-modal-header', edits);

  const headingStartTag = getNodeText({ sourceSpan: analysis.heading.startSourceSpan });
  const i18n = headingStartTag.match(/\si18n(?:\s*=\s*(?:"[^"]*"|'[^']*'))?/);
  if (i18n) {
    edits.push(insertAttributeEdit(header, i18n[0].trim()));
  }

  edits.push(
    {
      start: analysis.heading.startSourceSpan.start.offset,
      end: analysis.heading.startSourceSpan.end.offset,
      text: ''
    },
    ...(analysis.heading.endSourceSpan
      ? [
          {
            start: analysis.heading.endSourceSpan.start.offset,
            end: analysis.heading.endSourceSpan.end.offset,
            text: ''
          }
        ]
      : []),
    { start: analysis.closeButton.sourceSpan.start.offset, end: analysis.closeButton.sourceSpan.end.offset, text: '' }
  );
}

function isStandardDismissArgument(argument: string): boolean {
  if (argument === '') {
    return true;
  }

  const literal = argument.match(/^(['"])([\s\S]*)\1$/)?.[2]?.toLowerCase();
  return literal === 'cancel' || literal === 'cross click' || literal === 'close click';
}

function editActionButton(
  button: TmplAstElement,
  group: ModalTemplateGroup,
  edits: TemplateEdit[]
): StandaloneImportRequirement[] {
  const click = findBoundEvent(button, 'click');
  if (!click) {
    return [];
  }

  const expression = getClickSource(click);
  const action = getModalAction(expression, group.closeNames, group.dismissNames);
  if (!action) {
    const actionNames = [...group.closeNames, ...group.dismissNames, 'close', 'dismiss']
      .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|');
    if (new RegExp(`\\b(?:${actionNames})\\s*\\(`).test(expression)) {
      editTemplateTodos(
        button,
        [
          {
            code: 'modal.action-handler',
            message:
              'This click handler combines modal control with other work. Keep the handler and migrate its modal call manually.'
          }
        ],
        edits
      );
    }
    return [];
  }

  if (action.kind === 'dismiss' && !isStandardDismissArgument(action.argument)) {
    editTemplateTodos(
      button,
      [
        {
          code: 'modal.dismiss-reason',
          message:
            'This action uses an application-specific dismissal reason. Choose a standardized reason or model it as a successful close result.'
        }
      ],
      edits
    );
    return [];
  }

  edits.push(removeAttributeEdit(button, click));
  const symbolName = action.kind === 'close' ? 'DfModalClose' : 'DfModalDismiss';
  const attribute =
    action.kind === 'close' && action.argument
      ? `[dfModalClose]="${action.argument}"`
      : action.kind === 'close'
        ? 'dfModalClose'
        : 'dfModalDismiss';
  edits.push(insertAttributeEdit(button, attribute));
  return [{ moduleName: MODAL_IMPORT, symbolName }];
}

function editSecondaryActions(footer: TmplAstElement, edits: TemplateEdit[]): StandaloneImportRequirement[] {
  const imports: StandaloneImportRequirement[] = [];
  const directElements = footer.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);

  for (const element of directElements) {
    if (!getStaticClassTokens(element).some((className) => SECONDARY_ACTION_CLASSES.has(className))) {
      continue;
    }

    editStaticClassTokens(element, SECONDARY_ACTION_CLASSES, edits);
    edits.push(
      {
        start: element.sourceSpan.start.offset,
        end: element.sourceSpan.start.offset,
        text: '<df-modal-secondary-actions>'
      },
      {
        start: element.sourceSpan.end.offset,
        end: element.sourceSpan.end.offset,
        text: '</df-modal-secondary-actions>'
      }
    );
    imports.push({ moduleName: MODAL_IMPORT, symbolName: 'DfModalSecondaryActions' });
  }

  return imports;
}

function editAutofocus(template: string, edits: TemplateEdit[], removedRanges: Array<{ start: number; end: number }>) {
  for (const element of findTemplateElements(template, (candidate) =>
    candidate.attributes.some((attribute) => attribute.name === 'ngbAutofocus')
  )) {
    if (
      removedRanges.some(
        (range) => element.sourceSpan.start.offset >= range.start && element.sourceSpan.end.offset <= range.end
      )
    ) {
      continue;
    }
    const attribute = element.attributes.find((candidate) => candidate.name === 'ngbAutofocus');
    if (!attribute) {
      continue;
    }
    const start = attribute.sourceSpan.start.offset;
    edits.push({ start, end: start + 'ngbAutofocus'.length, text: 'autofocus' });
  }
}

export function migrateModalTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const imports: StandaloneImportRequirement[] = [];
  const removedRanges: Array<{ start: number; end: number }> = [];

  for (const group of getModalTemplateGroups(template)) {
    const todoTarget = group.headers[0] ?? group.bodies[0] ?? group.footers[0];

    if (group.dynamicSections.length > 0) {
      editTemplateTodos(
        group.dynamicSections[0],
        [
          {
            code: 'modal.dynamic-structure',
            message:
              'A legacy modal section is selected through a dynamic class binding. Rebuild the conditional modal and inline composition explicitly before migrating this group.'
          }
        ],
        edits
      );
      continue;
    }

    const hasOneHeader = group.headers.length === 1 && group.newHeaders.length === 0;
    const alreadyHasNewHeader = group.headers.length === 0 && group.newHeaders.length === 1;
    const headerAnalysis = hasOneHeader ? analyzeHeader(group.headers[0], group) : null;

    if (!alreadyHasNewHeader && !headerAnalysis) {
      editTemplateTodos(
        todoTarget,
        [
          group.headers.length === 0
            ? {
                code: 'modal.header-required',
                marker: 'human',
                message:
                  'The new modal requires DfModalHeader. Add a standard heading and close behavior before migrating this modal structure.'
              }
            : {
                code: 'modal.custom-header',
                marker: 'human',
                message:
                  'This header has custom structure, actions, classes, or close behavior. Rebuild it with DfModalHeader without relying on custom modal hooks.'
              }
        ],
        edits
      );
      continue;
    }

    if (headerAnalysis) {
      editHeader(group.headers[0], headerAnalysis, edits);
      removedRanges.push({
        start: headerAnalysis.closeButton.sourceSpan.start.offset,
        end: headerAnalysis.closeButton.sourceSpan.end.offset
      });
      imports.push({ moduleName: MODAL_IMPORT, symbolName: 'DfModalHeader' });
      editTemplateTodos(
        group.headers[0],
        [
          {
            code: 'modal.review',
            message: 'This modal structure was migrated automatically. Verify behavior and visual appearance.'
          },
          ...(headerAnalysis.closeLabelTodo ? [headerAnalysis.closeLabelTodo] : [])
        ],
        edits
      );
    }

    for (const body of group.bodies) {
      editSectionElement(body, 'modal-body', 'df-modal-body', edits);
      imports.push({ moduleName: MODAL_IMPORT, symbolName: 'DfModalBody' });
    }

    for (const footer of group.footers) {
      editSectionElement(footer, 'modal-footer', 'df-modal-actions', edits);
      imports.push({ moduleName: MODAL_IMPORT, symbolName: 'DfModalActions' });
      imports.push(...editSecondaryActions(footer, edits));
    }

    for (const section of [...group.bodies, ...group.footers]) {
      for (const button of getDescendantElements(section).filter((element) => element.name === 'button')) {
        imports.push(...editActionButton(button, group, edits));
      }
    }
  }

  editAutofocus(template, edits, removedRanges);

  return createTemplateMigrationResult(template, edits, imports);
}
