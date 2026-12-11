import { hasOverflow } from './html-element-helper';
import { describe, expect, it } from 'vitest';

describe('HtmlElementHelper', () => {
  describe('hasOverflow', () => {
    const element = {
      ...document.createElement('span'),
      offsetHeight: 10,
      scrollHeight: 10,
      offsetWidth: 10,
      scrollWidth: 10
    };

    it('Should return false when the element is not overflowing', () => {
      expect(hasOverflow(element)).toBe(false);
    });

    it('Should return true when the element is overflowing vertically', () => {
      const elementOverflowingVertically = {
        ...element,
        offsetHeight: 10,
        scrollHeight: 11
      };

      expect(hasOverflow(elementOverflowingVertically)).toBe(true);
    });

    it('Should return true when the element is overflowing horizontally', () => {
      const elementOverflowingHorizontally = {
        ...element,
        offsetWidth: 10,
        scrollWidth: 11
      };

      expect(hasOverflow(elementOverflowingHorizontally)).toBe(true);
    });

    it('Should return true when the element is overflowing both horizontally and vertically', () => {
      const elementOverflowing = {
        ...element,
        offsetHeight: 10,
        scrollHeight: 11,
        offsetWidth: 10,
        scrollWidth: 11
      };

      expect(hasOverflow(elementOverflowing)).toBe(true);
    });
  });
});
