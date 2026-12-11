import {
  AST,
  ASTWithSource,
  ImplicitReceiver,
  parseTemplate,
  PropertyRead,
  ThisReceiver,
  TmplAstBoundAttribute,
  TmplAstElement,
  TmplAstForLoopBlock,
  TmplAstIfBlock,
  TmplAstNode,
  TmplAstSwitchBlock,
  TmplAstTemplate,
  TmplAstTextAttribute
} from '@angular/compiler';
import { editStandaloneComponentImports } from '../shared/component-imports';
import { getNodeChildCollections, getSignificantChildren, isWhitespaceTextNode } from '../shared/control-flow';
import {
  detectItemValueBinding,
  getConsumedValueBindingAttributeNames,
  LegacyValueBinding,
  renderGroupValueBindingAttribute,
  resolveGroupValueBinding,
  ResolvedLegacyValueBinding
} from '../shared/legacy-value-binding';
import {
  getGroupNameResolution,
  getInitialCheckedValueAttribute,
  getI18nAttributesText,
  getNameBinding,
  getPreservedAttributesText as getSharedPreservedAttributesText,
  getValueAttribute,
  hasStaticCheckedAttribute,
  renderRadioOptionMarkup,
  NameBinding,
  ValueAttribute
} from '../shared/legacy-item-attributes';
import {
  editEndTagName,
  editStartTagName,
  getElementInnerSource,
  getStaticClassTokens,
  hasAnyStaticClass,
  hasAttributeOrInput,
  insertStartTagAttributes,
  removeRoleAttribute,
  removeTextAttribute,
  TemplateEdit
} from '../shared/template-edits';
import { createTemplateMigrationResult } from '../shared/template-result';
import {
  ComponentMigrationDefinition,
  ComponentMigrationSourceContext,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { migrateRadioStyle } from './steps/styles';
import { getRadioChannelKeys, groupBySharedChannel } from './steps/grouping';
import { editRadioTemplateTodos } from './steps/template-todos';

const RADIO_IMPORT_MODULE = '@design-factory/angular/radio';
const FORM_FIELD_IMPORT_MODULE = '@design-factory/angular/form-field';
const RADIO_INPUT_CLASS = new Set(['form-check-input']);
const FORM_CHECK_CLASS = new Set(['form-check']);
const FORM_CHECK_LABEL_CLASS = new Set(['form-check-label']);
const INVALID_FEEDBACK_CLASS = new Set(['invalid-feedback']);
const ACCESSIBLE_NAME_ATTRIBUTES = new Set(['aria-label', 'aria-labelledby']);
/**
 * A radio anchor whose climb toward its `fieldset`/`role="radiogroup"` container passes through
 * one of these first is excluded from migration entirely: it drives accordion panel
 * expand/collapse or card selection, not a `df-radio-group`-worthy form control (see the
 * `accordion-radio` and `cards-selectable` legacy demos).
 */
const CARD_HOST_CLASS = new Set(['card']);
const DIRECT_RADIO_IMPORTS: StandaloneImportRequirement[] = [
  { moduleName: RADIO_IMPORT_MODULE, symbolName: 'DfRadioGroup' },
  { moduleName: RADIO_IMPORT_MODULE, symbolName: 'DfRadio' }
];

/**
 * A single legacy radio anchor (`<input type="radio" class="form-check-input" ...>`), resolved
 * independently of whichever group/container it will end up in.
 *
 * `itemRoot` is the node whose *structural parent* is where container-resolution
 * (`climbToContainer`) starts climbing from: it is the anchor's wrapping `<label>` when the
 * anchor's parent is a `<label>`, otherwise the anchor `<input>` itself.
 *
 * `replaceStart`/`replaceEnd` bound the exact source range to overwrite with the rendered
 * `<df-radio>` - the anchor plus its resolved label content, nothing more (so any other sibling
 * content that isn't part of the label, e.g. a popover trigger, is left untouched).
 */
interface RadioAnchor {
  input: TmplAstElement;
  itemRoot: TmplAstElement;
  replaceStart: number;
  replaceEnd: number;
  labelContent: string;
  missingLabel: boolean;
  hostClassAttribute: string | null;
  valueAttribute: ValueAttribute | null;
  staticChecked: boolean;
  nameBinding: NameBinding | null;
  binding: LegacyValueBinding | null;
  /**
   * `i18n`/`i18n-*` attributes from the label/span element whose content became `labelContent`
   * (its own start tag - and thus these attributes - is otherwise discarded, since only its inner
   * content is preserved). Rendered attribute source text (e.g. `i18n="@@id"`), empty when the
   * resolved label had no such attribute or when there was no wrapping label/span at all.
   */
  labelI18nAttributes: string;
  /** Source attributes preserved on the generated `<df-radio>`, excluding group-level bindings. */
  preservedAttributes: string;
}

/**
 * A "multi-slot" node exposes more than one *mutually exclusive* child collection (e.g. an
 * `@if`/`@else if`/`@else` chain's `branches`, a `@switch`'s `cases`, a `@defer`'s
 * `placeholder`/`loading`/`error`, or a `@for`'s `empty` alongside its main body): at most one of
 * those collections ever renders at a time. It is never safe to treat such a node's flattened
 * child collections as one linear, simultaneously-rendered sibling list (see `narrowBoundaryScope`).
 */
function isMultiSlotContainer(node: TmplAstNode): boolean {
  return getNodeChildCollections(node).length > 1;
}

/** Maps every node to its structural parent (the nearest enclosing element/block/template). */
function buildParentMap(nodes: TmplAstNode[], parent: TmplAstNode | null, map: Map<TmplAstNode, TmplAstNode | null>) {
  for (const node of nodes) {
    map.set(node, parent);
    for (const children of getNodeChildCollections(node)) {
      buildParentMap(children, node, map);
    }
  }
}

function collectAnchorInputs(nodes: TmplAstNode[], anchors: TmplAstElement[] = []): TmplAstElement[] {
  for (const node of nodes) {
    if (node instanceof TmplAstElement && isAnchorInput(node)) {
      anchors.push(node);
    }
    for (const children of getNodeChildCollections(node)) {
      collectAnchorInputs(children, anchors);
    }
  }
  return anchors;
}

function collectTemplateReferences(nodes: TmplAstNode[], referenceMap: Map<string, TmplAstTemplate>) {
  for (const node of nodes) {
    if (node instanceof TmplAstTemplate) {
      for (const reference of node.references) {
        if (!referenceMap.has(reference.name)) {
          referenceMap.set(reference.name, node);
        }
      }
    }
    for (const children of getNodeChildCollections(node)) {
      collectTemplateReferences(children, referenceMap);
    }
  }
}

function getSimpleIdentifierName(ast: AST): string | null {
  const unwrapped = ast instanceof ASTWithSource ? ast.ast : ast;
  if (
    unwrapped instanceof PropertyRead &&
    (unwrapped.receiver instanceof ImplicitReceiver || unwrapped.receiver instanceof ThisReceiver)
  ) {
    return unwrapped.name;
  }
  return null;
}

function hasTemplateOutletBinding(node: TmplAstElement | TmplAstTemplate): boolean {
  const candidates: TmplAstBoundAttribute[] = [...node.inputs];
  if (node instanceof TmplAstTemplate) {
    for (const attribute of node.templateAttrs) {
      if (!(attribute instanceof TmplAstTextAttribute)) {
        candidates.push(attribute);
      }
    }
  }
  return candidates.some((input) => input.name === 'ngTemplateOutlet');
}

function getTemplateOutletReferenceName(node: TmplAstElement | TmplAstTemplate): string | null {
  const candidates: TmplAstBoundAttribute[] = [...node.inputs];
  if (node instanceof TmplAstTemplate) {
    for (const attribute of node.templateAttrs) {
      if (attribute instanceof TmplAstTextAttribute) {
        continue;
      }
      candidates.push(attribute);
    }
  }

  const outletBinding = candidates.find((input) => input.name === 'ngTemplateOutlet');
  return outletBinding ? getSimpleIdentifierName(outletBinding.value) : null;
}

/** Every node with a bare `*ngTemplateOutlet="ref"` binding, keyed by the `<ng-template>` it resolves to. */
function collectOutletCallSites(
  nodes: TmplAstNode[],
  referenceMap: Map<string, TmplAstTemplate>,
  result: Map<TmplAstTemplate, Array<TmplAstElement | TmplAstTemplate>> = new Map()
): Map<TmplAstTemplate, Array<TmplAstElement | TmplAstTemplate>> {
  for (const node of nodes) {
    if (node instanceof TmplAstElement || node instanceof TmplAstTemplate) {
      const referenceName = getTemplateOutletReferenceName(node);
      const template = referenceName ? referenceMap.get(referenceName) : undefined;
      if (template) {
        const callSites = result.get(template) ?? [];
        callSites.push(node);
        result.set(template, callSites);
      }
    }
    for (const children of getNodeChildCollections(node)) {
      collectOutletCallSites(children, referenceMap, result);
    }
  }
  return result;
}

function hasStaticTypeRadio(element: TmplAstElement): boolean {
  return (
    element.name === 'input' &&
    element.attributes.some((attribute) => attribute.name === 'type' && attribute.value === 'radio')
  );
}

function isAnchorInput(element: TmplAstElement): boolean {
  return hasStaticTypeRadio(element) && hasAnyStaticClass(element, RADIO_INPUT_CLASS);
}

function isDivOrSpanElement(node: TmplAstNode): node is TmplAstElement {
  return node instanceof TmplAstElement && (node.name === 'div' || node.name === 'span');
}

function isFormCheckDivOrSpan(element: TmplAstElement): boolean {
  return isDivOrSpanElement(element) && hasAnyStaticClass(element, FORM_CHECK_CLASS);
}

function isRadioLabelElement(element: TmplAstElement): boolean {
  return (element.name === 'label' || element.name === 'span') && hasAnyStaticClass(element, FORM_CHECK_LABEL_CLASS);
}

function isWrapperElement(element: TmplAstElement): boolean {
  return (
    element.name === 'fieldset' ||
    element.attributes.some((attribute) => attribute.name === 'role' && attribute.value === 'radiogroup')
  );
}

function getLegendElement(wrapper: TmplAstElement): TmplAstElement | null {
  for (const child of wrapper.children) {
    if (child instanceof TmplAstElement && child.name === 'legend') {
      return child;
    }
    if (!isWhitespaceTextNode(child)) {
      break;
    }
  }
  return null;
}

function hasAccessibleNameAttribute(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, ACCESSIBLE_NAME_ATTRIBUTES);
}

function getPreservedRadioClassAttribute(
  input: TmplAstElement,
  parent: TmplAstElement | null,
  parentRemovedClasses: Set<string>
): string | null {
  const classes = [
    ...getStaticClassTokens(input).filter((className) => className !== 'form-check-input'),
    ...(parent ? getStaticClassTokens(parent).filter((className) => !parentRemovedClasses.has(className)) : [])
  ];
  const uniqueClasses = [...new Set(classes)];
  return uniqueClasses.length > 0 ? `class="${uniqueClasses.join(' ')}"` : null;
}

/** Returns source attributes that are not consumed by the generated radio group. */
function getPreservedAttributesText(element: TmplAstElement, binding: LegacyValueBinding | null): string {
  return getSharedPreservedAttributesText(element, getConsumedValueBindingAttributeNames(binding));
}

function isUnsupportedRadioContent(node: TmplAstNode): boolean {
  return (
    node instanceof TmplAstIfBlock ||
    node instanceof TmplAstForLoopBlock ||
    node instanceof TmplAstSwitchBlock ||
    node instanceof TmplAstTemplate
  );
}

/** Like `getElementInnerSource`, but excludes one nested child's own markup from the result. */
function getElementContentWithoutChild(element: TmplAstElement, child: TmplAstElement): string {
  const content = element.sourceSpan.start.file.content;
  const elementStart = element.startSourceSpan.end.offset;
  const elementEnd = element.endSourceSpan?.start.offset ?? element.sourceSpan.end.offset;
  const childStart = child.sourceSpan.start.offset;
  const childEnd = child.sourceSpan.end.offset;
  return (content.slice(elementStart, childStart) + content.slice(childEnd, elementEnd)).trim();
}

/**
 * Resolves everything about a single anchor `<input>` independently of the group/container it
 * will end up in: its label content (always succeeds - a missing label still produces a
 * `<df-radio>`, flagged via `missingLabel`), the exact source span to replace, and its
 * value/name/value-binding metadata.
 *
 * Label resolution has three modes, tried in order:
 *  1. The anchor's parent is a `<label>`: the whole `<label>` (minus the anchor's own markup) is
 *     consumed as the label, and the entire `<label>` is replaced.
 *  2. The anchor's next significant sibling is an explicit `.form-check-label` `<span>`/`<label>`:
 *     only that element's inner content is consumed as the label; the replaced range covers the
 *     anchor plus that sibling, nothing else (so any further sibling content, e.g. a popover
 *     trigger, is left untouched).
 *  3. Fallback: gather a leading contiguous run of "simple" sibling content (text, interpolation,
 *     plain elements) as the label, stopping before any unsupported block (`@if`/`@for`/
 *     `<ng-template>`) so such content is never accidentally swallowed as raw label text.
 */
function resolveRadioAnchor(input: TmplAstElement, parentMap: Map<TmplAstNode, TmplAstNode | null>): RadioAnchor {
  const binding = detectItemValueBinding(input);
  const shared = {
    valueAttribute: getValueAttribute(input),
    staticChecked: hasStaticCheckedAttribute(input),
    nameBinding: getNameBinding(input),
    binding,
    preservedAttributes: getPreservedAttributesText(input, binding)
  };

  const parent = parentMap.get(input);
  if (parent instanceof TmplAstElement && parent.name === 'label') {
    const content = getElementContentWithoutChild(parent, input);
    return {
      input,
      itemRoot: parent,
      replaceStart: parent.sourceSpan.start.offset,
      replaceEnd: parent.sourceSpan.end.offset,
      labelContent: content,
      missingLabel: content === '',
      hostClassAttribute: getPreservedRadioClassAttribute(input, parent, FORM_CHECK_LABEL_CLASS),
      labelI18nAttributes: getI18nAttributesText(parent),
      ...shared
    };
  }

  if (!(parent instanceof TmplAstElement)) {
    return {
      input,
      itemRoot: input,
      replaceStart: input.sourceSpan.start.offset,
      replaceEnd: input.sourceSpan.end.offset,
      labelContent: '',
      missingLabel: true,
      hostClassAttribute: getPreservedRadioClassAttribute(input, null, new Set()),
      labelI18nAttributes: '',
      ...shared
    };
  }

  const significantChildren = getSignificantChildren(parent.children);
  const inputIndex = significantChildren.indexOf(input);
  const siblings = inputIndex === -1 ? [] : significantChildren.slice(inputIndex + 1);
  const [firstSibling] = siblings;
  const hostClassAttribute = getPreservedRadioClassAttribute(
    input,
    isFormCheckDivOrSpan(parent) ? parent : null,
    FORM_CHECK_CLASS
  );

  if (firstSibling instanceof TmplAstElement && isRadioLabelElement(firstSibling)) {
    const content = getElementInnerSource(firstSibling).trim();
    return {
      input,
      itemRoot: input,
      replaceStart: input.sourceSpan.start.offset,
      replaceEnd: firstSibling.sourceSpan.end.offset,
      labelContent: content,
      missingLabel: content === '',
      hostClassAttribute,
      labelI18nAttributes: getI18nAttributesText(firstSibling),
      ...shared
    };
  }

  let end = input.sourceSpan.end.offset;
  for (const sibling of siblings) {
    if ((sibling instanceof TmplAstElement && isAnchorInput(sibling)) || isUnsupportedRadioContent(sibling)) {
      break;
    }
    end = sibling.sourceSpan.end.offset;
  }
  const content = input.sourceSpan.start.file.content.slice(input.sourceSpan.end.offset, end).trim();
  return {
    input,
    itemRoot: input,
    replaceStart: input.sourceSpan.start.offset,
    replaceEnd: content === '' ? input.sourceSpan.end.offset : end,
    labelContent: content,
    missingLabel: content === '',
    hostClassAttribute,
    labelI18nAttributes: '',
    ...shared
  };
}

interface ClimbResult {
  kind: 'wrapper' | 'ambiguous-template' | 'boundary' | 'excluded';
  /**
   * The stopping node: a `fieldset`/`role="radiogroup"` element, a multi-caller (or zero-caller)
   * `<ng-template>`, the `ngbAccordionHeader`/`.card` element that excluded this anchor, or
   * whatever non-passthrough node halted the climb (`null` when the climb reached the top of the
   * template without finding one).
   */
  node: TmplAstElement | TmplAstTemplate | null;
  /**
   * The highest passthrough node reached while climbing - i.e. the node whose own structural
   * parent is `node` (or, when `node` is `null`, a top-level template node). Equal to
   * `anchor.itemRoot` when no passthrough ancestor was climbed at all. Always equal to
   * `path[path.length - 1]`.
   */
  entryNode: TmplAstNode;
  /** Every `div.form-check` passed through while climbing this anchor (to be unwrapped in the output). */
  formCheckDivsToUnwrap: TmplAstElement[];
  /**
   * Every node passed through while climbing, in leaf-to-root order, starting with `anchor.itemRoot`
   * and ending with `entryNode`. Used to narrow an overly wide "boundary" scope down to the
   * lowest common ancestor actually shared by every anchor in the final group (see
   * `narrowBoundaryScope`), since climbing a single anchor in isolation cannot know how far its
   * *group* actually needs to climb.
   */
  path: TmplAstNode[];
}

/**
 * Walks up from `anchor.itemRoot`, passing through `@for`/`@if`/`div` ancestors (removing
 * `div.form-check` wrappers along the way) and transparently hopping through a single-caller
 * `<ng-template>` to its call site, until it finds the group's container
 * (`fieldset`/`role="radiogroup"`, checked before generic `div` traversal since a `<div
 * role="radiogroup">` must stop the climb rather than being treated as a plain passthrough div),
 * an ambiguous multi-/zero-caller `<ng-template>`, or some other node it cannot pass through (the
 * "boundary" case, including reaching the top of the template).
 *
 * If the climb passes through an `ngbAccordionHeader` element or a `.card` element before it
 * reaches that container, the anchor is `'excluded'` instead: it drives accordion panel
 * expand/collapse or card selection (see the `accordion-radio` and `cards-selectable` legacy
 * demos), not a `df-radio-group`-worthy form control, regardless of what `role="radiogroup"` might
 * exist further up.
 */
function climbToContainer(
  anchor: RadioAnchor,
  parentMap: Map<TmplAstNode, TmplAstNode | null>,
  callSites: Map<TmplAstTemplate, Array<TmplAstElement | TmplAstTemplate>>
): ClimbResult {
  const formCheckDivsToUnwrap: TmplAstElement[] = [];
  const path: TmplAstNode[] = [anchor.itemRoot];
  let current = parentMap.get(anchor.itemRoot) ?? null;

  while (current) {
    if (
      current instanceof TmplAstElement &&
      (hasAttributeOrInput(current, 'ngbAccordionHeader') || hasAnyStaticClass(current, CARD_HOST_CLASS))
    ) {
      return { kind: 'excluded', node: current, entryNode: path[path.length - 1], formCheckDivsToUnwrap, path };
    }

    if (current instanceof TmplAstElement && isWrapperElement(current)) {
      return { kind: 'wrapper', node: current, entryNode: path[path.length - 1], formCheckDivsToUnwrap, path };
    }

    if (isDivOrSpanElement(current)) {
      if (isFormCheckDivOrSpan(current)) {
        formCheckDivsToUnwrap.push(current);
      }
      path.push(current);
      current = parentMap.get(current) ?? null;
      continue;
    }

    if (
      current instanceof TmplAstForLoopBlock ||
      current instanceof TmplAstIfBlock ||
      current instanceof TmplAstSwitchBlock
    ) {
      path.push(current);
      current = parentMap.get(current) ?? null;
      continue;
    }

    if (current instanceof TmplAstTemplate && !hasTemplateOutletBinding(current)) {
      const calls = callSites.get(current) ?? [];
      if (calls.length === 1) {
        path.push(calls[0]);
        current = parentMap.get(calls[0]) ?? null;
        continue;
      }
      return {
        kind: calls.length === 0 ? 'boundary' : 'ambiguous-template',
        node: current,
        entryNode: path[path.length - 1],
        formCheckDivsToUnwrap,
        path
      };
    }

    return {
      kind: 'boundary',
      node: current instanceof TmplAstElement ? current : null,
      entryNode: path[path.length - 1],
      formCheckDivsToUnwrap,
      path
    };
  }

  return { kind: 'boundary', node: null, entryNode: path[path.length - 1], formCheckDivsToUnwrap, path };
}

interface RadioFinalGroup {
  anchors: RadioAnchor[];
  /** Representative climb result (kind/node are identical for every anchor in the group by construction). */
  stop: ClimbResult;
  anchorClimbs: Map<RadioAnchor, ClimbResult>;
}

/** A stable key identifying a climb's stopping point, used to split candidate groups by container. */
function getClimbBoundaryKey(climb: ClimbResult, nodeIds: Map<TmplAstNode, number>): string {
  if (climb.node === null) {
    return 'root';
  }
  let id = nodeIds.get(climb.node);
  if (id === undefined) {
    id = nodeIds.size;
    nodeIds.set(climb.node, id);
  }
  return `${climb.kind}:${id}`;
}

/**
 * Splits each channel-based candidate group further by container boundary. Since `parentMap` is
 * deterministic, two anchors that reach the very same node while climbing must have identical
 * continuations above that point, so splitting by climb-stop node identity is sufficient to
 * implement "split candidate groups whenever they cross a fieldset/radiogroup/template boundary",
 * without needing a separate ancestor-path-intersection check.
 */
function splitByContainer(
  candidateGroups: RadioAnchor[][],
  climbResults: Map<RadioAnchor, ClimbResult>
): RadioFinalGroup[] {
  const nodeIds = new Map<TmplAstNode, number>();
  const finalGroups: RadioFinalGroup[] = [];
  for (const candidateGroup of candidateGroups) {
    const byBoundary = new Map<string, RadioAnchor[]>();
    for (const anchor of candidateGroup) {
      const climb = climbResults.get(anchor)!;
      const key = getClimbBoundaryKey(climb, nodeIds);
      const group = byBoundary.get(key) ?? [];
      group.push(anchor);
      byBoundary.set(key, group);
    }
    for (const anchors of byBoundary.values()) {
      const anchorClimbs = new Map(anchors.map((anchor) => [anchor, climbResults.get(anchor)!] as const));
      finalGroups.push({ anchors, stop: climbResults.get(anchors[0])!, anchorClimbs });
    }
  }
  return finalGroups;
}

/**
 * A physical `fieldset`/`role="radiogroup"` element (or a multi-/zero-caller `<ng-template>`) can
 * only be transformed once. If channel-based grouping produced more than one final group whose
 * climb stops at the very same such node (e.g. two radios inside one `role="radiogroup"` wrapper
 * using entirely different, incompatible value bindings), they must be merged back into a single
 * group before further processing: combining their anchors and re-resolving the binding is
 * guaranteed to surface as `mixed` (since, by construction, none of their channel keys matched),
 * which correctly leaves the whole physical container as untouched legacy markup with one
 * `radio.mixed-form-binding` TODO, instead of each group independently (and invalidly) renaming
 * the same element.
 */
function mergeSharedContainerGroups(finalGroups: RadioFinalGroup[]): RadioFinalGroup[] {
  const byNode = new Map<TmplAstElement | TmplAstTemplate, RadioFinalGroup[]>();
  const standalone: RadioFinalGroup[] = [];

  for (const group of finalGroups) {
    if ((group.stop.kind === 'wrapper' || group.stop.kind === 'ambiguous-template') && group.stop.node) {
      const bucket = byNode.get(group.stop.node) ?? [];
      bucket.push(group);
      byNode.set(group.stop.node, bucket);
    } else {
      standalone.push(group);
    }
  }

  const merged: RadioFinalGroup[] = [...standalone];
  for (const bucket of byNode.values()) {
    if (bucket.length === 1) {
      merged.push(bucket[0]);
      continue;
    }
    const anchors = bucket.flatMap((group) => group.anchors);
    const anchorClimbs = new Map<RadioAnchor, ClimbResult>();
    for (const group of bucket) {
      for (const [anchor, climb] of group.anchorClimbs) {
        anchorClimbs.set(anchor, climb);
      }
    }
    merged.push({ anchors, stop: bucket[0].stop, anchorClimbs });
  }
  return merged;
}

/** Renders one anchor's `<df-radio>` markup. `binding` is `null` in the no-form-binding case. */
function renderAnchorMarkup(anchor: RadioAnchor, binding: ResolvedLegacyValueBinding | null): string {
  return renderRadioOptionMarkup(
    'df-radio',
    anchor.valueAttribute,
    anchor.binding,
    binding,
    [anchor.hostClassAttribute, anchor.preservedAttributes, anchor.labelI18nAttributes],
    anchor.labelContent
  );
}

function replaceAnchor(anchor: RadioAnchor, markup: string, edits: TemplateEdit[]) {
  edits.push({ start: anchor.replaceStart, end: anchor.replaceEnd, text: markup });
}

/** Strips a `div.form-check`'s own opening/closing tags, leaving its inner content untouched in place. */
function unwrapDiv(div: TmplAstElement, edits: TemplateEdit[], unwrapped: Set<TmplAstElement>) {
  if (unwrapped.has(div)) {
    return;
  }
  unwrapped.add(div);
  edits.push({ start: div.startSourceSpan.start.offset, end: div.startSourceSpan.end.offset, text: '' });
  if (div.endSourceSpan) {
    edits.push({ start: div.endSourceSpan.start.offset, end: div.endSourceSpan.end.offset, text: '' });
  }
}

function getWrapperSize(wrapper: TmplAstElement, parentElement: TmplAstElement | null): 'sm' | 'lg' | null {
  const wrapperClasses = getStaticClassTokens(wrapper);
  if (wrapperClasses.includes('form-sm') !== wrapperClasses.includes('form-lg')) {
    return wrapperClasses.includes('form-sm') ? 'sm' : 'lg';
  }
  if (parentElement?.name !== 'form') {
    return null;
  }
  const parentClasses = getStaticClassTokens(parentElement);
  if (parentClasses.includes('form-sm') !== parentClasses.includes('form-lg')) {
    return parentClasses.includes('form-sm') ? 'sm' : 'lg';
  }
  return null;
}

function isInvalidFeedbackElement(element: TmplAstElement): boolean {
  return element.name === 'div' && hasAnyStaticClass(element, INVALID_FEEDBACK_CLASS);
}

function getNextSignificantSibling(nodes: TmplAstNode[], after: TmplAstNode): TmplAstElement | null {
  const index = nodes.indexOf(after);
  if (index === -1) {
    return null;
  }
  for (let cursor = index + 1; cursor < nodes.length; cursor++) {
    const node = nodes[cursor];
    if (isWhitespaceTextNode(node)) {
      continue;
    }
    return node instanceof TmplAstElement ? node : null;
  }
  return null;
}

/**
 * Finds the sibling array `node` actually lives in - its real structural parent's matching child
 * collection (via `getNodeChildCollections`), or `topLevelNodes` when `node` has no parent (a
 * template root node). Needed because a wrapper element being converted (e.g. a `fieldset`) is
 * frequently nested several levels deep (inside a `<form>`, an `@if`, etc.) rather than always
 * being a direct child of the template root.
 */
function getSiblingsOf(
  node: TmplAstNode,
  parentMap: Map<TmplAstNode, TmplAstNode | null>,
  topLevelNodes: TmplAstNode[]
): TmplAstNode[] {
  const parent = parentMap.get(node) ?? null;
  if (parent === null) {
    return topLevelNodes;
  }
  for (const collection of getNodeChildCollections(parent)) {
    if (collection.includes(node)) {
      return collection;
    }
  }
  return topLevelNodes;
}

/** The real structural parent element of `node`, or `null` if it has none or its parent isn't an element. */
function getParentElementOf(node: TmplAstNode, parentMap: Map<TmplAstNode, TmplAstNode | null>): TmplAstElement | null {
  const parent = parentMap.get(node) ?? null;
  return parent instanceof TmplAstElement ? parent : null;
}

/** Finds the contiguous `[first, last]` slice within `scopeNodes` spanned by `matchNodes`. */
function getEntryRange(
  scopeNodes: TmplAstNode[],
  matchNodes: Set<TmplAstNode>
): { first: TmplAstNode; last: TmplAstNode } | null {
  let firstIndex = -1;
  let lastIndex = -1;
  scopeNodes.forEach((node, index) => {
    if (matchNodes.has(node)) {
      if (firstIndex === -1) {
        firstIndex = index;
      }
      lastIndex = index;
    }
  });
  return firstIndex === -1 ? null : { first: scopeNodes[firstIndex], last: scopeNodes[lastIndex] };
}

interface BoundaryScope {
  /** The lowest common ancestor shared by every anchor's climb path, or `null` for the template root. */
  scopeNode: TmplAstNode | null;
  /** Per-anchor direct child of `scopeNode` that leads down to that anchor (its "entry point"). */
  entryNodes: Map<RadioAnchor, TmplAstNode>;
  /** `div.form-check` elements to unwrap, restricted to those strictly within `scopeNode`. */
  formCheckDivsToUnwrap: TmplAstElement[];
}

/**
 * A single anchor's own climb necessarily stops wherever *that anchor's* chain first hits a
 * non-passthrough node (or the template root) - it cannot know how far its eventual *group* needs
 * to climb. For a `boundary`-kind final group this over-climbs whenever the group's members
 * already share a common ancestor well below that point (e.g. several `.form-check` items directly
 * inside one non-`form-check` layout `<div>`, with nothing else above it needing to be climbed).
 * This finds the lowest common ancestor actually shared by every anchor's recorded `path` and
 * narrows the synthesized `<df-radio-group>` down to it, per the "insert it where it makes sense,
 * closest to the radios of the same group" requirement.
 */
function narrowBoundaryScope(group: RadioFinalGroup): BoundaryScope {
  if (group.anchors.length === 1) {
    // Nothing to narrow for a singleton group: reuse its own (only) climb result as-is.
    const anchor = group.anchors[0];
    const climb = group.anchorClimbs.get(anchor)!;
    return {
      scopeNode: climb.node,
      entryNodes: new Map([[anchor, climb.entryNode]]),
      formCheckDivsToUnwrap: climb.formCheckDivsToUnwrap
    };
  }

  const paths = group.anchors.map((anchor) => group.anchorClimbs.get(anchor)!.path);
  const reversedPaths = paths.map((path) => [...path].reverse());
  const minLength = Math.min(...reversedPaths.map((path) => path.length));

  let commonLength = 0;
  while (
    commonLength < minLength &&
    reversedPaths.every((path) => path[commonLength] === reversedPaths[0][commonLength])
  ) {
    commonLength++;
  }

  // A shared ancestor that is itself a multi-slot control-flow construct (an `@if`/`@else if`/
  // `@else` chain, a `@switch`, a `@defer` with `@placeholder`/`@loading`/`@error`, or a `@for`
  // with `@empty`) can never be used as `scopeNode`: whenever the common-prefix search above stops
  // there, it is necessarily because the anchors' next-deeper path entries diverge - i.e. the
  // group's members live in *different, mutually exclusive* slots of that construct (only one of
  // which ever renders at a time). Synthesizing the group there would place its open/close tags in
  // different branches, producing unbalanced markup in each. Back off to that construct's own
  // parent instead, treating the whole construct as the opaque single unit it already is for a
  // singleton group (see the early return above) and for the `wrapper`/`ambiguous-template`
  // branches (whose `contentNodes` never expand into `branches`/`cases`/`groups`/`empty` either).
  while (commonLength > 0 && isMultiSlotContainer(reversedPaths[0][commonLength - 1])) {
    commonLength--;
  }

  const scopeNode = commonLength > 0 ? reversedPaths[0][commonLength - 1] : group.stop.node;
  const entryNodes = new Map<RadioAnchor, TmplAstNode>();
  const formCheckDivsToUnwrap: TmplAstElement[] = [];

  group.anchors.forEach((anchor, index) => {
    const path = paths[index];
    const childIndex = path.length - 1 - commonLength;
    entryNodes.set(anchor, path[Math.max(childIndex, 0)]);
    for (const node of path.slice(0, Math.max(childIndex, 0) + 1)) {
      if (isFormCheckDivOrSpan(node as TmplAstElement)) {
        formCheckDivsToUnwrap.push(node as TmplAstElement);
      }
    }
  });

  return { scopeNode, entryNodes, formCheckDivsToUnwrap };
}

function getNodeSpan(node: TmplAstNode): { start: number; end: number } {
  const span = (node as { sourceSpan: { start: { offset: number }; end: { offset: number } } }).sourceSpan;
  return { start: span.start.offset, end: span.end.offset };
}

interface ProcessGroupOptions {
  topLevelNodes: TmplAstNode[];
  standaloneImports: StandaloneImportRequirement[];
  edits: TemplateEdit[];
  unwrappedDivs: Set<TmplAstElement>;
  parentMap: Map<TmplAstNode, TmplAstNode | null>;
  templateText: string;
}

function getTodoAnchorNode(group: RadioFinalGroup): TmplAstElement {
  if (group.stop.kind === 'wrapper' || group.stop.kind === 'ambiguous-template') {
    return group.stop.node as TmplAstElement;
  }
  return group.anchors[0].itemRoot;
}

function getAnchorReplacementNode(anchor: RadioAnchor): TmplAstElement {
  return anchor.itemRoot;
}

function getGroupInsertionNode(group: RadioFinalGroup, topLevelNodes: TmplAstNode[]): TmplAstElement {
  const { anchors, stop } = group;

  if (stop.kind === 'wrapper') {
    return stop.node as TmplAstElement;
  }

  if (stop.kind === 'ambiguous-template') {
    const contentNodes = getSignificantChildren((stop.node as TmplAstTemplate).children);
    return contentNodes.length > 0 ? (contentNodes[0] as TmplAstElement) : getAnchorReplacementNode(anchors[0]);
  }

  const scope = narrowBoundaryScope(group);
  const scopeNodes = scope.scopeNode === null ? topLevelNodes : getNodeChildCollections(scope.scopeNode).flat();
  const entryNodes = new Set(anchors.map((anchor) => scope.entryNodes.get(anchor)!));
  const range = getEntryRange(scopeNodes, entryNodes);
  if (!range) {
    return getAnchorReplacementNode(anchors[0]);
  }

  return range.first as TmplAstElement;
}

function processRadioGroup(group: RadioFinalGroup, options: ProcessGroupOptions) {
  const { edits } = options;
  const { anchors, stop } = group;
  const todoAnchor = getTodoAnchorNode(group);

  const resolution = resolveGroupValueBinding(anchors.map((anchor) => anchor.binding));

  if (resolution.failure === 'mixed' || resolution.failure === 'unsupported-checked-handler') {
    editRadioTemplateTodos(todoAnchor, edits, { mixedFormBinding: true });
    return;
  }

  if (
    anchors.some((anchor) => anchor.binding?.kind === 'checkedComparison' && anchor.binding.writeBack.kind === 'none')
  ) {
    editRadioTemplateTodos(todoAnchor, edits, { mixedFormBinding: true });
    return;
  }

  const groupAttributes: string[] = [];
  if (!resolution.binding) {
    // No reactive value source at all: still convert the logical radio group without adding a
    // binding. The group can remain uncontrolled and be bound manually later if needed.
    const initialValue = getInitialCheckedValueAttribute(anchors);
    if (initialValue) {
      groupAttributes.push(initialValue);
    }
  } else {
    const nameResolution = getGroupNameResolution(anchors.map((anchor) => anchor.nameBinding));
    if (nameResolution.failure) {
      editRadioTemplateTodos(todoAnchor, edits, { dynamicName: true });
      return;
    }

    groupAttributes.push(renderGroupValueBindingAttribute(resolution.binding));
    if (nameResolution.attributeText) {
      groupAttributes.push(nameResolution.attributeText);
    }
  }

  options.standaloneImports.push(...DIRECT_RADIO_IMPORTS);
  for (const anchor of anchors) {
    if (anchor.missingLabel) {
      editRadioTemplateTodos(anchor.input, edits, { missingLabel: true }, anchor.itemRoot);
    }
  }

  convertContainer(group, resolution.binding ?? null, groupAttributes, options);

  if (!resolution.binding) {
    editRadioTemplateTodos(
      todoAnchor,
      edits,
      { noFormBinding: true },
      getGroupInsertionNode(group, options.topLevelNodes)
    );
  }

  if (stop.kind === 'ambiguous-template') {
    editRadioTemplateTodos(
      stop.node as TmplAstElement,
      edits,
      { ambiguousContainer: true },
      getGroupInsertionNode(group, options.topLevelNodes)
    );
  }
  editRadioTemplateTodos(
    todoAnchor,
    edits,
    {
      migrated: true,
      missingAccessibleName:
        stop.kind !== 'wrapper' ||
        (!getLegendElement(stop.node as TmplAstElement) && !hasAccessibleNameAttribute(stop.node as TmplAstElement))
    },
    getGroupInsertionNode(group, options.topLevelNodes)
  );
}

/**
 * Applies the anchor replacements, `div.form-check` unwraps, and container transform/insertion
 * for one resolved group. When `resolvedBinding` is `null` (no-form-binding case), the logical
 * group is still converted to one attribute-less `<df-radio-group>`; the container itself is
 * still transformed the same way otherwise (fieldset+legend -> df-form-field/df-label).
 */
function convertContainer(
  group: RadioFinalGroup,
  resolvedBinding: ResolvedLegacyValueBinding | null,
  groupAttributes: string[],
  options: ProcessGroupOptions
) {
  const { edits, standaloneImports, unwrappedDivs, topLevelNodes, parentMap } = options;
  const { anchors, stop, anchorClimbs } = group;
  const groupAttributesText = groupAttributes.join(' ');

  // For a `boundary` stop, each anchor's own climb path may run further up than the group as a
  // whole actually needs (see `narrowBoundaryScope`), so the `div.form-check` unwrap set is
  // restricted to the narrowed scope in that case rather than each anchor's full climbed path.
  const boundaryScope = stop.kind === 'boundary' ? narrowBoundaryScope(group) : null;

  for (const anchor of anchors) {
    replaceAnchor(anchor, renderAnchorMarkup(anchor, resolvedBinding), edits);
  }
  const formCheckDivsToUnwrap = new Set<TmplAstElement>();
  if (boundaryScope) {
    for (const div of boundaryScope.formCheckDivsToUnwrap) {
      formCheckDivsToUnwrap.add(div);
    }
  } else {
    for (const anchor of anchors) {
      for (const div of anchorClimbs.get(anchor)!.formCheckDivsToUnwrap) {
        formCheckDivsToUnwrap.add(div);
      }
    }
  }
  for (const div of formCheckDivsToUnwrap) {
    unwrapDiv(div, edits, unwrappedDivs);
  }

  if (stop.kind === 'wrapper') {
    const wrapper = stop.node as TmplAstElement;
    const legend = getLegendElement(wrapper);
    const contentNodes = wrapper.children.filter((child) => child !== legend && !isWhitespaceTextNode(child));
    // Invariant: every anchor in `group` climbed up to `wrapper`, so each anchor's own entry node
    // is (by construction of `parentMap`/`climbToContainer`) necessarily one of `wrapper.children`
    // - this can never actually be empty.
    if (contentNodes.length === 0) {
      throw new Error('df-migration radio: expected at least one content node inside the resolved container');
    }

    if (legend) {
      removeRoleAttribute(wrapper, edits);
      editStartTagName(wrapper, 'df-form-field', edits);
      editEndTagName(wrapper, 'df-form-field', edits);
      editStartTagName(legend, 'df-label', edits);
      editEndTagName(legend, 'df-label', edits);
      const size = getWrapperSize(wrapper, getParentElementOf(wrapper, parentMap));
      if (size) {
        insertStartTagAttributes(wrapper, `size="${size}"`, edits);
      }

      insertGroupWrapperAroundNodes(
        contentNodes[0],
        contentNodes[contentNodes.length - 1],
        anchors,
        groupAttributesText,
        edits,
        options.templateText
      );

      const nextSibling =
        resolvedBinding?.kind === 'formField'
          ? getNextSignificantSibling(getSiblingsOf(wrapper, parentMap, topLevelNodes), wrapper)
          : null;
      if (nextSibling && isInvalidFeedbackElement(nextSibling)) {
        editStartTagName(nextSibling, 'df-error', edits);
        editEndTagName(nextSibling, 'df-error', edits);
        insertStartTagAttributes(nextSibling, 'on="required"', edits);
        const classAttribute = nextSibling.attributes.find((attribute) => attribute.name === 'class');
        if (classAttribute) {
          edits.push(removeTextAttribute(classAttribute));
        }
        standaloneImports.push({ moduleName: FORM_FIELD_IMPORT_MODULE, symbolName: 'DfError' });
      }
      standaloneImports.push(
        { moduleName: FORM_FIELD_IMPORT_MODULE, symbolName: 'DfFormField' },
        { moduleName: FORM_FIELD_IMPORT_MODULE, symbolName: 'DfLabel' }
      );
      return;
    }

    removeRoleAttribute(wrapper, edits);
    editStartTagName(wrapper, 'df-radio-group', edits);
    editEndTagName(wrapper, 'df-radio-group', edits);
    insertStartTagAttributes(wrapper, groupAttributesText, edits);
    return;
  }

  if (stop.kind === 'ambiguous-template') {
    const template = stop.node as TmplAstTemplate;
    const contentNodes = getSignificantChildren(template.children);
    // Invariant: same reasoning as the `wrapper` branch above.
    if (contentNodes.length === 0) {
      throw new Error('df-migration radio: expected at least one content node inside the resolved container');
    }
    insertGroupWrapperAroundNodes(
      contentNodes[0],
      contentNodes[contentNodes.length - 1],
      anchors,
      groupAttributesText,
      edits,
      options.templateText
    );
    return;
  }

  // 'boundary': synthesize a `<df-radio-group>` at the innermost point that still contains every
  // group member - the contiguous range of `scopeNodes` spanned by each anchor's own (narrowed)
  // entry node into the lowest common ancestor actually shared by the whole group.
  const scope = boundaryScope!;
  const scopeNodes = scope.scopeNode === null ? topLevelNodes : getNodeChildCollections(scope.scopeNode).flat();
  const entryNodes = new Set(anchors.map((anchor) => scope.entryNodes.get(anchor)!));
  const range = getEntryRange(scopeNodes, entryNodes);
  // Invariant: every anchor's own (narrowed) entry node has `scopeNode` as its `parentMap` parent
  // by construction, so it is necessarily a member of `scopeNodes` - a range must always be found.
  if (!range) {
    throw new Error('df-migration radio: expected every group member to resolve within the synthesized scope');
  }
  insertGroupWrapperAroundNodes(range.first, range.last, anchors, groupAttributesText, edits, options.templateText);
}

/**
 * Returns the whitespace prefix of the source line containing `offset`, or `null` if the line
 * has non-whitespace content before `offset` (in which case no line-break/indent should be added,
 * since `offset` isn't at the start of its own line).
 */
function getLineIndent(templateText: string, offset: number): string | null {
  const lineStart = templateText.lastIndexOf('\n', offset - 1) + 1;
  const prefix = templateText.slice(lineStart, offset);
  return prefix.trim() === '' ? prefix : null;
}

/**
 * Places the synthesized `<df-radio-group>` open/close tags around `[first, last]`, widened (if
 * needed) to cover `first`/`last`'s own anchor's `replaceStart`/`replaceEnd` when either boundary
 * node is itself an anchor's `itemRoot`. An anchor's replaced range can extend past its own node's
 * source span - e.g. a bare `<input>` anchor (no wrapping `<label>`/`.form-check` element) whose
 * trailing label content is a plain sibling gathered by `resolveRadioAnchor`'s fallback mode,
 * rather than a descendant of the anchor's own node. Without this widening the group's closing tag
 * could be inserted inside that anchor's own replaced range, corrupting the output (or tripping
 * `assertDisjointTemplateEdits`). Only `first`/`last`'s own anchor is considered (not every anchor
 * in the group) since other group members can legitimately live far away from `[first, last]` -
 * e.g. inside an `<ng-template>` reached through `*ngTemplateOutlet` - and widening around those
 * would corrupt the output instead.
 */
function insertGroupWrapperAroundNodes(
  first: TmplAstNode,
  last: TmplAstNode,
  anchors: RadioAnchor[],
  attributesText: string,
  edits: TemplateEdit[],
  templateText: string
) {
  const firstAnchor = anchors.find((anchor) => anchor.itemRoot === first);
  const lastAnchor = anchors.find((anchor) => anchor.itemRoot === last);
  const startOffset = Math.min(getNodeSpan(first).start, firstAnchor?.replaceStart ?? Infinity);
  const endOffset = Math.max(getNodeSpan(last).end, lastAnchor?.replaceEnd ?? -Infinity);
  const attributesSuffix = attributesText ? ` ${attributesText}` : '';
  // Reuse the indentation already present before `first` (an existing sibling in the source) so
  // the synthesized open/close tags land on their own line, aligned with that indentation, rather
  // than being glued directly onto the surrounding content.
  const indent = getLineIndent(templateText, startOffset);
  const openSuffix = indent !== null ? `\n${indent}` : '';
  const closePrefix = indent !== null ? `\n${indent}` : '';
  edits.push({ start: startOffset, end: startOffset, text: `<df-radio-group${attributesSuffix}>${openSuffix}` });
  edits.push({ start: endOffset, end: endOffset, text: `${closePrefix}</df-radio-group>` });
}

interface EligibleRadioAnchors {
  /** Every anchor whose climb did *not* resolve as `'excluded'` (see `climbToContainer`). */
  anchors: RadioAnchor[];
  parentMap: Map<TmplAstNode, TmplAstNode | null>;
  climbResults: Map<RadioAnchor, ClimbResult>;
}

/**
 * Resolves every legacy radio anchor in `nodes`, then drops anchors whose climb toward their
 * container is `'excluded'` (structurally owned by an `ngbAccordionHeader` or a `.card`, per
 * `climbToContainer`) so neither migration nor usage counting ever sees them.
 */
function resolveEligibleRadioAnchors(nodes: TmplAstNode[]): EligibleRadioAnchors {
  const parentMap = new Map<TmplAstNode, TmplAstNode | null>();
  buildParentMap(nodes, null, parentMap);

  const referenceMap = new Map<string, TmplAstTemplate>();
  collectTemplateReferences(nodes, referenceMap);
  const callSites = collectOutletCallSites(nodes, referenceMap);

  const anchorInputs = collectAnchorInputs(nodes);
  const anchors: RadioAnchor[] = [];
  const climbResults = new Map<RadioAnchor, ClimbResult>();
  for (const input of anchorInputs) {
    const anchor = resolveRadioAnchor(input, parentMap);
    const climb = climbToContainer(anchor, parentMap, callSites);
    if (climb.kind === 'excluded') {
      continue;
    }
    anchors.push(anchor);
    climbResults.set(anchor, climb);
  }

  return { anchors, parentMap, climbResults };
}

function migrateRadioTemplate(template: string): ComponentMigrationTemplateResult {
  const parsedTemplate = parseTemplate(template, 'component-template.html', {
    preserveWhitespaces: true,
    preserveLineEndings: true
  });
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];

  const { anchors, parentMap, climbResults } = resolveEligibleRadioAnchors(parsedTemplate.nodes);
  if (anchors.length === 0) {
    return createTemplateMigrationResult(template, edits, standaloneImports);
  }

  const candidateGroups = groupBySharedChannel(anchors, (anchor) =>
    getRadioChannelKeys(anchor.nameBinding, anchor.binding)
  );
  const finalGroups = mergeSharedContainerGroups(splitByContainer(candidateGroups, climbResults));

  const unwrappedDivs = new Set<TmplAstElement>();
  for (const group of finalGroups) {
    processRadioGroup(group, {
      topLevelNodes: parsedTemplate.nodes,
      standaloneImports,
      edits,
      unwrappedDivs,
      parentMap,
      templateText: template
    });
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

function migrateRadioSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const indirectComponentImportsTodo = {
    code: 'radio.indirect-component-imports',
    message: 'Component imports use an indirect value. Add migrated radio symbols after verifying that imports shape.'
  };

  return dedupeTemplateEdits(
    editStandaloneComponentImports(
      context,
      [RADIO_IMPORT_MODULE, FORM_FIELD_IMPORT_MODULE],
      indirectComponentImportsTodo
    )
  );
}

function dedupeTemplateEdits(edits: TemplateEdit[]): TemplateEdit[] {
  const seen = new Set<string>();
  return edits.filter((edit) => {
    const key = JSON.stringify(edit);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export const radioMigration: ComponentMigrationDefinition = {
  id: 'radio',
  countLegacyTemplateUsages: (template) =>
    resolveEligibleRadioAnchors(
      parseTemplate(template, 'component-template.html', { preserveWhitespaces: true, preserveLineEndings: true }).nodes
    ).anchors.length,
  migrateTemplate: migrateRadioTemplate,
  migrateSourceFile: migrateRadioSourceFile,
  migrateStyle: migrateRadioStyle
};
