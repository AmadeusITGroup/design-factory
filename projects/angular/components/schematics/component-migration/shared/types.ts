import * as ts from 'typescript';
import { TemplateEdit } from './template-edits';

export interface ComponentMigrationTemplateResult {
  content: string;
  changes: number;
  standaloneImports?: StandaloneImportRequirement[];
  componentMembers?: ComponentMemberRequirement[];
}

export interface ComponentMemberRequirement {
  name: string;
  declaration: string;
}

export interface ComponentMigrationTemplateContext {
  reservedMemberNames: ReadonlySet<string>;
  queriedReferenceNames: ReadonlySet<string>;
  typeChecker: ts.TypeChecker;
  /** All component classes using this template (several for a shared external template). */
  components: ts.ClassDeclaration[];
  /** Whether the template content is the raw text of a backtick-delimited TypeScript template literal. */
  inline?: boolean;
}

export interface ComponentMigrationStyleContext {
  content: string;
  filePath: string;
  inline: boolean;
}

export interface ComponentMigrationStyleResult {
  content: string;
  changes: number;
}

export interface ComponentMigrationRunContext {
  processedSourceFiles: Set<string>;
  processedTemplateFiles: Set<string>;
  processedStyleFiles: Set<string>;
  migratedExternalTemplates: Map<string, ComponentMigrationTemplateResult>;
  changedFiles: Set<string>;
}

export interface StandaloneImportRequirement {
  moduleName: string;
  symbolName: string;
}

export interface ComponentMigrationSourceContext {
  sourceFile: ts.SourceFile;
  typeChecker: ts.TypeChecker;
  templatesByComponent: Map<ts.ClassDeclaration, string[]>;
  projectTemplatesByComponent: Map<ts.ClassDeclaration, string[]>;
  standaloneImportsByComponent: Map<ts.ClassDeclaration, StandaloneImportRequirement[]>;
  projectStandaloneImportsByComponent: Map<ts.ClassDeclaration, StandaloneImportRequirement[]>;
  componentMembersByComponent?: Map<ts.ClassDeclaration, ComponentMemberRequirement[]>;
}

export interface ComponentMigrationDefinition {
  id: string;
  countLegacyTemplateUsages: (template: string) => number;
  migrateTemplate?: (template: string, context?: ComponentMigrationTemplateContext) => ComponentMigrationTemplateResult;
  migrateStyle?: (context: ComponentMigrationStyleContext) => ComponentMigrationStyleResult;
  migrateSourceFile?: (context: ComponentMigrationSourceContext) => TemplateEdit[];
  migrateProjectSourceFile?: (context: ComponentMigrationSourceContext) => TemplateEdit[];
}

export interface ComponentMigrationScanResult {
  migration: ComponentMigrationDefinition;
  legacyUsages: number;
}

export interface ComponentMigrationSchema {
  project?: string;
  all?: boolean;
  scan?: boolean;
}
