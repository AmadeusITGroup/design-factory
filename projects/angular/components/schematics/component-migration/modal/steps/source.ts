import * as ts from 'typescript';
import {
  findNgModuleDeclarationsArray,
  getNgModuleClasses,
  resolveClassDeclaration
} from '../../shared/angular-component';
import {
  ComponentNamedImport,
  editLegacyImportTodos,
  editStandaloneComponentImports,
  getComponentNamedImports
} from '../../shared/component-imports';
import { sourceFileNeedsComponentTemplate } from '../../shared/component-context';
import { addNamedImports, editListElements, removeNamedImports } from '../../shared/import-edits';
import { editSourceTodo, MigrationTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';

const NEW_MODAL_IMPORT = '@design-factory/angular/modal';
const LEGACY_MODAL_IMPORTS = new Set(['@ng-bootstrap/ng-bootstrap/modal', '@ng-bootstrap/ng-bootstrap']);
const LEGACY_MODAL_SYMBOLS = new Set([
  'NgbActiveModal',
  'NgbModal',
  'ModalDismissReasons',
  'NgbModalModule',
  'NgbModalOptions',
  'NgbModalUpdatableOptions',
  'NgbModalRef'
]);
const LEGACY_SCOPE_SYMBOLS = new Set(['NgbModalModule']);
const UNSUPPORTED_CLASS_OPTIONS = new Set(['backdropClass', 'modalDialogClass', 'windowClass']);
const UNSUPPORTED_FOCUS_OPTIONS = new Set(['autoFocus', 'restoreFocus']);
const SUPPORTED_DISMISS_REASONS = new Set(['backdrop', 'cancel', 'close-button', 'escape', 'programmatic']);

interface IdentifierReplacement {
  importedName: string;
  importName: string;
  localName: string;
  scopeName: string;
}

interface SourceAnalysis {
  activeModalNames: Set<string>;
  handledLegacyRanges: Array<{ start: number; end: number }>;
  modalRefNames: Set<string>;
  modalServiceNames: Set<string>;
  needsAngularInject: boolean;
  newModalImports: Set<string>;
}

function getLegacyModalImports(sourceFile: ts.SourceFile): ComponentNamedImport[] {
  return getComponentNamedImports(sourceFile, LEGACY_MODAL_IMPORTS, LEGACY_MODAL_SYMBOLS);
}

function componentUsesLegacyModal(templates: string[]): boolean {
  return templates.some((template) =>
    /class\s*=\s*["'][^"']*\bmodal-(?:header|body|footer)\b/.test(template.replace(/<!--[\s\S]*?-->/g, ''))
  );
}

function hasTemplateImportRequirements(context: ComponentMigrationSourceContext): boolean {
  if ([...context.standaloneImportsByComponent.values()].some((requirements) => requirements.length > 0)) {
    return true;
  }

  return getNgModuleClasses(context.sourceFile).some((moduleClass) => {
    const declarations = findNgModuleDeclarationsArray(moduleClass);
    return declarations?.elements.some((element) => {
      const component = resolveClassDeclaration(context.typeChecker, element);
      return !!component && (context.projectStandaloneImportsByComponent.get(component)?.length ?? 0) > 0;
    });
  });
}

function isInsideImportDeclaration(node: ts.Node): boolean {
  let current: ts.Node | undefined = node;
  while (current) {
    if (ts.isImportDeclaration(current)) {
      return true;
    }
    current = current.parent;
  }
  return false;
}

function visitNodes(node: ts.Node, visitor: (node: ts.Node) => void) {
  visitor(node);
  ts.forEachChild(node, (child) => visitNodes(child, visitor));
}

function getTypeIdentifier(type: ts.TypeNode | undefined): ts.Identifier | null {
  return type && ts.isTypeReferenceNode(type) && ts.isIdentifier(type.typeName) ? type.typeName : null;
}

function getDeclarationName(node: { name?: ts.DeclarationName }): string | null {
  return node.name && (ts.isIdentifier(node.name) || ts.isPrivateIdentifier(node.name)) ? node.name.text : null;
}

function getImportedLocalNames(legacyImports: ComponentNamedImport[], importedName: string): Set<string> {
  return new Set(
    legacyImports
      .filter((legacyImport) => legacyImport.importedName === importedName)
      .map((legacyImport) => legacyImport.localName)
  );
}

function getImportName(importedName: string, replacement: string, localName: string, typeOnly = false): string {
  const prefix = typeOnly ? 'type ' : '';
  return localName === importedName ? `${prefix}${replacement}` : `${prefix}${replacement} as ${localName}`;
}

function getIdentifierReplacements(legacyImports: ComponentNamedImport[]): IdentifierReplacement[] {
  const replacements = new Map<string, { replacement: string; typeOnly: boolean }>([
    ['NgbModal', { replacement: 'DfModalService', typeOnly: false }],
    ['NgbModalOptions', { replacement: 'DfModalOpenOptions', typeOnly: true }],
    ['NgbModalUpdatableOptions', { replacement: 'DfModalOpenOptions', typeOnly: true }],
    ['NgbModalRef', { replacement: 'DfModalRef', typeOnly: true }]
  ]);

  return legacyImports.flatMap((legacyImport) => {
    const replacement = replacements.get(legacyImport.importedName);
    return replacement
      ? [
          {
            importedName: legacyImport.importedName,
            importName: getImportName(
              legacyImport.importedName,
              replacement.replacement,
              legacyImport.localName,
              replacement.typeOnly
            ),
            localName: legacyImport.localName,
            scopeName:
              legacyImport.localName === legacyImport.importedName ? replacement.replacement : legacyImport.localName
          }
        ]
      : [];
  });
}

function isWithinRanges(node: ts.Node, ranges: Array<{ start: number; end: number }>): boolean {
  return ranges.some((range) => node.getStart() >= range.start && node.getEnd() <= range.end);
}

function getLineIndent(sourceFile: ts.SourceFile, node: ts.Node): string {
  const start = node.getStart(sourceFile);
  const lineStart = sourceFile.text.lastIndexOf('\n', start - 1) + 1;
  return sourceFile.text.slice(lineStart, start).match(/^\s*/)?.[0] ?? '';
}

function getParameterFieldModifiers(parameter: ts.ParameterDeclaration, sourceFile: ts.SourceFile): string {
  const modifiers = parameter.modifiers
    ?.filter((modifier) =>
      [
        ts.SyntaxKind.PrivateKeyword,
        ts.SyntaxKind.ProtectedKeyword,
        ts.SyntaxKind.PublicKeyword,
        ts.SyntaxKind.ReadonlyKeyword
      ].includes(modifier.kind)
    )
    .map((modifier) => modifier.getText(sourceFile));
  return modifiers?.length ? `${modifiers.join(' ')} ` : '';
}

function isParameterProperty(parameter: ts.ParameterDeclaration): boolean {
  return (
    parameter.modifiers?.some((modifier) =>
      [
        ts.SyntaxKind.PrivateKeyword,
        ts.SyntaxKind.ProtectedKeyword,
        ts.SyntaxKind.PublicKeyword,
        ts.SyntaxKind.ReadonlyKeyword
      ].includes(modifier.kind)
    ) ?? false
  );
}

function addTodo(
  sourceFile: ts.SourceFile,
  node: ts.Node,
  todo: MigrationTodo,
  edits: TemplateEdit[],
  todoKeys: Set<string>
) {
  let target = node;
  let lineStart = sourceFile.text.lastIndexOf('\n', target.getStart(sourceFile) - 1) + 1;
  if (!/^\s*$/.test(sourceFile.text.slice(lineStart, target.getStart(sourceFile)))) {
    let ancestor: ts.Node | undefined = target.parent;
    while (ancestor && !ts.isStatement(ancestor)) {
      ancestor = ancestor.parent;
    }
    if (ancestor) {
      target = ancestor;
      lineStart = sourceFile.text.lastIndexOf('\n', target.getStart(sourceFile) - 1) + 1;
    }
  }
  const key = `${todo.code}:${lineStart}`;
  if (todoKeys.has(key)) {
    return;
  }
  todoKeys.add(key);
  const edit = editSourceTodo(sourceFile, target, todo);
  if (edit) {
    edits.push(edit);
  }
}

function parameterPropertyIsUsed(
  context: ComponentMigrationSourceContext,
  constructor: ts.ConstructorDeclaration,
  parameter: ts.ParameterDeclaration & { name: ts.Identifier }
): boolean {
  const containingClass = constructor.parent;
  let sourceUsage = false;
  visitNodes(containingClass, (node) => {
    if (
      !sourceUsage &&
      ts.isIdentifier(node) &&
      node.text === parameter.name.text &&
      !(
        node.getStart(context.sourceFile) >= parameter.getStart(context.sourceFile) &&
        node.getEnd() <= parameter.getEnd()
      )
    ) {
      sourceUsage = true;
    }
  });
  const templateUsage =
    ts.isClassDeclaration(containingClass) &&
    (context.templatesByComponent.get(containingClass) ?? []).some((template) =>
      new RegExp(`\\b${parameter.name.text}\\b`).test(template)
    );
  return sourceUsage || templateUsage;
}

function editConstructorInjection(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  analysis: SourceAnalysis,
  edits: TemplateEdit[],
  todoKeys: Set<string>
) {
  const sourceFile = context.sourceFile;
  const modalNames = getImportedLocalNames(legacyImports, 'NgbModal');
  const activeModalNames = getImportedLocalNames(legacyImports, 'NgbActiveModal');

  visitNodes(sourceFile, (node) => {
    if (!ts.isConstructorDeclaration(node)) {
      return;
    }

    const convertedParameters: ts.ParameterDeclaration[] = [];
    const fields: string[] = [];
    for (const parameter of node.parameters) {
      const type = getTypeIdentifier(parameter.type);
      if (!type || (!modalNames.has(type.text) && !activeModalNames.has(type.text))) {
        continue;
      }

      if (
        !ts.isIdentifier(parameter.name) ||
        !isParameterProperty(parameter) ||
        parameter.initializer ||
        parameter.dotDotDotToken ||
        (parameter.modifiers?.some(ts.isDecorator) ?? false)
      ) {
        addTodo(
          sourceFile,
          node,
          {
            code: 'modal.constructor-injection',
            message:
              'Replace this modal constructor injection with the appropriate inject function after reviewing how the parameter is used.'
          },
          edits,
          todoKeys
        );
        continue;
      }

      const isActiveModal = activeModalNames.has(type.text);
      const initializer = isActiveModal ? 'injectDfModalApi()' : 'inject(DfModalService)';
      const indentation = getLineIndent(sourceFile, node);
      convertedParameters.push(parameter);
      analysis.handledLegacyRanges.push({ start: parameter.getStart(sourceFile), end: parameter.getEnd() });
      if (!parameterPropertyIsUsed(context, node, parameter as ts.ParameterDeclaration & { name: ts.Identifier })) {
        continue;
      }

      fields.push(
        `${getParameterFieldModifiers(parameter, sourceFile)}${parameter.name.text} = ${initializer};\n${indentation}`
      );
      (isActiveModal ? analysis.activeModalNames : analysis.modalServiceNames).add(parameter.name.text);
      analysis.newModalImports.add(isActiveModal ? 'injectDfModalApi' : 'DfModalService');
      if (!isActiveModal) {
        analysis.needsAngularInject = true;
      }
    }

    if (convertedParameters.length > 0) {
      if (convertedParameters.length === node.parameters.length && node.body?.statements.length === 0) {
        const indentation = getLineIndent(sourceFile, node);
        const lineStart = node.getStart(sourceFile) - indentation.length;
        const followingNewline = sourceFile.text.slice(node.getEnd()).match(/^[ \t]*(?:\r?\n|$)/)?.[0] ?? '';
        edits.push({
          start: fields.length > 0 ? node.getStart(sourceFile) : lineStart,
          end: node.getEnd() + (fields.length > 0 ? 0 : followingNewline.length),
          text: fields.join('').trimEnd()
        });
      } else {
        edits.push(...editListElements({ elements: node.parameters }, convertedParameters, sourceFile));
        edits.push({ start: node.getStart(sourceFile), end: node.getStart(sourceFile), text: fields.join('') });
      }
    }
  });
}

function editActiveModalInjectCalls(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  analysis: SourceAnalysis,
  edits: TemplateEdit[]
) {
  const activeModalNames = getImportedLocalNames(legacyImports, 'NgbActiveModal');
  visitNodes(context.sourceFile, (node) => {
    if (
      !ts.isCallExpression(node) ||
      !ts.isIdentifier(node.expression) ||
      node.expression.text !== 'inject' ||
      node.arguments.length !== 1 ||
      !ts.isIdentifier(node.arguments[0]) ||
      !activeModalNames.has(node.arguments[0].text)
    ) {
      return;
    }

    edits.push({ start: node.getStart(context.sourceFile), end: node.getEnd(), text: 'injectDfModalApi()' });
    analysis.handledLegacyRanges.push({ start: node.getStart(context.sourceFile), end: node.getEnd() });
    analysis.newModalImports.add('injectDfModalApi');

    const declaration = node.parent;
    if (ts.isPropertyDeclaration(declaration) || ts.isVariableDeclaration(declaration)) {
      const name = getDeclarationName(declaration);
      if (name) {
        analysis.activeModalNames.add(name);
      }
      const type = getTypeIdentifier(declaration.type);
      if (type && activeModalNames.has(type.text)) {
        edits.push({ start: type.getStart(context.sourceFile), end: type.getEnd(), text: 'DfModalApi' });
        analysis.handledLegacyRanges.push({
          start: type.getStart(context.sourceFile),
          end: type.getEnd()
        });
        analysis.newModalImports.add('type DfModalApi');
      }
    }
  });
}

function editDismissReasonConstants(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  analysis: SourceAnalysis,
  edits: TemplateEdit[],
  todoKeys: Set<string>
) {
  const reasonNames = getImportedLocalNames(legacyImports, 'ModalDismissReasons');
  visitNodes(context.sourceFile, (node) => {
    if (
      !ts.isPropertyAccessExpression(node) ||
      !ts.isIdentifier(node.expression) ||
      !reasonNames.has(node.expression.text)
    ) {
      return;
    }

    const replacement = node.name.text === 'ESC' ? 'escape' : node.name.text === 'BACKDROP_CLICK' ? 'backdrop' : null;
    if (replacement) {
      edits.push({ start: node.getStart(context.sourceFile), end: node.getEnd(), text: `'${replacement}'` });
      analysis.handledLegacyRanges.push({ start: node.getStart(context.sourceFile), end: node.getEnd() });
    } else {
      addTodo(
        context.sourceFile,
        node,
        {
          code: 'modal.dismiss-reason',
          message: 'Map this legacy dismissal reason to backdrop, escape, close-button, cancel, or programmatic.'
        },
        edits,
        todoKeys
      );
    }
  });
}

function editLegacyIdentifiers(
  context: ComponentMigrationSourceContext,
  replacements: IdentifierReplacement[],
  analysis: SourceAnalysis,
  edits: TemplateEdit[]
) {
  visitNodes(context.sourceFile, (node) => {
    if (
      !ts.isIdentifier(node) ||
      isInsideImportDeclaration(node) ||
      isWithinRanges(node, analysis.handledLegacyRanges) ||
      (ts.isPropertyAccessExpression(node.parent) && node.parent.name === node)
    ) {
      return;
    }

    const replacement = replacements.find((candidate) => candidate.localName === node.text);
    if (!replacement) {
      return;
    }

    let text = replacement.scopeName;
    if (
      replacement.importedName === 'NgbModalRef' &&
      ts.isTypeReferenceNode(node.parent) &&
      node.parent.typeName === node &&
      !node.parent.typeArguments
    ) {
      text += '<unknown>';
    }
    if (text !== node.text) {
      edits.push({ start: node.getStart(context.sourceFile), end: node.getEnd(), text });
    }
    analysis.newModalImports.add(replacement.importName);
    analysis.handledLegacyRanges.push({ start: node.getStart(context.sourceFile), end: node.getEnd() });
  });
}

function getPropertyName(property: ts.ObjectLiteralElementLike, sourceFile: ts.SourceFile): string | null {
  const name = property.name;
  if (!name) {
    return null;
  }
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : name.getText(sourceFile);
}

function getPropertyInitializer(property: ts.ObjectLiteralElementLike): ts.Expression | null {
  return ts.isPropertyAssignment(property) ? property.initializer : null;
}

function isBooleanLiteral(expression: ts.Expression | null, value: boolean): boolean {
  return !!expression && expression.kind === (value ? ts.SyntaxKind.TrueKeyword : ts.SyntaxKind.FalseKeyword);
}

function isStringLiteralValue(expression: ts.Expression | null, value: string): boolean {
  return !!expression && ts.isStringLiteralLike(expression) && expression.text === value;
}

function replacePropertyName(
  property: ts.ObjectLiteralElementLike,
  sourceFile: ts.SourceFile,
  name: string,
  edits: TemplateEdit[]
) {
  if (!property.name) {
    return;
  }
  const text = ts.isShorthandPropertyAssignment(property) ? `${name}: ${property.name.getText(sourceFile)}` : name;
  edits.push({ start: property.name.getStart(sourceFile), end: property.name.getEnd(), text });
}

function editModalOptionTypeAccesses(sourceFile: ts.SourceFile, optionTypeNames: Set<string>, edits: TemplateEdit[]) {
  visitNodes(sourceFile, (node) => {
    if (
      !ts.isIndexedAccessTypeNode(node) ||
      !ts.isTypeReferenceNode(node.objectType) ||
      !ts.isIdentifier(node.objectType.typeName) ||
      !optionTypeNames.has(node.objectType.typeName.text) ||
      !ts.isLiteralTypeNode(node.indexType) ||
      !ts.isStringLiteralLike(node.indexType.literal) ||
      node.indexType.literal.text !== 'size'
    ) {
      return;
    }

    edits.push({
      start: node.indexType.getStart(sourceFile),
      end: node.indexType.getEnd(),
      text: "'width'"
    });
  });
}

function getAssertedModalOptions(node: ts.Node, optionTypeNames: Set<string>): ts.ObjectLiteralExpression | null {
  if (!ts.isAsExpression(node) && !ts.isTypeAssertionExpression(node) && !ts.isSatisfiesExpression(node)) {
    return null;
  }

  const type = getTypeIdentifier(node.type);
  return type && optionTypeNames.has(type.text) && ts.isObjectLiteralExpression(node.expression)
    ? node.expression
    : null;
}

function editModalOptions(
  object: ts.ObjectLiteralExpression,
  sourceFile: ts.SourceFile,
  edits: TemplateEdit[],
  todoKeys: Set<string>
) {
  const removals: ts.ObjectLiteralElementLike[] = [];
  const backdrop = object.properties.find((property) => getPropertyName(property, sourceFile) === 'backdrop');
  const keyboard = object.properties.find((property) => getPropertyName(property, sourceFile) === 'keyboard');
  const blocksBackdrop = !!backdrop && isStringLiteralValue(getPropertyInitializer(backdrop), 'static');
  const blocksEscape = !!keyboard && isBooleanLiteral(getPropertyInitializer(keyboard), false);
  const blockingProperties = [blocksBackdrop ? backdrop : null, blocksEscape ? keyboard : null].filter(
    (property): property is ts.ObjectLiteralElementLike => !!property
  );

  if (blockingProperties.length > 0) {
    const [replacement, ...duplicates] = blockingProperties;
    const policy =
      blocksBackdrop && blocksEscape ? 'true' : `(reason) => reason === '${blocksBackdrop ? 'backdrop' : 'escape'}'`;
    edits.push({
      start: replacement.getStart(sourceFile),
      end: replacement.getEnd(),
      text: `disableUserDismissal: ${policy}`
    });
    removals.push(...duplicates);
  }

  for (const property of object.properties) {
    const name = getPropertyName(property, sourceFile);
    const initializer = getPropertyInitializer(property);
    const previousProperty = object.properties[object.properties.indexOf(property) - 1];
    const todoTarget = previousProperty && removals.includes(previousProperty) ? object : property;
    if (!name || blockingProperties.includes(property)) {
      continue;
    }

    if (name === 'animation') {
      replacePropertyName(property, sourceFile, 'animated', edits);
    } else if (name === 'size') {
      replacePropertyName(property, sourceFile, 'width', edits);
      if (!initializer || !ts.isStringLiteralLike(initializer) || !['sm', 'lg', 'xl'].includes(initializer.text)) {
        addTodo(
          sourceFile,
          todoTarget,
          {
            code: 'modal.width',
            message: 'Verify this width resolves to one of the supported sm, md, lg, or xl presets.'
          },
          edits,
          todoKeys
        );
      }
    } else if (
      (name === 'backdrop' && isBooleanLiteral(initializer, true)) ||
      (name === 'keyboard' && isBooleanLiteral(initializer, true)) ||
      (name === 'scrollable' && isBooleanLiteral(initializer, true)) ||
      (name === 'fullscreen' && isBooleanLiteral(initializer, false))
    ) {
      removals.push(property);
    } else if (name === 'backdrop') {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.backdrop',
          marker: 'human',
          message:
            'The new modal always renders a backdrop. Replace dynamic or backdrop:false behavior with an explicit product flow.'
        },
        edits,
        todoKeys
      );
    } else if (name === 'keyboard') {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.dismissal-policy',
          message: 'Express dynamic Escape blocking through disableUserDismissal.'
        },
        edits,
        todoKeys
      );
    } else if (name === 'scrollable') {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.scrolling',
          marker: 'human',
          message: 'Modal bodies now scroll by default. Verify the layout that previously disabled body scrolling.'
        },
        edits,
        todoKeys
      );
    } else if (name === 'container') {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.container',
          marker: 'human',
          message: 'Custom modal containers are not supported. Move required layout behavior to the application shell.'
        },
        edits,
        todoKeys
      );
    } else if (UNSUPPORTED_CLASS_OPTIONS.has(name)) {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.custom-class',
          marker: 'human',
          message:
            'Custom modal class hooks are not supported. Replace this styling with supported modal inputs or content layout.'
        },
        edits,
        todoKeys
      );
    } else if (name === 'beforeDismiss') {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.before-dismiss',
          marker: 'human',
          message:
            'beforeDismiss is not supported. Model asynchronous confirmation as explicit modal content and use disableUserDismissal only for synchronous policy.'
        },
        edits,
        todoKeys
      );
    } else if (name === 'ariaLabelledBy' || name === 'ariaDescribedBy') {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.accessibility',
          marker: 'human',
          message:
            'The new modal gets its accessible name from DfModalHeader. Verify the heading and move descriptive relationships into modal content.'
        },
        edits,
        todoKeys
      );
    } else if (name === 'fullscreen') {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.fullscreen',
          marker: 'human',
          message: 'Fullscreen modals are not supported. Redesign this flow as a page or use a supported modal width.'
        },
        edits,
        todoKeys
      );
    } else if (UNSUPPORTED_FOCUS_OPTIONS.has(name)) {
      addTodo(
        sourceFile,
        todoTarget,
        {
          code: 'modal.focus',
          marker: 'human',
          message:
            'Verify native autofocus and focus restoration with the new modal focus management, then remove this legacy option.'
        },
        edits,
        todoKeys
      );
    }
  }

  edits.push(...editListElements({ elements: object.properties }, removals, sourceFile));
}

function isModalServiceExpression(expression: ts.Expression, analysis: SourceAnalysis): boolean {
  if (ts.isIdentifier(expression)) {
    return analysis.modalServiceNames.has(expression.text);
  }
  return (
    ts.isPropertyAccessExpression(expression) &&
    expression.expression.kind === ts.SyntaxKind.ThisKeyword &&
    analysis.modalServiceNames.has(expression.name.text)
  );
}

function isModalOpenCall(node: ts.Node, analysis: SourceAnalysis): node is ts.CallExpression {
  return (
    ts.isCallExpression(node) &&
    ts.isPropertyAccessExpression(node.expression) &&
    node.expression.name.text === 'open' &&
    isModalServiceExpression(node.expression.expression, analysis)
  );
}

function collectModalNames(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  analysis: SourceAnalysis
) {
  const sourceFile = context.sourceFile;
  const modalTypeNames = getImportedLocalNames(legacyImports, 'NgbModal');
  const activeTypeNames = getImportedLocalNames(legacyImports, 'NgbActiveModal');
  const modalRefTypeNames = getImportedLocalNames(legacyImports, 'NgbModalRef');

  visitNodes(sourceFile, (node) => {
    if (ts.isParameter(node) || ts.isPropertyDeclaration(node) || ts.isVariableDeclaration(node)) {
      const name = getDeclarationName(node);
      if (!name) {
        return;
      }
      const type = getTypeIdentifier(node.type);
      if (type && modalTypeNames.has(type.text)) {
        analysis.modalServiceNames.add(name);
      } else if (type && activeTypeNames.has(type.text)) {
        analysis.activeModalNames.add(name);
      } else if (type && modalRefTypeNames.has(type.text)) {
        analysis.modalRefNames.add(name);
      }

      if (
        node.initializer &&
        ts.isCallExpression(node.initializer) &&
        ts.isIdentifier(node.initializer.expression) &&
        node.initializer.expression.text === 'inject' &&
        ts.isIdentifier(node.initializer.arguments[0])
      ) {
        if (modalTypeNames.has(node.initializer.arguments[0].text)) {
          analysis.modalServiceNames.add(name);
        } else if (activeTypeNames.has(node.initializer.arguments[0].text)) {
          analysis.activeModalNames.add(name);
        }
      }
    }
  });

  visitNodes(sourceFile, (node) => {
    if (
      (ts.isVariableDeclaration(node) || ts.isPropertyDeclaration(node)) &&
      node.initializer &&
      isModalOpenCall(node.initializer, analysis)
    ) {
      const name = getDeclarationName(node);
      if (name) {
        analysis.modalRefNames.add(name);
      }
    }
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      isModalOpenCall(node.right, analysis)
    ) {
      if (ts.isIdentifier(node.left)) {
        analysis.modalRefNames.add(node.left.text);
      } else if (ts.isPropertyAccessExpression(node.left) && node.left.expression.kind === ts.SyntaxKind.ThisKeyword) {
        analysis.modalRefNames.add(node.left.name.text);
      }
    }
  });
}

function isModalRefExpression(expression: ts.Expression, analysis: SourceAnalysis): boolean {
  if (ts.isIdentifier(expression)) {
    return analysis.modalRefNames.has(expression.text);
  }
  if (
    ts.isPropertyAccessExpression(expression) &&
    expression.expression.kind === ts.SyntaxKind.ThisKeyword &&
    analysis.modalRefNames.has(expression.name.text)
  ) {
    return true;
  }
  return isModalOpenCall(expression, analysis);
}

function editOpenCallsAndTypedOptions(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  analysis: SourceAnalysis,
  edits: TemplateEdit[],
  todoKeys: Set<string>
) {
  const sourceFile = context.sourceFile;
  const optionTypeNames = new Set([
    ...getImportedLocalNames(legacyImports, 'NgbModalOptions'),
    ...getImportedLocalNames(legacyImports, 'NgbModalUpdatableOptions')
  ]);
  const editedOptions = new Set<number>();
  const localOptions = new Set<string>();

  editModalOptionTypeAccesses(sourceFile, optionTypeNames, edits);

  visitNodes(sourceFile, (node) => {
    const options = getAssertedModalOptions(node, optionTypeNames);
    if (!options || editedOptions.has(options.getStart(sourceFile))) {
      return;
    }

    editModalOptions(options, sourceFile, edits, todoKeys);
    editedOptions.add(options.getStart(sourceFile));
    if (ts.isVariableDeclaration(node.parent) && node.parent.initializer === node) {
      const name = getDeclarationName(node.parent);
      if (name) {
        localOptions.add(name);
      }
    }
  });

  visitNodes(sourceFile, (node) => {
    if (isModalOpenCall(node, analysis)) {
      const options = node.arguments[1];
      const objectOptions = options
        ? ts.isObjectLiteralExpression(options)
          ? options
          : getAssertedModalOptions(options, optionTypeNames)
        : null;
      if (objectOptions) {
        if (!editedOptions.has(objectOptions.getStart(sourceFile))) {
          editModalOptions(objectOptions, sourceFile, edits, todoKeys);
          editedOptions.add(objectOptions.getStart(sourceFile));
        }
      } else if (options && !(ts.isIdentifier(options) && localOptions.has(options.text))) {
        addTodo(
          sourceFile,
          options,
          {
            code: 'modal.options',
            message:
              'Review this indirect options value against DfModalOpenOptions; unsupported legacy properties cannot be migrated locally.'
          },
          edits,
          todoKeys
        );
      }
    }

    if (
      (ts.isVariableDeclaration(node) || ts.isPropertyDeclaration(node)) &&
      getTypeIdentifier(node.type) &&
      optionTypeNames.has(getTypeIdentifier(node.type)?.text ?? '') &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer) &&
      !editedOptions.has(node.initializer.getStart(sourceFile))
    ) {
      editModalOptions(node.initializer, sourceFile, edits, todoKeys);
      editedOptions.add(node.initializer.getStart(sourceFile));
      const name = getDeclarationName(node);
      if (name) {
        localOptions.add(name);
      }
    }
  });
}

function isSupportedDismissArgument(argument: ts.Expression): boolean {
  return ts.isStringLiteralLike(argument) && SUPPORTED_DISMISS_REASONS.has(argument.text);
}

function editModalRefApis(
  context: ComponentMigrationSourceContext,
  analysis: SourceAnalysis,
  edits: TemplateEdit[],
  todoKeys: Set<string>
) {
  const sourceFile = context.sourceFile;
  visitNodes(sourceFile, (node) => {
    if (!ts.isPropertyAccessExpression(node)) {
      return;
    }

    const isRef = isModalRefExpression(node.expression, analysis);
    const isService = isModalServiceExpression(node.expression, analysis);
    const isActive =
      (ts.isIdentifier(node.expression) && analysis.activeModalNames.has(node.expression.text)) ||
      (ts.isPropertyAccessExpression(node.expression) &&
        node.expression.expression.kind === ts.SyntaxKind.ThisKeyword &&
        analysis.activeModalNames.has(node.expression.name.text));

    if (isRef && node.name.text === 'componentInstance') {
      addTodo(
        sourceFile,
        node,
        {
          code: 'modal.component-instance',
          message:
            'DfModalRef does not expose componentInstance. Use inputBinding/outputBinding in open({ bindings }); redesign method calls and nested mutation as explicit inputs or outputs.'
        },
        edits,
        todoKeys
      );
    } else if (isRef && node.name.text === 'result') {
      const nextAccess = node.parent;
      if (
        ts.isPropertyAccessExpression(nextAccess) &&
        nextAccess.expression === node &&
        nextAccess.name.text === 'finally'
      ) {
        edits.push({ start: node.name.getStart(sourceFile), end: node.name.getEnd(), text: 'outcome' });
      } else {
        addTodo(
          sourceFile,
          node,
          {
            code: 'modal.outcome',
            message:
              "Replace result's resolve/reject handling with the non-rejecting outcome promise and branch on outcome.status."
          },
          edits,
          todoKeys
        );
      }
    } else if (isRef && (node.name.text === 'closed' || node.name.text === 'dismissed')) {
      addTodo(
        sourceFile,
        node,
        {
          code: 'modal.outcome',
          message: 'Replace this closed/dismissed stream with the single outcome promise and branch on outcome.status.'
        },
        edits,
        todoKeys
      );
    } else if (isRef && (node.name.text === 'shown' || node.name.text === 'hidden')) {
      addTodo(
        sourceFile,
        node,
        {
          code: 'modal.lifecycle',
          message:
            node.name.text === 'hidden'
              ? 'Use the modal reference hidden promise for visual completion. Review subscriptions and operators manually.'
              : 'This modal-reference lifecycle stream has no direct service API replacement. Move UI lifecycle work into modal content.'
        },
        edits,
        todoKeys
      );
    } else if (isRef && node.name.text === 'update') {
      addTodo(
        sourceFile,
        node,
        {
          code: 'modal.update',
          message: 'DfModalRef has no update method. Pass signal-backed reactive options to open() instead.'
        },
        edits,
        todoKeys
      );
    } else if (isService && node.name.text === 'activeInstances') {
      addTodo(
        sourceFile,
        node,
        {
          code: 'modal.active-instances',
          message:
            'Active modal instances are not exposed. Use hasOpenModals() or keep application-owned references only where necessary.'
        },
        edits,
        todoKeys
      );
    }

    if ((isRef || isActive) && node.name.text === 'dismiss' && ts.isCallExpression(node.parent)) {
      const [reason] = node.parent.arguments;
      if (reason && !isSupportedDismissArgument(reason)) {
        addTodo(
          sourceFile,
          node.parent,
          {
            code: 'modal.dismiss-reason',
            message: 'Choose a standardized dismissal reason or return application data through close(result).'
          },
          edits,
          todoKeys
        );
      }
    }

    if (
      isService &&
      node.name.text === 'dismissAll' &&
      ts.isCallExpression(node.parent) &&
      node.parent.arguments.length
    ) {
      addTodo(
        sourceFile,
        node.parent,
        {
          code: 'modal.dismiss-reason',
          message: 'dismissAll() now uses the standardized programmatic reason and does not accept a custom value.'
        },
        edits,
        todoKeys
      );
      edits.push({
        start: node.parent.arguments.pos,
        end: node.parent.arguments.end,
        text: ''
      });
    }
  });
}

function hasUnhandledIdentifier(
  sourceFile: ts.SourceFile,
  localName: string,
  handledRanges: Array<{ start: number; end: number }>
): boolean {
  let found = false;
  visitNodes(sourceFile, (node) => {
    if (
      !found &&
      ts.isIdentifier(node) &&
      node.text === localName &&
      !isInsideImportDeclaration(node) &&
      !isWithinRanges(node, handledRanges)
    ) {
      found = true;
    }
  });
  return found;
}

function editModalImports(
  context: ComponentMigrationSourceContext,
  legacyImports: ComponentNamedImport[],
  analysis: SourceAnalysis,
  edits: TemplateEdit[]
) {
  const sourceFile = context.sourceFile;
  const scopeEdits = editStandaloneComponentImports(context, NEW_MODAL_IMPORT, {
    additionalTopLevelImports: analysis.newModalImports,
    legacyImports,
    legacyScopeImportedNames: LEGACY_SCOPE_SYMBOLS,
    componentKeepsLegacyScope: componentUsesLegacyModal,
    indirectComponentImportsTodo: {
      code: 'modal.indirect-component-imports',
      message: 'Component imports use an indirect value. Add the required DF modal imports after verifying its shape.'
    }
  });
  const hasIndirectScope = scopeEdits.some((edit) => edit.text.includes('modal.indirect-component-imports'));
  edits.push(...scopeEdits);

  const removableNames = new Set([
    'ModalDismissReasons',
    'NgbModal',
    'NgbModalOptions',
    'NgbModalRef',
    'NgbModalUpdatableOptions'
  ]);
  const activeImports = legacyImports.filter((legacyImport) => legacyImport.importedName === 'NgbActiveModal');
  if (
    activeImports.length > 0 &&
    activeImports.every(
      (legacyImport) => !hasUnhandledIdentifier(sourceFile, legacyImport.localName, analysis.handledLegacyRanges)
    )
  ) {
    removableNames.add('NgbActiveModal');
  } else if (activeImports.length > 0) {
    edits.push(
      ...editLegacyImportTodos(
        sourceFile,
        LEGACY_MODAL_IMPORTS,
        (legacyImport) => legacyImport.importedName === 'NgbActiveModal',
        {
          code: 'modal.active-modal',
          message:
            'NgbActiveModal still has non-content or non-standard injection usage. Replace content injection with injectDfModalApi() and revise test providers manually.'
        }
      )
    );
  }

  const hasRequirements = hasTemplateImportRequirements(context);
  const keepsLegacyTemplate = sourceFileNeedsComponentTemplate(context, componentUsesLegacyModal);
  if (hasRequirements && !keepsLegacyTemplate && !hasIndirectScope) {
    removableNames.add('NgbModalModule');
  }

  edits.push(...removeNamedImports(sourceFile, LEGACY_MODAL_IMPORTS, removableNames));

  if (analysis.needsAngularInject) {
    edits.push(...addNamedImports(sourceFile, '@angular/core', ['inject']));
  }

  if (
    legacyImports.some((legacyImport) => legacyImport.importedName === 'NgbModalModule') &&
    !removableNames.has('NgbModalModule')
  ) {
    edits.push(
      ...editLegacyImportTodos(
        sourceFile,
        LEGACY_MODAL_IMPORTS,
        (legacyImport) => legacyImport.importedName === 'NgbModalModule',
        {
          code: 'modal.legacy-import',
          message: 'Legacy modal scope remains for an unmigrated template or second-pass cleanup.'
        }
      )
    );
  }
}

export function editModalSource(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const legacyImports = getLegacyModalImports(context.sourceFile);
  const hasTemplateImports = hasTemplateImportRequirements(context);
  if (legacyImports.length === 0 && !hasTemplateImports) {
    return [];
  }

  const edits: TemplateEdit[] = [];
  const todoKeys = new Set<string>();
  const analysis: SourceAnalysis = {
    activeModalNames: new Set(),
    handledLegacyRanges: [],
    modalRefNames: new Set(),
    modalServiceNames: new Set(),
    needsAngularInject: false,
    newModalImports: new Set()
  };

  collectModalNames(context, legacyImports, analysis);
  editConstructorInjection(context, legacyImports, analysis, edits, todoKeys);
  editActiveModalInjectCalls(context, legacyImports, analysis, edits);
  editDismissReasonConstants(context, legacyImports, analysis, edits, todoKeys);
  editLegacyIdentifiers(context, getIdentifierReplacements(legacyImports), analysis, edits);
  editOpenCallsAndTypedOptions(context, legacyImports, analysis, edits, todoKeys);
  editModalRefApis(context, analysis, edits, todoKeys);
  editModalImports(context, legacyImports, analysis, edits);

  return edits;
}
