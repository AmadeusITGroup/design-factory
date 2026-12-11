import {
  AST,
  ImplicitReceiver,
  PropertyRead,
  RecursiveAstVisitor,
  SafePropertyRead,
  ThisReceiver,
  TmplAstBoundText,
  TmplAstDeferredBlock,
  TmplAstElement,
  TmplAstForLoopBlock,
  TmplAstIfBlock,
  TmplAstLetDeclaration,
  TmplAstSwitchBlock,
  TmplAstTemplate,
  parseTemplate
} from '@angular/compiler';
import { applyTemplateEdits, TemplateEdit, visitTemplateNodes } from '../../shared/template-edits';

export function migratePaginationTemplateSelect(content: string): { content: string; changes: number } {
  const parsed = parseTemplate(content, 'pagination-template.html');
  const references = new Map<string, number>();
  function shadow(name: string) {
    references.set(name, (references.get(name) ?? 0) + 2);
  }
  visitTemplateNodes(parsed.nodes, (node) => {
    if (node instanceof TmplAstElement) {
      for (const reference of node.references) {
        references.set(
          reference.name,
          (references.get(reference.name) ?? 0) + (['df-pagination', 'df-pagination-input'].includes(node.name) ? 1 : 2)
        );
      }
    } else if (node instanceof TmplAstTemplate) {
      for (const reference of [...node.references, ...node.variables]) {
        shadow(reference.name);
      }
    } else if (node instanceof TmplAstForLoopBlock) {
      for (const variable of [node.item, ...node.contextVariables]) {
        shadow(variable.name);
      }
    } else if (node instanceof TmplAstIfBlock) {
      for (const branch of node.branches) {
        if (branch.expressionAlias) {
          shadow(branch.expressionAlias.name);
        }
      }
    } else if (node instanceof TmplAstLetDeclaration) {
      shadow(node.name);
    }
  });
  const edits: TemplateEdit[] = [];
  class SelectVisitor extends RecursiveAstVisitor {
    private property(node: PropertyRead | SafePropertyRead) {
      if (
        node.name === 'selectPage' &&
        node.receiver instanceof PropertyRead &&
        node.receiver.receiver instanceof ImplicitReceiver &&
        !(node.receiver.receiver instanceof ThisReceiver) &&
        references.get(node.receiver.name) === 1
      ) {
        edits.push({ start: node.nameSpan.start, end: node.nameSpan.end, text: 'select' });
      }
    }
    override visitPropertyRead(node: PropertyRead, context: unknown) {
      this.property(node);
      super.visitPropertyRead(node, context);
    }
    override visitSafePropertyRead(node: SafePropertyRead, context: unknown) {
      this.property(node);
      super.visitSafePropertyRead(node, context);
    }
  }
  const visitor = new SelectVisitor();
  visitTemplateNodes(parsed.nodes, (node) => {
    const expressions: AST[] = [];
    if (node instanceof TmplAstElement || node instanceof TmplAstTemplate) {
      expressions.push(...node.inputs.map((input) => input.value), ...node.outputs.map((output) => output.handler));
      if (node instanceof TmplAstTemplate) {
        expressions.push(
          ...node.templateAttrs.flatMap((attribute) => (attribute.value instanceof AST ? [attribute.value] : []))
        );
      }
    } else if (node instanceof TmplAstBoundText) {
      expressions.push(node.value);
    } else if (node instanceof TmplAstLetDeclaration) {
      expressions.push(node.value);
    } else if (node instanceof TmplAstIfBlock) {
      expressions.push(...node.branches.flatMap((branch) => (branch.expression ? [branch.expression] : [])));
    } else if (node instanceof TmplAstForLoopBlock) {
      expressions.push(node.expression);
      if (node.trackBy) {
        expressions.push(node.trackBy);
      }
    } else if (node instanceof TmplAstSwitchBlock) {
      expressions.push(
        node.expression,
        ...node.groups.flatMap((group) => group.cases.flatMap((entry) => (entry.expression ? [entry.expression] : [])))
      );
      if (node.exhaustiveCheck?.expression) {
        expressions.push(node.exhaustiveCheck.expression);
      }
    } else if (node instanceof TmplAstDeferredBlock) {
      for (const triggers of [node.triggers, node.prefetchTriggers, node.hydrateTriggers]) {
        if (triggers.when) {
          expressions.push(triggers.when.value);
        }
        if (triggers.viewport?.options) {
          expressions.push(triggers.viewport.options);
        }
      }
    }
    for (const expression of expressions) {
      expression.visit(visitor);
    }
  });
  return { content: applyTemplateEdits(content, edits), changes: edits.length };
}
