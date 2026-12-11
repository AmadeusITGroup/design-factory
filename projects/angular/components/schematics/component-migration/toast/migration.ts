import { TmplAstElement } from '@angular/compiler';
import { editIconDirectiveImports } from '../shared/icon-directive-imports';
import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { createTemplateMigrationResult } from '../shared/template-result';
import { findTemplateElements, getStartTagAttributesOffset, TemplateEdit } from '../shared/template-edits';
import {
  ComponentMigrationDefinition,
  ComponentMigrationSourceContext,
  ComponentMigrationTemplateResult
} from '../shared/types';
import { editToastActionButtons } from './steps/action-button';
import { editToastAttributes } from './steps/attributes';
import { editToastClasses } from './steps/classes';
import { editToastCloseButton } from './steps/close-button';
import { editToastProgrammaticApi } from './steps/programmatic';
import { editToastSelector } from './steps/selector';
import { migrateToastStyle } from './steps/styles';
import { editToastTemplateTodos } from './steps/template-todos';
import { editToastImports } from './steps/toast-imports';

function getToastElements(template: string): TmplAstElement[] {
  return findTemplateElements(template, (element) => element.name === 'ngb-toast');
}

function migrateToastTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  for (const element of getToastElements(template)) {
    // Steps share one list of added start-tag attributes so they are inserted with a single, ordered edit.
    const addedAttributes: string[] = [];
    const classes = editToastClasses(element, edits, addedAttributes);
    const attributes = editToastAttributes(element, edits, addedAttributes);
    const closeButton = editToastCloseButton(element, edits, addedAttributes);
    const action = editToastActionButtons(element, edits);
    editToastTemplateTodos(element, { classes, attributes, closeButton, action }, edits);
    editToastSelector(element, edits);
    insertToastAttributes(element, addedAttributes, edits);
  }

  return createTemplateMigrationResult(template, edits);
}

/** Inserts new attributes right after the last existing attribute, so a start tag ending on its own line keeps its shape. */
function insertToastAttributes(element: TmplAstElement, attributes: string[], edits: TemplateEdit[]) {
  if (attributes.length === 0) {
    return;
  }

  const attributeEnds = [...element.attributes, ...element.inputs, ...element.outputs, ...element.references].map(
    (attribute) => attribute.sourceSpan.end.offset
  );
  const offset = attributeEnds.length > 0 ? Math.max(...attributeEnds) : getStartTagAttributesOffset(element);
  edits.push({ start: offset, end: offset, text: ` ${attributes.join(' ')}` });
}

function migrateToastSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  return [...editIconDirectiveImports(context), ...editToastImports(context), ...editToastProgrammaticApi(context)];
}

export const toastMigration: ComponentMigrationDefinition = {
  id: 'toast',
  countLegacyTemplateUsages: (template) => getToastElements(template).length,
  migrateTemplate: migrateToastTemplate,
  migrateStyle: migrateToastStyle,
  migrateSourceFile: migrateToastSourceFile,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbToastConfig'])
};
