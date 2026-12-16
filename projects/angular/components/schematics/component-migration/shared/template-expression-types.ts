import {
  AST,
  ASTWithSource,
  BindingPipe,
  Binary,
  Call,
  Conditional,
  ImplicitReceiver,
  Interpolation,
  KeyedRead,
  LiteralPrimitive,
  ParenthesizedExpression,
  PropertyRead,
  PrefixNot,
  SafeCall,
  SafeKeyedRead,
  SafePropertyRead,
  TemplateLiteral,
  ThisReceiver,
  Unary,
  VoidExpression,
  TmplAstElement,
  TmplAstForLoopBlock,
  TmplAstIfBlock,
  TmplAstLetDeclaration,
  TmplAstTemplate,
  TmplAstVariable
} from '@angular/compiler';
import * as ts from 'typescript';
import { visitTemplateNodes } from './template-edits';
import {
  ParsedTemplate,
  getEnclosingTemplateViewScope,
  getTemplateViewSpan,
  isTemplatePositionInScope,
  TemplateScopeSpan
} from './template-scopes';
import { ComponentMigrationTemplateContext } from './types';

export type TemplateExpressionKind = 'text' | 'template' | 'undecided';

export interface TemplateExpressionType {
  kind: TemplateExpressionKind;
  nullable: boolean;
  nonString: boolean;
}

type InternalKind = TemplateExpressionKind | 'neutral';

interface InternalResult {
  kind: InternalKind;
  nullable: boolean;
  nonString: boolean;
}

type TemplateLocal = { kind: 'template' } | { kind: 'element' } | { kind: 'undecided' } | { kind: 'let'; value: AST };
interface ScopedTemplateLocal {
  local: TemplateLocal;
  scope: TemplateScopeSpan;
}

const NEUTRAL: InternalResult = { kind: 'neutral', nullable: true, nonString: false };

export function unwrapAst(ast: AST | ASTWithSource): AST {
  return ast instanceof ASTWithSource ? ast.ast : ast;
}

function getTemplateLocals(parsed: ParsedTemplate, position: number): Map<string, TemplateLocal> {
  const scopedLocals = new Map<string, ScopedTemplateLocal>();
  const addLocal = (name: string, local: TemplateLocal, scope: TemplateScopeSpan) => {
    if (!isTemplatePositionInScope(scope, position)) {
      return;
    }
    const existing = scopedLocals.get(name);
    if (!existing || scope.end - scope.start < existing.scope.end - existing.scope.start) {
      scopedLocals.set(name, { local, scope });
    }
  };

  visitTemplateNodes(parsed.nodes, (node, _ancestors, parent) => {
    if (node instanceof TmplAstTemplate) {
      for (const reference of node.references) {
        addLocal(
          reference.name,
          { kind: 'template' },
          getEnclosingTemplateViewScope(node, parsed.boundaries, parsed.template.length)
        );
      }
      for (const variable of node.variables) {
        addLocal(variable.name, { kind: 'undecided' }, getTemplateViewSpan(node));
      }
    } else if (node instanceof TmplAstElement) {
      for (const reference of node.references) {
        addLocal(
          reference.name,
          { kind: reference.value ? 'undecided' : 'element' },
          getEnclosingTemplateViewScope(node, parsed.boundaries, parsed.template.length)
        );
      }
    } else if (node instanceof TmplAstLetDeclaration) {
      addLocal(
        node.name,
        { kind: 'let', value: node.value },
        getEnclosingTemplateViewScope(node, parsed.boundaries, parsed.template.length)
      );
    } else if (node instanceof TmplAstForLoopBlock) {
      addLocal(node.item.name, { kind: 'undecided' }, getTemplateViewSpan(node));
      for (const variable of node.contextVariables) {
        addLocal(variable.name, { kind: 'undecided' }, getTemplateViewSpan(node));
      }
    } else if (node instanceof TmplAstIfBlock) {
      for (const branch of node.branches) {
        const alias = branch.expressionAlias;
        if (alias) {
          addLocal(alias.name, { kind: 'undecided' }, getTemplateViewSpan(branch));
        }
      }
    } else if (node instanceof TmplAstVariable) {
      addLocal(
        node.name,
        { kind: 'undecided' },
        parent instanceof TmplAstTemplate
          ? getTemplateViewSpan(parent)
          : getEnclosingTemplateViewScope(node, parsed.boundaries, parsed.template.length)
      );
    }
  });

  return new Map([...scopedLocals].map(([name, entry]) => [name, entry.local]));
}

function getSymbolType(symbol: ts.Symbol | undefined, location: ts.Node, checker: ts.TypeChecker): ts.Type | null {
  if (!symbol) {
    return null;
  }
  const resolvedSymbol = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
  return checker.getTypeOfSymbolAtLocation(resolvedSymbol, resolvedSymbol.valueDeclaration ?? location);
}

function getComponentPropertyType(name: string, component: ts.ClassDeclaration, checker: ts.TypeChecker) {
  const componentSymbol = component.name ? checker.getSymbolAtLocation(component.name) : undefined;
  const componentType = componentSymbol
    ? checker.getDeclaredTypeOfSymbol(componentSymbol)
    : checker.getTypeAtLocation(component);
  const property = checker.getPropertyOfType(componentType, name);
  if (property) {
    return getSymbolType(property, component, checker);
  }

  const scopedSymbol = checker
    .getSymbolsInScope(
      component,
      ts.SymbolFlags.Value | ts.SymbolFlags.Function | ts.SymbolFlags.Variable | ts.SymbolFlags.Alias
    )
    .find((symbol) => symbol.getName() === name);
  return getSymbolType(scopedSymbol, component, checker);
}

function getTypeSymbolName(type: ts.Type): string | undefined {
  return (type.aliasSymbol ?? type.getSymbol())?.getName();
}

function getSignalValueType(type: ts.Type, checker: ts.TypeChecker): ts.Type | null {
  const name = getTypeSymbolName(type);
  if (!name?.endsWith('Signal')) {
    return null;
  }

  const signatures = type.getCallSignatures();
  if (signatures.length > 1) {
    return null;
  }
  return signatures.length === 1
    ? checker.getReturnTypeOfSignature(signatures[0])
    : (checker.getTypeArguments(type as ts.TypeReference)[0] ?? type.aliasTypeArguments?.[0] ?? null);
}

function isTemplateRefType(type: ts.Type): boolean {
  if (getTypeSymbolName(type) === 'TemplateRef') {
    return true;
  }
  return false;
}

function classifyType(type: ts.Type, checker: ts.TypeChecker): InternalResult {
  if (type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) {
    return { kind: 'undecided', nullable: true, nonString: false };
  }

  if (type.isUnion()) {
    return type.types.reduce<InternalResult>((result, member) => combine(result, classifyType(member, checker)), {
      kind: 'neutral',
      nullable: false,
      nonString: false
    });
  }

  const signalValueType = getSignalValueType(type, checker);
  if (signalValueType) {
    return classifyType(signalValueType, checker);
  }

  if (type.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined)) {
    return NEUTRAL;
  }

  if (type.flags & ts.TypeFlags.NumberLiteral && (type as ts.NumberLiteralType).value === 0) {
    return { kind: 'neutral', nullable: true, nonString: true };
  }

  if (type.flags & ts.TypeFlags.StringLiteral && (type as ts.StringLiteralType).value === '') {
    return NEUTRAL;
  }

  if (type.flags & ts.TypeFlags.BooleanLiteral && checker.typeToString(type) === 'false') {
    return { kind: 'neutral', nullable: true, nonString: true };
  }

  if (isTemplateRefType(type)) {
    return { kind: 'template', nullable: false, nonString: false };
  }

  if (type.flags & (ts.TypeFlags.StringLike | ts.TypeFlags.NumberLike | ts.TypeFlags.BooleanLike)) {
    const isNumber = !!(type.flags & ts.TypeFlags.NumberLike);
    const isNumberLiteral = !!(type.flags & ts.TypeFlags.NumberLiteral);
    const isBoolean = !!(type.flags & ts.TypeFlags.BooleanLike);
    const isStringLiteral = !!(type.flags & ts.TypeFlags.StringLiteral);
    const isBooleanLiteral = !!(type.flags & ts.TypeFlags.BooleanLiteral);
    return {
      kind: 'text',
      nullable: isNumber
        ? !isNumberLiteral
        : isBoolean
          ? isBooleanLiteral
            ? checker.typeToString(type) === 'false'
            : true
          : isStringLiteral
            ? (type as ts.StringLiteralType).value === ''
            : true,
      nonString: isNumber || isBoolean
    };
  }

  return { kind: 'undecided', nullable: true, nonString: false };
}

function combine(a: InternalResult, b: InternalResult): InternalResult {
  const kind = a.kind === 'neutral' ? b.kind : b.kind === 'neutral' ? a.kind : a.kind === b.kind ? a.kind : 'undecided';
  return {
    kind,
    nullable: a.nullable || b.nullable || kind === 'undecided',
    nonString: a.nonString || b.nonString
  };
}

function getPipeType(pipeName: string, component: ts.ClassDeclaration, checker: ts.TypeChecker): ts.Type | null {
  const symbols = checker.getSymbolsInScope(component, ts.SymbolFlags.Class);
  for (const symbol of symbols) {
    const pipeClass = symbol.declarations?.find(ts.isClassDeclaration);
    if (!pipeClass) {
      continue;
    }
    const isPipe = (ts.getDecorators(pipeClass) ?? []).some((decorator) => {
      const expression = decorator.expression;
      if (
        !ts.isCallExpression(expression) ||
        !ts.isIdentifier(expression.expression) ||
        expression.expression.text !== 'Pipe'
      ) {
        return false;
      }
      const metadata = expression.arguments[0];
      return (
        !!metadata &&
        ts.isObjectLiteralExpression(metadata) &&
        metadata.properties.some(
          (property) =>
            ts.isPropertyAssignment(property) &&
            ts.isIdentifier(property.name) &&
            property.name.text === 'name' &&
            ts.isStringLiteralLike(property.initializer) &&
            property.initializer.text === pipeName
        )
      );
    });
    if (!isPipe) {
      continue;
    }
    const pipeType = checker.getTypeAtLocation(pipeClass);
    const transform = checker.getPropertyOfType(pipeType, 'transform');
    const transformType = getSymbolType(transform, pipeClass, checker);
    const signatures = transformType?.getCallSignatures() ?? [];
    if (signatures.length === 1) {
      return checker.getReturnTypeOfSignature(signatures[0]);
    }
    if (signatures.length > 1) {
      return null;
    }
  }
  return null;
}

function getExpressionType(
  ast: AST,
  component: ts.ClassDeclaration,
  checker: ts.TypeChecker,
  locals: Map<string, TemplateLocal>,
  aliases = new Set<string>()
): ts.Type | null {
  if (ast instanceof ParenthesizedExpression) {
    return getExpressionType(ast.expression, component, checker, locals, aliases);
  }

  if (ast instanceof PropertyRead || ast instanceof SafePropertyRead) {
    if (ast.receiver instanceof ThisReceiver) {
      return getComponentPropertyType(ast.name, component, checker);
    }
    if (ast.receiver instanceof ImplicitReceiver) {
      const local = locals.get(ast.name);
      if (local?.kind === 'let') {
        if (aliases.has(ast.name)) {
          return null;
        }
        const aliasValue = unwrapAst(local.value);
        if (!(aliasValue instanceof PropertyRead && aliasValue.receiver instanceof ImplicitReceiver)) {
          return null;
        }
        const nextAliases = new Set(aliases);
        nextAliases.add(ast.name);
        return getExpressionType(aliasValue, component, checker, locals, nextAliases);
      }
      if (local) {
        return null;
      }
      return getComponentPropertyType(ast.name, component, checker);
    }
    const receiverType = getExpressionType(ast.receiver, component, checker, locals, aliases);
    return receiverType ? getSymbolType(checker.getPropertyOfType(receiverType, ast.name), component, checker) : null;
  }

  if (ast instanceof KeyedRead || ast instanceof SafeKeyedRead) {
    const receiverType = getExpressionType(ast.receiver, component, checker, locals, aliases);
    return receiverType
      ? (checker.getIndexTypeOfType(receiverType, ts.IndexKind.String) ??
          checker.getIndexTypeOfType(receiverType, ts.IndexKind.Number) ??
          null)
      : null;
  }

  if (ast instanceof Call || ast instanceof SafeCall) {
    const receiverType = getExpressionType(ast.receiver, component, checker, locals, aliases);
    const signatures = receiverType?.getCallSignatures() ?? [];
    return signatures.length === 1 ? checker.getReturnTypeOfSignature(signatures[0]) : null;
  }

  if (ast instanceof BindingPipe) {
    return getPipeType(ast.name, component, checker);
  }

  if (ast instanceof Binary && ast.operation === '+') {
    return null;
  }

  return null;
}

function getAstLiteralResult(ast: AST): InternalResult | null {
  if (ast instanceof LiteralPrimitive) {
    if (ast.value === null || ast.value === undefined || ast.value === '') {
      return NEUTRAL;
    }
    if (ast.value === 0 || ast.value === false) {
      return { kind: 'neutral', nullable: true, nonString: true };
    }
    if (typeof ast.value === 'string' || typeof ast.value === 'number' || typeof ast.value === 'boolean') {
      return { kind: 'text', nullable: false, nonString: typeof ast.value !== 'string' };
    }
  }
  if (ast instanceof TemplateLiteral) {
    const hasText = ast.elements.some((element) => element.text.length > 0);
    return { kind: 'text', nullable: !hasText, nonString: false };
  }
  if (ast instanceof Interpolation) {
    return { kind: 'text', nullable: false, nonString: false };
  }
  return null;
}

function classifyAst(
  ast: AST,
  component: ts.ClassDeclaration,
  checker: ts.TypeChecker,
  locals: Map<string, TemplateLocal>,
  aliases = new Set<string>()
): InternalResult {
  const literalResult = getAstLiteralResult(ast);
  if (literalResult) {
    return literalResult;
  }

  if (ast instanceof ParenthesizedExpression) {
    return classifyAst(ast.expression, component, checker, locals, aliases);
  }

  if (ast instanceof PropertyRead && ast.receiver instanceof ThisReceiver) {
    const type = getComponentPropertyType(ast.name, component, checker);
    return type ? classifyType(type, checker) : { kind: 'undecided', nullable: true, nonString: false };
  }

  if (ast instanceof PropertyRead && ast.receiver instanceof ImplicitReceiver) {
    const local = locals.get(ast.name);
    if (local?.kind === 'template') {
      return { kind: 'template', nullable: false, nonString: false };
    }
    if (local?.kind === 'undecided' || local?.kind === 'element') {
      return { kind: 'undecided', nullable: true, nonString: false };
    }
    if (local?.kind === 'let') {
      if (aliases.has(ast.name)) {
        return { kind: 'undecided', nullable: true, nonString: false };
      }
      const aliasValue = unwrapAst(local.value);
      if (!(aliasValue instanceof PropertyRead && aliasValue.receiver instanceof ImplicitReceiver)) {
        return { kind: 'undecided', nullable: true, nonString: false };
      }
      const nextAliases = new Set(aliases);
      nextAliases.add(ast.name);
      return classifyAst(aliasValue, component, checker, locals, nextAliases);
    }
  }

  if (ast instanceof Conditional) {
    return combine(
      classifyAst(ast.trueExp, component, checker, locals, aliases),
      classifyAst(ast.falseExp, component, checker, locals, aliases)
    );
  }

  if (ast instanceof Binary && (ast.operation === '??' || ast.operation === '||')) {
    return combine(
      classifyAst(ast.left, component, checker, locals, aliases),
      classifyAst(ast.right, component, checker, locals, aliases)
    );
  }

  if (ast instanceof Binary && ast.operation === '+') {
    const left = classifyAst(ast.left, component, checker, locals, aliases);
    const right = classifyAst(ast.right, component, checker, locals, aliases);
    const leftType = getExpressionType(ast.left, component, checker, locals, aliases);
    const rightType = getExpressionType(ast.right, component, checker, locals, aliases);
    if (
      leftType &&
      rightType &&
      (leftType.flags & ts.TypeFlags.StringLike || rightType.flags & ts.TypeFlags.StringLike)
    ) {
      return { kind: 'text', nullable: left.nullable && right.nullable, nonString: false };
    }
  }

  if (ast instanceof BindingPipe && ast.name === 'translate') {
    return { kind: 'text', nullable: false, nonString: false };
  }

  if (ast instanceof VoidExpression) {
    return NEUTRAL;
  }

  if (ast instanceof PrefixNot) {
    return { kind: 'text', nullable: true, nonString: true };
  }

  if (ast instanceof Unary) {
    const type = getExpressionType(ast, component, checker, locals, aliases);
    return type ? classifyType(type, checker) : { kind: 'undecided', nullable: true, nonString: false };
  }

  const type = getExpressionType(ast, component, checker, locals, aliases);
  return type ? classifyType(type, checker) : { kind: 'undecided', nullable: true, nonString: false };
}

function getComponentResult(
  ast: AST,
  component: ts.ClassDeclaration,
  checker: ts.TypeChecker,
  locals: Map<string, TemplateLocal>
): InternalResult {
  return classifyAst(ast, component, checker, locals);
}

export function classifyTemplateExpression(
  expression: AST | ASTWithSource,
  template: ParsedTemplate,
  context: ComponentMigrationTemplateContext | undefined
): TemplateExpressionType {
  const ast = unwrapAst(expression);
  const position = expression.sourceSpan.start;
  const checker = context?.typeChecker;
  if (!checker || !context.components.length) {
    return { kind: 'undecided', nullable: true, nonString: false };
  }

  const locals = getTemplateLocals(template, position);
  const results = context.components.map((component) => getComponentResult(ast, component, checker, locals));
  const firstKind = results[0].kind;
  const kind = results.every((result) => result.kind === firstKind)
    ? firstKind === 'neutral'
      ? 'text'
      : firstKind
    : 'undecided';
  return {
    kind,
    nullable: results.some((result) => result.nullable || result.kind === 'neutral') || kind === 'undecided',
    nonString: kind === 'text' && results.some((result) => result.nonString)
  };
}

export function classifyStaticTemplateContent(value: string): TemplateExpressionType {
  return { kind: 'text', nullable: value.length === 0, nonString: false };
}

export function isHTMLElementExpression(
  expression: AST | ASTWithSource,
  template: ParsedTemplate,
  context: ComponentMigrationTemplateContext | undefined
): boolean {
  const ast = unwrapAst(expression);
  const locals = getTemplateLocals(template, expression.sourceSpan.start);
  if (
    ast instanceof PropertyRead &&
    ast.receiver instanceof ImplicitReceiver &&
    !(ast.receiver instanceof ThisReceiver) &&
    locals.get(ast.name)?.kind === 'element'
  ) {
    return true;
  }

  const checker = context?.typeChecker;
  const element = checker?.resolveName('HTMLElement', undefined, ts.SymbolFlags.Type, false);
  if (!checker || !element || !context.components.length) {
    return false;
  }
  const elementType = checker.getDeclaredTypeOfSymbol(element);
  return context.components.every((component) => {
    const type = getExpressionType(ast, component, checker, locals);
    return !!type && !(type.flags & ts.TypeFlags.Any) && checker.isTypeAssignableTo(type, elementType);
  });
}

export function isUnknownTemplateExpression(
  expression: AST | ASTWithSource,
  context: ComponentMigrationTemplateContext | undefined
): boolean {
  const checker = context?.typeChecker;
  if (!checker || !context.components.length) {
    return false;
  }
  const ast = unwrapAst(expression);
  return context.components.some((component) => {
    const type = getExpressionType(ast, component, checker, new Map());
    return !!type && !!(type.flags & ts.TypeFlags.Unknown);
  });
}
