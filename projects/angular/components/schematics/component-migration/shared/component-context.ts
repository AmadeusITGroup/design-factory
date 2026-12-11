import * as ts from 'typescript';
import { findNgModuleDeclarationsArray, getNgModuleClasses, resolveClassDeclaration } from './angular-component';
import { ComponentMigrationSourceContext } from './types';

export type ComponentTemplatePredicate = (templates: string[]) => boolean;

export function sourceFileUsesComponentTemplate(
  context: ComponentMigrationSourceContext,
  predicate: ComponentTemplatePredicate
): boolean {
  return [...context.templatesByComponent.values()].some(predicate);
}

export function moduleDeclaresComponentTemplate(
  context: ComponentMigrationSourceContext,
  moduleClass: ts.ClassDeclaration,
  predicate: ComponentTemplatePredicate
): boolean {
  const declarations = findNgModuleDeclarationsArray(moduleClass);
  return (
    declarations?.elements.some((element) => {
      const component = resolveClassDeclaration(context.typeChecker, element);
      const templates = component ? context.projectTemplatesByComponent.get(component) : undefined;
      return !!templates && predicate(templates);
    }) ?? false
  );
}

export function sourceFileDeclaresComponentTemplate(
  context: ComponentMigrationSourceContext,
  predicate: ComponentTemplatePredicate
): boolean {
  return getNgModuleClasses(context.sourceFile).some((moduleClass) =>
    moduleDeclaresComponentTemplate(context, moduleClass, predicate)
  );
}

export function sourceFileNeedsComponentTemplate(
  context: ComponentMigrationSourceContext,
  predicate: ComponentTemplatePredicate
): boolean {
  return sourceFileUsesComponentTemplate(context, predicate) || sourceFileDeclaresComponentTemplate(context, predicate);
}
