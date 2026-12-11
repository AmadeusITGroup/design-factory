import { TmplAstElement, TmplAstNode } from '@angular/compiler';
import { flattenControlFlowChildren } from '../../shared/control-flow';
import {
  getGroupNameResolution,
  getInitialCheckedValueAttribute,
  getI18nAttributesText,
  getNameBinding,
  getPreservedAttributesText,
  getValueAttribute,
  hasStaticCheckedAttribute,
  renderRadioOptionMarkup,
  NameBinding,
  ValueAttribute
} from '../../shared/legacy-item-attributes';
import {
  detectItemValueBinding,
  getConsumedValueBindingAttributeNames,
  LegacyValueBinding,
  renderGroupValueBindingAttribute,
  resolveGroupValueBinding,
  ResolvedLegacyValueBinding
} from '../../shared/legacy-value-binding';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  getElementInnerSource,
  getStaticClassTokens,
  hasAnyStaticClass,
  insertStartTagAttributes,
  removeRoleAttribute,
  TemplateEdit
} from '../../shared/template-edits';
import { StandaloneImportRequirement } from '../../shared/types';

export const RADIO_BUTTON_GROUP_IMPORT_MODULE = '@design-factory/angular/buttongroup/radiobutton';
const RADIO_BUTTON_TYPE_RADIO_CLASS = new Set(['btn-check']);
const RADIO_BUTTON_GROUP_MANAGED_CLASSES = new Set([
  'btn-group',
  'btn-group-vertical',
  'btn-group-sm',
  'btn-group-lg',
  'df-btn-group-spaced'
]);

/**
 * A single legacy `<input type="radio" class="btn-check">` + adjacent `<label class="btn ...">`
 * pair, resolved independently of group-level binding hoisting.
 */
interface RadioButtonAnchor {
  input: TmplAstElement;
  label: TmplAstElement | null;
  replaceStart: number;
  replaceEnd: number;
  labelContent: string;
  missingLabel: boolean;
  valueAttribute: ValueAttribute | null;
  staticChecked: boolean;
  nameBinding: NameBinding | null;
  binding: LegacyValueBinding | null;
  labelI18nAttributes: string;
  preservedAttributes: string;
  appearance: 'solid' | 'outline' | null;
}

export interface RadioButtonGroupMigrationResult {
  edits: TemplateEdit[];
  standaloneImports: StandaloneImportRequirement[];
  missingLabelAnchors: TmplAstElement[];
  /** `true` when the group had no reactive value source to hoist (still converted structurally). */
  noFormBinding: boolean;
}

export type RadioButtonGroupResult =
  | { migrated: RadioButtonGroupMigrationResult; failure?: never }
  | { migrated?: never; failure: 'mixedFormBinding' | 'dynamicName' };

function isRadioButtonCheckInput(element: TmplAstElement): boolean {
  return (
    element.name === 'input' &&
    element.attributes.some((attribute) => attribute.name === 'type' && attribute.value === 'radio') &&
    hasAnyStaticClass(element, RADIO_BUTTON_TYPE_RADIO_CLASS)
  );
}

function isLabelElement(element: TmplAstElement): boolean {
  return element.name === 'label';
}

/**
 * Resolves the Bootstrap solid/outline appearance of a legacy radio toggle button from its
 * `<label>` classes (for example `btn btn-outline-primary` vs `btn btn-primary`). Returns `null`
 * when the label is missing or carries no recognizable `btn-*`/`btn-outline-*` variant class.
 */
function getAnchorAppearance(label: TmplAstElement | null): 'solid' | 'outline' | null {
  if (!label) {
    return null;
  }
  const classes = getStaticClassTokens(label);
  if (classes.some((className) => className.startsWith('btn-outline-'))) {
    return 'outline';
  }
  if (classes.some((className) => className !== 'btn' && className.startsWith('btn-'))) {
    return 'solid';
  }
  return null;
}

/**
 * Derives the `df-radio-button-group` `appearance` to emit for a set of anchors. `df-radio-button-
 * group`'s default appearance is `'solid'` (unlike `df-button-group`, which defaults to
 * `'outline'`), so only a group that resolves to `'outline'` needs an explicit attribute; a
 * `'solid'` result (or no recognizable variant classes) matches the default and needs none.
 */
function getRadioGroupAppearanceAttribute(anchors: RadioButtonAnchor[]): string | null {
  const appearances = anchors
    .map((anchor) => anchor.appearance)
    .filter((appearance): appearance is 'solid' | 'outline' => !!appearance);
  if (appearances.length === 0) {
    return null;
  }
  const appearance = appearances.some((value) => value === 'solid') ? 'solid' : 'outline';
  return appearance === 'outline' ? 'appearance="outline"' : null;
}

/**
 * Recognizes the Bootstrap "radio toggle button" shape: the container's direct children,
 * flattened through `ng-container` wrappers and simple `@if`/`@switch` branches and `@for` bodies
 * (including `@empty` content), are only `input.btn-check[type=radio]` elements, each immediately
 * followed by its `<label>` (a missing label is tolerated - the anchor still converts, flagged).
 * Any other shape (checkboxes, plain buttons, dropdowns, unsupported control-flow constructs such
 * as `@defer`/`ng-template`, non-button `@empty` content, nested wrappers) is not recognized here
 * and falls back to the caller's existing handling.
 */
function collectRadioButtonAnchorElements(
  children: TmplAstNode[]
): Array<{ input: TmplAstElement; label: TmplAstElement | null }> | null {
  const { elements, unsupported } = flattenControlFlowChildren(children);
  if (unsupported || elements.length === 0) {
    return null;
  }

  const significant = elements.map(({ element }) => element);
  const anchors: Array<{ input: TmplAstElement; label: TmplAstElement | null }> = [];
  let index = 0;
  while (index < significant.length) {
    const node = significant[index];
    if (!isRadioButtonCheckInput(node)) {
      return null;
    }

    const next = significant[index + 1];
    if (next && isLabelElement(next)) {
      anchors.push({ input: node, label: next });
      index += 2;
    } else {
      anchors.push({ input: node, label: null });
      index += 1;
    }
  }

  return anchors;
}

function resolveRadioButtonAnchor(input: TmplAstElement, label: TmplAstElement | null): RadioButtonAnchor {
  const binding = detectItemValueBinding(input);

  const labelContent = label ? getElementInnerSource(label).trim() : '';
  return {
    input,
    label,
    replaceStart: input.sourceSpan.start.offset,
    replaceEnd: label ? label.sourceSpan.end.offset : input.sourceSpan.end.offset,
    labelContent,
    missingLabel: !label,
    valueAttribute: getValueAttribute(input),
    staticChecked: hasStaticCheckedAttribute(input),
    nameBinding: getNameBinding(input),
    binding,
    labelI18nAttributes: label ? getI18nAttributesText(label) : '',
    preservedAttributes: getPreservedAttributesText(input, getConsumedValueBindingAttributeNames(binding)),
    appearance: getAnchorAppearance(label)
  };
}

function renderAnchorMarkup(anchor: RadioButtonAnchor, groupBinding: ResolvedLegacyValueBinding | null): string {
  return renderRadioOptionMarkup(
    'df-radio-button',
    anchor.valueAttribute,
    anchor.binding,
    groupBinding,
    [anchor.preservedAttributes, anchor.labelI18nAttributes],
    anchor.labelContent
  );
}

/**
 * Attempts to migrate a `.btn-group` recognized as a flat legacy radio toggle button group to
 * `<df-radio-button-group>` / `<df-radio-button>`. Returns `null` when the container's direct
 * children don't match the recognized shape at all (caller should fall back to its existing
 * handling, e.g. `buttongroup.selection-pattern`).
 */
export function migrateRadioButtonGroup(element: TmplAstElement): RadioButtonGroupResult | null {
  const anchorElements = collectRadioButtonAnchorElements(element.children);
  if (!anchorElements) {
    return null;
  }

  const anchors = anchorElements.map(({ input, label }) => resolveRadioButtonAnchor(input, label));

  const resolution = resolveGroupValueBinding(anchors.map((anchor) => anchor.binding));
  if (
    resolution.failure === 'mixed' ||
    resolution.failure === 'unsupported-checked-handler' ||
    anchors.some((anchor) => anchor.binding?.kind === 'checkedComparison' && anchor.binding.writeBack.kind === 'none')
  ) {
    return { failure: 'mixedFormBinding' };
  }

  let groupAttributes: string[] = [];
  const noFormBinding = resolution.failure === 'no-binding';
  if (resolution.binding) {
    const nameResolution = getGroupNameResolution(anchors.map((anchor) => anchor.nameBinding));
    if (nameResolution.failure) {
      return { failure: 'dynamicName' };
    }
    groupAttributes = [renderGroupValueBindingAttribute(resolution.binding), nameResolution.attributeText].filter(
      (attribute): attribute is string => !!attribute
    );
  }
  if (!resolution.binding) {
    const initialValue = getInitialCheckedValueAttribute(anchors);
    if (initialValue) {
      groupAttributes.push(initialValue);
    }
  }

  const edits: TemplateEdit[] = [];

  editStartTagName(element, 'df-radio-button-group', edits);
  editEndTagName(element, 'df-radio-button-group', edits);
  editStaticClassTokens(element, RADIO_BUTTON_GROUP_MANAGED_CLASSES, edits);

  const classes = getStaticClassTokens(element);
  if (classes.includes('btn-group-sm')) {
    groupAttributes.push('size="sm"');
  } else if (classes.includes('btn-group-lg')) {
    groupAttributes.push('size="lg"');
  }
  if (classes.includes('btn-group-vertical')) {
    groupAttributes.push('orientation="vertical"');
  }
  if (classes.includes('df-btn-group-spaced')) {
    groupAttributes.push('spaced');
  }
  const appearanceAttribute = getRadioGroupAppearanceAttribute(anchors);
  if (appearanceAttribute) {
    groupAttributes.push(appearanceAttribute);
  }

  removeRoleAttribute(element, edits);

  insertStartTagAttributes(element, groupAttributes, edits);

  for (const anchor of anchors) {
    edits.push({
      start: anchor.replaceStart,
      end: anchor.replaceEnd,
      text: renderAnchorMarkup(anchor, resolution.binding ?? null)
    });
  }

  const standaloneImports: StandaloneImportRequirement[] = [
    { moduleName: RADIO_BUTTON_GROUP_IMPORT_MODULE, symbolName: 'DfRadioButtonGroup' },
    { moduleName: RADIO_BUTTON_GROUP_IMPORT_MODULE, symbolName: 'DfRadioButton' }
  ];

  return {
    migrated: {
      edits,
      standaloneImports,
      missingLabelAnchors: anchors.filter((anchor) => anchor.missingLabel).map((anchor) => anchor.input),
      noFormBinding
    }
  };
}
