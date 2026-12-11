import { describe, expect, test, vi } from 'vitest';
import { addAnchoredTabOrder } from './tabOrder';

describe('addAnchoredTabOrder', () => {
  function initTest(contentMarkup: string, isActive: () => boolean = () => true) {
    const before = document.body.appendChild(document.createElement('button'));
    const anchor = document.body.appendChild(document.createElement('button'));
    const after = document.body.appendChild(document.createElement('button'));
    const content = document.body.appendChild(document.createElement('div'));
    content.innerHTML = contentMarkup;
    const end = document.body.appendChild(document.createElement('button'));
    const focusLast = vi.fn(() => {
      const lastTabbable = Array.from(content.querySelectorAll<HTMLElement>('*'))
        .filter((element) => element.tabIndex >= 0)
        .at(-1);
      if (!lastTabbable) {
        return false;
      }
      lastTabbable.focus();
      return true;
    });
    const removeTabOrderEvent = addAnchoredTabOrder({
      isActive,
      anchor: () => anchor,
      content: () => content,
      focusLast
    });

    return {
      before,
      anchor,
      after,
      content,
      end,
      focusLast,
      removeTabOrderEvent,
      destroy() {
        removeTabOrderEvent();
        before.remove();
        anchor.remove();
        after.remove();
        content.remove();
        end.remove();
      }
    };
  }

  test('skips remote content while preserving its anchored Tab order', () => {
    const { after, content, end, focusLast, destroy } = initTest(
      '<button>Content</button><div tabindex="-1">Not tabbable</div>'
    );
    const contentButton = content.querySelector('button') as HTMLButtonElement;

    try {
      after.focus();
      const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
      after.dispatchEvent(tab);

      expect(tab.defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(end);

      end.focus();
      const shiftTab = new KeyboardEvent('keydown', {
        key: 'Tab',
        shiftKey: true,
        bubbles: true,
        cancelable: true
      });
      end.dispatchEvent(shiftTab);

      expect(shiftTab.defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(after);

      after.focus();
      const shiftTabFromAfter = new KeyboardEvent('keydown', {
        key: 'Tab',
        shiftKey: true,
        bubbles: true,
        cancelable: true
      });
      after.dispatchEvent(shiftTabFromAfter);

      expect(shiftTabFromAfter.defaultPrevented).toBe(true);
      expect(focusLast).toHaveBeenCalledOnce();
      expect(document.activeElement).toBe(contentButton);
    } finally {
      destroy();
    }
  });

  test('does not intercept Tab when content has no tabbable elements', () => {
    const { after, destroy } = initTest('<div tabindex="-1">Not tabbable</div>');

    try {
      after.focus();
      const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
      after.dispatchEvent(tab);

      expect(tab.defaultPrevented).toBe(false);
    } finally {
      destroy();
    }
  });

  test('does nothing when inactive', () => {
    const { after, focusLast, destroy } = initTest('<button>Content</button>', () => false);

    try {
      after.focus();
      const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
      after.dispatchEvent(tab);

      expect(tab.defaultPrevented).toBe(false);
      expect(focusLast).not.toHaveBeenCalled();
    } finally {
      destroy();
    }
  });

  test('removes the listener after cleanup', () => {
    const { after, removeTabOrderEvent, destroy } = initTest('<button>Content</button>');

    try {
      removeTabOrderEvent();
      after.focus();
      const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
      after.dispatchEvent(tab);

      expect(tab.defaultPrevented).toBe(false);
    } finally {
      destroy();
    }
  });
});
