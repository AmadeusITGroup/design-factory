import { beforeEach, describe, expect, test, vi } from 'vitest';
import { createDrawer } from './drawer';
import type { DrawerProps } from './drawer';
import { assign } from '../../utils/internal/assign';
import { createEscapeStackEntry } from '../../services/escapeStack';
import { userEvent } from 'vitest/browser';
import { createModal } from '../modal';

describe(`Drawer`, () => {
  const noopTransition = async () => {};

  let testArea: HTMLElement;

  function prepareTest(minWidth?: string, maxWidth?: string) {
    function dispatchEvent(node: Document | HTMLElement, type: string, clientX: number, clientY: number) {
      node.dispatchEvent(
        new PointerEvent(type, {
          pointerId: 1,
          clientX,
          clientY,
          pointerType: 'mouse',
          isPrimary: true,
          bubbles: true,
          cancelable: true
        })
      );
    }

    const state = {
      minEvents: <boolean[]>[],
      maxEvents: <boolean[]>[]
    };
    testArea.innerHTML = `
			<style>
				#drawerElement {
					--drawer-size: 100px;
					width: var(--drawer-size);
					height: 100px;
					${minWidth != null ? `min-width: ${minWidth};` : ''}
					${maxWidth != null ? `max-width: ${maxWidth};` : ''}
				}
				#splitterElement {
					width: 10px;
				}
			</style>
			<div id="backdropElement"></div>
			<div id="drawerElement"></div>
			<div id="splitterElement"></div>
		`;
    const backdropElement = document.getElementById('backdropElement')!;
    const splitterElement = document.getElementById('splitterElement')!;
    const drawerElement = document.getElementById('drawerElement')!;
    const drawer = createDrawer({
      props: {
        position: 'inline-start',
        transition: noopTransition,
        onMinimizedChange: (isMinimized) => {
          state.minEvents.push(isMinimized);
        },
        onMaximizedChange: (isMaximized) => {
          state.maxEvents.push(isMaximized);
        }
      }
    });
    const backdropDirective = drawer.directives.backdropDirective(backdropElement);
    const splitterDirective = drawer.directives.splitterDirective(splitterElement);
    const directive = drawer.directives.drawerDirective(drawerElement);

    const unsubscribe = drawer.stores.size$.subscribe((size) => {
      if (size != null) {
        drawerElement.style.setProperty('--drawer-size', `${size}px`);
      } else {
        drawerElement.style.removeProperty('--drawer-size');
      }
    });

    return {
      drawer,
      mouseDown(x: number, y: number) {
        dispatchEvent(splitterElement, 'pointerdown', x, y);
      },
      mouseMove(x: number, y: number) {
        dispatchEvent(splitterElement, 'pointermove', x, y);
      },
      mouseUp(x: number, y: number) {
        dispatchEvent(splitterElement, 'pointerup', x, y);
      },
      state() {
        return {
          ...state,
          '--drawer-size': drawerElement.style.getPropertyValue('--drawer-size'),
          width: drawerElement.offsetWidth,
          height: drawerElement.offsetHeight
        };
      },
      destroy() {
        unsubscribe();
        backdropDirective?.destroy?.();
        splitterDirective?.destroy?.();
        directive?.destroy?.();
      }
    };
  }

  beforeEach(() => {
    testArea = document.body.appendChild(document.createElement('div'));
    return () => {
      testArea.parentElement?.removeChild(testArea);
    };
  });

  test('initial state', () => {
    const { destroy, state } = prepareTest();
    expect(state()).toMatchInlineSnapshot(`
			{
			  "--drawer-size": "",
			  "height": 100,
			  "maxEvents": [],
			  "minEvents": [],
			  "width": 100,
			}
		`);
    destroy();
  });

  describe('body scroll locking', () => {
    beforeEach(() => {
      const { overflow } = document.body.style;
      document.body.style.overflow = 'auto';
      return () => {
        document.body.style.overflow = overflow;
      };
    });

    function mountDrawer() {
      const element = testArea.appendChild(document.createElement('div'));
      const drawer = createDrawer({ props: { animated: false, transition: noopTransition } });
      const directive = drawer.directives.drawerDirective(element);
      return { ...drawer.api, patch: drawer.patch, destroy: () => directive?.destroy?.() };
    }

    function mountModal() {
      const dialog = testArea.appendChild(document.createElement('dialog'));
      const modal = createModal({ props: { animated: false } });
      const directive = modal.directives.dialogDirective(dialog);
      let hidden: Promise<void>;
      return {
        open() {
          hidden = modal.api.open().hidden;
        },
        close() {
          modal.api.close();
          return hidden;
        },
        destroy: () => directive?.destroy?.()
      };
    }

    test.each([
      { overlay: 'modal', firstClosed: 0 },
      { overlay: 'modal', firstClosed: 1 },
      { overlay: 'drawer', firstClosed: 0 },
      { overlay: 'drawer', firstClosed: 1 }
    ])(
      'keeps scroll locked with an overlapping $overlay when closing overlay $firstClosed first',
      async ({ overlay, firstClosed }) => {
        const drawer = mountDrawer();
        const second = overlay === 'modal' ? mountModal() : mountDrawer();
        try {
          await drawer.open();
          expect(document.body.style.overflow).toBe('hidden');
          await second.open();
          const [first, last] = firstClosed === 0 ? [drawer, second] : [second, drawer];
          await first.close();
          expect(document.body.style.overflow).toBe('hidden');
          await last.close();
          expect(document.body.style.overflow).toBe('auto');
        } finally {
          second.destroy();
          drawer.destroy();
        }
      }
    );

    test('updates the lock when bodyScroll changes and releases it on destroy', async () => {
      const drawer = mountDrawer();
      try {
        await drawer.open();
        expect(document.body.style.overflow).toBe('hidden');
        drawer.patch({ bodyScroll: true });
        expect(document.body.style.overflow).toBe('auto');
        drawer.patch({ bodyScroll: false });
        expect(document.body.style.overflow).toBe('hidden');
      } finally {
        drawer.destroy();
      }
      expect(document.body.style.overflow).toBe('auto');
    });
  });

  describe('inert siblings', () => {
    function prepareInertTest(props: Partial<DrawerProps>) {
      testArea.innerHTML = `
				<div id="previousElement"></div>
				<div id="drawerElement"></div>
			`;
      const drawer = createDrawer({
        props: {
          backdropTransition: noopTransition,
          transition: noopTransition,
          ...props
        }
      });
      const directive = drawer.directives.drawerDirective(document.getElementById('drawerElement')!);
      return {
        drawer,
        isPageInert: () => document.getElementById('previousElement')!.hasAttribute('inert'),
        destroy: () => directive?.destroy?.()
      };
    }

    test('makes the page inert when there is a backdrop, even with body scroll', async () => {
      const { drawer, isPageInert, destroy } = prepareInertTest({ backdrop: true, bodyScroll: true });
      await drawer.api.open();
      expect(isPageInert()).toBe(true);
      destroy();
      expect(isPageInert()).toBe(false);
    });

    test('makes the page inert when body scroll is disabled, even without backdrop', async () => {
      const { drawer, isPageInert, destroy } = prepareInertTest({ backdrop: false, bodyScroll: false });
      await drawer.api.open();
      expect(isPageInert()).toBe(true);
      destroy();
    });

    test('does not make the page inert without backdrop and with body scroll', async () => {
      const { drawer, isPageInert, destroy } = prepareInertTest({ backdrop: false, bodyScroll: true });
      await drawer.api.open();
      expect(isPageInert()).toBe(false);
      destroy();
    });

    test('does not make the page inert in inline configuration', async () => {
      const { drawer, isPageInert, destroy } = prepareInertTest({ configuration: 'inline', backdrop: true });
      await drawer.api.open();
      expect(isPageInert()).toBe(false);
      destroy();
    });

    test('removes inert when the drawer is closed while kept in the DOM', async () => {
      const { drawer, isPageInert, destroy } = prepareInertTest({ backdrop: true, bodyScroll: true });
      await expect.poll(() => drawer.stores.hidden$()).toBe(true);
      expect(isPageInert()).toBe(false);
      await drawer.api.open();
      expect(isPageInert()).toBe(true);
      await drawer.api.close();
      expect(isPageInert()).toBe(false);
      await drawer.api.open();
      expect(isPageInert()).toBe(true);
      destroy();
      expect(isPageInert()).toBe(false);
    });

    test('updates inert when backdrop changes while the drawer is open', async () => {
      const { drawer, isPageInert, destroy } = prepareInertTest({ backdrop: false, bodyScroll: true });
      await drawer.api.open();
      expect(isPageInert()).toBe(false);
      drawer.patch({ backdrop: true });
      expect(isPageInert()).toBe(true);
      drawer.patch({ backdrop: false });
      expect(isPageInert()).toBe(false);
      destroy();
    });
  });

  test('does not close on backdrop click when closeOnBackdropClick is false', async () => {
    testArea.innerHTML = `
				<div id="backdropElement"></div>
				<div id="drawerElement"></div>
			`;
    const drawerElement = document.getElementById('drawerElement')!;
    const backdropElement = document.getElementById('backdropElement')!;
    const drawer = createDrawer({
      props: {
        transition: noopTransition,
        backdropTransition: noopTransition,
        closeOnBackdropClick: false
      }
    });
    const backdropDirective = drawer.directives.backdropDirective(backdropElement);
    const directive = drawer.directives.drawerDirective(drawerElement);
    await drawer.api.open();
    expect(drawer.stores.visible$()).toBe(true);
    backdropElement.click();
    expect(drawer.stores.visible$()).toBe(true);
    expect(drawer.stores.hidden$()).toBe(false);
    backdropDirective?.destroy?.();
    directive?.destroy?.();
  });

  test('closes on backdrop click when closeOnBackdropClick is true', async () => {
    testArea.innerHTML = `
				<div id="backdropElement"></div>
				<div id="drawerElement"></div>
			`;
    const drawerElement = document.getElementById('drawerElement')!;
    const backdropElement = document.getElementById('backdropElement')!;
    const drawer = createDrawer({
      props: {
        transition: noopTransition,
        backdropTransition: noopTransition,
        closeOnBackdropClick: true
      }
    });
    const backdropDirective = drawer.directives.backdropDirective(backdropElement);
    const directive = drawer.directives.drawerDirective(drawerElement);
    await drawer.api.open();
    expect(drawer.stores.visible$()).toBe(true);
    backdropElement.click();
    await expect.poll(() => drawer.stores.visible$()).toBe(false);
    await expect.poll(() => drawer.stores.hidden$()).toBe(true);
    backdropDirective?.destroy?.();
    directive?.destroy?.();
  });

  test('closes on escape click', async () => {
    testArea.innerHTML = `
				<div id="drawerElement"></div>
			`;
    const drawerElement = document.getElementById('drawerElement')!;
    const drawer = createDrawer({
      props: {
        transition: noopTransition
      }
    });
    const directive = drawer.directives.drawerDirective(drawerElement);
    await drawer.api.open();
    await expect.poll(() => document.activeElement).toBe(drawerElement);
    expect(drawer.stores.visible$()).toBe(true);
    expect(drawer.stores.hidden$()).toBe(false);
    await userEvent.keyboard('{Escape}');
    expect(drawer.stores.visible$()).toBe(false);
    expect(drawer.stores.hidden$()).toBe(true);
    directive?.destroy?.();
  });

  test('overlay drawer closes on Escape when focus is outside it', async () => {
    testArea.innerHTML = '<div id="drawerElement"></div>';
    const drawerElement = document.getElementById('drawerElement')!;
    const drawer = createDrawer({ props: { transition: noopTransition } });
    const directive = drawer.directives.drawerDirective(drawerElement);

    try {
      await drawer.api.open();
      (document.activeElement as HTMLElement).blur();
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(false);
    } finally {
      directive?.destroy?.();
    }
  });

  test('overlay drawer without a backdrop and with body scrolling closes on Escape only when focus is inside it', async () => {
    testArea.innerHTML = '<button id="outsideButton">Outside</button><div id="drawerElement"></div>';
    const drawerElement = document.getElementById('drawerElement')!;
    const outsideButton = document.getElementById('outsideButton')!;
    const drawer = createDrawer({
      props: {
        configuration: 'overlay',
        backdrop: false,
        bodyScroll: true,
        focusOnInit: false,
        transition: noopTransition
      }
    });
    const directive = drawer.directives.drawerDirective(drawerElement);

    try {
      await drawer.api.open();
      outsideButton.focus();
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(true);

      drawerElement.focus();
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(false);
    } finally {
      directive?.destroy?.();
    }
  });

  test('overlay drawer without a backdrop closes on outside Escape when body scrolling is disabled', async () => {
    testArea.innerHTML = '<div id="drawerElement"></div>';
    const drawerElement = document.getElementById('drawerElement')!;
    const drawer = createDrawer({
      props: {
        configuration: 'overlay',
        backdrop: false,
        bodyScroll: false,
        focusOnInit: false,
        transition: noopTransition
      }
    });
    const directive = drawer.directives.drawerDirective(drawerElement);

    try {
      await drawer.api.open();
      document.body.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }));
      expect(drawer.stores.visible$()).toBe(false);
    } finally {
      directive?.destroy?.();
    }
  });

  test('overlay drawer Escape behavior follows backdrop changes while visible', async () => {
    testArea.innerHTML = '<button id="outsideButton">Outside</button><div id="drawerElement"></div>';
    const drawerElement = document.getElementById('drawerElement')!;
    const outsideButton = document.getElementById('outsideButton')!;
    const drawer = createDrawer({
      props: {
        configuration: 'overlay',
        bodyScroll: true,
        focusOnInit: false,
        transition: noopTransition
      }
    });
    const directive = drawer.directives.drawerDirective(drawerElement);

    try {
      await drawer.api.open();
      drawer.patch({ backdrop: false });
      outsideButton.focus();
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(true);

      drawer.patch({ backdrop: true });
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(false);
    } finally {
      directive?.destroy?.();
    }
  });

  test('overlay drawer Escape behavior follows bodyScroll changes while visible', async () => {
    testArea.innerHTML = '<button id="outsideButton">Outside</button><div id="drawerElement"></div>';
    const drawerElement = document.getElementById('drawerElement')!;
    const outsideButton = document.getElementById('outsideButton')!;
    const drawer = createDrawer({
      props: {
        configuration: 'overlay',
        backdrop: false,
        bodyScroll: true,
        focusOnInit: false,
        transition: noopTransition
      }
    });
    const directive = drawer.directives.drawerDirective(drawerElement);

    try {
      await drawer.api.open();
      outsideButton.focus();
      await expect.poll(() => document.activeElement).toBe(outsideButton);
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(true);

      drawer.patch({ bodyScroll: false });
      document.body.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }));
      expect(drawer.stores.visible$()).toBe(false);
    } finally {
      directive?.destroy?.();
    }
  });

  test('inline drawer closes on Escape only when focus is inside it', async () => {
    testArea.innerHTML = '<div id="drawerElement"></div><button id="outsideButton">Outside</button>';
    const drawerElement = document.getElementById('drawerElement')!;
    const outsideButton = document.getElementById('outsideButton')!;
    const drawer = createDrawer({
      props: {
        configuration: 'inline',
        focusOnInit: false,
        transition: noopTransition
      }
    });
    const directive = drawer.directives.drawerDirective(drawerElement);

    try {
      await drawer.api.open();
      drawerElement.focus();
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(false);

      await drawer.api.open();
      outsideButton.focus();
      await expect.poll(() => document.activeElement).toBe(outsideButton);
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(true);
    } finally {
      directive?.destroy?.();
    }
  });

  test('inner keydown handlers can prevent a drawer from closing on Escape', async () => {
    testArea.innerHTML = '<div id="drawerElement"></div>';
    const drawerElement = document.getElementById('drawerElement')!;
    const drawer = createDrawer({ props: { transition: noopTransition } });
    const directive = drawer.directives.drawerDirective(drawerElement);
    const preventEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
      }
    };
    drawerElement.addEventListener('keydown', preventEscape);

    try {
      await drawer.api.open();
      drawerElement.focus();
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(true);
    } finally {
      drawerElement.removeEventListener('keydown', preventEscape);
      directive?.destroy?.();
    }
  });

  test('a later Escape stack entry handles Escape before the overlay drawer', async () => {
    testArea.innerHTML = '<div id="drawerElement"></div><div id="laterOverlay"></div>';
    const drawerElement = document.getElementById('drawerElement')!;
    const laterOverlay = document.getElementById('laterOverlay')!;
    const drawer = createDrawer({ props: { transition: noopTransition } });
    const directive = drawer.directives.drawerDirective(drawerElement);
    const onEscape = vi.fn();
    const entry = createEscapeStackEntry(onEscape, () => [laterOverlay]);

    try {
      await drawer.api.open();
      entry.enter();
      await userEvent.keyboard('{Escape}');
      expect(onEscape).toHaveBeenCalledOnce();
      expect(drawer.stores.visible$()).toBe(true);

      entry.leave();
      await userEvent.keyboard('{Escape}');
      expect(drawer.stores.visible$()).toBe(false);
    } finally {
      entry.leave();
      directive?.destroy?.();
    }
  });

  test(`should resize the drawer with keyboard`, async () => {
    testArea.innerHTML = `
				<div id="drawerElement">
					<div id="drawerSplitter" tabindex="0"></div>
				</div>
			`;
    const drawerElement = document.getElementById('drawerElement')!;
    const splitterElement = document.getElementById('drawerSplitter')!;
    const drawer = createDrawer({
      props: {
        transition: noopTransition
      }
    });
    const drawerSize = drawer.stores.size$;
    const directive = drawer.directives.drawerDirective(drawerElement);
    const splitterDirective = drawer.directives.splitterDirective(splitterElement);
    await drawer.api.open();
    await expect.poll(() => document.activeElement).toBe(drawerElement);
    await userEvent.keyboard('{Tab}');
    await expect.poll(() => document.activeElement).toBe(splitterElement);
    expect(drawerSize()).toBeNull();
    await userEvent.keyboard('{ArrowRight}');
    expect(drawerSize()).toBe(10);
    await userEvent.keyboard('{ArrowUp}');
    expect(drawerSize()).toBe(20);
    await userEvent.keyboard('{ArrowLeft}');
    expect(drawerSize()).toBe(10);
    await userEvent.keyboard('{ArrowDown}');
    expect(drawerSize()).toBe(0);
    directive?.destroy?.();
    splitterDirective?.destroy?.();
  });

  test(`should hide backdrop when specified`, async () => {
    const { overflow } = document.body.style;
    document.body.style.overflow = 'auto';
    const drawer = createDrawer({
      props: {
        bodyScroll: false,
        backdrop: true,
        animated: false,
        transition: noopTransition
      }
    });
    const element = testArea.appendChild(document.createElement('div'));
    const directive = drawer.directives.drawerDirective(element);
    const backdropHidden = drawer.stores.backdropHidden$;
    try {
      await expect.poll(backdropHidden).toBe(true);
      expect(document.body.style.overflow).toBe('auto');
      await drawer.api.open();
      expect(backdropHidden()).toBe(false);
      expect(document.body.style.overflow).toBe('hidden');
      await drawer.api.close();

      drawer.patch({ backdrop: false });

      expect(backdropHidden()).toBe(true);
      expect(document.body.style.overflow).toBe('auto');
      await drawer.api.open();
      expect(backdropHidden()).toBe(true);
      expect(document.body.style.overflow).toBe('hidden');
      await drawer.api.close();

      drawer.patch({ backdrop: true, bodyScroll: true });

      expect(backdropHidden()).toBe(true);
      expect(document.body.style.overflow).toBe('auto');
      await drawer.api.open();
      expect(backdropHidden()).toBe(false);
      expect(document.body.style.overflow).toBe('auto');
    } finally {
      directive?.destroy?.();
      document.body.style.overflow = overflow;
    }
  });

  test(`should focus the drawer on init when the option is true`, async () => {
    testArea.tabIndex = -1;
    testArea.focus();
    const drawerElement = document.createElement('div');
    drawerElement.setAttribute('id', 'drawerElement');
    testArea.appendChild(drawerElement);
    await expect.poll(() => document.activeElement).toBe(testArea);
    const drawer = createDrawer({
      props: {
        transition: noopTransition,
        bodyScroll: false,
        backdrop: true
      }
    });
    const directive = drawer.directives.drawerDirective(drawerElement);
    await expect.poll(() => document.activeElement).toBe(drawerElement);

    directive?.destroy?.();
    testArea.removeChild(drawerElement);
  });

  test(`should not focus the drawer on init when the option is false`, async () => {
    testArea.tabIndex = -1;
    testArea.focus();
    const drawerElement = document.createElement('div');
    drawerElement.setAttribute('id', 'drawerElement');
    testArea.appendChild(drawerElement);
    await expect.poll(() => document.activeElement).toBe(testArea);
    const drawer = createDrawer({
      props: {
        transition: noopTransition,
        bodyScroll: false,
        backdrop: true,
        focusOnInit: false
      }
    });
    const directive = drawer.directives.drawerDirective(drawerElement);
    await expect.poll(() => document.activeElement).toBe(testArea);

    directive?.destroy?.();
    testArea.removeChild(drawerElement);
  });

  describe('checks events', () => {
    test('onMinimizedChange when mouse is in the viewport', () => {
      const { destroy, mouseDown, mouseMove, mouseUp, state } = prepareTest('50px');

      const expectedState = state();

      mouseDown(100, 8);
      mouseMove(25, 8);
      mouseUp(25, 8);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '50px',
          minEvents: [true],
          width: 50
        })
      );

      destroy();
    });

    test('onMinSize when mouse is out of viewport', () => {
      const { destroy, mouseDown, mouseMove, mouseUp, state } = prepareTest();
      const expectedState = state();

      mouseDown(100, 8);
      mouseMove(-10, 8);
      mouseUp(-10, 8);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '0px',
          minEvents: [true],
          width: 0
        })
      );

      destroy();
    });

    test('onMaxSize when mouse is in the viewport', () => {
      const { destroy, mouseDown, mouseMove, mouseUp, state } = prepareTest(undefined, '110px');
      const expectedState = state();
      const viewportSize = window.innerWidth;
      const mousePosX = viewportSize - 10;

      mouseDown(100, 8);
      mouseMove(mousePosX, 8);
      mouseUp(mousePosX, 8);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '110px',
          maxEvents: [true],
          width: 110
        })
      );

      destroy();
    });

    test('onMaxSize when mouse is out of viewport', () => {
      const { destroy, mouseDown, mouseMove, mouseUp, state } = prepareTest(undefined, '110px');
      const expectedState = state();
      const viewportSize = window.innerWidth;
      const mousePosX = viewportSize + 10;

      mouseDown(100, 8);
      mouseMove(mousePosX, 8);
      mouseUp(mousePosX, 8);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '110px',
          maxEvents: [true],
          width: 110
        })
      );

      destroy();
    });

    test('should properly resize the inline drawer in RTL layout', () => {
      document.documentElement.dir = 'rtl';

      const { destroy, mouseDown, mouseMove, mouseUp, state } = prepareTest();
      const expectedState = state();

      expect(state()).toStrictEqual(expectedState);

      mouseDown(100, 8);
      mouseMove(150, 8);
      mouseUp(150, 8);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '50px',
          width: 50
        })
      );

      mouseDown(150, 8);
      mouseMove(100, 8);
      mouseUp(100, 8);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '100px',
          width: 100
        })
      );

      destroy();

      document.documentElement.dir = 'ltr';
    });

    test('should resize the vertical drawer the same way in both LTR and RTL layout', () => {
      document.documentElement.dir = 'ltr';
      const { drawer, destroy, mouseDown, mouseMove, mouseUp, state } = prepareTest();

      // Update CSS to bind --drawer-size to height instead of width for vertical drawer
      testArea.querySelector('style')!.textContent = `
				#drawerElement {
					--drawer-size: 100px;
					width: 100px;
					height: var(--drawer-size);
				}
				#splitterElement {
					height: 10px;
				}
			`;

      drawer.patch({ position: 'block-start' });

      const expectedState = state();

      // Moving down should increase size
      mouseDown(8, 100);
      mouseMove(8, 150);
      mouseUp(8, 150);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '150px',
          width: 100,
          height: 150
        })
      );

      // Moving up should decrease size
      mouseDown(8, 150);
      mouseMove(8, 100);
      mouseUp(8, 100);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '100px',
          width: 100,
          height: 100
        })
      );

      document.documentElement.dir = 'rtl';

      // Moving down should increase size (same as LTR)
      mouseDown(8, 100);
      mouseMove(8, 150);
      mouseUp(8, 150);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '150px',
          width: 100,
          height: 150
        })
      );

      // Moving up should decrease size (same as LTR)
      mouseDown(8, 150);
      mouseMove(8, 100);
      mouseUp(8, 100);

      expect(state()).toStrictEqual(
        assign(expectedState, {
          '--drawer-size': '100px',
          width: 100,
          height: 100
        })
      );

      destroy();
      document.documentElement.dir = 'ltr';
    });
  });
});
