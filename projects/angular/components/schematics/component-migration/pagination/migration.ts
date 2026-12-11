import { ASTWithSource, BindingType, LiteralMap, TmplAstElement } from '@angular/compiler';
import { editLegacyConfigTodos } from '../shared/legacy-config-todos';
import { escapeForDoubleQuotedAttribute } from '../shared/legacy-value-binding';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findTemplateElements,
  getElementInnerSource,
  hasAttributeOrInput,
  insertStartTagAttributes,
  removeTextAttribute,
  TemplateEdit
} from '../shared/template-edits';
import { createTemplateMigrationResult } from '../shared/template-result';
import { editTemplateTodos, MigrationTodo, removeTemplateTodo } from '../shared/todo-comments';
import { ComponentMemberRequirement, ComponentMigrationDefinition, StandaloneImportRequirement } from '../shared/types';
import { editPaginationImports } from './steps/pagination-imports';
import { planPaginationInput } from './steps/input-template';
import { migratePaginationTemplateSelect } from './steps/template-select';
import { migratePaginationStyle } from './steps/styles';

const LEGACY_CLASSES = new Set(['with-boundary-links', 'df-custom-pages']);
const UNSUPPORTED_INPUTS = new Set(['maxSize', 'rotate', 'ellipses', 'directionLinks']);

function getPaginationElements(template: string): TmplAstElement[] {
  if (!template.includes('ngb-pagination')) {
    return [];
  }
  return findTemplateElements(template, (element) => element.name === 'ngb-pagination');
}

function editPaginationElement(
  element: TmplAstElement,
  edits: TemplateEdit[],
  members: ComponentMemberRequirement[],
  reservedNames: Set<string>
): StandaloneImportRequirement | null {
  const staticPage = element.attributes.find((attribute) => attribute.name === 'page');
  if (staticPage && !/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(staticPage.value)) {
    editTemplateTodos(
      element,
      [
        {
          code: 'pagination.review',
          marker: 'human',
          message:
            'This pagination was preserved because its static page value is not numeric. Resolve the value before migrating to DfPagination.'
        }
      ],
      edits
    );
    return null;
  }
  const hasContent = !!getElementInnerSource(element)
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim();
  const inputMigration = hasContent ? planPaginationInput(element, reservedNames) : null;
  if (inputMigration && 'todo' in inputMigration) {
    editTemplateTodos(element, [inputMigration.todo], edits);
    return null;
  }
  if (hasContent && !inputMigration) {
    editTemplateTodos(
      element,
      [
        {
          code: 'pagination.custom-template',
          message:
            'This custom template was preserved with ngb-pagination. Prefer migrating to df-pagination-input when ngbPaginationPages contains a single input; adapt labels, conditions, form bindings, and handler side effects rather than leaving the legacy control solely because they need review. Otherwise inspect the non-input content; this schematic targets only DfPagination and DfPaginationInput.'
        }
      ],
      edits
    );
    return null;
  }

  const todos: MigrationTodo[] = [
    {
      code: 'pagination.review',
      message:
        'This pagination was migrated automatically. Verify page changes, empty collections, event ordering, layout, and the fixed seven-position page range.'
    }
  ];
  if (inputMigration) {
    const previousTodo = removeTemplateTodo(element, 'pagination.custom-template');
    if (previousTodo) {
      edits.push(previousTodo);
    }
    insertStartTagAttributes(element, inputMigration.attributes, edits);
    edits.push({
      start: element.startSourceSpan.end.offset,
      end: element.endSourceSpan?.start.offset ?? element.sourceSpan.end.offset,
      text: ''
    });
    todos.push(...inputMigration.todos);
    members.push(...inputMigration.members);
  }
  const unsupported = [...element.attributes, ...element.inputs]
    .filter(
      (attribute) =>
        UNSUPPORTED_INPUTS.has(attribute.name) && (!('type' in attribute) || attribute.type === BindingType.Property)
    )
    .sort((a, b) => a.sourceSpan.start.offset - b.sourceSpan.start.offset);
  if (unsupported.length > 0) {
    todos.push({
      code: 'pagination.page-range',
      message: `Removed unsupported legacy settings: ${unsupported.map((attribute) => attribute.sourceSpan.toString().replaceAll('--', '&#45;&#45;')).join(', ')}. DF always renders direction controls and a fixed seven-position range with ellipses; verify the intended behavior.`
    });
    edits.push(...unsupported.map(removeTextAttribute));
  }

  const label = element.inputs.find((input) => input.name === 'aria-label' && input.type === BindingType.Attribute);
  if (label?.keySpan) {
    edits.push({ start: label.keySpan.start.offset, end: label.keySpan.end.offset, text: 'aria-label' });
  }
  if (!hasAttributeOrInput(element, 'aria-label')) {
    insertStartTagAttributes(element, 'aria-label="Pagination"', edits);
    todos.push({
      code: 'pagination.aria-label',
      marker: 'human',
      message: 'A required aria-label was added. Replace "Pagination" with a contextual, localized accessible name.'
    });
  }
  for (const attribute of element.attributes) {
    if (attribute.name === 'page') {
      edits.push({
        start: attribute.sourceSpan.start.offset,
        end: attribute.sourceSpan.end.offset,
        text: `[page]="${attribute.value}"`
      });
    }
  }
  editStaticClassTokens(element, LEGACY_CLASSES, edits);
  for (const input of element.inputs) {
    if (input.type === BindingType.Class && LEGACY_CLASSES.has(input.name)) {
      edits.push(removeTextAttribute(input));
    }
    if (
      input.name === 'ngClass' &&
      input.value instanceof ASTWithSource &&
      input.value.ast instanceof LiteralMap &&
      input.value.source !== null
    ) {
      const map = input.value.ast;
      if (!map.keys.every((key) => 'key' in key)) {
        continue;
      }
      const entries = map.keys.map((key, index) => {
        const tokens = key.key.split(/\s+/).filter(Boolean);
        const remaining = tokens.filter((token) => !LEGACY_CLASSES.has(token));
        return { name: key.key, value: map.values[index], tokens, remaining };
      });
      if (entries.some(({ tokens, remaining }) => tokens.length !== remaining.length)) {
        const retained = entries.filter(({ tokens, remaining }) => !tokens.length || remaining.length);
        if (!retained.length) {
          edits.push(removeTextAttribute(input));
        } else if (input.valueSpan) {
          // Expression spans index the decoded binding, not its entity-containing HTML source.
          const source = input.value.source;
          edits.push({
            start: input.valueSpan.start.offset,
            end: input.valueSpan.end.offset,
            text: escapeForDoubleQuotedAttribute(
              `{ ${retained
                .map(({ name, value, tokens, remaining }) => {
                  const className = tokens.length === remaining.length ? name : remaining.join(' ');
                  return `${JSON.stringify(className)}: ${source.slice(value.span.start, value.span.end)}`;
                })
                .join(', ')} }`
            )
          });
        }
      }
    }
  }
  for (const reference of element.references) {
    if (reference.value === 'ngbPagination') {
      edits.push({
        start: reference.sourceSpan.start.offset,
        end: reference.sourceSpan.end.offset,
        text: `#${reference.name}`
      });
      todos.push({
        code: 'pagination.programmatic-api',
        message:
          'The template reference now points to the DF pagination component. selectPage calls were renamed to select; review direct input-signal property access.'
      });
    }
  }
  const tag = inputMigration ? 'df-pagination-input' : 'df-pagination';
  editStartTagName(element, tag, edits);
  if (element.endSourceSpan?.toString().startsWith('</')) {
    editEndTagName(element, tag, edits);
  }
  editTemplateTodos(element, todos, edits);
  return {
    moduleName: '@design-factory/angular/pagination',
    symbolName: inputMigration ? 'DfPaginationInput' : 'DfPagination'
  };
}

export const paginationMigration: ComponentMigrationDefinition = {
  id: 'pagination',
  countLegacyTemplateUsages: (template) => getPaginationElements(template).length,
  migrateTemplate: (template, context) => {
    const edits: TemplateEdit[] = [];
    const members: ComponentMemberRequirement[] = [];
    const imports: StandaloneImportRequirement[] = [];
    const reservedNames = new Set(context?.reservedMemberNames);
    for (const identifier of template.matchAll(/\b[A-Za-z_$][\w$]*\b/g)) {
      reservedNames.add(identifier[0]);
    }
    for (const element of getPaginationElements(template)) {
      const requirement = editPaginationElement(element, edits, members, reservedNames);
      if (requirement) {
        imports.push(requirement);
      }
    }
    const result = createTemplateMigrationResult(template, edits, imports);
    const selected = migratePaginationTemplateSelect(result.content);
    return {
      ...result,
      content: selected.content,
      changes: result.changes + selected.changes,
      componentMembers: members
    };
  },
  migrateSourceFile: editPaginationImports,
  migrateProjectSourceFile: (context) => editLegacyConfigTodos(context, ['NgbPaginationConfig']),
  migrateStyle: migratePaginationStyle
};
