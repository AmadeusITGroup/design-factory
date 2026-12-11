import {
  AST,
  ASTWithSource,
  BindingType,
  ImplicitReceiver,
  Interpolation,
  PropertyRead,
  RecursiveAstVisitor,
  SafePropertyRead,
  ThisReceiver,
  TmplAstBoundText,
  TmplAstElement,
  TmplAstIfBlock,
  TmplAstTemplate,
  TmplAstText
} from '@angular/compiler';
import {
  findBoundAttribute,
  findTextAttribute,
  hasAttributeOrInput,
  TemplateEdit,
  visitTemplateNodes
} from '../../shared/template-edits';
import { escapeForDoubleQuotedAttribute } from '../../shared/legacy-value-binding';
import { ComponentMemberRequirement } from '../../shared/types';
import { MigrationTodo } from '../../shared/todo-comments';
import { unparseAsBindingExpression } from '../../shared/unparser';

export interface PaginationInputMigration {
  attributes: string[];
  todos: MigrationTodo[];
  members: ComponentMemberRequirement[];
}

export interface PaginationInputLabelReview {
  todo: MigrationTodo;
}

function stringLiteral(value: string): string {
  if (value.includes("'")) {
    return JSON.stringify(value);
  }
  const escaped = JSON.stringify(value)
    .slice(1, -1)
    .replace(/\\./g, (token) => (token === '\\"' ? '"' : token));
  return `'${escaped}'`;
}

function attributeExpression(element: TmplAstElement, name: string, fallback: string): string {
  const bound = findBoundAttribute(element, name);
  if (bound) {
    if (bound.value instanceof ASTWithSource && bound.value.ast instanceof Interpolation) {
      const interpolation = bound.value.ast;
      const parts: string[] = [];
      for (let index = 0; index < interpolation.strings.length; index++) {
        parts.push(stringLiteral(interpolation.strings[index]));
        const expression = interpolation.expressions[index];
        if (expression) {
          const source =
            bound.value.source?.slice(expression.span.start, expression.span.end) ??
            unparseAsBindingExpression(expression);
          parts.push(`((${source}) ?? '')`);
        }
      }
      return `(${parts.join(' + ')})`;
    }
    return bound.value instanceof ASTWithSource && bound.value.source !== null
      ? bound.value.source
      : unparseAsBindingExpression(bound.value);
  }
  const attribute = findTextAttribute(element, name);
  return attribute ? stringLiteral(attribute.value) : fallback;
}

function attributeSource(element: TmplAstElement, name: string): string | undefined {
  const attribute = findTextAttribute(element, name) ?? findBoundAttribute(element, name);
  return attribute?.sourceSpan.toString();
}

function booleanInputAttribute(element: TmplAstElement, name: string): string | undefined {
  if (findTextAttribute(element, name)) {
    return name;
  }
  const bound = findBoundAttribute(element, name);
  if (!bound) {
    return undefined;
  }
  if (bound.type !== BindingType.Attribute) {
    return bound.sourceSpan.toString();
  }
  const expression = attributeExpression(element, name, 'null');
  return `[${name}]="${escapeForDoubleQuotedAttribute(`(${expression}) != null`)}"`;
}

export function planPaginationInput(
  element: TmplAstElement,
  reservedNames: Set<string>
): PaginationInputMigration | PaginationInputLabelReview | null {
  const templates: TmplAstTemplate[] = [];
  const elements: TmplAstElement[] = [];
  const textNodes: Array<TmplAstText | TmplAstBoundText> = [];
  const conditions: string[] = [];
  let unsupportedStructure = false;
  visitTemplateNodes(element.children, (node) => {
    if (
      node instanceof TmplAstTemplate &&
      node.attributes.some((attribute) => attribute.name === 'ngbPaginationPages')
    ) {
      templates.push(node);
    }
    if (node instanceof TmplAstElement) {
      elements.push(node);
    }
    if (node instanceof TmplAstText || node instanceof TmplAstBoundText) {
      textNodes.push(node);
    }
    if (node instanceof TmplAstIfBlock) {
      if (node.branches.length !== 1) {
        unsupportedStructure = true;
      }
      for (const branch of node.branches) {
        if (branch.expression instanceof ASTWithSource) {
          conditions.push(branch.expression.source ?? '');
        } else {
          unsupportedStructure = true;
        }
      }
    } else if (
      !(node instanceof TmplAstTemplate) &&
      !(node instanceof TmplAstElement) &&
      !(node instanceof TmplAstText) &&
      !(node instanceof TmplAstBoundText) &&
      !(node instanceof TmplAstIfBlock)
    ) {
      unsupportedStructure = true;
    }
  });
  const inputs = elements.filter((node) => node.name === 'input');
  if (unsupportedStructure || templates.length !== 1 || inputs.length !== 1) {
    return null;
  }
  const pageTemplate = templates[0];
  const pageName = pageTemplate.variables.find((variable) => !variable.value || variable.value === '$implicit')?.name;
  const pagesName = pageTemplate.variables.find((variable) => variable.value === 'pages')?.name;
  const input = inputs[0];
  if (
    input.sourceSpan.start.offset < pageTemplate.sourceSpan.start.offset ||
    input.sourceSpan.end.offset > pageTemplate.sourceSpan.end.offset ||
    elements.some((node) => !['input', 'label', 'span', 'div', 'li', 'ul', 'ng-container'].includes(node.name))
  ) {
    return null;
  }
  let extraTemplate = false;
  visitTemplateNodes(element.children, (node) => {
    if (node instanceof TmplAstTemplate && node !== pageTemplate && node.tagName === 'ng-template') {
      extraTemplate = true;
    }
    if (node instanceof TmplAstTemplate && node !== pageTemplate) {
      for (const attribute of node.templateAttrs) {
        if (attribute.name === 'ngIf' && 'value' in attribute && attribute.value instanceof ASTWithSource) {
          conditions.push(attribute.value.source ?? '');
        } else {
          extraTemplate = true;
        }
      }
    }
  });
  if (extraTemplate) {
    return null;
  }
  const prefix = elements
    .filter(
      (node) => ['label', 'span'].includes(node.name) && node.sourceSpan.end.offset <= input.sourceSpan.start.offset
    )
    .at(-1);
  const suffix = elements.find(
    (node) => node.name === 'span' && node.sourceSpan.start.offset >= input.sourceSpan.end.offset
  );
  if (
    [...(prefix?.children ?? []), ...(suffix?.children ?? [])].some(
      (node) => !(node instanceof TmplAstText) && !(node instanceof TmplAstBoundText)
    ) ||
    textNodes.some(
      (node) =>
        node.sourceSpan.toString().trim() &&
        ![prefix, suffix].some(
          (label) =>
            label !== undefined &&
            node.sourceSpan.start.offset >= label.startSourceSpan.end.offset &&
            node.sourceSpan.end.offset <= (label.endSourceSpan?.start.offset ?? label.sourceSpan.end.offset)
        )
    )
  ) {
    return null;
  }
  if (
    elements.some((node) => node !== input && node.outputs.length > 0) ||
    elements.some(
      (node) => node !== prefix && node !== suffix && (node.i18n !== undefined || findTextAttribute(node, 'i18n'))
    ) ||
    hasAttributeOrInput(input, new Set(['formControl', 'formControlName', 'ngModel', 'formField'])) ||
    pageTemplate.inputs.length > 0 ||
    pageTemplate.outputs.length > 0 ||
    pageTemplate.references.length > 0 ||
    pageTemplate.attributes.some((attribute) => attribute.name !== 'ngbPaginationPages')
  ) {
    return null;
  }
  const innerId = attributeSource(input, 'id');
  const hostId = attributeSource(element, 'id');
  if (innerId && hostId && innerId !== hostId) {
    return null;
  }
  const members: ComponentMemberRequirement[] = [];
  function member(baseName: string, declaration: (name: string) => string): string {
    let name = baseName;
    let index = 1;
    while (reservedNames.has(name)) {
      name = `${baseName}${index++}`;
    }
    reservedNames.add(name);
    members.push({ name, declaration: declaration(name) });
    return name;
  }
  let pageCountName: string | undefined;
  function pageCount(): string {
    pageCountName ??= member(
      'dfPaginationInputPageCount',
      (name) => `protected ${name}(collectionSize: unknown, pageSize: unknown): number {
    const count = Math.ceil(Number(collectionSize) / Number(pageSize));
    return Number.isFinite(count) ? Math.max(1, count) : 1;
  }`
    );
    return `${pageCountName}((${attributeExpression(element, 'collectionSize', '0')}), (${attributeExpression(element, 'pageSize', '10')}))`;
  }
  const otherVariables = new Set(
    pageTemplate.variables.map((variable) => variable.name).filter((name) => name !== pageName && name !== pagesName)
  );
  const content = element.sourceSpan.start.file.content;
  let suffixUsesPageCount = false;
  const suffixSpan = suffix?.sourceSpan;
  function expression(
    ast: AST,
    source: string | null = ast instanceof ASTWithSource ? ast.source : null
  ): string | null {
    if (source === null) {
      return null;
    }
    const value = ast instanceof ASTWithSource ? ast.ast : ast;
    if (value instanceof Interpolation) {
      const parts: string[] = [];
      for (let index = 0; index < value.strings.length; index++) {
        parts.push(stringLiteral(value.strings[index]));
        if (value.expressions[index]) {
          const interpolated = expression(value.expressions[index], source);
          if (interpolated === null) {
            return null;
          }
          parts.push(`((${interpolated}) ?? '')`);
        }
      }
      return `(${parts.join(' + ')}).trim()`;
    }
    const edits: TemplateEdit[] = [];
    let unsupported = false;
    class LabelVisitor extends RecursiveAstVisitor {
      private property(node: PropertyRead | SafePropertyRead): boolean {
        if (
          node.name === 'length' &&
          node.receiver instanceof PropertyRead &&
          node.receiver.receiver instanceof ImplicitReceiver &&
          !(node.receiver.receiver instanceof ThisReceiver) &&
          node.receiver.name === pagesName
        ) {
          suffixUsesPageCount ||=
            !!suffixSpan &&
            node.sourceSpan.start >= suffixSpan.start.offset &&
            node.sourceSpan.end <= suffixSpan.end.offset;
          edits.push({ start: node.span.start, end: node.span.end, text: pageCount() });
          return true;
        }
        if (
          node.receiver instanceof ImplicitReceiver &&
          !(node.receiver instanceof ThisReceiver) &&
          (node.name === pagesName || otherVariables.has(node.name))
        ) {
          unsupported = true;
          return true;
        }
        if (
          node.receiver instanceof ImplicitReceiver &&
          !(node.receiver instanceof ThisReceiver) &&
          node.name === pageName
        ) {
          edits.push({
            start: node.span.start,
            end: node.span.end,
            text: `(${attributeExpression(element, 'page', '1')})`
          });
          return true;
        }
        return false;
      }
      override visitPropertyRead(node: PropertyRead, context: unknown) {
        if (!this.property(node)) {
          super.visitPropertyRead(node, context);
        }
      }
      override visitSafePropertyRead(node: SafePropertyRead, context: unknown) {
        if (!this.property(node)) {
          super.visitSafePropertyRead(node, context);
        }
      }
    }
    ast.visit(new LabelVisitor());
    if (unsupported) {
      return null;
    }
    // Expression spans index Angular's decoded source, not the entity-containing HTML.
    let rendered = source.slice(value.span.start, value.span.end);
    for (const edit of edits.sort((a, b) => b.start - a.start)) {
      const start = edit.start - value.span.start;
      const end = edit.end - value.span.start;
      rendered = rendered.slice(0, start) + edit.text + rendered.slice(end);
    }
    return rendered;
  }
  function label(node: TmplAstElement): string | null {
    const boundTranslate = findBoundAttribute(node, 'translate');
    const staticTranslate = findTextAttribute(node, 'translate');
    if (!boundTranslate && !staticTranslate) {
      const boundTexts = node.children.filter((child) => child instanceof TmplAstBoundText);
      const bound = boundTexts[0]?.value;
      if (
        boundTexts.length === 1 &&
        bound instanceof ASTWithSource &&
        bound.ast instanceof Interpolation &&
        bound.ast.expressions.length === 1 &&
        bound.ast.strings.every((text) => !text.trim()) &&
        node.children.every((child) => !(child instanceof TmplAstText) || !child.value.trim())
      ) {
        const value = expression(bound.ast.expressions[0], bound.source);
        return value === null ? null : `'' + ((${value}) ?? '')`;
      }
    }
    const parts: string[] = [];
    function literal(text: string, first: boolean, last: boolean): void {
      let normalized = text.replace(/[ \t\r\n\f]+/g, ' ');
      if (first) {
        normalized = normalized.trimStart();
      }
      if (last) {
        normalized = normalized.trimEnd();
      }
      if (normalized) {
        parts.push(stringLiteral(normalized));
      }
    }
    for (const [childIndex, child] of node.children.entries()) {
      const first = childIndex === 0;
      const last = childIndex === node.children.length - 1;
      if (child instanceof TmplAstText) {
        literal(child.value, first, last);
      } else if (
        child instanceof TmplAstBoundText &&
        child.value instanceof ASTWithSource &&
        child.value.ast instanceof Interpolation
      ) {
        const interpolation = child.value.ast;
        for (let index = 0; index < interpolation.strings.length; index++) {
          literal(
            interpolation.strings[index],
            first && index === 0,
            last && index === interpolation.strings.length - 1
          );
          if (interpolation.expressions[index]) {
            const value = expression(interpolation.expressions[index], child.value.source);
            if (value === null) {
              return null;
            }
            const ast = interpolation.expressions[index];
            const collectionSize = findBoundAttribute(element, 'collectionSize');
            const numericCollectionSize =
              ast instanceof PropertyRead && value === collectionSize?.valueSpan?.toString().trim();
            if (!parts.length) {
              parts.push("''");
            }
            parts.push(numericCollectionSize ? value : `((${value}) ?? '')`);
          }
        }
      }
    }
    let value = parts.join(' + ') || "''";
    if (boundTranslate) {
      const translated = expression(boundTranslate.value);
      if (translated === null) {
        return null;
      }
      value = `(${translated})`;
    } else if (staticTranslate?.value) {
      value = stringLiteral(staticTranslate.value);
    }
    if (boundTranslate || staticTranslate) {
      const params = findBoundAttribute(node, 'translateParams');
      const translatedParams = params ? expression(params.value) : undefined;
      if (translatedParams === null) {
        return null;
      }
      value += ` | translate${translatedParams ? `: (${translatedParams})` : ''}`;
    }
    return value;
  }
  const prefixSource = prefix
    ? content.slice(prefix.startSourceSpan.end.offset, prefix.endSourceSpan?.start.offset).trim()
    : 'Page';
  const suffixSource = suffix
    ? content.slice(suffix.startSourceSpan.end.offset, suffix.endSourceSpan?.start.offset).trim()
    : '';
  const defaultSuffix =
    !suffix ||
    (!findTextAttribute(suffix, 'translate') &&
      !findBoundAttribute(suffix, 'translate') &&
      suffixSource.replace(/\s+/g, '') === `of{{${pagesName}.length}}`);
  const prefixLabel = prefix ? label(prefix) : '';
  const suffixLabel = defaultSuffix || !suffix ? '' : label(suffix);
  if (prefixLabel === null || suffixLabel === null) {
    return null;
  }
  if (suffixUsesPageCount) {
    return {
      todo: {
        code: 'pagination.input-labels',
        message:
          `The pagination was preserved because its custom suffix depends on the template page count. ` +
          `Implement an inputSuffixLabel callback using DF's supplied pageCount and preserve the original translation/expression; ` +
          `do not return a precomputed label that ignores pageCount. Original suffix: ${suffixSource.replaceAll('--', '&#45;&#45;').replace(/\s+/g, ' ')}`
      }
    };
  }
  if (
    elements.some((node) => {
      if (node === input) {
        return false;
      }
      const isLabel = node === prefix || node === suffix;
      return (
        node.references.length > 0 ||
        node.inputs.some(
          (bound) =>
            !isLabel || bound.type !== BindingType.Property || !['translate', 'translateParams'].includes(bound.name)
        ) ||
        node.attributes.some(
          (attribute) =>
            attribute.name !== 'class' &&
            !(isLabel && attribute.name === 'i18n') &&
            !(isLabel && attribute.name === 'translate') &&
            !(node === prefix && node.name === 'label' && attribute.name === 'for')
        )
      );
    })
  ) {
    return null;
  }
  const attributes: string[] = [];
  const prefixI18n = prefix && findTextAttribute(prefix, 'i18n');
  const prefixMessage = prefix?.i18n && 'customId' in prefix.i18n ? prefix.i18n : undefined;
  const staticLocalizedPrefix =
    !!prefix && !!(prefixI18n || prefixMessage) && prefix.children.every((child) => child instanceof TmplAstText);
  if (staticLocalizedPrefix) {
    const text = prefix.children
      .map((child) => (child instanceof TmplAstText ? child.value : ''))
      .join('')
      .replace(/[ \t\r\n\f]+/g, ' ')
      .trim();
    const metadata =
      prefixI18n?.value ??
      `${prefixMessage?.meaning ? `${prefixMessage.meaning}|` : ''}${prefixMessage?.description ?? ''}${prefixMessage?.customId ? `@@${prefixMessage.customId}` : ''}`;
    attributes.push(
      `inputPrefixLabel="${escapeForDoubleQuotedAttribute(text)}"`,
      `i18n-inputPrefixLabel="${escapeForDoubleQuotedAttribute(metadata)}"`
    );
  } else if (
    prefix &&
    (prefixSource !== 'Page' || findTextAttribute(prefix, 'translate') || findBoundAttribute(prefix, 'translate'))
  ) {
    attributes.push(`[inputPrefixLabel]="${escapeForDoubleQuotedAttribute(prefixLabel)}"`);
  }
  if (!defaultSuffix) {
    const labelName = member(
      'dfPaginationInputSuffixLabel',
      (name) => `protected ${name}(label: string): (pageCount: number) => string {
    return () => label;
  }`
    );
    attributes.push(`[inputSuffixLabel]="${labelName}(${escapeForDoubleQuotedAttribute(suffixLabel)})"`);
  }
  if (innerId && !hostId) {
    attributes.push(innerId.replace('[attr.id]', '[id]'));
  }
  if (!findBoundAttribute(element, 'disabled') && !findTextAttribute(element, 'disabled')) {
    const disabled = booleanInputAttribute(input, 'disabled');
    if (disabled) {
      attributes.push(disabled);
    }
  }
  const readonly = booleanInputAttribute(input, 'readonly');
  if (readonly) {
    attributes.push(readonly);
  }
  const todos: MigrationTodo[] = [
    {
      code: 'pagination.input-template',
      message:
        'The page-entry template was replaced with DfPaginationInput. Built-in numeric validation and blur/Enter commit behavior replace the legacy input handlers. Verify labels, empty-collection visibility, handlers, and internal-input test selectors.'
    }
  ];
  const customConditions = conditions.filter(
    (condition) =>
      ![`${pagesName}.length>0`, `${pagesName}.length`, `${pagesName}?.length>0`].includes(
        condition.replace(/\s+/g, '')
      )
  );
  if (customConditions.length) {
    todos.push({
      code: 'pagination.input-template',
      marker: 'human',
      message: `DfPaginationInput now replaces the conditional page-entry template. Review original conditions: ${customConditions.join(', ').replaceAll('--', '&#45;&#45;').replace(/\s+/g, ' ')}. If they selected input versus numbered pagination, render DfPaginationInput and DfPagination in the corresponding branches; do not hide the entire pagination unintentionally.`
    });
  }
  if (
    ((prefix?.i18n || prefixI18n) && !staticLocalizedPrefix) ||
    suffix?.i18n ||
    (suffix && findTextAttribute(suffix, 'i18n'))
  ) {
    todos.push({
      code: 'pagination.input-template',
      marker: 'human',
      message: `Preserve Angular label localization on DfPaginationInput. Move the suffix translation to an inputSuffixLabel callback using its pageCount (for example with $localize), retaining message IDs and placeholders. Original labels: ${[
        prefix,
        suffix
      ]
        .filter((node) => node !== undefined)
        .map((node) => node.sourceSpan.toString())
        .join(' ')
        .replaceAll('--', '&#45;&#45;')
        .replace(/\s+/g, ' ')}`
    });
  }
  const standardAttributes = new Set([
    'id',
    'type',
    'inputmode',
    'pattern',
    'class',
    'value',
    'aria-labelledby',
    'disabled',
    'readonly'
  ]);
  const hooks = [...input.attributes, ...input.inputs].filter((attribute) => !standardAttributes.has(attribute.name));
  const handlers = input.outputs.map((output) => output.sourceSpan.toString());
  if (hooks.length > 0 || handlers.length > 0) {
    todos.push({
      code: 'pagination.input-template',
      marker: 'human',
      message: `Review removed input hooks/handlers: ${[...hooks.map((attribute) => attribute.sourceSpan.toString()), ...handlers].join(', ').replaceAll('--', '&#45;&#45;').replace(/\s+/g, ' ')}. Keep application side effects in pageChange and update tests to the DF input.`
    });
  }
  return { attributes, todos, members };
}
