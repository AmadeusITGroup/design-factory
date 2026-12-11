import { BindingType } from '@angular/compiler';
import { Rule } from '@angular-devkit/schematics';
import selectorParser from 'postcss-selector-parser';
import { parse } from 'postcss-scss';
import { findDecoratorImportsArrays } from '../../../component-migration/shared/angular-component';
import {
  editRemovableLegacyImports,
  editStandaloneComponentImportsForModules,
  getComponentNamedImports
} from '../../../component-migration/shared/component-imports';
import {
  createComponentMigrationRunContext,
  migrateProjectComponentTemplates
} from '../../../component-migration/shared/migrate-project';
import {
  applyTemplateEdits,
  findBoundAttribute,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  TemplateEdit
} from '../../../component-migration/shared/template-edits';
import { createTemplateMigrationResult } from '../../../component-migration/shared/template-result';
import { editTemplateTodos } from '../../../component-migration/shared/todo-comments';
import { ComponentMigrationDefinition, StandaloneImportRequirement } from '../../../component-migration/shared/types';
import { getMigratableProjectNames } from '../../../component-migration/utils/project-names';

const SEARCH = 'df-topnav-quick-action-search';
const LEGACY_ATTRIBUTE = 'dfTopNavQuickActionSearchInput';
const LEGACY_IMPORT = 'DfTopNavQuickActionSearchInput';
const TOPNAV = '@design-factory/angular/topnav';
const INPUT = '@design-factory/angular/input';
const ICON = '@design-factory/angular/icon';

function findLegacyInputs(template: string) {
  if (!template.includes(LEGACY_ATTRIBUTE)) {
    return [];
  }
  return findTemplateElementsWithAncestors(
    template,
    (element) => element.name === 'input' && !!findTextAttribute(element, LEGACY_ATTRIBUTE)
  ).filter(({ ancestors }) => ancestors.some((ancestor) => ancestor.name === SEARCH));
}

function migrateTemplate(template: string) {
  const edits: TemplateEdit[] = [];
  const imports: StandaloneImportRequirement[] = [];
  for (const { element, ancestors, hasStructuralDirective } of findLegacyInputs(template)) {
    const alreadyGrouped = ancestors.some((ancestor) => ancestor.name === 'df-input-group');
    if (hasStructuralDirective && !alreadyGrouped) {
      editTemplateTodos(
        element,
        [
          {
            code: 'topnav-search.structural-directive',
            marker: 'human',
            message: 'Move the structural directive to a df-input-group wrapping this input, then use dfInput.'
          }
        ],
        edits
      );
      continue;
    }

    const { sourceSpan } = findTextAttribute(element, LEGACY_ATTRIBUTE)!;
    const start = element.sourceSpan.start.offset;
    const end = element.sourceSpan.end.offset;
    const eol = template.includes('\r\n') ? '\r\n' : '\n';
    const typeBinding = findBoundAttribute(element, 'type');
    const hasType = findTextAttribute(element, 'type') || typeBinding;
    const hasInput = findTextAttribute(element, 'dfInput');
    const attribute = [hasInput ? '' : 'dfInput', hasType ? '' : 'type="search"'].filter(Boolean).join(' ');
    const inputEdits: TemplateEdit[] = [
      { start: sourceSpan.start.offset - start, end: sourceSpan.end.offset - start, text: attribute }
    ];
    if (typeBinding?.type === BindingType.Attribute) {
      const offset = typeBinding.sourceSpan.start.offset - start;
      inputEdits.push({ start: offset, end: offset + '[attr.type]'.length, text: '[type]' });
    }
    const input = applyTemplateEdits(template.slice(start, end), inputEdits);

    if (alreadyGrouped) {
      edits.push({ start, end, text: input });
    } else {
      const lineStart = template.lastIndexOf('\n', start - 1) + 1;
      const indent = /^[ \t]*/.exec(template.slice(lineStart, start))![0];
      const childIndent = indent + (indent.includes('\t') ? '\t' : '  ');
      const icon = '<df-icon class="fal fa-search" aria-hidden="true" />';
      const text = /^\s*$/.test(template.slice(lineStart, start))
        ? `<df-input-group>${eol}${childIndent}${icon}${eol}${childIndent}${input.replaceAll(
            eol,
            `${eol}${childIndent.slice(indent.length)}`
          )}${eol}${indent}</df-input-group>`
        : `<df-input-group>${icon}${input}</df-input-group>`;
      edits.push({ start, end, text });
      imports.push({ moduleName: ICON, symbolName: 'DfIcon' });
    }
    imports.push({ moduleName: INPUT, symbolName: 'DfInput' }, { moduleName: INPUT, symbolName: 'DfInputGroup' });
  }
  return createTemplateMigrationResult(template, edits, imports);
}

const migration: ComponentMigrationDefinition = {
  id: 'topnav-quick-action-search',
  countLegacyTemplateUsages: (template) => findLegacyInputs(template).length,
  migrateTemplate,
  migrateProjectSourceFile: (context) => {
    const { sourceFile, templatesByComponent } = context;
    const legacyImports = getComponentNamedImports(sourceFile, [TOPNAV], [LEGACY_IMPORT]);
    const keepsLegacy = (templates: string[]) => templates.some((template) => findLegacyInputs(template).length > 0);
    const edits = editStandaloneComponentImportsForModules(context, [INPUT, ICON], {
      legacyImports,
      legacyScopeImportedNames: [LEGACY_IMPORT],
      componentKeepsLegacyScope: keepsLegacy,
      indirectComponentImportsTodo: {
        code: 'topnav-search.indirect-imports',
        message: 'Replace DfTopNavQuickActionSearchInput in the shared imports with DfInput, DfInputGroup and DfIcon.'
      }
    });
    if (legacyImports.length && ![...templatesByComponent.values()].some(keepsLegacy)) {
      const scopeElements = findDecoratorImportsArrays(sourceFile).flatMap(({ elements }) => [...elements]);
      edits.push(
        ...editRemovableLegacyImports(sourceFile, [TOPNAV], legacyImports, ({ localName }) =>
          scopeElements
            .filter((element) => element.getText(sourceFile) === localName)
            .every((element) =>
              edits.some(({ start, end }) => start <= element.getStart(sourceFile) && end >= element.getEnd())
            )
        )
      );
    }
    return edits;
  },
  migrateStyle: ({ content, filePath }) => {
    if (!content.includes('.df-topnav-quick-action-search-')) {
      return { content, changes: 0 };
    }
    const edits: TemplateEdit[] = [];
    try {
      parse(content, { from: filePath }).walkRules((rule) => {
        const selector = selectorParser((root) => {
          root.each((branch) => {
            if (!branch.nodes.some((node) => node.type === 'tag' && node.value === SEARCH)) {
              return;
            }
            branch.walkClasses((node) => {
              if (node.value === `${SEARCH}-container`) {
                node.value = 'df-input-group';
              } else if (node.value === `${SEARCH}-input`) {
                node.value = 'df-input';
              }
            });
          });
        }).processSync(rule.selector);
        const start = rule.source?.start?.offset;
        if (selector !== rule.selector && start !== undefined) {
          edits.push({ start, end: start + rule.selector.length, text: selector });
        }
      });
    } catch {
      return { content, changes: 0 };
    }
    return { content: applyTemplateEdits(content, edits), changes: edits.length };
  }
};

export default function migrateTopnavQuickActionSearch(): Rule {
  return async (tree, context) => {
    const runContext = createComponentMigrationRunContext();
    for (const project of await getMigratableProjectNames(tree)) {
      await migrateProjectComponentTemplates(tree, project, migration, runContext);
    }
    if (runContext.changedFiles.size > 0) {
      context.logger.info(`Migrated TopNav quick-action search in ${runContext.changedFiles.size} files.`);
    }
  };
}
