import { ElementRef, Renderer2 } from '@angular/core';
import { DfInsertIconDirective } from './insert-icon.directive';
import { describe, expect, it, beforeEach, vi } from 'vitest';

export const InsertIconDirectiveTestCases: { [type: string]: string } = {
  null: 'fa-info-circle',
  info: 'fa-info-circle',
  primary: 'fa-info-circle',
  dark: 'fa-info-circle',
  success: 'fa-check-circle',
  warning: 'fa-exclamation-triangle',
  danger: 'fa-minus-circle',
  'not-found': 'fa-info-circle'
};

class CssClasses {
  constructor(private readonly clazz: string[]) {}

  contains = (clazz: string) => this.clazz.includes(clazz);
}

describe('InsertIconDirective should', () => {
  const testCases = InsertIconDirectiveTestCases;
  const elementRef = {
    nativeElement: {
      classList: new CssClasses(['']),
      firstChild: {}
    }
  } as ElementRef;
  const htmlElement = {} as HTMLElement;
  let renderer2: Renderer2;
  let subject: DfInsertIconDirective;

  beforeEach(() => {
    renderer2 = {
      createElement: () => {
        return htmlElement;
      },
      addClass: vi.fn(),
      setAttribute: vi.fn(),
      insertBefore: vi.fn()
    } as any as Renderer2;
    subject = new DfInsertIconDirective(elementRef, renderer2);
  });

  it('create the element', () => {
    vi.spyOn(renderer2, 'createElement');
    subject.ngAfterViewInit();
    expect(renderer2.createElement).toHaveBeenCalledTimes(1);
    expect(renderer2.createElement).toHaveBeenCalledWith('span');
  });

  it('insert the alert icon after the element', () => {
    subject.ngAfterViewInit();
    expect(renderer2.addClass).toHaveBeenCalledTimes(3);
    expect(renderer2.addClass).toHaveBeenCalledWith(htmlElement, 'df-insert-icon');
    expect(renderer2.setAttribute).toHaveBeenCalledTimes(1);
    expect(renderer2.setAttribute).toHaveBeenCalledWith(htmlElement, 'aria-hidden', 'true');
    expect(renderer2.insertBefore).toHaveBeenCalledTimes(1);
    expect(renderer2.insertBefore).toHaveBeenCalledWith(
      elementRef.nativeElement,
      htmlElement,
      elementRef.nativeElement.firstChild
    );
  });

  it.each(Object.keys(testCases).map((testCase) => [testCases[testCase], testCase]))(
    'getIconClassFromClasses should return %s for %s',
    (caseClass, testCase) => {
      const result = subject.getIconClassFromClasses(
        new CssClasses(['alert', 'alert-' + testCase]) as unknown as DOMTokenList
      );
      expect(result).toBe(caseClass);
    }
  );
});
