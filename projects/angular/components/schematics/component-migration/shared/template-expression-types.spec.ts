import { parseTemplate, TmplAstBoundAttribute, TmplAstElement } from '@angular/compiler';
import assert from 'node:assert';
import { describe, it } from 'node:test';
import * as ts from 'typescript';
import { visitTemplateNodes } from './template-edits';
import { classifyStaticTemplateContent, classifyTemplateExpression } from './template-expression-types';
import { parseScopedTemplate } from './template-scopes';

const source = `
class TemplateRef<T> {}
interface Signal<T> { (): T; }
declare function signal<T>(value: T): Signal<T>;
declare function Pipe(metadata: { name: string }): ClassDecorator;

class BaseComponent {
  inheritedText = '';
  inheritedTemplate!: TemplateRef<unknown>;
}

@Pipe({ name: 'templatePipe' })
class TemplatePipe {
  transform(value: string): TemplateRef<unknown> {
    return new TemplateRef<unknown>();
  }
}

class FixtureComponent extends BaseComponent {
  text!: string;
  optionalText?: string;
  emptyText: '' = '';
  falseValue: false = false;
  count: number = 3;
  countSignal = signal(3);
  enabled: boolean = true;
  label: string | number = 'x';
  zero: 0 = 0;
  nonzero: 42 = 42;
  template!: TemplateRef<unknown>;
  optionalTemplate?: TemplateRef<unknown>;
  union!: string | TemplateRef<unknown> | undefined;
  sharedContent!: TemplateRef<unknown>;
  message = 'Actual help';
  show = true;
  item = 'Component item';
  items: string[] = [];
  anyValue: any;
  unknownValue: unknown;
  signalTemplate = signal<TemplateRef<unknown>>(new TemplateRef<unknown>());
  condition = true;
  content!: string;

  overloaded(value: string): string;
  overloaded(value: number): TemplateRef<unknown>;
  overloaded(value: string | number): string | TemplateRef<unknown> {
    return typeof value === 'string' ? value : new TemplateRef<unknown>();
  }
}

class OtherComponent {
  union!: string;
  sharedContent!: string;
}
`;

function createContext(componentName = 'FixtureComponent') {
  const fileName = '/template-expression-types.ts';
  const compilerOptions: ts.CompilerOptions = {
    strict: true,
    experimentalDecorators: true,
    noEmit: true
  };
  const host = ts.createCompilerHost(compilerOptions);
  const defaultGetSourceFile = host.getSourceFile.bind(host);
  host.getSourceFile = (requestedFileName, languageVersion, onError, shouldCreateNewSourceFile) =>
    requestedFileName === fileName
      ? ts.createSourceFile(fileName, source, languageVersion, true)
      : defaultGetSourceFile(requestedFileName, languageVersion, onError, shouldCreateNewSourceFile);
  const defaultFileExists = host.fileExists.bind(host);
  host.fileExists = (requestedFileName) => requestedFileName === fileName || defaultFileExists(requestedFileName);
  const program = ts.createProgram([fileName], compilerOptions, host);
  const sourceFile = program.getSourceFile(fileName);
  assert.ok(sourceFile);
  const component = sourceFile.statements.find(
    (statement): statement is ts.ClassDeclaration =>
      ts.isClassDeclaration(statement) && statement.name?.text === componentName
  );
  assert.ok(component);
  return {
    program,
    reservedMemberNames: new Set<string>(),
    queriedReferenceNames: new Set<string>(),
    typeChecker: program.getTypeChecker(),
    components: [component]
  };
}

function getExpression(expression: string): TmplAstBoundAttribute['value'] {
  const parsed = parseTemplate(`<button [content]="${expression}"></button>`, 'expression.html', {
    preserveWhitespaces: true
  });
  const element = parsed.nodes.find((node): node is TmplAstElement => node instanceof TmplAstElement);
  assert.ok(element);
  const attribute = element.inputs.find(
    (input): input is TmplAstBoundAttribute => input instanceof TmplAstBoundAttribute && input.name === 'content'
  );
  assert.ok(attribute);
  return attribute.value;
}

function classify(
  expression: string,
  template = '<button></button>',
  context: ReturnType<typeof createContext> = createContext()
) {
  return classifyTemplateExpression(getExpression(expression), parseScopedTemplate(template), context);
}

function getExpressionInTemplate(template: string): TmplAstBoundAttribute['value'] {
  const parsed = parseTemplate(template, 'expression.html', { preserveWhitespaces: true });
  let expression: TmplAstBoundAttribute['value'] | undefined;

  visitTemplateNodes(parsed.nodes, (node) => {
    if (!(node instanceof TmplAstElement)) {
      return;
    }
    const attribute = node.inputs.find(
      (input): input is TmplAstBoundAttribute => input instanceof TmplAstBoundAttribute && input.name === 'content'
    );
    if (attribute) {
      expression = attribute.value;
    }
  });

  assert.ok(expression);
  return expression;
}

function classifyFromTemplate(template: string, context = createContext()) {
  return classifyTemplateExpression(getExpressionInTemplate(template), parseScopedTemplate(template), context);
}

describe('template expression type classification', () => {
  it('distinguishes text and TemplateRef members, including inherited properties and signals', () => {
    assert.deepEqual(classify('text'), { kind: 'text', nullable: true, nonString: false });
    assert.deepEqual(classify('inheritedText'), { kind: 'text', nullable: true, nonString: false });
    assert.deepEqual(classify('template'), { kind: 'template', nullable: false, nonString: false });
    assert.deepEqual(classify('inheritedTemplate'), { kind: 'template', nullable: false, nonString: false });
    assert.deepEqual(classify('signalTemplate()'), { kind: 'template', nullable: false, nonString: false });
    assert.deepEqual(classify(`'hello' | templatePipe`), { kind: 'template', nullable: false, nonString: false });
    assert.deepEqual(classify(`'hello' | translate`), { kind: 'text', nullable: false, nonString: false });
    assert.deepEqual(classify('`hello ${text}`'), { kind: 'text', nullable: false, nonString: false });
  });

  it('leaves calls to overloaded component methods undecided', () => {
    assert.deepEqual(classify('overloaded(text)'), { kind: 'undecided', nullable: true, nonString: false });
  });

  it('treats template literals with only expressions as nullable', () => {
    assert.deepEqual(classify('`${text}`'), { kind: 'text', nullable: true, nonString: false });
  });

  it('resolves explicit this references before template locals', () => {
    assert.deepEqual(
      classifyFromTemplate(`
        <ng-template #content>Template body</ng-template>
        <button [content]="this.content"></button>
      `),
      { kind: 'text', nullable: true, nonString: false }
    );
  });

  it('tracks nullable union members and treats plain strings as potentially empty', () => {
    assert.deepEqual(classify('optionalText'), { kind: 'text', nullable: true, nonString: false });
    assert.deepEqual(classify('optionalTemplate'), { kind: 'template', nullable: true, nonString: false });
    assert.deepEqual(classify('union'), { kind: 'undecided', nullable: true, nonString: false });
    assert.deepEqual(classify('falseValue'), { kind: 'text', nullable: true, nonString: true });
    assert.deepEqual(classify('emptyText'), { kind: 'text', nullable: true, nonString: false });
    assert.deepEqual(classify(`'text'`), { kind: 'text', nullable: false, nonString: false });
  });

  it('handles conditional branches, nullish branches, and resolvable template locals', () => {
    assert.deepEqual(classify(`condition ? template : null`), {
      kind: 'template',
      nullable: true,
      nonString: false
    });
    assert.deepEqual(classify(`condition ? template : false`), {
      kind: 'template',
      nullable: true,
      nonString: false
    });
    assert.deepEqual(classify(`condition ? text : 'fallback'`), {
      kind: 'text',
      nullable: true,
      nonString: false
    });
    assert.deepEqual(classify(`condition ? template : text`), {
      kind: 'undecided',
      nullable: true,
      nonString: false
    });
    assert.deepEqual(classify('alias', '@let alias = template; <button></button>'), {
      kind: 'template',
      nullable: false,
      nonString: false
    });
    assert.deepEqual(classify('local', '<ng-template #local></ng-template><button></button>'), {
      kind: 'template',
      nullable: false,
      nonString: false
    });
    assert.deepEqual(classify('item', '@for (item of values; track item) { <button></button> }'), {
      kind: 'undecided',
      nullable: true,
      nonString: false
    });
  });

  it('resolves template references and loop variables only within their view scopes', () => {
    assert.deepEqual(
      classifyFromTemplate(`
        @if (show) {
          <ng-template #message>Other help</ng-template>
        }
        <button [content]="message"></button>
      `),
      { kind: 'text', nullable: true, nonString: false }
    );
    assert.deepEqual(
      classifyFromTemplate(`
        <ng-template #message>Other help</ng-template>
        @if (show) {
          <button [content]="message"></button>
        }
      `),
      { kind: 'template', nullable: false, nonString: false }
    );
    assert.deepEqual(
      classifyFromTemplate(`
        @if (show) {
          <ng-template #message>Other help</ng-template>
          <button [content]="message"></button>
        }
      `),
      { kind: 'template', nullable: false, nonString: false }
    );
    assert.deepEqual(
      classifyFromTemplate(`
        @for (item of items; track item) {
          <span>{{ item }}</span>
        }
        <button [content]="item"></button>
      `),
      { kind: 'text', nullable: true, nonString: false }
    );
    assert.deepEqual(
      classifyFromTemplate(`
        @for (item of items; track item) {
          <button [content]="item"></button>
        }
      `),
      { kind: 'undecided', nullable: true, nonString: false }
    );
  });

  it('marks any, unknown, and nontrivial component expressions undecided', () => {
    assert.deepEqual(classify('anyValue'), { kind: 'undecided', nullable: true, nonString: false });
    assert.deepEqual(classify('unknownValue'), { kind: 'undecided', nullable: true, nonString: false });
    assert.deepEqual(classify('text.toUpperCase()'), { kind: 'text', nullable: true, nonString: false });
    const firstContext = createContext();
    const otherComponent = firstContext.program
      .getSourceFiles()
      .flatMap((file) => file.statements)
      .find(
        (statement): statement is ts.ClassDeclaration =>
          ts.isClassDeclaration(statement) && statement.name?.text === 'OtherComponent'
      );
    assert.ok(otherComponent);
    assert.deepEqual(
      classify('union', '<button></button>', {
        ...firstContext,
        components: [...firstContext.components, otherComponent]
      }),
      { kind: 'undecided', nullable: true, nonString: false }
    );
    assert.deepEqual(
      classify('sharedContent', '<button></button>', {
        ...firstContext,
        components: [...firstContext.components, otherComponent]
      }),
      { kind: 'undecided', nullable: true, nonString: false }
    );
  });

  it('marks number and boolean content for stringification and treats zero as empty', () => {
    assert.deepEqual(classify('count'), { kind: 'text', nullable: true, nonString: true });
    assert.deepEqual(classify('countSignal()'), { kind: 'text', nullable: true, nonString: true });
    assert.deepEqual(classify('enabled'), { kind: 'text', nullable: true, nonString: true });
    assert.deepEqual(classify('label'), { kind: 'text', nullable: true, nonString: true });
    assert.deepEqual(classify('nonzero'), { kind: 'text', nullable: false, nonString: true });
    assert.deepEqual(classify('0'), { kind: 'text', nullable: true, nonString: true });
    assert.deepEqual(classify('zero'), { kind: 'text', nullable: true, nonString: true });
    assert.deepEqual(classify('42'), { kind: 'text', nullable: false, nonString: true });
    assert.deepEqual(classify('true'), { kind: 'text', nullable: false, nonString: true });
    assert.deepEqual(classify('false'), { kind: 'text', nullable: true, nonString: true });
    assert.deepEqual(classify('text + count'), { kind: 'text', nullable: true, nonString: false });
  });

  it('classifies static content and empty literals', () => {
    assert.deepEqual(classifyStaticTemplateContent('hello'), { kind: 'text', nullable: false, nonString: false });
    assert.deepEqual(classifyStaticTemplateContent(''), { kind: 'text', nullable: true, nonString: false });
  });
});
