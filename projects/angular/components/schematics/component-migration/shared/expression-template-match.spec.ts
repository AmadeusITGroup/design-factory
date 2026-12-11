import { parseTemplate, AST, ASTWithSource, TmplAstElement } from '@angular/compiler';
import assert from 'node:assert';
import { describe, it } from 'node:test';
import { matchExpressionTemplate } from './expression-template-match';

function getHandler(expression: string): AST | ASTWithSource {
  const escapedExpression = expression.replace(/"/g, '&quot;');
  const element = parseTemplate(`<button (click)="${escapedExpression}"></button>`, 'matcher.html')
    .nodes[0] as TmplAstElement;
  return element.outputs[0].handler;
}

function match(expressions: string[], holeValues: string[]) {
  return matchExpressionTemplate(expressions.map(getHandler), holeValues);
}

describe('matchExpressionTemplate', () => {
  it('matches a single-argument call template and substitutes $event', () => {
    assert.deepEqual(match(['select(a)', 'select(b)'], ['a', 'b']), {
      renderedWithEvent: 'select($event)'
    });
  });

  it('matches a multi-argument call with a constant leading argument', () => {
    assert.deepEqual(match([`select("a", optionA)`, `select("a", optionB)`], ['optionA', 'optionB']), {
      renderedWithEvent: `select("a", $event)`
    });
  });

  it('matches a plain assignment', () => {
    assert.deepEqual(match(['selected = "a"', 'selected = "b"'], ['"a"', '"b"']), {
      renderedWithEvent: 'selected = $event'
    });
  });

  it('matches member chains and ternary expressions', () => {
    assert.deepEqual(match(['form.select(a)', 'form.select(b)'], ['a', 'b']), {
      renderedWithEvent: 'form.select($event)'
    });
    assert.deepEqual(match(['flag ? select(a) : noop()', 'flag ? select(b) : noop()'], ['a', 'b']), {
      renderedWithEvent: 'flag ? select($event) : noop()'
    });
  });

  it('preserves a safe nested transformation of the item expression', () => {
    assert.deepEqual(match(['track(a.toUpperCase())', 'track(b.toUpperCase())'], ['a', 'b']), {
      renderedWithEvent: 'track($event.toUpperCase())'
    });
  });

  it('does not match an identifier inside a string literal', () => {
    assert.equal(match([`track("option")`, `track("otherOption")`], ['option', 'otherOption']), null);
  });

  it('returns null when the value is missing from an expression', () => {
    assert.equal(match(['select(a)', 'noop()'], ['a', 'b']), null);
  });

  it('returns null when the value appears more than once', () => {
    assert.equal(match(['select(a, a)', 'select(b, b)'], ['a', 'b']), null);
  });

  it('returns null when the value would split an identifier', () => {
    assert.equal(match(['select(idA)', 'select(idB)'], ['a', 'b']), null);
  });

  it('returns null when the surrounding template differs between items', () => {
    assert.equal(match(['select(a)', 'selectOther(b)'], ['a', 'b']), null);
  });

  it('returns null for empty or mismatched-length inputs', () => {
    assert.equal(matchExpressionTemplate([], []), null);
    assert.equal(match(['select(a)'], ['a', 'b']), null);
  });
});
