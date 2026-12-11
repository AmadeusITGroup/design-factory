import { parseTemplate, TmplAstElement } from '@angular/compiler';
import assert from 'node:assert';
import { describe, it } from 'node:test';
import {
  detectItemValueBinding,
  escapeForDoubleQuotedAttribute,
  getConsumedValueBindingAttributeNames,
  getHoistedItemAttributeNames,
  renderGroupValueBindingAttribute,
  resolveGroupValueBinding
} from './legacy-value-binding';
import { getItemValueExpression } from './legacy-item-attributes';

function getInput(template: string): TmplAstElement {
  const parsed = parseTemplate(template, 'binding.html', { preserveWhitespaces: true, preserveLineEndings: true });
  const element = parsed.nodes.find((node): node is TmplAstElement => node instanceof TmplAstElement);
  assert.ok(element, template);
  return element;
}

function comparableBinding(binding: ReturnType<typeof detectItemValueBinding>) {
  if (!binding || binding.kind !== 'checkedComparison' || binding.writeBack.kind !== 'expression') {
    return binding;
  }
  return {
    ...binding,
    writeBack: {
      kind: 'expression' as const,
      expression: binding.writeBack.expression
    }
  };
}

describe('legacy value binding detection', () => {
  it('converts a mixed-text legacy interpolation attribute into a valid JS binding expression', () => {
    // Regression test: `formControlName="row-{{ i }}"` (or `[name]`, `[value]`, `[disabled]`) is
    // legacy syntax Angular parses as a *bound* input whose value is an `Interpolation` AST (mixed
    // static text + expression), not a plain expression. Naively `unparse`-ing that AST reconstructs
    // HTML-interpolation syntax (`row-{{ i }}`), which is invalid once spliced into a property
    // binding like `[formControlName]="row-{{ i }}"`. It must instead become a JS string
    // concatenation expression, e.g. `"row-" + (i)`.
    assert.deepEqual(detectItemValueBinding(getInput('<input formControlName="row-{{ i }}" />')), {
      kind: 'formControlName',
      modelExpression: '"row-" + (i)',
      syntax: 'bound'
    });
  });

  it('detects the supported direct binding kinds', () => {
    assert.deepEqual(detectItemValueBinding(getInput('<input [formField]="form.paymentMethod" />')), {
      kind: 'formField',
      modelExpression: 'form.paymentMethod'
    });
    assert.deepEqual(detectItemValueBinding(getInput('<input [formControl]="control" />')), {
      kind: 'formControl',
      modelExpression: 'control'
    });
    assert.deepEqual(detectItemValueBinding(getInput('<input formControlName="choice" />')), {
      kind: 'formControlName',
      modelExpression: 'choice'
    });
    assert.deepEqual(detectItemValueBinding(getInput('<input [formControlName]="controlName" />')), {
      kind: 'formControlName',
      modelExpression: 'controlName',
      syntax: 'bound'
    });
    assert.deepEqual(
      detectItemValueBinding(getInput('<input [ngModel]="selected" (ngModelChange)="selected = $event" />')),
      {
        kind: 'ngModel',
        modelExpression: 'selected'
      }
    );
    assert.deepEqual(
      detectItemValueBinding(getInput('<input [ngModel]="selected" (ngModelChange)="select($event)" />')),
      {
        kind: 'ngModel',
        modelExpression: 'selected',
        ngModelChangeExpression: 'select($event)'
      }
    );
    assert.deepEqual(detectItemValueBinding(getInput('<input [ngModel]="selected" />')), {
      kind: 'ngModel',
      modelExpression: 'selected',
      ngModelChangeExpression: null
    });
  });

  it('detects checked-comparison assignment and call bindings', () => {
    assert.deepEqual(
      comparableBinding(
        detectItemValueBinding(
          getInput(`<input value="option1" [checked]="selected === 'option1'" (click)="selected = 'option1'" />`)
        )
      ),
      {
        kind: 'checkedComparison',
        leftExpression: 'selected',
        rightExpression: '"option1"',
        inputValueExpression: '"option1"',
        eventName: 'click',
        writeBack: {
          kind: 'expression',
          expression: `selected = "option1"`
        }
      }
    );
    assert.deepEqual(
      comparableBinding(
        detectItemValueBinding(
          getInput('<input [value]="option.id" [checked]="option.id === selected" (change)="select(option.id)" />')
        )
      ),
      {
        kind: 'checkedComparison',
        leftExpression: 'option.id',
        rightExpression: 'selected',
        inputValueExpression: 'option.id',
        eventName: 'change',
        writeBack: {
          kind: 'expression',
          expression: 'select(option.id)'
        }
      }
    );
  });

  it('normalizes interpolated radio values when resolving checked bindings', () => {
    const first = detectItemValueBinding(
      getInput('<input value="{{ option.id }}" [checked]="selected === option.id" (change)="select(option.id)" />')
    );
    const second = detectItemValueBinding(
      getInput('<input value="{{ other.id }}" [checked]="selected === other.id" (change)="select(other.id)" />')
    );

    assert.deepEqual(resolveGroupValueBinding([first, second]), {
      binding: {
        kind: 'checkedComparison',
        modelExpression: 'selected',
        writeBack: { kind: 'generic', expression: 'select($event)' }
      }
    });
  });

  it('marks the absence of a change/click handler distinctly', () => {
    assert.deepEqual(detectItemValueBinding(getInput('<input [checked]="selected === option.id" />')), {
      kind: 'checkedComparison',
      leftExpression: 'selected',
      rightExpression: 'option.id',
      inputValueExpression: null,
      eventName: null,
      writeBack: {
        kind: 'none'
      }
    });
  });
});

describe('legacy value binding resolution', () => {
  it('resolves uniform direct bindings and rejects mixed ones', () => {
    assert.deepEqual(
      resolveGroupValueBinding([
        detectItemValueBinding(getInput('<input [formControl]="control" />')),
        detectItemValueBinding(getInput('<input [formControl]="control" />'))
      ]),
      { binding: { kind: 'formControl', modelExpression: 'control' } }
    );
    assert.deepEqual(
      resolveGroupValueBinding([
        detectItemValueBinding(getInput('<input [formControl]="control" />')),
        detectItemValueBinding(getInput('<input [formField]="form.choice" />'))
      ]),
      { failure: 'mixed' }
    );
    assert.deepEqual(
      resolveGroupValueBinding([
        detectItemValueBinding(getInput('<input formControlName="choice" />')),
        detectItemValueBinding(getInput('<input [formControlName]="choice" />'))
      ]),
      { failure: 'mixed' }
    );
  });

  it('resolves checked-comparison assignment and generic write-back groups', () => {
    const assignmentBindings = [
      detectItemValueBinding(
        getInput(`<input value="option1" [checked]="selected === 'option1'" (click)="selected = 'option1'" />`)
      ),
      detectItemValueBinding(
        getInput(`<input value="option2" [checked]="'option2' === selected" (click)="selected = 'option2'" />`)
      )
    ];
    assert.deepEqual(resolveGroupValueBinding(assignmentBindings), {
      binding: {
        kind: 'checkedComparison',
        modelExpression: 'selected',
        writeBack: { kind: 'assignment' }
      }
    });

    const callBindings = [
      detectItemValueBinding(
        getInput('<input [value]="option.id" [checked]="selected === option.id" (change)="select(option.id)" />')
      ),
      detectItemValueBinding(
        getInput('<input [value]="other.id" [checked]="other.id == selected" (change)="select(other.id)" />')
      )
    ];
    assert.deepEqual(resolveGroupValueBinding(callBindings), {
      binding: {
        kind: 'checkedComparison',
        modelExpression: 'selected',
        writeBack: { kind: 'generic', expression: 'select($event)' }
      }
    });

    const multiArgCallBindings = [
      detectItemValueBinding(
        getInput(`<input [value]="option.id" [checked]="selected === option.id" (change)="select('a', option.id)" />`)
      ),
      detectItemValueBinding(
        getInput(`<input [value]="other.id" [checked]="other.id == selected" (change)="select('a', other.id)" />`)
      )
    ];
    assert.deepEqual(resolveGroupValueBinding(multiArgCallBindings), {
      binding: {
        kind: 'checkedComparison',
        modelExpression: 'selected',
        writeBack: { kind: 'generic', expression: `select("a", $event)` }
      }
    });
  });

  it('resolves a single-anchor checked-comparison group whose model operand is on the right (loop index vs. getter call)', () => {
    // Regression test: a lone anchor inside a `@for` (e.g. no [value], `[checked]="index ===
    // selectedIndex()"`, `(click)="selectSegment(index)"`) has both comparison operands trivially
    // "common" since there's only one binding to cross-check against. The model expression is the
    // getter call on the right, not the loop variable on the left; the resolver must try the
    // right-hand candidate instead of always assuming the left-hand one is the model.
    const binding = detectItemValueBinding(
      getInput('<input [checked]="index === selectedIndex()" (click)="selectSegment(index)" />')
    );

    assert.deepEqual(resolveGroupValueBinding([binding]), {
      binding: {
        kind: 'checkedComparison',
        modelExpression: 'selectedIndex()',
        writeBack: { kind: 'generic', expression: 'selectSegment($event)' }
      }
    });
  });

  it('keeps left-operand precedence when a single-anchor comparison is genuinely ambiguous', () => {
    // When both operands independently produce a plausible handler-shape match (the handler
    // mentions both variable names), the resolver must still deterministically prefer the left
    // operand, matching its existing behavior for already-passing multi-anchor cases.
    const binding = detectItemValueBinding(getInput('<input [checked]="a === b" (click)="pick(a, b)" />'));

    assert.deepEqual(resolveGroupValueBinding([binding]), {
      binding: {
        kind: 'checkedComparison',
        modelExpression: 'a',
        writeBack: { kind: 'generic', expression: 'pick(a, $event)' }
      }
    });
  });

  it('distinguishes missing and unsupported checked-comparison write-back shapes', () => {
    assert.deepEqual(
      resolveGroupValueBinding([
        detectItemValueBinding(getInput(`<input [checked]="selected === 'option1'" />`)),
        detectItemValueBinding(getInput(`<input [checked]="selected === 'option2'" />`))
      ]),
      { failure: 'no-binding' }
    );
    assert.deepEqual(
      resolveGroupValueBinding([
        detectItemValueBinding(
          getInput('<input [checked]="selected === option.id" (change)="select(option.id, true)" />')
        ),
        detectItemValueBinding(getInput('<input [checked]="selected === other.id" (change)="select(other.id)" />'))
      ]),
      { failure: 'unsupported-checked-handler' }
    );
  });

  it('rejects a checked handler that only contains the item identifier inside a string literal', () => {
    const first = detectItemValueBinding(
      getInput(`<input [checked]="selected === option" (change)="track('option')" />`)
    );
    const second = detectItemValueBinding(
      getInput(`<input [checked]="selected === otherOption" (change)="track('otherOption')" />`)
    );

    assert.deepEqual(resolveGroupValueBinding([first, second]), { failure: 'unsupported-checked-handler' });
  });

  it('preserves a secondary checked event as an item attribute', () => {
    const binding = detectItemValueBinding(
      getInput(`<input [checked]="selected === 'option1'" (change)="selected = 'option1'" (click)="track(option1)" />`)
    );

    assert.ok(binding);
    assert.equal(binding.kind, 'checkedComparison');
    assert.deepEqual(
      [...getConsumedValueBindingAttributeNames(binding)],
      [
        'type',
        'class',
        'name',
        'value',
        'formField',
        'formControl',
        'formControlName',
        'ngModel',
        'ngModelChange',
        'checked',
        'change'
      ]
    );
  });
});

describe('legacy value binding rendering', () => {
  it('renders group attributes and hoisted item attributes for every supported kind', () => {
    const expectations = [
      [{ kind: 'formField', modelExpression: 'form.choice' }, '[formField]="form.choice"', ['formField']],
      [{ kind: 'formControl', modelExpression: 'control' }, '[formControl]="control"', ['formControl']],
      [{ kind: 'formControlName', modelExpression: 'choice' }, 'formControlName="choice"', ['formControlName']],
      [
        { kind: 'formControlName', modelExpression: 'controlName', syntax: 'bound' },
        '[formControlName]="controlName"',
        ['formControlName']
      ],
      [{ kind: 'ngModel', modelExpression: 'selected' }, '[(ngModel)]="selected"', ['ngModel', 'ngModelChange']],
      [
        { kind: 'ngModel', modelExpression: 'selected', ngModelChangeExpression: 'select($event)' },
        '[ngModel]="selected" (ngModelChange)="select($event)"',
        ['ngModel', 'ngModelChange']
      ],
      [
        { kind: 'checkedComparison', modelExpression: 'selected', writeBack: { kind: 'assignment' } },
        '[(value)]="selected"',
        ['checked', 'change', 'click']
      ],
      [
        {
          kind: 'checkedComparison',
          modelExpression: 'selected',
          writeBack: { kind: 'generic', expression: 'select($event)' }
        },
        '[value]="selected" (valueChange)="select($event)"',
        ['checked', 'change', 'click']
      ]
    ] as const;

    for (const [binding, attributeText, itemAttributes] of expectations) {
      assert.equal(renderGroupValueBindingAttribute(binding), attributeText);
      assert.deepEqual(getHoistedItemAttributeNames(binding), itemAttributes);
    }
  });

  it('escapes a double-quoted string literal inside a rendered model expression so the resulting HTML attribute stays well-formed', () => {
    // `unparse` (used to compute `modelExpression`) renders string literals with double quotes,
    // matching upstream Angular's unparser. Embedding `status === "YES"` verbatim inside
    // `[formField]="${modelExpression}"` would prematurely close the double-quoted HTML attribute
    // and produce invalid markup (this is what happened, e.g., in a customer template whose
    // legacy binding compared against a string literal).
    const rendered = renderGroupValueBindingAttribute({ kind: 'formField', modelExpression: 'status === "YES"' });

    assert.equal(rendered, '[formField]="status === &quot;YES&quot;"');

    const parsed = parseTemplate(`<df-radio-group ${rendered}></df-radio-group>`, 'binding.html', {
      preserveWhitespaces: true
    });
    assert.equal(parsed.errors === null || parsed.errors === undefined || parsed.errors.length === 0, true);

    const element = parsed.nodes[0] as TmplAstElement;
    const input = element.inputs.find((candidate) => candidate.name === 'formField');
    assert.ok(input);
  });

  it('escapes embedded double quotes via escapeForDoubleQuotedAttribute', () => {
    assert.equal(escapeForDoubleQuotedAttribute('status === "YES"'), 'status === &quot;YES&quot;');
    assert.equal(escapeForDoubleQuotedAttribute('isReady && isEnabled'), 'isReady &amp;&amp; isEnabled');
    assert.equal(escapeForDoubleQuotedAttribute('no quotes here'), 'no quotes here');
  });

  it('renders inferred string-literal values as escaped static HTML attributes', () => {
    const binding = detectItemValueBinding(
      getInput(`<input [checked]="selected === 'A&quot;B'" (click)="selected = 'A&quot;B'" />`)
    );
    assert.ok(binding);
    const groupBinding = {
      kind: 'checkedComparison' as const,
      modelExpression: 'selected',
      writeBack: { kind: 'assignment' as const }
    };

    assert.equal(getItemValueExpression(null, binding, groupBinding)?.render, 'value="A&quot;B"');
  });
});
