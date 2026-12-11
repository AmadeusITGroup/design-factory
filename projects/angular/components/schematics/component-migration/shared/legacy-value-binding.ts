import { AST, ASTWithSource, Binary, LiteralPrimitive, PropertyRead, TmplAstElement } from '@angular/compiler';
import { matchExpressionTemplate } from './expression-template-match';
import { findBoundAttribute, findBoundEvent, findTextAttribute } from './template-edits';
import { unparse, unparseAsBindingExpression } from './unparser';

export type LegacyValueBindingKind = 'formField' | 'formControl' | 'formControlName' | 'ngModel' | 'checkedComparison';

export interface LegacyDirectValueBinding {
  kind: 'formField' | 'formControl' | 'formControlName' | 'ngModel';
  modelExpression: string;
  syntax?: 'static' | 'bound';
  ngModelChangeExpression?: string | null;
}

export interface LegacyCheckedComparisonBinding {
  kind: 'checkedComparison';
  leftExpression: string;
  rightExpression: string;
  inputValueExpression: string | null;
  eventName: 'change' | 'click' | null;
  writeBack:
    | {
        kind: 'expression';
        expression: string;
        ast: AST | ASTWithSource;
      }
    | {
        kind: 'none';
      };
}

export type LegacyValueBinding = LegacyDirectValueBinding | LegacyCheckedComparisonBinding;

export function getConsumedValueBindingAttributeNames(binding: LegacyValueBinding | null): Set<string> {
  const names = new Set([
    'type',
    'class',
    'name',
    'value',
    'formField',
    'formControl',
    'formControlName',
    'ngModel',
    'ngModelChange',
    'checked'
  ]);
  if (binding?.kind === 'checkedComparison') {
    if (binding.eventName) {
      names.add(binding.eventName);
    }
  }
  return names;
}

export type ResolvedLegacyValueBinding =
  | LegacyDirectValueBinding
  | {
      kind: 'checkedComparison';
      modelExpression: string;
      writeBack:
        | {
            kind: 'assignment';
          }
        | {
            /** Any uniform (click)/(change) expression, repeated per item, value replaced by `$event`. */
            kind: 'generic';
            expression: string;
          };
    };

export type LegacyValueBindingResolution =
  | { binding: ResolvedLegacyValueBinding; failure?: never }
  | { binding?: never; failure: 'mixed' | 'no-binding' | 'unsupported-checked-handler' };

function getStaticValueExpression(element: TmplAstElement): string | null {
  const valueAttribute = findTextAttribute(element, 'value');
  return valueAttribute ? JSON.stringify(valueAttribute.value) : null;
}

function getBoundValueExpression(element: TmplAstElement): string | null {
  const valueAttribute = findBoundAttribute(element, 'value');
  return valueAttribute ? unparseAsBindingExpression(valueAttribute.value) : null;
}

function getInputValueExpression(element: TmplAstElement): string | null {
  return getBoundValueExpression(element) ?? getStaticValueExpression(element);
}

function asBinary(ast: AST): Binary | null {
  const unwrapped = ast instanceof ASTWithSource ? ast.ast : ast;
  return unwrapped instanceof Binary ? unwrapped : null;
}

function detectNgModelBinding(element: TmplAstElement): LegacyDirectValueBinding | null {
  const modelInput = findBoundAttribute(element, 'ngModel');
  const modelChange = findBoundEvent(element, 'ngModelChange');
  if (!modelInput) {
    return null;
  }

  const modelExpression = unparseAsBindingExpression(modelInput.value);
  if (!modelChange) {
    return { kind: 'ngModel', modelExpression, ngModelChangeExpression: null };
  }

  if (unparse(modelChange.handler) !== modelExpression) {
    const handler = asBinary(modelChange.handler);
    if (
      !handler ||
      handler.operation !== '=' ||
      unparse(handler.left) !== modelExpression ||
      unparse(handler.right) !== '$event'
    ) {
      return {
        kind: 'ngModel',
        modelExpression,
        ngModelChangeExpression: unparse(modelChange.handler)
      };
    }
  }

  return { kind: 'ngModel', modelExpression };
}

function detectCheckedComparisonBinding(element: TmplAstElement): LegacyCheckedComparisonBinding | null {
  const checked = findBoundAttribute(element, 'checked');
  if (!checked) {
    return null;
  }

  const comparison = asBinary(checked.value);
  if (!comparison || (comparison.operation !== '===' && comparison.operation !== '==')) {
    return null;
  }

  const leftExpression = unparseAsBindingExpression(comparison.left);
  const rightExpression = unparseAsBindingExpression(comparison.right);
  const change = findBoundEvent(element, 'change');
  const click = findBoundEvent(element, 'click');
  const event = change ?? click;

  return {
    kind: 'checkedComparison',
    leftExpression,
    rightExpression,
    inputValueExpression: getInputValueExpression(element),
    eventName: change ? 'change' : click ? 'click' : null,
    writeBack: event ? { kind: 'expression', expression: unparse(event.handler), ast: event.handler } : { kind: 'none' }
  };
}

export function detectItemValueBinding(element: TmplAstElement): LegacyValueBinding | null {
  const formField = findBoundAttribute(element, 'formField');
  if (formField) {
    return { kind: 'formField', modelExpression: unparseAsBindingExpression(formField.value) };
  }

  const formControl = findBoundAttribute(element, 'formControl');
  if (formControl) {
    return { kind: 'formControl', modelExpression: unparseAsBindingExpression(formControl.value) };
  }

  const formControlName = findTextAttribute(element, 'formControlName');
  if (formControlName) {
    return { kind: 'formControlName', modelExpression: formControlName.value };
  }

  const boundFormControlName = findBoundAttribute(element, 'formControlName');
  if (boundFormControlName) {
    return {
      kind: 'formControlName',
      modelExpression: unparseAsBindingExpression(boundFormControlName.value),
      syntax: 'bound'
    };
  }

  const ngModel = detectNgModelBinding(element);
  if (ngModel) {
    return ngModel;
  }

  return detectCheckedComparisonBinding(element);
}

/**
 * Returns every operand of the first binding's comparison (in left-then-right precedence order)
 * that is common to every binding in the group, i.e. every plausible "model expression" candidate.
 * For a group of two or more bindings written consistently (e.g. always `model === itemValue`),
 * only one candidate is normally common to all of them. For a single-binding group (e.g. one
 * anchor inside a `@for`, which is the only occurrence in the template even though it represents
 * many runtime items), both operands are trivially "common" since there's nothing to disambiguate
 * against, so callers must try each candidate and pick whichever one resolves consistently instead
 * of assuming the left operand is always the model.
 */
function getSharedComparisonOperands(bindings: LegacyCheckedComparisonBinding[]): string[] {
  const [first] = bindings;
  if (!first) {
    return [];
  }

  const candidates: string[] = [];
  for (const candidate of [first.leftExpression, first.rightExpression]) {
    if (
      !candidates.includes(candidate) &&
      bindings.every((binding) => binding.leftExpression === candidate || binding.rightExpression === candidate)
    ) {
      candidates.push(candidate);
    }
  }

  return candidates;
}

function getItemComparisonValue(binding: LegacyCheckedComparisonBinding, modelExpression: string): string {
  return binding.leftExpression === modelExpression ? binding.rightExpression : binding.leftExpression;
}

export function resolveGroupValueBinding(bindings: Array<LegacyValueBinding | null>): LegacyValueBindingResolution {
  if (bindings.every((binding) => binding === null)) {
    return { failure: 'no-binding' };
  }
  if (bindings.some((binding) => binding === null)) {
    return { failure: 'mixed' };
  }

  const presentBindings = bindings as LegacyValueBinding[];
  const [firstBinding] = presentBindings;
  if (!firstBinding) {
    return { failure: 'no-binding' };
  }

  if (firstBinding.kind !== 'checkedComparison') {
    const sameDirectBinding = presentBindings.every(
      (binding) =>
        binding.kind === firstBinding.kind &&
        binding.modelExpression === firstBinding.modelExpression &&
        binding.syntax === firstBinding.syntax &&
        binding.ngModelChangeExpression === firstBinding.ngModelChangeExpression
    );
    return sameDirectBinding ? { binding: firstBinding } : { failure: 'mixed' };
  }

  if (presentBindings.some((binding) => binding.kind !== 'checkedComparison')) {
    return { failure: 'mixed' };
  }

  const checkedBindings = presentBindings as LegacyCheckedComparisonBinding[];
  const noneWriteBackCount = checkedBindings.filter((binding) => binding.writeBack.kind === 'none').length;
  if (noneWriteBackCount === checkedBindings.length) {
    return { failure: 'no-binding' };
  }
  if (noneWriteBackCount > 0) {
    return { failure: 'mixed' };
  }

  const modelExpressionCandidates = getSharedComparisonOperands(checkedBindings);
  if (modelExpressionCandidates.length === 0) {
    return { failure: 'mixed' };
  }

  // Try each plausible model-expression candidate (left operand first, to preserve existing
  // precedence when a multi-anchor group's cross-checking has already disambiguated it) and use
  // the first one that resolves consistently. Track the best failure reached across candidates so
  // a single-anchor group's inherent left/right ambiguity doesn't get reported as `mixed` when one
  // candidate did produce consistent per-item values but failed only the handler-shape match.
  let bestFailure: 'mixed' | 'unsupported-checked-handler' = 'mixed';

  for (const modelExpression of modelExpressionCandidates) {
    const itemValues = checkedBindings.map((binding) => getItemComparisonValue(binding, modelExpression));
    const hasConsistentItemValues = !checkedBindings.some(
      (binding, index) => binding.inputValueExpression !== null && binding.inputValueExpression !== itemValues[index]
    );
    if (!hasConsistentItemValues) {
      continue;
    }

    const handlers = checkedBindings.flatMap((binding) =>
      binding.writeBack.kind === 'expression' ? [binding.writeBack.ast] : []
    );
    if (handlers.length !== checkedBindings.length) {
      return { failure: 'unsupported-checked-handler' };
    }
    const match = matchExpressionTemplate(handlers, itemValues);
    if (!match) {
      bestFailure = 'unsupported-checked-handler';
      continue;
    }

    return match.renderedWithEvent === `${modelExpression} = $event`
      ? { binding: { kind: 'checkedComparison', modelExpression, writeBack: { kind: 'assignment' } } }
      : {
          binding: {
            kind: 'checkedComparison',
            modelExpression,
            writeBack: { kind: 'generic', expression: match.renderedWithEvent }
          }
        };
  }

  return { failure: bestFailure };
}

/**
 * Escapes HTML-sensitive characters so a raw expression string (which may itself contain
 * double-quoted string literals,
 * since `unparse` always renders string literals with double quotes) can be safely embedded inside
 * a double-quoted HTML/Angular template attribute value.
 */
export function escapeForDoubleQuotedAttribute(expression: string): string {
  return expression.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

export function renderGroupValueBindingAttribute(binding: ResolvedLegacyValueBinding): string {
  const modelExpression = escapeForDoubleQuotedAttribute(binding.modelExpression);
  switch (binding.kind) {
    case 'formField':
      return `[formField]="${modelExpression}"`;
    case 'formControl':
      return `[formControl]="${modelExpression}"`;
    case 'formControlName':
      return binding.syntax === 'bound'
        ? `[formControlName]="${modelExpression}"`
        : `formControlName="${modelExpression}"`;
    case 'ngModel':
      return binding.ngModelChangeExpression === null
        ? `[ngModel]="${modelExpression}"`
        : binding.ngModelChangeExpression
          ? `[ngModel]="${modelExpression}" (ngModelChange)="${escapeForDoubleQuotedAttribute(binding.ngModelChangeExpression)}"`
          : `[(ngModel)]="${modelExpression}"`;
    case 'checkedComparison':
      return binding.writeBack.kind === 'assignment'
        ? `[(value)]="${modelExpression}"`
        : `[value]="${modelExpression}" (valueChange)="${escapeForDoubleQuotedAttribute(binding.writeBack.expression)}"`;
  }
}

export function getHoistedItemAttributeNames(binding: ResolvedLegacyValueBinding): string[] {
  switch (binding.kind) {
    case 'formField':
      return ['formField'];
    case 'formControl':
      return ['formControl'];
    case 'formControlName':
      return ['formControlName'];
    case 'ngModel':
      return ['ngModel', 'ngModelChange'];
    case 'checkedComparison':
      return ['checked', 'change', 'click'];
  }
}

export function isLiteralStringExpression(expression: string): boolean {
  return /^(['"]).*\1$/s.test(expression);
}

export function getLiteralStringValue(expression: string): string | null {
  if (!isLiteralStringExpression(expression)) {
    return null;
  }

  if (expression.startsWith('"')) {
    try {
      return JSON.parse(expression);
    } catch {
      return expression.slice(1, -1);
    }
  }

  const literal = expression.slice(1, -1);
  try {
    return JSON.parse(`"${literal.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`);
  } catch {
    return literal;
  }
}

export function isLiteralPrimitiveExpression(expression: string): boolean {
  if (isLiteralStringExpression(expression)) {
    return true;
  }

  const parsed = Number(expression);
  return Number.isFinite(parsed) || expression === 'true' || expression === 'false' || expression === 'null';
}

export function isEventValueReference(ast: AST): boolean {
  return ast instanceof PropertyRead && ast.receiver.constructor.name === 'ImplicitReceiver' && ast.name === '$event';
}

export function isStringLiteralAst(ast: AST): ast is LiteralPrimitive {
  return ast instanceof LiteralPrimitive && typeof ast.value === 'string';
}
