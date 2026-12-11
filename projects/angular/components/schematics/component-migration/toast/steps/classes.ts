import { BindingType, TmplAstBoundAttribute, TmplAstElement } from '@angular/compiler';
import {
  findBoundAttribute,
  findTextAttribute,
  isInterpolatedClassAttribute,
  removeTextAttribute,
  TemplateEdit
} from '../../shared/template-edits';

export interface ToastClassFindings {
  /** The legacy toast had no subtle/light class, so it used the solid appearance the new toast does not provide. */
  solidAppearance: boolean;
  /** The condition of a removed `[class.df-toast-subtle]` binding, which decided between subtle and solid. */
  solidAppearanceExpression?: string;
  /** No legacy type class was found, so the type was set explicitly to `info`. */
  typeAssumed: boolean;
  /** Legacy type expression converted to a `[type]` binding. */
  dynamicType: boolean;
  /** Dynamic class logic left untouched because it cannot be mapped safely. */
  dynamicClass: boolean;
  /** Unsupported legacy type class replaced by a supported value. */
  unsupportedType?: string;
  /** More than one static legacy type class: left untouched. */
  conflictingTypes: boolean;
  /** Host classes kept on the `display: contents` host that will no longer affect layout. */
  hostClasses: string[];
}

const SUPPORTED_TYPES = new Set(['success', 'info', 'warning', 'danger']);
const UNSUPPORTED_TYPE_REPLACEMENTS = new Map([
  ['error', 'danger'],
  ['tip', 'info'],
  ['primary', 'info'],
  ['secondary', 'info'],
  ['neutral', 'info'],
  ['light', 'info'],
  ['dark', 'info']
]);
const APPEARANCE_CLASSES = new Set(['df-toast-subtle', 'df-toast-light']);
/**
 * Classes that only laid out the legacy toast's own content (icon, body and close button).
 * The new toast lays out its content itself, so they are dropped instead of being reported as host classes.
 */
const LEGACY_CONTENT_LAYOUT_CLASSES = new Set(['d-flex', 'df-toast-dismissible']);
/** Inherited text utilities still apply through a `display: contents` host. */
const INHERITED_UTILITY_CLASS = /^(?:text-|fw-|fs-|fst-|lh-|font-)/;

function getLegacyType(className: string): string | null {
  const match = /^toast-([a-z0-9]+)$/.exec(className);
  if (!match || match[1] === 'body' || match[1] === 'header' || match[1] === 'container') {
    return null;
  }
  return match[1];
}

function getSourceText(attribute: TmplAstBoundAttribute): string {
  return attribute.valueSpan?.toString() ?? '';
}

/** Splits a class attribute value on whitespace, keeping `{{ ... }}` interpolations inside their token. */
function tokenizeClasses(value: string): string[] {
  return value.match(/(?:\{\{[\s\S]*?\}\}|[^\s{]|\{(?!\{))+/g) ?? [];
}

/** `[class.toast-success]="expr === 'success'"` bindings that all compare the same expression to their own type. */
function getTypeClassBindingExpression(bindings: TmplAstBoundAttribute[]): string | null {
  let expression: string | null = null;
  for (const binding of bindings) {
    const type = getLegacyType(binding.name);
    const match = /^\s*([\s\S]+?)\s*===\s*'([a-z0-9]+)'\s*$/.exec(getSourceText(binding));
    if (!type || !SUPPORTED_TYPES.has(type) || !match || match[2] !== type) {
      return null;
    }
    if (expression !== null && expression !== match[1]) {
      return null;
    }
    expression = match[1];
  }
  return expression;
}

function hasOtherDynamicClass(element: TmplAstElement, handled: Set<TmplAstBoundAttribute>): boolean {
  return (
    !!findTextAttribute(element, 'ngClass') ||
    element.inputs.some(
      (input) =>
        !handled.has(input) && (input.name === 'class' || input.name === 'ngClass' || input.type === BindingType.Class)
    )
  );
}

export function editToastClasses(
  element: TmplAstElement,
  edits: TemplateEdit[],
  addedAttributes: string[]
): ToastClassFindings {
  const findings: ToastClassFindings = {
    solidAppearance: false,
    typeAssumed: false,
    dynamicType: false,
    dynamicClass: false,
    conflictingTypes: false,
    hostClasses: []
  };
  const handledBindings = new Set<TmplAstBoundAttribute>();
  let typeAttribute: string | null = null;

  // Static class tokens, or the static part of an interpolated class attribute.
  const staticClass = findTextAttribute(element, 'class');
  const interpolatedClass = element.inputs.find(isInterpolatedClassAttribute);
  const classSource = staticClass?.value ?? (interpolatedClass ? getSourceText(interpolatedClass) : '');
  let tokens = tokenizeClasses(classSource);

  const hasAppearanceClass = tokens.some((token) => APPEARANCE_CLASSES.has(token));
  tokens = tokens.filter((token) => !APPEARANCE_CLASSES.has(token) && !LEGACY_CONTENT_LAYOUT_CLASSES.has(token));

  if (interpolatedClass) {
    const interpolatedTypeTokens = tokens.filter((token) => /^toast-\{\{[\s\S]*\}\}$/.test(token));
    const otherInterpolations = tokens.filter(
      (token) => token.includes('{{') && !interpolatedTypeTokens.includes(token)
    );
    if (interpolatedTypeTokens.length === 1 && otherInterpolations.length === 0) {
      const expression = /^toast-\{\{\s*([\s\S]*?)\s*\}\}$/.exec(interpolatedTypeTokens[0])![1];
      tokens = tokens.filter((token) => token !== interpolatedTypeTokens[0]);
      typeAttribute = `[type]="${expression}"`;
      findings.dynamicType = true;
      handledBindings.add(interpolatedClass);
    }
  }

  const staticTypes = tokens.filter((token) => !token.includes('{{') && getLegacyType(token));
  if (staticTypes.length > 1) {
    findings.conflictingTypes = true;
  } else if (staticTypes.length === 1 && !typeAttribute) {
    const legacyType = getLegacyType(staticTypes[0])!;
    const type = SUPPORTED_TYPES.has(legacyType)
      ? legacyType
      : (UNSUPPORTED_TYPE_REPLACEMENTS.get(legacyType) ?? 'info');
    if (!SUPPORTED_TYPES.has(legacyType)) {
      findings.unsupportedType = legacyType;
    }
    tokens = tokens.filter((token) => token !== staticTypes[0]);
    typeAttribute = `type="${type}"`;
  }

  // `[class]="'toast-' + expression"`
  const classBinding = element.inputs.find(
    (input) => input.name === 'class' && input.type !== BindingType.Class && !isInterpolatedClassAttribute(input)
  );
  if (classBinding && !typeAttribute) {
    const match = /^\s*'toast-'\s*\+\s*([\s\S]+?)\s*$/.exec(getSourceText(classBinding));
    if (match) {
      typeAttribute = `[type]="${match[1]}"`;
      findings.dynamicType = true;
      handledBindings.add(classBinding);
      edits.push(removeTextAttribute(classBinding));
    }
  }

  // `[class.toast-<type>]="expression === '<type>'"`
  const typeClassBindings = element.inputs.filter(
    (input) => input.type === BindingType.Class && getLegacyType(input.name)
  );
  if (typeClassBindings.length > 0 && !typeAttribute) {
    const expression = getTypeClassBindingExpression(typeClassBindings);
    if (expression) {
      typeAttribute = `[type]="${expression}"`;
      findings.dynamicType = true;
      for (const binding of typeClassBindings) {
        handledBindings.add(binding);
        edits.push(removeTextAttribute(binding));
      }
    }
  }

  // `[class.df-toast-subtle]="expression"`: the new toast only has the subtle appearance.
  for (const input of element.inputs) {
    if (input.type === BindingType.Class && APPEARANCE_CLASSES.has(input.name)) {
      handledBindings.add(input);
      edits.push(removeTextAttribute(input));
      findings.solidAppearance = true;
      findings.solidAppearanceExpression = getSourceText(input).trim() || undefined;
    }
  }

  if (!hasAppearanceClass) {
    findings.solidAppearance = true;
  }

  findings.dynamicClass = hasOtherDynamicClass(element, handledBindings);
  findings.hostClasses = tokens.filter((token) => !token.includes('{{') && !INHERITED_UTILITY_CLASS.test(token));

  // No legacy type class at all: the legacy icon directive fell back to the info icon, so set `info` explicitly
  // instead of relying on the new toast's default type. Dynamic class logic is left to the `toast.dynamic-class` TODO.
  if (!typeAttribute && !findings.dynamicClass && !findings.conflictingTypes) {
    typeAttribute = 'type="info"';
    findings.typeAssumed = true;
  }

  const classAttribute = staticClass ?? interpolatedClass;
  const classChanged = classAttribute && tokens.join(' ') !== tokenizeClasses(classSource).join(' ');
  if (classAttribute && classChanged) {
    if (tokens.length === 0) {
      edits.push(removeTextAttribute(classAttribute));
    } else if (staticClass?.valueSpan) {
      edits.push({
        start: staticClass.valueSpan.start.offset,
        end: staticClass.valueSpan.end.offset,
        text: tokens.join(' ')
      });
    } else if (interpolatedClass) {
      edits.push({
        start: interpolatedClass.sourceSpan.start.offset,
        end: interpolatedClass.sourceSpan.end.offset,
        text: `class="${tokens.join(' ')}"`
      });
    }
  }

  if (typeAttribute && !findTextAttribute(element, 'type') && !findBoundAttribute(element, 'type')) {
    addedAttributes.push(typeAttribute);
  }

  return findings;
}
