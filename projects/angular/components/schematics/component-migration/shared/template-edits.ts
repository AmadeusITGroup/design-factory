import {
  BindingType,
  Interpolation,
  parseTemplate,
  TmplAstBoundAttribute,
  TmplAstBoundEvent,
  TmplAstElement,
  TmplAstNode,
  TmplAstTemplate,
  TmplAstTextAttribute
} from '@angular/compiler';
import { getNodeChildCollections } from './control-flow';

export interface TemplateEdit {
  start: number;
  end: number;
  text: string;
}

export interface TemplateElementMatch {
  element: TmplAstElement;
  ancestors: TmplAstElement[];
  hasStructuralDirective?: boolean;
}

export type ClassAttribute = TmplAstTextAttribute | TmplAstBoundAttribute;

export function applyTemplateEdits(template: string, edits: TemplateEdit[]): string {
  if (edits.length === 0) {
    return template;
  }

  assertDisjointTemplateEdits(edits);

  const content = edits
    .slice()
    .sort((a, b) => b.start - a.start || b.end - a.end)
    .reduce((content, edit) => content.slice(0, edit.start) + edit.text + content.slice(edit.end), template);
  return removeWhitespaceOnlyLines(content);
}

/**
 * Guards against overlapping edits, which `applyTemplateEdits` cannot apply correctly: it slices
 * the accumulated content using each edit's own (original, pre-edit) offsets, which is only valid
 * when edit ranges are pairwise disjoint. Edits that merely touch (one starts exactly where
 * another ends, including several zero-width insertions at the very same point, e.g. multiple TODO
 * comments before the same element) are fine, though note that `applyTemplateEdits` processes
 * edits in descending start order, so several zero-width edits at the same position end up
 * applied in *reverse* of their input array order. A genuine overlap silently corrupts the output
 * instead of failing (the outer edit's stale `end` offset ends up pointing partway through text
 * already replaced by the inner edit), so this is a loud, descriptive failure instead.
 */
function assertDisjointTemplateEdits(edits: TemplateEdit[]) {
  const sortedEdits = [...edits].sort((a, b) => a.start - b.start || a.end - b.end);
  for (let index = 1; index < sortedEdits.length; index++) {
    const previous = sortedEdits[index - 1];
    const current = sortedEdits[index];
    if (current.start < previous.end) {
      throw new Error(
        `Overlapping template edits: [${previous.start}, ${previous.end}) ${JSON.stringify(previous.text)} ` +
          `overlaps [${current.start}, ${current.end}) ${JSON.stringify(current.text)}.`
      );
    }
  }
}

export function replaceElement(element: TmplAstElement, text: string): TemplateEdit {
  return {
    start: element.sourceSpan.start.offset,
    end: element.sourceSpan.end.offset,
    text
  };
}

export function getElementInnerSource(element: TmplAstElement): string {
  const content = element.sourceSpan.start.file.content;
  const start = element.startSourceSpan.end.offset;
  const end = element.endSourceSpan?.start.offset ?? element.sourceSpan.end.offset;
  return content.slice(start, end);
}

function removeWhitespaceOnlyLines(content: string): string {
  return content.replace(/^[ \t]+(?:\r?\n)/gm, '');
}

export function visitTemplateNodes(
  nodes: TmplAstNode[],
  visitor: (node: TmplAstNode, ancestors: TmplAstElement[], parent: TmplAstNode | null) => void,
  ancestors: TmplAstElement[] = [],
  parent: TmplAstNode | null = null
) {
  for (const node of nodes) {
    visitor(node, ancestors, parent);
    const childAncestors = node instanceof TmplAstElement ? [...ancestors, node] : ancestors;

    for (const children of getNodeChildCollections(node)) {
      visitTemplateNodes(children, visitor, childAncestors, node);
    }
  }
}

function isStructuralDirectiveHost(parent: TmplAstNode | null, element: TmplAstElement): boolean {
  return (
    parent instanceof TmplAstTemplate &&
    parent.tagName === element.name &&
    parent.sourceSpan.start.offset === element.sourceSpan.start.offset &&
    parent.sourceSpan.end.offset === element.sourceSpan.end.offset
  );
}

export function findTemplateElements(
  template: string,
  predicate: (element: TmplAstElement) => boolean
): TmplAstElement[] {
  const parsedTemplate = parseTemplate(template, 'component-template.html', {
    preserveWhitespaces: true,
    preserveLineEndings: true
  });
  const elements: TmplAstElement[] = [];

  visitTemplateNodes(parsedTemplate.nodes, (node) => {
    if (node instanceof TmplAstElement && predicate(node)) {
      elements.push(node);
    }
  });

  return elements;
}

export function findTemplateElementsWithAncestors(
  template: string,
  predicate: (element: TmplAstElement) => boolean
): TemplateElementMatch[] {
  const parsedTemplate = parseTemplate(template, 'component-template.html', {
    preserveWhitespaces: true,
    preserveLineEndings: true
  });
  const elements: TemplateElementMatch[] = [];

  visitTemplateNodes(parsedTemplate.nodes, (node, ancestors, parent) => {
    if (node instanceof TmplAstElement && predicate(node)) {
      elements.push({ element: node, ancestors, hasStructuralDirective: isStructuralDirectiveHost(parent, node) });
    }
  });

  return elements;
}

export function findTextAttribute(element: TmplAstElement, name: string): TmplAstTextAttribute | undefined {
  return element.attributes.find((attribute) => attribute.name === name);
}

export function findBoundAttribute(element: TmplAstElement, name: string): TmplAstBoundAttribute | undefined {
  return element.inputs.find((attribute) => attribute.name === name);
}

/** Finds a `[class.className]="expr"` binding (i.e. a `BindingType.Class` input named `className`). */
export function findClassBinding(element: TmplAstElement, className: string): TmplAstBoundAttribute | undefined {
  return element.inputs.find((input) => input.type === BindingType.Class && input.name === className);
}

/**
 * Removes any `role` attribute/binding (static or bound, whatever its value) from `element`.
 * Radio group containers (`df-radio-group`/`df-radio-button-group`) own their ARIA role, so a
 * legacy `role` left over from the original markup - whatever value it carries - must never be
 * forwarded onto the generated element. Both a static `role` and a bound `[attr.role]` can be
 * present on the same source element at once, so both are removed rather than just the first one
 * found.
 */
export function removeRoleAttribute(element: TmplAstElement, edits: TemplateEdit[]): void {
  const staticRole = findTextAttribute(element, 'role');
  if (staticRole) {
    edits.push(removeTextAttribute(staticRole));
  }
  const boundRole = findBoundAttribute(element, 'role');
  if (boundRole) {
    edits.push(removeTextAttribute(boundRole));
  }
}

export function hasAttributeOrInput(element: TmplAstElement, names: string | Set<string>): boolean {
  const matches = typeof names === 'string' ? (name: string) => name === names : (name: string) => names.has(name);
  return (
    element.attributes.some((attribute) => matches(attribute.name)) ||
    element.inputs.some((input) => matches(input.name))
  );
}

export function isInterpolatedClassAttribute(attribute: TmplAstBoundAttribute): boolean {
  const value = attribute.value as { ast?: unknown };
  return attribute.name === 'class' && value.ast instanceof Interpolation;
}

export function findStaticOrInterpolatedClassAttribute(element: TmplAstElement): ClassAttribute | undefined {
  return findTextAttribute(element, 'class') ?? element.inputs.find(isInterpolatedClassAttribute);
}

export function findBoundEvent(element: TmplAstElement, name: string): TmplAstBoundEvent | undefined {
  return element.outputs.find((output) => output.name === name);
}

export function getStartTagInsertOffset(element: TmplAstElement): number {
  const content = element.startSourceSpan.start.file.content;
  const tagEndOffset = element.startSourceSpan.end.offset;
  return content[tagEndOffset - 2] === '/' ? tagEndOffset - 2 : tagEndOffset - 1;
}

export function getStartTagAttributesOffset(element: TmplAstElement): number {
  return element.startSourceSpan.start.offset + element.name.length + 1;
}

export function insertStartTagAttributes(
  element: TmplAstElement,
  attributes: string | string[],
  edits: TemplateEdit[]
) {
  const text = Array.isArray(attributes) ? attributes.join(' ') : attributes;
  if (!text) {
    return;
  }

  const offset = getStartTagInsertOffset(element);
  edits.push({ start: offset, end: offset, text: ` ${text}` });
}

export function editStartTagName(element: TmplAstElement, tagName: string, edits: TemplateEdit[]) {
  const start = element.startSourceSpan.start.offset + 1;
  edits.push({
    start,
    end: start + element.name.length,
    text: tagName
  });
}

export function editEndTagName(element: TmplAstElement, tagName: string, edits: TemplateEdit[]) {
  if (
    !element.endSourceSpan ||
    (element.endSourceSpan.start.offset === element.startSourceSpan.start.offset &&
      element.endSourceSpan.end.offset === element.startSourceSpan.end.offset)
  ) {
    return;
  }

  const start = element.endSourceSpan.start.offset + 2;
  edits.push({
    start,
    end: start + element.name.length,
    text: tagName
  });
}

export function removeTextAttribute(attribute: Pick<ClassAttribute | TmplAstBoundEvent, 'sourceSpan'>): TemplateEdit {
  const content = attribute.sourceSpan.start.file.content;
  const start = attribute.sourceSpan.start.offset;
  return {
    start: /\s/.test(content[start - 1] ?? '') ? start - 1 : start,
    end: attribute.sourceSpan.end.offset,
    text: ''
  };
}

export function getStaticClassTokens(element: TmplAstElement): string[] {
  return findTextAttribute(element, 'class')?.value.split(/\s+/).filter(Boolean) ?? [];
}

export function hasAnyStaticClass(element: TmplAstElement, classNames: Set<string>): boolean {
  return getStaticClassTokens(element).some((className) => classNames.has(className));
}

export function hasClassBinding(element: TmplAstElement, classNames: Set<string>): boolean {
  return element.inputs.some((input) => input.type === BindingType.Class && classNames.has(input.name));
}

export function editStaticClassTokens(element: TmplAstElement, removableClasses: Set<string>, edits: TemplateEdit[]) {
  const classAttribute = findTextAttribute(element, 'class');
  if (!classAttribute) {
    return;
  }

  const remainingClasses = classAttribute.value
    .split(/\s+/)
    .filter((className) => className && !removableClasses.has(className));
  if (remainingClasses.length === 0) {
    edits.push(removeTextAttribute(classAttribute));
  } else if (classAttribute.valueSpan) {
    edits.push({
      start: classAttribute.valueSpan.start.offset,
      end: classAttribute.valueSpan.end.offset,
      text: remainingClasses.join(' ')
    });
  }
}

/**
 * Removes class tokens from the static parts of an interpolated class attribute (`class="a b {{ expr }}"`), leaving
 * the interpolations untouched.
 */
export function editInterpolatedClassTokens(
  element: TmplAstElement,
  removableClasses: Set<string>,
  edits: TemplateEdit[]
) {
  const classAttribute = element.inputs.find(isInterpolatedClassAttribute);
  const valueSpan = classAttribute?.valueSpan;
  if (!valueSpan) {
    return;
  }

  const segments = valueSpan.toString().split(/(\{\{[\s\S]*?\}\})/);
  const text = segments
    .map((segment, index) => {
      if (index % 2 === 1) {
        return segment;
      }
      const kept = segment.split(/(\s+)/).filter((part, partIndex, parts) => {
        const isRemoved = partIndex % 2 === 0 && removableClasses.has(part);
        const isWhitespaceAfterRemoved = partIndex % 2 === 1 && removableClasses.has(parts[partIndex - 1]);
        return !isRemoved && !isWhitespaceAfterRemoved;
      });
      return kept.join('');
    })
    .join('');
  if (text !== valueSpan.toString()) {
    edits.push({ start: valueSpan.start.offset, end: valueSpan.end.offset, text });
  }
}

export function getStaticOrInterpolatedClassTokens(element: TmplAstElement): string[] {
  const classAttribute = findStaticOrInterpolatedClassAttribute(element);
  const fallbackValue = typeof classAttribute?.value === 'string' ? classAttribute.value : '';
  const value = classAttribute?.valueSpan?.toString() ?? fallbackValue;
  return value.split(/\s+/).filter(Boolean);
}

export function hasDynamicClassBinding(element: TmplAstElement): boolean {
  return (
    !!findTextAttribute(element, 'ngClass') ||
    element.inputs.some(
      (input) => input.name === 'class' || input.name === 'ngClass' || input.type === BindingType.Class
    )
  );
}

export function getDescendantElements(element: TmplAstElement): TmplAstElement[] {
  const descendants: TmplAstElement[] = [];
  visitTemplateNodes(element.children, (node) => {
    if (node instanceof TmplAstElement) {
      descendants.push(node);
    }
  });
  return descendants;
}
