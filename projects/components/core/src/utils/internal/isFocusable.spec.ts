import { beforeEach, describe, expect, test } from 'vitest';
import {
  findNextElement,
  findNextElementSkippingSubtree,
  findNextTabbableElementOutside,
  findNextTabbableElement,
  findPreviousElement,
  findPreviousTabbableElement,
  findPreviousTabbableElementOutside,
  getTabbableElements,
  isFocusable,
  isTabbable
} from './isFocusable';

describe(`isFocusable`, () => {
  let parentElement: HTMLElement;
  beforeEach(() => {
    parentElement = document.body.appendChild(document.createElement('div'));
    return () => {
      parentElement.parentElement?.removeChild(parentElement);
    };
  });

  const checkFocusable = (element: HTMLElement) => {
    element.focus();
    return document.activeElement === element;
  };

  const testCase = (expectedResult: boolean, markup: string, querySelector?: string) => {
    const testName = querySelector ? `${querySelector} in ${markup}` : markup;
    test(testName, () => {
      parentElement.innerHTML = markup;
      const element: HTMLElement = querySelector
        ? parentElement.querySelector(querySelector)!
        : (parentElement.firstElementChild as HTMLElement);
      const isFocusableResult = isFocusable(element);
      expect(checkFocusable(element)).toBe(expectedResult);
      expect(isFocusableResult).toBe(expectedResult);
    });
  };

  describe('input', () => {
    testCase(true, '<input>');
    testCase(true, '<input type="text">');
    testCase(true, '<input type="number">');
    testCase(true, '<input type="radio">');
    testCase(true, '<input type="checkbox">');
    testCase(true, '<input type="password">');
    testCase(true, '<div><input></div>', 'input');
    testCase(false, '<input type="hidden">');
    testCase(false, '<input disabled>');
    testCase(false, '<input disabled type="text">');
    testCase(false, '<input disabled type="number">');
    testCase(false, '<input disabled type="radio">');
    testCase(false, '<input disabled type="checkbox">');
    testCase(false, '<input disabled type="password">');
    testCase(false, '<input inert>');
    testCase(false, '<input hidden>');
    testCase(false, '<fieldset disabled><input></fieldset>', 'input');
    testCase(false, '<fieldset disabled><fieldset><input></fieldset></fieldset>', 'input');
    testCase(false, '<div inert><input></div>', 'input');
    testCase(false, '<div hidden><input></div>', 'input');
    testCase(false, '<div style="display:none"><input></div>', 'input');
    testCase(false, '<div style="visibility:hidden"><input></div>', 'input');
  });

  describe('select', () => {
    testCase(true, '<select><option>click here</option></select>');
    testCase(true, '<div><select><option>click here</option></select></div>', 'select');
    testCase(false, '<select disabled><option>click here</option></select>');
    testCase(false, '<select inert><option>click here</option></select>');
    testCase(false, '<select hidden><option>click here</option></select>');
    testCase(false, '<fieldset disabled><select><option>click here</option></select></fieldset>', 'select');
    testCase(false, '<div inert><select><option>click here</option></select></div>', 'select');
    testCase(false, '<div hidden><select><option>click here</option></select></div>', 'select');
    testCase(false, '<div style="display:none"><select><option>click here</option></select></div>', 'select');
    testCase(false, '<div style="visibility:hidden"><select><option>click here</option></select></div>', 'select');
  });

  describe('textarea', () => {
    testCase(true, '<textarea>content</textarea>');
    testCase(true, '<div><textarea>content</textarea></div>', 'textarea');
    testCase(false, '<textarea disabled>content</textarea>');
    testCase(false, '<textarea inert>content</textarea>');
    testCase(false, '<textarea hidden>content</textarea>');
    testCase(false, '<fieldset disabled><textarea>content</textarea></fieldset>', 'textarea');
    testCase(false, '<div inert><textarea>content</textarea></div>', 'textarea');
    testCase(false, '<div hidden><textarea>content</textarea></div>', 'textarea');
    testCase(false, '<div style="display:none"><textarea>content</textarea></div>', 'textarea');
    testCase(false, '<div style="visibility:hidden"><textarea>content</textarea></div>', 'textarea');
  });

  describe('button', () => {
    testCase(true, '<button>click here</button>');
    testCase(true, '<div><button>click here</button></div>', 'button');
    testCase(false, '<button disabled>click here</button>');
    testCase(false, '<button inert>click here</button>');
    testCase(false, '<button hidden>click here</button>');
    testCase(false, '<fieldset disabled><button>click here</button></fieldset>', 'button');
    testCase(false, '<div inert><button>click here</button></div>', 'button');
    testCase(false, '<div hidden><button>click here</button></div>', 'button');
    testCase(false, '<div style="display:none"><button>click here</button></div>', 'button');
    testCase(false, '<div style="visibility:hidden"><button>click here</button></div>', 'button');
  });

  describe('anchor', () => {
    testCase(true, '<a href="https://github.com/AmadeusITGroup/AgnosUI">click here</a>');
    testCase(true, '<a href="https://github.com/AmadeusITGroup/AgnosUI" disabled>click here</a>'); // disabled has no effect on anchors
    testCase(true, '<a tabindex="0">click here</a>');
    testCase(true, '<a tabindex="-1">click here</a>');
    testCase(true, '<a tabindex="1">click here</a>');
    testCase(false, '<a inert href="https://github.com/AmadeusITGroup/AgnosUI">click here</a>');
    testCase(false, '<a hidden href="https://github.com/AmadeusITGroup/AgnosUI">click here</a>');
    testCase(false, '<div inert><a href="https://github.com/AmadeusITGroup/AgnosUI">click here</a></div>', 'a');
    testCase(false, '<div hidden><a href="https://github.com/AmadeusITGroup/AgnosUI">click here</a></div>', 'a');
    testCase(
      false,
      '<div style="display:none"><a href="https://github.com/AmadeusITGroup/AgnosUI">click here</a></div>',
      'a'
    );
    testCase(
      false,
      '<div style="visibility:hidden"><a href="https://github.com/AmadeusITGroup/AgnosUI">click here</a></div>',
      'a'
    );
  });

  describe('div', () => {
    testCase(true, '<div contenteditable></div>');
    testCase(true, '<div contenteditable="true"></div>');
    testCase(true, '<div contenteditable="true" disabled></div>');
    testCase(true, '<div tabindex="0"></div>');
    testCase(true, '<div tabindex="-1"></div>');
    testCase(true, '<div tabindex="1"></div>');
    testCase(true, '<div disabled tabindex="0"></div>');
    testCase(false, '<div></div>');
    testCase(false, '<div contenteditable="false"></div>');
    testCase(false, '<div hidden><div contenteditable></div></div>', 'div>div');
    testCase(false, '<div hidden><div tabindex="0"></div></div>', 'div>div');
    testCase(false, '<div inert><div contenteditable></div></div>', 'div>div');
    testCase(false, '<div inert><div tabindex="0"></div></div>', 'div>div');
    testCase(false, '<div style="display:none"><div contenteditable></div></div>', 'div>div');
    testCase(false, '<div style="display:none"><div tabindex="0"></div></div>', 'div>div');
    testCase(false, '<div style="visibility:hidden"><div contenteditable></div></div>', 'div>div');
    testCase(false, '<div style="visibility:hidden"><div tabindex="0"></div></div>', 'div>div');
  });

  describe('isTabbable', () => {
    test.each([
      { markup: '<button></button>', expected: true },
      { markup: '<a href="/"></a>', expected: true },
      { markup: '<div tabindex="0"></div>', expected: true },
      { markup: '<div contenteditable></div>', expected: true },
      { markup: '<div contenteditable tabindex="0"></div>', expected: true },
      { markup: '<input>', expected: true },
      { markup: '<button tabindex="-1"></button>', expected: false },
      { markup: '<a href="/" tabindex="-1"></a>', expected: false },
      { markup: '<div tabindex="-1"></div>', expected: false },
      { markup: '<div contenteditable tabindex="-1"></div>', expected: false },
      { markup: '<div></div>', expected: false },
      { markup: '<button disabled></button>', expected: false }
    ])('$markup is tabbable: $expected', ({ markup, expected }) => {
      parentElement.innerHTML = markup;
      expect(isTabbable(parentElement.firstElementChild as HTMLElement)).toBe(expected);
    });

    test('an editable descendant is focusable but not tabbable', () => {
      parentElement.innerHTML = '<div contenteditable><span></span></div>';
      const span = parentElement.querySelector('span') as HTMLElement;

      expect(isFocusable(span)).toBe(true);
      expect(isTabbable(span)).toBe(false);
    });

    test('isFocusable still includes tabindex="-1" elements', () => {
      parentElement.innerHTML = '<div tabindex="-1"></div>';
      expect(isFocusable(parentElement.firstElementChild as HTMLElement)).toBe(true);
    });
  });

  describe('findNextElement', () => {
    test('descends into first child', () => {
      parentElement.innerHTML = '<div id="parent"><div id="child"></div></div>';
      const parent = parentElement.querySelector('#parent') as HTMLElement;
      const child = parentElement.querySelector('#child') as HTMLElement;
      expect(findNextElement(parent)).toBe(child);
    });

    test('moves to next sibling when no children', () => {
      parentElement.innerHTML = '<div id="first"></div><div id="second"></div>';
      const first = parentElement.querySelector('#first') as HTMLElement;
      const second = parentElement.querySelector('#second') as HTMLElement;
      expect(findNextElement(first)).toBe(second);
    });

    test('climbs to parent next sibling when no next sibling', () => {
      parentElement.innerHTML = '<div id="parent1"><div id="child"></div></div><div id="parent2"></div>';
      const child = parentElement.querySelector('#child') as HTMLElement;
      const parent2 = parentElement.querySelector('#parent2') as HTMLElement;
      expect(findNextElement(child)).toBe(parent2);
    });

    test('returns null at end of document', () => {
      parentElement.innerHTML = '<div id="last"></div>';
      const last = parentElement.querySelector('#last') as HTMLElement;
      expect(findNextElement(last)).toBe(null);
    });

    test('depth-first pre-order traversal', () => {
      parentElement.innerHTML = `
        <div id="a">
          <div id="b">
            <div id="c"></div>
          </div>
          <div id="d"></div>
        </div>
        <div id="e"></div>
      `;
      const a = parentElement.querySelector('#a') as HTMLElement;
      const b = parentElement.querySelector('#b') as HTMLElement;
      const c = parentElement.querySelector('#c') as HTMLElement;
      const d = parentElement.querySelector('#d') as HTMLElement;
      const e = parentElement.querySelector('#e') as HTMLElement;

      expect(findNextElement(a)).toBe(b);
      expect(findNextElement(b)).toBe(c);
      expect(findNextElement(c)).toBe(d);
      expect(findNextElement(d)).toBe(e);
      expect(findNextElement(e)).toBe(null);
    });
  });

  describe('findNextElementSkippingSubtree', () => {
    test('returns next sibling when present', () => {
      parentElement.innerHTML = '<div id="start"><div id="child"></div></div><div id="target"></div>';
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findNextElementSkippingSubtree(start)).toBe(target);
    });

    test('climbs to an ancestor sibling when element is a last child', () => {
      parentElement.innerHTML = `
        <div id="parent">
          <div id="start"><div id="child"></div></div>
        </div>
        <div id="target"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findNextElementSkippingSubtree(start)).toBe(target);
    });

    test('returns null at end of document', () => {
      const start = document.documentElement;
      expect(findNextElementSkippingSubtree(start)).toBe(null);
    });
  });

  describe('findPreviousElement', () => {
    test('returns deepest last descendant of previous sibling', () => {
      parentElement.innerHTML = `
        <div id="first">
          <div id="nested">
            <div id="deepest"></div>
          </div>
        </div>
        <div id="second"></div>
      `;
      const second = parentElement.querySelector('#second') as HTMLElement;
      const deepest = parentElement.querySelector('#deepest') as HTMLElement;
      expect(findPreviousElement(second)).toBe(deepest);
    });

    test('returns parent when no previous sibling', () => {
      parentElement.innerHTML = '<div id="parent"><div id="child"></div></div>';
      const child = parentElement.querySelector('#child') as HTMLElement;
      const parent = parentElement.querySelector('#parent') as HTMLElement;
      expect(findPreviousElement(child)).toBe(parent);
    });

    test('returns previous sibling when it has no children', () => {
      parentElement.innerHTML = '<div id="first"></div><div id="second"></div>';
      const second = parentElement.querySelector('#second') as HTMLElement;
      const first = parentElement.querySelector('#first') as HTMLElement;
      expect(findPreviousElement(second)).toBe(first);
    });

    test('reverse depth-first traversal', () => {
      parentElement.innerHTML = `
        <div id="a">
          <div id="b">
            <div id="c"></div>
          </div>
          <div id="d"></div>
        </div>
        <div id="e"></div>
      `;
      const a = parentElement.querySelector('#a') as HTMLElement;
      const b = parentElement.querySelector('#b') as HTMLElement;
      const c = parentElement.querySelector('#c') as HTMLElement;
      const d = parentElement.querySelector('#d') as HTMLElement;
      const e = parentElement.querySelector('#e') as HTMLElement;

      expect(findPreviousElement(e)).toBe(d);
      expect(findPreviousElement(d)).toBe(c);
      expect(findPreviousElement(c)).toBe(b);
      expect(findPreviousElement(b)).toBe(a);
    });
  });

  describe('findNextTabbableElement', () => {
    test('finds next focusable element', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <div id="skip"></div>
        <button id="target">Click</button>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findNextTabbableElement(start)).toBe(target);
    });

    test('skips disabled buttons', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <button disabled>Disabled</button>
        <input id="target" type="text">
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findNextTabbableElement(start)).toBe(target);
    });

    test('skips hidden elements', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <button hidden>Hidden</button>
        <a id="target" href="/">Link</a>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findNextTabbableElement(start)).toBe(target);
    });

    test('returns null when no focusable element follows', () => {
      parentElement.innerHTML = '<div id="start"></div><div id="end"></div>';
      const start = parentElement.querySelector('#start') as HTMLElement;
      expect(findNextTabbableElement(start)).toBe(null);
    });

    test('finds nested focusable elements', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <div>
          <div>
            <input id="target" type="text">
          </div>
        </div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findNextTabbableElement(start)).toBe(target);
    });

    test('skips elements with tabindex="-1"', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <div tabindex="-1"></div>
        <button tabindex="-1"></button>
        <button id="target">Target</button>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findNextTabbableElement(start)).toBe(target);
    });
  });

  describe('getTabbableElements', () => {
    test('returns focusable descendants in document order', () => {
      parentElement.innerHTML = `
        <button id="first">First</button>
        <div tabindex="-1"></div>
        <button tabindex="-1">Not tabbable</button>
        <button disabled>Disabled</button>
        <div><a id="second" href="/">Second</a></div>
      `;

      expect(getTabbableElements(parentElement)).toEqual([
        parentElement.querySelector('#first'),
        parentElement.querySelector('#second')
      ]);
    });
  });

  describe('findNextTabbableElementOutside', () => {
    test('skips a nested container that is not a sibling of the starting element', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <div id="wrapper">
          <div id="container"><button id="inside">Inside</button></div>
        </div>
        <button id="target">Target</button>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findNextTabbableElementOutside(start, container)).toBe(target);
    });

    test('skips a focusable container and its children', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <div id="container" tabindex="0"><button id="inside">Inside</button></div>
        <button id="target">Target</button>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findNextTabbableElementOutside(start, container)).toBe(target);
    });

    test('finds the first focusable element outside when starting inside the container', () => {
      parentElement.innerHTML = `
        <button id="before">Before</button>
        <div id="container">
          <button id="start">Start</button>
          <button id="inside">Inside</button>
        </div>
        <button id="target">Target</button>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findNextTabbableElementOutside(start, container)).toBe(target);
    });

    test('returns null when the only focusable elements in that direction are inside the container', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <div id="container"><button id="inside">Inside</button></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;

      expect(findNextTabbableElementOutside(start, container)).toBe(null);
    });

    test('skips elements with tabindex="-1" and the container', () => {
      parentElement.innerHTML = `
        <div id="start"></div>
        <div tabindex="-1"></div>
        <button tabindex="-1"></button>
        <div id="container"><button>Inside</button></div>
        <button id="target">Target</button>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findNextTabbableElementOutside(start, container)).toBe(target);
    });
  });

  describe('findPreviousTabbableElement', () => {
    test('finds previous focusable element', () => {
      parentElement.innerHTML = `
        <button id="target">Click</button>
        <div id="skip"></div>
        <div id="start"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findPreviousTabbableElement(start)).toBe(target);
    });

    test('skips disabled buttons', () => {
      parentElement.innerHTML = `
        <input id="target" type="text">
        <button disabled>Disabled</button>
        <div id="start"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findPreviousTabbableElement(start)).toBe(target);
    });

    test('returns null when no focusable element precedes', () => {
      parentElement.innerHTML = '<div id="start"></div><div id="end"></div>';
      const end = parentElement.querySelector('#end') as HTMLElement;
      expect(findPreviousTabbableElement(end)).toBe(null);
    });

    test('finds deeply nested focusable elements', () => {
      parentElement.innerHTML = `
        <div>
          <div>
            <a id="target" href="/">Link</a>
          </div>
        </div>
        <div id="start"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;
      expect(findPreviousTabbableElement(start)).toBe(target);
    });

    test('skips elements with tabindex="-1"', () => {
      parentElement.innerHTML = `
        <button id="target">Target</button>
        <div tabindex="-1"></div>
        <button tabindex="-1"></button>
        <div id="start"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findPreviousTabbableElement(start)).toBe(target);
    });
  });

  describe('findPreviousTabbableElementOutside', () => {
    test('skips a nested container that is not a sibling of the starting element', () => {
      parentElement.innerHTML = `
        <button id="target">Target</button>
        <div id="wrapper">
          <div id="container"><button id="inside">Inside</button></div>
        </div>
        <div id="start"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findPreviousTabbableElementOutside(start, container)).toBe(target);
    });

    test('skips a focusable container and its children', () => {
      parentElement.innerHTML = `
        <button id="target">Target</button>
        <div id="container" tabindex="0"><button id="inside">Inside</button></div>
        <div id="start"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findPreviousTabbableElementOutside(start, container)).toBe(target);
    });

    test('finds the first focusable element outside when starting inside the container', () => {
      parentElement.innerHTML = `
        <button id="target">Target</button>
        <div id="container">
          <button id="inside">Inside</button>
          <button id="start">Start</button>
        </div>
        <button id="after">After</button>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findPreviousTabbableElementOutside(start, container)).toBe(target);
    });

    test('returns null when the only focusable elements in that direction are inside the container', () => {
      parentElement.innerHTML = `
        <div id="container"><button id="inside">Inside</button></div>
        <div id="start"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;

      expect(findPreviousTabbableElementOutside(start, container)).toBe(null);
    });

    test('skips elements with tabindex="-1" and the container', () => {
      parentElement.innerHTML = `
        <button id="target">Target</button>
        <div tabindex="-1"></div>
        <button tabindex="-1"></button>
        <div id="container"><button>Inside</button></div>
        <div id="start"></div>
      `;
      const start = parentElement.querySelector('#start') as HTMLElement;
      const container = parentElement.querySelector('#container') as HTMLElement;
      const target = parentElement.querySelector('#target') as HTMLElement;

      expect(findPreviousTabbableElementOutside(start, container)).toBe(target);
    });
  });
});
