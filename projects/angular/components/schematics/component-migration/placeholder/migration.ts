import { BindingType, TmplAstBoundText, TmplAstElement, TmplAstText } from '@angular/compiler';
import { parse } from 'postcss';
import { editStandaloneComponentImports } from '../shared/component-imports';
import { migrateLegacyStyleSelectors } from '../shared/style-todos';
import { createTemplateMigrationResult } from '../shared/template-result';
import {
  editStartTagName,
  editStaticClassTokens,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getDescendantElements,
  getElementInnerSource,
  getStartTagInsertOffset,
  getStaticClassTokens,
  hasDynamicClassBinding,
  removeTextAttribute,
  TemplateEdit,
  TemplateElementMatch,
  visitTemplateNodes
} from '../shared/template-edits';
import { editTemplateTodos, MigrationTodo } from '../shared/todo-comments';
import { ComponentMigrationDefinition, StandaloneImportRequirement } from '../shared/types';

const IMPORT_MODULE = '@design-factory/angular/skeleton';
const SKELETON_IMPORT: StandaloneImportRequirement = { moduleName: IMPORT_MODULE, symbolName: 'DfSkeleton' };
const ANIMATION_CLASSES = new Set(['placeholder-glow', 'placeholder-wave']);
const LEGACY_CLASS = /^placeholder(?:-(?:glow|wave|xs|sm|lg))?$/;
const COLUMN_CLASS = /^col(?:-(?:sm|md|lg|xl|xxl))?(?:-(?:[1-9]|1[0-2]|auto))?$/;
const WIDTH_CLASS = /^w-(?:25|50|75|100|auto)$/;
const HEIGHT_CLASS = /^h-(?:25|50|75|100|auto)$/;
const DISPLAY_CLASS =
  /^d(?:-(?:sm|md|lg|xl|xxl))?-(?:none|inline|inline-block|block|flex|inline-flex|grid|inline-grid|table|table-row|table-cell)$/;
const CONTROL_CLASS = /^(?:btn(?:-.+)?|df-btn-.+|form-control(?:-.+)?|disabled)$/;
const CONTROL_ATTRIBUTES = new Set([
  'type',
  'disabled',
  'readonly',
  'readOnly',
  'required',
  'autofocus',
  'autoFocus',
  'autocomplete',
  'autoComplete',
  'min',
  'max',
  'step',
  'minlength',
  'minLength',
  'maxlength',
  'maxLength',
  'pattern',
  'multiple',
  'tabindex',
  'role',
  'aria-disabled',
  'placeholder',
  'i18n-placeholder',
  'dfButton',
  'dfIconButton'
]);
const CONTROL_BEHAVIOR_ATTRIBUTES = new Set([
  'formControl',
  'formControlName',
  'ngModel',
  'ngModelOptions',
  'ngModelGroup',
  'form',
  'formaction',
  'formmethod',
  'formtarget',
  'formnovalidate',
  'value',
  'checked',
  'routerLink'
]);
const SIZE_HEIGHTS = new Map([
  ['placeholder-xs', '0.6em'],
  ['placeholder-sm', '0.8em'],
  ['placeholder-lg', '1.2em']
]);

function hasDynamicPlaceholderClasses(element: TmplAstElement): boolean {
  return (
    findTextAttribute(element, 'ngClass')
      ?.value.split(/\s+/)
      .some((token) => LEGACY_CLASS.test(token)) === true ||
    element.inputs.some(
      (input) =>
        (input.type === BindingType.Class && LEGACY_CLASS.test(input.name)) ||
        ((input.name === 'class' || input.name === 'ngClass') &&
          /(?:^|[\s'"])(?:placeholder(?:-(?:glow|wave))?)(?=[\s'":}]|$)/.test(input.valueSpan?.toString() ?? ''))
    )
  );
}

function isCandidate(element: TmplAstElement): boolean {
  return (
    element.name !== 'df-skeleton' &&
    (getStaticClassTokens(element).some((token) => token === 'placeholder' || ANIMATION_CLASSES.has(token)) ||
      hasDynamicPlaceholderClasses(element))
  );
}

function isAnimationWrapper(element: TmplAstElement): boolean {
  return getStaticClassTokens(element).some((token) => ANIMATION_CLASSES.has(token));
}

function todo(code: string, message: string): MigrationTodo {
  return { code: `placeholder.${code}`, marker: 'human', message };
}

function isControl(element: TmplAstElement): boolean {
  return element.name === 'button' || element.name === 'input';
}

function getSkipTodo(element: TmplAstElement): MigrationTodo | null {
  if (hasDynamicClassBinding(element) || hasDynamicPlaceholderClasses(element)) {
    return todo(
      'dynamic',
      'Placeholder classes are dynamic. Choose the skeleton shape, dimensions and animation explicitly.'
    );
  }
  if (
    !['span', 'div', 'button', 'input'].includes(element.name) ||
    element.outputs.length > 0 ||
    element.references.length > 0 ||
    [...element.attributes, ...element.inputs].some(
      (attribute) =>
        attribute.name === 'contenteditable' ||
        (isControl(element)
          ? CONTROL_BEHAVIOR_ATTRIBUTES.has(attribute.name)
          : ['role', 'tabindex', 'dfButton', 'dfIconButton'].includes(attribute.name))
    )
  ) {
    return todo(
      'unsupported-host',
      'Preserve the host semantics or interaction when replacing this placeholder with a decorative DfSkeleton.'
    );
  }
  if (getElementInnerSource(element).trim()) {
    return todo(
      'non-empty',
      'This placeholder contains content. DfSkeleton does not project content; review the loading branch before replacing it.'
    );
  }
  if (
    element.inputs.some((input) => input.type === BindingType.Style || input.name === 'style') ||
    [...element.attributes, ...element.inputs].some(
      (attribute) =>
        ['ngStyle', 'width', 'height', 'variant', 'rows', 'animated'].includes(attribute.name) ||
        (isControl(element) && attribute.name === 'size')
    )
  ) {
    return todo(
      'sizing',
      'Placeholder styles or target input names are bound or conflicting. Move the intended dimensions to DfSkeleton inputs after review.'
    );
  }
  return null;
}

interface Dimensions {
  width?: string;
  height?: string;
  style?: string;
}

function getDimensions(element: TmplAstElement): Dimensions | null {
  const classes = getStaticClassTokens(element);
  if (
    classes.filter((token) => /^w-/.test(token)).length > 1 ||
    classes.filter((token) => HEIGHT_CLASS.test(token)).length > 1 ||
    classes.filter((token) => SIZE_HEIGHTS.has(token)).length > 1 ||
    (classes.includes('rounded-circle') && classes.includes('rounded-pill')) ||
    (isControl(element) &&
      classes.includes(element.name === 'button' ? 'btn-sm' : 'form-control-sm') &&
      classes.includes(element.name === 'button' ? 'btn-lg' : 'form-control-lg'))
  ) {
    return null;
  }

  const dimensions: Dimensions = {};
  const style = findTextAttribute(element, 'style');
  if (style) {
    let root;
    try {
      root = parse(style.value);
    } catch {
      return null;
    }
    for (const node of [...root.nodes]) {
      if (node.type !== 'decl') {
        return null;
      }
      const property = node.prop.toLowerCase();
      if (property === 'width' || property === 'height') {
        if (dimensions[property] || node.important || !node.value.trim()) {
          return null;
        }
        dimensions[property] = node.value;
        node.remove();
      }
    }
    dimensions.style = root.toString().trim();
  }

  // Bootstrap w-/h- utilities are !important and override inline sizes.
  for (const [prefix, property] of [
    ['w-', 'width'],
    ['h-', 'height']
  ] as const) {
    const utility = classes.find(
      (token) => token.startsWith(prefix) && (property === 'width' ? WIDTH_CLASS : HEIGHT_CLASS).test(token)
    );
    if (utility) {
      const value = utility.slice(2);
      dimensions[property] = value === 'auto' ? value : `${value}%`;
    }
  }
  return dimensions;
}

function canRemoveWrapper(wrapper: TmplAstElement, migrated: Set<TmplAstElement>): boolean {
  if (hasDynamicClassBinding(wrapper)) {
    return false;
  }
  const descendants = getDescendantElements(wrapper);
  if (!descendants.some((element) => migrated.has(element))) {
    return false;
  }
  let hasContent = false;
  visitTemplateNodes(wrapper.children, (node) => {
    hasContent ||= node instanceof TmplAstBoundText || (node instanceof TmplAstText && node.value.trim() !== '');
  });
  if (hasContent) {
    return false;
  }
  return [wrapper, ...descendants].every(
    (element) =>
      migrated.has(element) ||
      (['span', 'div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ng-container'].includes(element.name) &&
        !getStaticClassTokens(element).includes('placeholder') &&
        !hasDynamicPlaceholderClasses(element) &&
        !hasDynamicClassBinding(element))
  );
}

function escapeAttribute(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll("'", '&#39;').replaceAll('<', '&lt;');
}

function editPlaceholder(
  candidate: TemplateElementMatch,
  dimensions: Dimensions,
  animated: boolean,
  edits: TemplateEdit[]
) {
  const element = candidate.element;
  const classes = getStaticClassTokens(element);
  const variant =
    element.name === 'button'
      ? 'button'
      : element.name === 'input'
        ? 'form-field'
        : classes.includes('rounded-circle')
          ? 'circle'
          : classes.includes('rounded-pill')
            ? 'button'
            : dimensions.height
              ? 'rectangle'
              : 'text';
  const sizePrefix = element.name === 'button' ? 'btn' : 'form-control';
  const controlSize = isControl(element)
    ? ['sm', 'lg'].find((size) => classes.includes(`${sizePrefix}-${size}`))
    : undefined;
  const height =
    dimensions.height ??
    controlSize ??
    (variant === 'text' ? SIZE_HEIGHTS.get(classes.find((token) => SIZE_HEIGHTS.has(token)) ?? '') : undefined);
  const attributes = [
    ...(variant === 'text' ? [] : [`variant="${variant}"`]),
    ...(dimensions.width &&
    (dimensions.width !== '100%' ||
      variant === 'circle' ||
      variant === 'button' ||
      classes.some((token) => COLUMN_CLASS.test(token)))
      ? [`width="${escapeAttribute(dimensions.width)}"`]
      : []),
    ...(height ? [`height="${escapeAttribute(height)}"`] : []),
    ...(animated ? [] : ['[animated]="false"'])
  ];
  // Keep responsive visibility combinations together, but let the skeleton own its normal display.
  const hasVisibilityClasses = classes.some((token) => DISPLAY_CLASS.test(token) && token.endsWith('-none'));
  const remainingClasses = classes.filter(
    (token) =>
      !LEGACY_CLASS.test(token) &&
      !WIDTH_CLASS.test(token) &&
      !HEIGHT_CLASS.test(token) &&
      (!DISPLAY_CLASS.test(token) || hasVisibilityClasses) &&
      (!isControl(element) || !CONTROL_CLASS.test(token)) &&
      !['rounded-circle', 'rounded-pill'].includes(token)
  );

  const classAttribute = findTextAttribute(element, 'class');
  if (classAttribute && remainingClasses.length === 0) {
    edits.push(removeTextAttribute(classAttribute));
  } else if (classAttribute?.valueSpan) {
    edits.push({
      start: classAttribute.valueSpan.start.offset,
      end: classAttribute.valueSpan.end.offset,
      text: escapeAttribute(remainingClasses.join(' '))
    });
  }
  if (isControl(element)) {
    for (const attribute of [...element.attributes, ...element.inputs]) {
      if (CONTROL_ATTRIBUTES.has(attribute.name)) {
        edits.push(removeTextAttribute(attribute));
      }
    }
  }
  const styleAttribute = findTextAttribute(element, 'style');
  if (styleAttribute) {
    if (dimensions.style && styleAttribute.valueSpan) {
      edits.push({
        start: styleAttribute.valueSpan.start.offset,
        end: styleAttribute.valueSpan.end.offset,
        text: escapeAttribute(dimensions.style)
      });
    } else {
      edits.push(removeTextAttribute(styleAttribute));
    }
  }

  editTemplateTodos(
    element,
    [
      {
        code: 'placeholder.review',
        message:
          'Verify skeleton dimensions, neutral appearance, layout and pulse animation. Keep loading state and announcements on the surrounding region.'
      }
    ],
    edits
  );
  if (
    dimensions.style ||
    remainingClasses.some(
      (token) =>
        !LEGACY_CLASS.test(token) &&
        !COLUMN_CLASS.test(token) &&
        !WIDTH_CLASS.test(token) &&
        !HEIGHT_CLASS.test(token) &&
        !/^(?:[mp][trblxyse]?|gap|d|flex|align|justify-content|order|fs|fw|lh|rounded)(?:-|$)/.test(token)
    )
  ) {
    editTemplateTodos(
      element,
      [
        todo(
          'custom-styles',
          'Custom classes or inline styles were preserved. Review dimensions and colors on the skeleton host and its inner shapes; retarget application selectors as needed.'
        )
      ],
      edits
    );
  }
  editStartTagName(element, 'df-skeleton', edits);
  let offset = getStartTagInsertOffset(element);
  const content = element.startSourceSpan.start.file.content;
  while (/\s/.test(content[offset - 1] ?? '')) {
    offset--;
  }
  edits.push({
    start: offset,
    end: element.startSourceSpan.end.offset,
    text: `${attributes.length ? ` ${attributes.join(' ')}` : ''} />`
  });
  if (element.sourceSpan.end.offset > element.startSourceSpan.end.offset) {
    edits.push({
      start: element.startSourceSpan.end.offset,
      end: element.sourceSpan.end.offset,
      text: ''
    });
  }
}

export const placeholderMigration: ComponentMigrationDefinition = {
  id: 'placeholder',
  countLegacyTemplateUsages: (template) => findTemplateElementsWithAncestors(template, isCandidate).length,
  migrateTemplate: (template) => {
    const candidates = findTemplateElementsWithAncestors(template, isCandidate);
    const edits: TemplateEdit[] = [];
    const migrated = new Set<TmplAstElement>();
    const dimensions = new Map<TmplAstElement, Dimensions>();
    const skipped = new Map<TmplAstElement, MigrationTodo>();
    for (const { element } of candidates) {
      if (!getStaticClassTokens(element).includes('placeholder')) {
        continue;
      }
      const skip = getSkipTodo(element);
      const sizes = skip ? null : getDimensions(element);
      if (skip || !sizes) {
        skipped.set(
          element,
          skip ??
            todo(
              'sizing',
              'Placeholder dimensions are conflicting or unsupported. Review skeleton sizing before migration.'
            )
        );
      } else {
        migrated.add(element);
        dimensions.set(element, sizes);
      }
    }

    // A wave masks the entire region. Do not partially convert a region that still needs that mask.
    for (const { element } of [...candidates].reverse()) {
      if (
        (getStaticClassTokens(element).includes('placeholder-wave') && !canRemoveWrapper(element, migrated)) ||
        hasDynamicPlaceholderClasses(element)
      ) {
        for (const descendant of getDescendantElements(element)) {
          if (migrated.delete(descendant)) {
            skipped.set(
              descendant,
              todo(
                'animation-wrapper',
                'The surrounding animation is dynamic or includes content that needs review. Migrate the loading region together.'
              )
            );
          }
        }
      }
    }

    for (const candidate of candidates) {
      const { element, ancestors } = candidate;
      if (migrated.has(element)) {
        editPlaceholder(
          candidate,
          dimensions.get(element)!,
          ancestors.some(isAnimationWrapper) || getStaticClassTokens(element).includes('placeholder-wave'),
          edits
        );
      } else if (skipped.has(element)) {
        editTemplateTodos(element, [skipped.get(element)!], edits);
      } else if (hasDynamicPlaceholderClasses(element)) {
        editTemplateTodos(
          element,
          [todo('dynamic', 'Placeholder classes or animation are dynamic. Choose the skeleton inputs after review.')],
          edits
        );
      } else if (isAnimationWrapper(element)) {
        if (canRemoveWrapper(element, migrated)) {
          editStaticClassTokens(element, ANIMATION_CLASSES, edits);
        } else {
          editTemplateTodos(
            element,
            [
              todo(
                'animation-wrapper',
                'Animation wrapper was preserved because its contents could not all be migrated safely. Review the loading region together.'
              )
            ],
            edits
          );
        }
      }
    }
    return createTemplateMigrationResult(template, edits, migrated.size ? [SKELETON_IMPORT] : []);
  },
  migrateStyle: (context) =>
    migrateLegacyStyleSelectors(context, {
      componentId: 'placeholder',
      classes: new Set([
        'placeholder',
        'placeholder-glow',
        'placeholder-wave',
        'placeholder-xs',
        'placeholder-sm',
        'placeholder-lg'
      ])
    }),
  migrateSourceFile: (context) =>
    editStandaloneComponentImports(context, IMPORT_MODULE, {
      code: 'placeholder.indirect-component-imports',
      message: 'Component imports use an indirect value. Add DfSkeleton after verifying that imports value.'
    })
};
