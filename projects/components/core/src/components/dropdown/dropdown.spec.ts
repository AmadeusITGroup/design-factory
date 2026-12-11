import { describe, expect, test, vi } from 'vitest';
import { getAttributes } from '../components.spec-utils';
import { createDropdown, type DropdownProps } from './dropdown';
import { type PropsConfig } from '@design-factory/core/types';

describe(`Dropdown`, () => {
  function initTest(dropdownProps?: PropsConfig<DropdownProps>) {
    const dropdown = createDropdown(dropdownProps);
    const hostEl = document.createElement('df-dropdown');
    const dropdownDirectiveInstance = dropdown.directives.dropdownDirective(hostEl);
    const menuEl = document.createElement('div');
    const menuDirectiveInstance = dropdown.directives.menuDirective(menuEl);
    const anchorEl = document.createElement('button');
    const anchorDirectiveInstance = dropdown.directives.anchorDirective(anchorEl);

    return {
      dropdown,
      hostEl,
      menuEl,
      anchorEl,
      destroy() {
        dropdownDirectiveInstance?.destroy?.();
        menuDirectiveInstance?.destroy?.();
        anchorDirectiveInstance?.destroy?.();
      }
    };
  }

  test(`should create dropdown with a default state`, () => {
    const dropdown = createDropdown();
    expect(dropdown.state$()).toEqual({
      opened: false,
      size: 'md'
    });
  });

  test(`should accept a space-separated list of placements`, () => {
    const dropdown = createDropdown({
      props: {
        placement: ['bottom-start', 'top-start', 'top-end']
      }
    });

    expect(dropdown.state$()).toEqual({
      opened: false,
      size: 'md'
    });
  });

  test(`directives`, () => {
    const { dropdown, hostEl, menuEl, anchorEl, destroy } = initTest();
    const hostAttributes = getAttributes(hostEl);
    const hostId = hostAttributes['id'];
    expect(hostId).toBeTruthy();
    expect(hostAttributes['aria-live']).toBe('polite');
    // Hidden from the accessibility tree while closed.
    expect(hostAttributes['aria-hidden']).toBe('true');

    const menuAttributes = getAttributes(menuEl);
    expect(menuAttributes['id']).toBeUndefined();
    expect(menuAttributes['aria-live']).toBeUndefined();

    expect(getAttributes(anchorEl)).toStrictEqual({
      'aria-expanded': 'false'
    });
    dropdown.api.toggle();
    expect(getAttributes(hostEl)['aria-hidden']).toBeUndefined();
    expect(getAttributes(anchorEl)).toStrictEqual({
      'aria-controls': hostId,
      'aria-expanded': 'true'
    });

    destroy();
  });

  test(`should reflect the role prop on the popup role and anchor aria-haspopup`, () => {
    const { dropdown, menuEl, anchorEl, destroy } = initTest({ props: { role: 'listbox' } });
    expect(getAttributes(menuEl)['role']).toBe('listbox');
    expect(getAttributes(anchorEl)['aria-haspopup']).toBe('listbox');

    dropdown.patch({ role: 'menu' });
    expect(getAttributes(menuEl)['role']).toBe('menu');
    expect(getAttributes(anchorEl)['aria-haspopup']).toBe('menu');

    dropdown.patch({ role: null });
    expect(getAttributes(menuEl)['role']).toBeUndefined();
    expect(getAttributes(anchorEl)['aria-haspopup']).toBeUndefined();

    destroy();
  });

  test(`should call onOpenedChange only when open state changes`, () => {
    const onOpenedChange = vi.fn();
    const { dropdown, destroy } = initTest({
      props: {
        onOpenedChange
      }
    });

    expect(onOpenedChange).not.toHaveBeenCalled();

    dropdown.api.open();
    dropdown.api.open();
    dropdown.api.toggle(true);

    expect(onOpenedChange).toHaveBeenCalledTimes(1);
    expect(onOpenedChange).toHaveBeenNthCalledWith(1, true);

    dropdown.api.close();
    dropdown.api.close();
    dropdown.api.toggle(false);

    expect(onOpenedChange).toHaveBeenCalledTimes(2);
    expect(onOpenedChange).toHaveBeenNthCalledWith(2, false);

    destroy();
  });

  test(`should toggle open state when anchor is clicked`, () => {
    const { dropdown, anchorEl, destroy } = initTest();

    expect(dropdown.state$().opened).toBe(false);

    anchorEl.click();
    expect(dropdown.state$().opened).toBe(true);

    anchorEl.click();
    expect(dropdown.state$().opened).toBe(false);

    destroy();
  });

  test(`should apply an absolute position strategy on the menu by default`, () => {
    const { menuEl, destroy } = initTest();
    expect(menuEl.style.position).toBe('absolute');
    destroy();
  });

  test(`should auto-generate an id when none is provided`, () => {
    const { hostEl, anchorEl, destroy } = initTest();

    anchorEl.click();
    const hostId = getAttributes(hostEl)['id'];
    expect(hostId).toBeTruthy();
    expect(getAttributes(anchorEl)['aria-controls']).toBe(hostId);

    destroy();
  });

  describe(`Document dismissal`, () => {
    test(`closes on an outside click when focus is outside the dropdown`, () => {
      const { dropdown, destroy } = initTest();
      dropdown.api.open();

      document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(dropdown.state$().opened).toBe(false);

      destroy();
    });

    test(`closes on Escape when focus is outside the dropdown`, () => {
      const { dropdown, anchorEl, destroy } = initTest();
      document.body.appendChild(anchorEl);
      dropdown.api.open();

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      expect(dropdown.state$().opened).toBe(false);
      expect(document.activeElement).toBe(anchorEl);

      anchorEl.remove();
      destroy();
    });

    test('a programmatically opened dropdown closes before an outside focused input handles Escape', () => {
      const { dropdown, menuEl, destroy } = initTest();
      const input = document.body.appendChild(document.createElement('input'));
      const inputHandler = vi.fn((event: KeyboardEvent) => {
        event.preventDefault();
        event.stopPropagation();
      });
      input.addEventListener('keydown', inputHandler);

      try {
        input.focus();
        dropdown.api.open();

        const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
        input.dispatchEvent(event);

        expect(dropdown.state$().opened).toBe(false);
        expect(inputHandler).not.toHaveBeenCalled();
        expect(event.defaultPrevented).toBe(true);
      } finally {
        input.remove();
        menuEl.remove();
        destroy();
      }
    });
  });

  describe(`Closing on item selection`, () => {
    function initClickTest(itemMarkup: string) {
      const dropdown = createDropdown();
      const menuEl = document.createElement('div');
      menuEl.innerHTML = itemMarkup;
      const menuDirectiveInstance = dropdown.directives.menuDirective(menuEl);
      dropdown.api.open();

      return {
        dropdown,
        menuEl,
        destroy() {
          menuDirectiveInstance?.destroy?.();
        }
      };
    }

    test(`closes the menu when an enabled item is clicked`, () => {
      const { dropdown, menuEl, destroy } = initClickTest(`<button class="df-dropdown-item">Item</button>`);
      expect(dropdown.state$().opened).toBe(true);

      menuEl.querySelector<HTMLElement>('.df-dropdown-item')!.click();
      expect(dropdown.state$().opened).toBe(false);

      destroy();
    });

    test(`keeps the menu open when a disabled item is clicked`, () => {
      const { dropdown, menuEl, destroy } = initClickTest(
        `<button class="df-dropdown-item" disabled>Disabled button</button>` +
          `<a class="df-dropdown-item" aria-disabled="true">Disabled link</a>`
      );

      menuEl.querySelector<HTMLElement>('button.df-dropdown-item')!.click();
      expect(dropdown.state$().opened).toBe(true);

      menuEl.querySelector<HTMLElement>('a.df-dropdown-item')!.click();
      expect(dropdown.state$().opened).toBe(true);

      destroy();
    });

    test(`keeps the menu open when a non-item element is clicked`, () => {
      const { dropdown, menuEl, destroy } = initClickTest(`<span class="not-an-item">Header</span>`);

      menuEl.querySelector<HTMLElement>('.not-an-item')!.click();
      expect(dropdown.state$().opened).toBe(true);

      destroy();
    });

    test(`keeps the menu open when a non-item region is clicked inside a menu nested in an enclosing item`, () => {
      // The menu is nested inside an enclosing dropdown's item. Clicking a non-item region of the inner menu
      // would match the enclosing item via `closest`; the `contains` guard scopes the match to this menu.
      const { dropdown, menuEl, destroy } = initClickTest(`<span class="not-an-item">Header</span>`);
      const enclosingItem = document.createElement('button');
      enclosingItem.className = 'df-dropdown-item';
      enclosingItem.appendChild(menuEl);

      menuEl.querySelector<HTMLElement>('.not-an-item')!.click();
      expect(dropdown.state$().opened).toBe(true);

      destroy();
    });
  });

  describe.each([
    { container: 'inline' as const, placement: 'bottom-start' as const },
    { container: 'inline' as const, placement: 'top-start' as const },
    { container: 'body' as const, placement: 'bottom-start' as const },
    { container: 'body' as const, placement: 'top-start' as const }
  ])(`Tab order: $container / $placement`, ({ container, placement }) => {
    function initTabTest({
      menuBeforeAnchor = false,
      focusBeforeOpen = 'item',
      withTabStopsAfterAnchor = false
    }: {
      menuBeforeAnchor?: boolean;
      focusBeforeOpen?: 'item' | 'after' | 'before' | 'anchor';
      withTabStopsAfterAnchor?: boolean;
    } = {}) {
      const root = document.body.appendChild(document.createElement('div'));
      const beforeEl = root.appendChild(document.createElement('button'));
      const dropdownContainer = document.createElement('div');
      const anchorEl = dropdownContainer.appendChild(document.createElement('button'));
      const menuEl = document.createElement('div');
      menuEl.innerHTML = `
        <button class="df-dropdown-item">First item</button>
        <button class="df-dropdown-item">Last enabled item</button>
        <button class="df-dropdown-item" disabled>Disabled item</button>
      `;
      if (container === 'inline' && menuBeforeAnchor) {
        root.appendChild(menuEl);
      }
      root.appendChild(dropdownContainer);
      if (container === 'inline' && !menuBeforeAnchor) {
        dropdownContainer.appendChild(menuEl);
      }
      const afterEl = root.appendChild(document.createElement('button'));
      let afterToggleButton: HTMLButtonElement | undefined;
      if (withTabStopsAfterAnchor) {
        const negativeTabStop = document.createElement('div');
        negativeTabStop.tabIndex = -1;
        root.insertBefore(negativeTabStop, afterEl);
        afterToggleButton = document.createElement('button');
        root.insertBefore(afterToggleButton, afterEl);
      }
      if (container === 'body') {
        document.body.appendChild(menuEl);
      }

      const dropdown = createDropdown({
        props: {
          container: container === 'body' ? 'body' : null,
          placement: [placement]
        }
      });
      const menuDirectiveInstance = dropdown.directives.menuDirective(menuEl);
      const anchorDirectiveInstance = dropdown.directives.anchorDirective(anchorEl);
      const item = menuEl.querySelector<HTMLElement>('.df-dropdown-item:not(:disabled)')!;
      const lastEnabledItem = menuEl.querySelectorAll<HTMLElement>('.df-dropdown-item:not(:disabled)')[1];
      const focusBeforeOpenElement = {
        item,
        after: afterEl,
        before: beforeEl,
        anchor: anchorEl
      }[focusBeforeOpen];
      focusBeforeOpenElement.focus();
      dropdown.api.open();

      if (focusBeforeOpen === 'item') {
        item.focus();
      }

      let menuDestroyed = false;
      const destroyMenu = () => {
        if (!menuDestroyed) {
          menuDirectiveInstance?.destroy?.();
          menuDestroyed = true;
        }
      };

      return {
        dropdown,
        beforeEl,
        anchorEl,
        afterEl,
        afterToggleButton,
        item,
        lastEnabledItem,
        dispatchKeydown(element: HTMLElement, init: KeyboardEventInit = {}) {
          const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true, ...init });
          element.dispatchEvent(event);
          return event;
        },
        destroyMenu,
        destroy() {
          destroyMenu();
          anchorDirectiveInstance?.destroy?.();
          root.remove();
          menuEl.remove();
        }
      };
    }

    test(`Tab from the anchor focuses the first menu item`, () => {
      const { anchorEl, item, dispatchKeydown, destroy } = initTabTest({ focusBeforeOpen: 'anchor' });

      const event = dispatchKeydown(anchorEl);

      expect(document.activeElement).toBe(item);
      expect(event.defaultPrevented).toBe(true);
      destroy();
    });

    test(`Tab from a menu item focuses the element after the dropdown and closes it`, () => {
      const { dropdown, afterEl, item, dispatchKeydown, destroy } = initTabTest();

      const event = dispatchKeydown(item);

      expect(document.activeElement).toBe(afterEl);
      expect(dropdown.state$().opened).toBe(false);
      expect(event.defaultPrevented).toBe(true);
      destroy();
    });

    test(`Tab from the last menu item skips an element with tabindex="-1" after the toggle`, () => {
      const { lastEnabledItem, afterToggleButton, dispatchKeydown, destroy } = initTabTest({
        withTabStopsAfterAnchor: true
      });

      const event = dispatchKeydown(lastEnabledItem);

      expect(document.activeElement).toBe(afterToggleButton);
      expect(event.defaultPrevented).toBe(true);
      destroy();
    });

    test(`Shift+Tab from a menu item focuses the anchor and keeps the menu open`, () => {
      const { dropdown, anchorEl, item, dispatchKeydown, destroy } = initTabTest();

      const event = dispatchKeydown(item, { shiftKey: true });

      expect(document.activeElement).toBe(anchorEl);
      expect(dropdown.state$().opened).toBe(true);
      expect(event.defaultPrevented).toBe(true);
      destroy();
    });

    test(`Shift+Tab from after the dropdown focuses the last enabled item`, () => {
      const { dropdown, afterEl, lastEnabledItem, dispatchKeydown, destroy } = initTabTest({
        focusBeforeOpen: 'after'
      });

      const event = dispatchKeydown(afterEl, { shiftKey: true });

      expect(document.activeElement).toBe(lastEnabledItem);
      expect(dropdown.state$().opened).toBe(true);
      expect(event.defaultPrevented).toBe(true);
      destroy();
    });

    if (container === 'inline') {
      test(`Tab skips a menu placed before the anchor`, () => {
        const { dropdown, beforeEl, anchorEl, dispatchKeydown, destroy } = initTabTest({
          menuBeforeAnchor: true,
          focusBeforeOpen: 'before'
        });

        const event = dispatchKeydown(beforeEl);

        expect(document.activeElement).toBe(anchorEl);
        expect(dropdown.state$().opened).toBe(true);
        expect(event.defaultPrevented).toBe(true);
        destroy();
      });

      test(`Shift+Tab skips a menu placed before the anchor`, () => {
        const { beforeEl, anchorEl, dispatchKeydown, destroy } = initTabTest({
          menuBeforeAnchor: true,
          focusBeforeOpen: 'anchor'
        });

        const event = dispatchKeydown(anchorEl, { shiftKey: true });

        expect(document.activeElement).toBe(beforeEl);
        expect(event.defaultPrevented).toBe(true);
        destroy();
      });
    }

    test(`does not handle Tab when the menu is closed`, () => {
      const { dropdown, afterEl, dispatchKeydown, destroy } = initTabTest({ focusBeforeOpen: 'after' });
      dropdown.api.close();

      const event = dispatchKeydown(afterEl, { shiftKey: true });

      expect(document.activeElement).toBe(afterEl);
      expect(event.defaultPrevented).toBe(false);
      destroy();
    });

    test(`does not handle an event already prevented by an earlier listener`, () => {
      const { afterEl, dispatchKeydown, destroy } = initTabTest({ focusBeforeOpen: 'after' });
      afterEl.addEventListener(
        'keydown',
        (event) => {
          event.preventDefault();
        },
        { once: true }
      );

      const event = dispatchKeydown(afterEl, { shiftKey: true });

      expect(document.activeElement).toBe(afterEl);
      expect(event.defaultPrevented).toBe(true);
      destroy();
    });

    test(`does not handle keys other than Tab`, () => {
      const { afterEl, dispatchKeydown, destroy } = initTabTest({ focusBeforeOpen: 'after' });

      const event = dispatchKeydown(afterEl, { key: 'Enter' });

      expect(document.activeElement).toBe(afterEl);
      expect(event.defaultPrevented).toBe(false);
      destroy();
    });

    test(`does not handle Tab after the menu directive is destroyed`, () => {
      const { afterEl, dispatchKeydown, destroyMenu, destroy } = initTabTest({ focusBeforeOpen: 'after' });
      destroyMenu();

      const event = dispatchKeydown(afterEl, { shiftKey: true });

      expect(document.activeElement).toBe(afterEl);
      expect(event.defaultPrevented).toBe(false);

      destroy();
    });
  });
});
