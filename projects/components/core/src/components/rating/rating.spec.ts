import type { UnsubscribeFunction, WritableSignal } from '@amadeus-it-group/tansu';
import { computed, writable } from '@amadeus-it-group/tansu';
import type { MockInstance } from 'vitest';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type { WidgetState } from '../../types';
import { directiveAttributes } from '../../utils/directive';
import type { RatingProps, RatingWidget } from './rating';
import { createRating } from './rating';
import { attachDirectiveAndClick, attachDirectiveAndSendEvent, getAttributes } from '../components.spec-utils';

function keyboardEvent(key: string): KeyboardEvent {
  const keyboardEvent = new KeyboardEvent('keydown', { key });
  vi.spyOn(keyboardEvent, 'preventDefault');
  vi.spyOn(keyboardEvent, 'stopPropagation');
  return keyboardEvent;
}

describe(`Rating`, () => {
  describe('with subscription on the state', () => {
    let rating: RatingWidget;
    let state: WidgetState<RatingWidget>;
    let unsubscribe: UnsubscribeFunction;
    let stateChangeCount = 0;
    const hovers: number[] = [];
    const leaves: number[] = [];

    const callbacks = {
      onHover: (i: number) => hovers.push(i),
      onLeave: (i: number) => leaves.push(i)
    };

    let defConfig: WritableSignal<Partial<RatingProps>>;
    let consoleErrorSpy: MockInstance<typeof console.error>;

    beforeEach(() => {
      consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      defConfig = writable({});
      rating = createRating({ config: computed(() => ({ ...callbacks, ...defConfig() })) });
      unsubscribe = rating.state$.subscribe((newState) => {
        stateChangeCount++;
        state = newState;
      });
    });

    afterEach(() => {
      stateChangeCount = 0;
      hovers.length = 0;
      leaves.length = 0;
      unsubscribe();
      // FIXME should be a text fixture instead, reused by all unit tests under core
      expect(consoleErrorSpy).not.toHaveBeenCalled();
      consoleErrorSpy.mockRestore();
    });

    const expectLogInvalidValue = () => {
      expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
      expect(consoleErrorSpy.mock.calls[0][0]).toContain('invalid');
      consoleErrorSpy.mockClear();
    };

    test(`should have sensible state`, () => {
      expect(state).toStrictEqual({
        value: 0,
        ariaLabel: 'Rating',
        ariaLabelledBy: '',
        ariaValueText: `0 out of 5`,
        max: 5,
        visibleValue: 0,
        disabled: false,
        readonly: false,
        resettable: false,
        tabindex: 0,
        interactive: true,
        stars: Array.from({ length: 5 }, () => 0),
        className: ''
      });
    });

    test(`should ignore invalid 'value' values`, () => {
      expect(state).toMatchObject({ value: 0, max: 5 });
      expect(stateChangeCount).toBe(1);

      // note that this is not invalid, it only goes back to the default value
      rating.patch({ value: undefined });
      expect(state).toMatchObject({ value: 0 });
      expect(stateChangeCount).toBe(1);

      expect(consoleErrorSpy).not.toHaveBeenCalled();

      rating.patch({ value: 'blah' as any });
      expect(state).toMatchObject({ value: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ value: Infinity });
      expect(state).toMatchObject({ value: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ value: NaN });
      expect(state).toMatchObject({ value: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ value: {} as any });
      expect(state).toMatchObject({ value: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();
    });

    test(`should ignore invalid 'max' values`, () => {
      expect(state).toMatchObject({ value: 0, max: 5 });
      expect(stateChangeCount).toBe(1);

      expect(consoleErrorSpy).not.toHaveBeenCalled();
      rating.patch({ max: null as any });
      expect(state).toMatchObject({ max: 5 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      // note that this is not invalid, it only goes back to the default value
      rating.patch({ max: undefined });
      expect(state).toMatchObject({ max: 5 });
      expect(stateChangeCount).toBe(1);
      expect(consoleErrorSpy).not.toHaveBeenCalled();

      rating.patch({ max: 'blah' as any });
      expect(state).toMatchObject({ max: 5 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ max: Infinity });
      expect(state).toMatchObject({ max: 5 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ max: NaN });
      expect(state).toMatchObject({ max: 5 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ max: {} as any });
      expect(state).toMatchObject({ max: 5 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();
    });

    test(`should ignore invalid 'disabled' values`, () => {
      expect(state).toMatchObject({ disabled: false });
      expect(stateChangeCount).toBe(1);

      expect(consoleErrorSpy).not.toHaveBeenCalled();
      rating.patch({ disabled: null as any });
      expect(state).toMatchObject({ disabled: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      // note that this is not invalid, it only goes back to the default value
      rating.patch({ disabled: undefined });
      expect(state).toMatchObject({ disabled: false });
      expect(stateChangeCount).toBe(1);
      expect(consoleErrorSpy).not.toHaveBeenCalled();

      rating.patch({ disabled: 'blah' as any });
      expect(state).toMatchObject({ disabled: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ disabled: Infinity as any });
      expect(state).toMatchObject({ disabled: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ disabled: NaN as any });
      expect(state).toMatchObject({ disabled: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ disabled: {} as any });
      expect(state).toMatchObject({ disabled: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();
    });

    test(`should ignore invalid 'readonly' values`, () => {
      expect(state).toMatchObject({ readonly: false });
      expect(stateChangeCount).toBe(1);

      expect(consoleErrorSpy).not.toHaveBeenCalled();
      rating.patch({ readonly: null as any });
      expect(state).toMatchObject({ readonly: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      // note that this is not invalid, it only goes back to the default value
      rating.patch({ readonly: undefined });
      expect(state).toMatchObject({ readonly: false });
      expect(stateChangeCount).toBe(1);
      expect(consoleErrorSpy).not.toHaveBeenCalled();

      rating.patch({ readonly: 'blah' as any });
      expect(state).toMatchObject({ readonly: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ readonly: Infinity as any });
      expect(state).toMatchObject({ readonly: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ readonly: NaN as any });
      expect(state).toMatchObject({ readonly: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ readonly: {} as any });
      expect(state).toMatchObject({ readonly: false });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();
    });

    test(`should ignore invalid 'tabindex' values`, () => {
      expect(state).toMatchObject({ tabindex: 0 });
      expect(stateChangeCount).toBe(1);

      expect(consoleErrorSpy).not.toHaveBeenCalled();
      rating.patch({ tabindex: null as any });
      expect(state).toMatchObject({ tabindex: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      // note that this is not invalid, it only goes back to the default value
      rating.patch({ tabindex: undefined });
      expect(state).toMatchObject({ tabindex: 0 });
      expect(stateChangeCount).toBe(1);
      expect(consoleErrorSpy).not.toHaveBeenCalled();

      rating.patch({ tabindex: 'blah' as any });
      expect(state).toMatchObject({ tabindex: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ tabindex: Infinity });
      expect(state).toMatchObject({ tabindex: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ tabindex: NaN });
      expect(state).toMatchObject({ tabindex: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();

      rating.patch({ tabindex: {} as any });
      expect(state).toMatchObject({ tabindex: 0 });
      expect(stateChangeCount).toBe(1);
      expectLogInvalidValue();
    });

    test(`should allow setting 'tabindex'`, () => {
      expect(state).toMatchObject({ disabled: false, tabindex: 0 });

      rating.patch({ tabindex: 1 });
      expect(state).toMatchObject({ tabindex: 1 });

      rating.patch({ disabled: true });
      expect(state).toMatchObject({ tabindex: -1 });

      rating.patch({ disabled: false });
      expect(state).toMatchObject({ tabindex: 1 });
    });

    test(`should set value/visibleValue within [0, max]`, () => {
      expect(state).toMatchObject({ value: 0, max: 5 });

      rating.patch({ value: 5 });
      expect(state).toMatchObject({ value: 5, visibleValue: 5, max: 5 });

      rating.patch({ value: 100 });
      expect(state).toMatchObject({ value: 5, visibleValue: 5, max: 5 });

      rating.patch({ max: 11 });
      expect(state).toMatchObject({ value: 11, visibleValue: 11, max: 11 });

      rating.patch({ value: -100 });
      expect(state).toMatchObject({ value: 0, visibleValue: 0, max: 11 });

      rating.patch({ value: 1.6, max: 4.6 });
      expect(state).toMatchObject({ value: 1.6, visibleValue: 1.6, max: 5 });
    });

    test(`should generate star fill percentages`, () => {
      rating.patch({ value: 1, max: 2 });
      expect(state.stars).toEqual([100, 0]);

      rating.patch({ value: 2, max: 2 });
      expect(state.stars).toEqual([100, 100]);

      rating.patch({ value: 0, max: 0 });
      expect(state.stars).toEqual([]);

      rating.patch({ value: 1.75, max: 2 });
      expect(state).toMatchObject({ value: 1.75, visibleValue: 1.75 });
      expect(state.stars).toEqual([100, 75]);
    });

    test(`should generate star states and visible value correctly when 'hover()/leave()' changes`, () => {
      const stars = [75, 0];

      rating.patch({ value: 0.75, max: 2 });
      expect(state.visibleValue).toBe(0.75);
      expect(state.stars).toEqual(stars);
      expect(hovers).toEqual([]);
      expect(leaves).toEqual([]);

      attachDirectiveAndSendEvent(rating.directives.starDirective, 1, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      expect(hovers).toEqual([2]);
      expect(leaves).toEqual([]);
      expect(state.visibleValue).toBe(2);
      expect(state.stars).toEqual([100, 100]);

      // hover 1
      attachDirectiveAndSendEvent(rating.directives.starDirective, 0, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      expect(hovers).toEqual([2, 1]);
      expect(leaves).toEqual([]);
      expect(state.visibleValue).toBe(1);
      expect(state.stars).toEqual([100, 0]);

      // leave
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) =>
        node.dispatchEvent(new Event('mouseleave'))
      );
      expect(hovers).toEqual([2, 1]);
      expect(leaves).toEqual([1]);
      expect(state.visibleValue).toBe(0.75);
      expect(state.stars).toEqual(stars);
      expect(stateChangeCount).toBe(5);

      // hover -1 -> ignored
      attachDirectiveAndSendEvent(rating.directives.starDirective, -1, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      expect(hovers).toEqual([2, 1]);
      expect(leaves).toEqual([1]);
      expect(state.visibleValue).toBe(0.75);
      expect(state.stars).toEqual(stars);
      expect(stateChangeCount).toBe(5);

      // hover 5 -> ignored
      attachDirectiveAndSendEvent(rating.directives.starDirective, 4, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      expect(hovers).toEqual([2, 1]);
      expect(leaves).toEqual([1]);
      expect(state.visibleValue).toBe(0.75);
      expect(state.stars).toEqual(stars);
      expect(stateChangeCount).toBe(5);
    });

    test(`should use 'ariaValueText' to generate aria value text`, () => {
      expect(state).toMatchObject({ value: 0, max: 5, ariaValueText: '0 out of 5' });

      rating.patch({ value: 5 });
      expect(state).toMatchObject({ ariaValueText: '5 out of 5' });

      rating.patch({ max: 7 });
      expect(state).toMatchObject({ ariaValueText: '5 out of 7' });

      rating.patch({ ariaValueText: (value: number, max: number) => `${value}/${max}` });
      expect(state).toMatchObject({ ariaValueText: '5/7' });

      expect(consoleErrorSpy).not.toHaveBeenCalled();
      rating.patch({ ariaValueText: null as any, value: 4 });
      expect(state).toMatchObject({ ariaValueText: '4/7' });
      expectLogInvalidValue();
    });

    test(`should adjust value within [0, 'max'] when updating 'max'`, () => {
      rating.patch({ value: 5 });
      expect(state).toMatchObject({ value: 5, max: 5 });

      rating.patch({ max: 2 });
      expect(state).toMatchObject({ value: 2, max: 2 });

      rating.patch({ value: 5, max: 10 });
      expect(state).toMatchObject({ value: 5, max: 10 });

      rating.patch({ max: -100 });
      expect(state).toMatchObject({ value: 0, max: 0 });
    });

    test(`should update value when disabled via 'patch()'`, () => {
      rating.patch({ disabled: true });
      expect(state).toMatchObject({ disabled: true, readonly: false, value: 0, max: 5 });

      // allow values to be set
      rating.patch({ value: 5, max: 7 });
      expect(state).toMatchObject({ value: 5, max: 7 });
    });

    test(`should update value when readonly via 'patch()'`, () => {
      rating.patch({ readonly: true });
      expect(state).toMatchObject({ disabled: false, readonly: true, value: 0, max: 5 });

      // allow values to be set
      rating.patch({ value: 5, max: 7 });
      expect(state).toMatchObject({ value: 5, max: 7 });
    });

    test(`should handle user 'click()' changes`, () => {
      expect(state).toMatchObject({ value: 0, max: 5, resettable: false });
      expect(stateChangeCount).toBe(1);

      attachDirectiveAndClick(rating.directives.starDirective, 2);
      expect(state).toMatchObject({ value: 3 });
      expect(stateChangeCount).toBe(2);

      attachDirectiveAndClick(rating.directives.starDirective, 0);
      expect(state).toMatchObject({ value: 1 });
      expect(stateChangeCount).toBe(3);

      attachDirectiveAndClick(rating.directives.starDirective, -1);
      expect(state).toMatchObject({ value: 1 });
      expect(stateChangeCount).toBe(3);

      attachDirectiveAndClick(rating.directives.starDirective, 11);
      expect(state).toMatchObject({ value: 1 });
      expect(stateChangeCount).toBe(3);
    });

    test(`should be 'resettable' or not`, () => {
      rating.patch({ value: 5, resettable: true });
      expect(state).toMatchObject({ value: 5, max: 5, resettable: true });
      expect(stateChangeCount).toBe(2);

      attachDirectiveAndClick(rating.directives.starDirective, 4);
      expect(state).toMatchObject({ value: 0 });
      expect(stateChangeCount).toBe(3);

      rating.patch({ value: 5, resettable: false });
      expect(state).toMatchObject({ value: 5, resettable: false });
      expect(stateChangeCount).toBe(4);

      attachDirectiveAndClick(rating.directives.starDirective, 4);
      expect(state).toMatchObject({ value: 5 });
      expect(stateChangeCount).toBe(4);
    });

    test(`should clear the hover preview when the value changes`, () => {
      rating.patch({ value: 3, resettable: true });
      attachDirectiveAndSendEvent(rating.directives.starDirective, 2, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      attachDirectiveAndClick(rating.directives.starDirective, 2);
      expect(state).toMatchObject({ value: 0, visibleValue: 0 });

      rating.patch({ value: 5 });
      attachDirectiveAndSendEvent(rating.directives.starDirective, 4, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) =>
        node.dispatchEvent(keyboardEvent('ArrowLeft'))
      );
      expect(state).toMatchObject({ value: 4, visibleValue: 4 });
    });

    test(`should generate correct 'interactive' values`, () => {
      expect(state).toMatchObject({ disabled: false, readonly: false, interactive: true });

      rating.patch({ disabled: true, readonly: false });
      expect(state).toMatchObject({ interactive: false });

      rating.patch({ disabled: false, readonly: true });
      expect(state).toMatchObject({ interactive: false });

      rating.patch({ disabled: true, readonly: true });
      expect(state).toMatchObject({ interactive: false });

      rating.patch({ disabled: false, readonly: false });
      expect(state).toMatchObject({ interactive: true });
    });

    test(`should ignore user value changes when disabled`, () => {
      rating.patch({ disabled: true, value: 5 });
      expect(state).toMatchObject({ disabled: true, readonly: false, value: 5 });
      expect(stateChangeCount).toBe(2);

      // User interactions should be ignored.
      attachDirectiveAndSendEvent(rating.directives.starDirective, 3, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) =>
        node.dispatchEvent(new Event('mouseleave'))
      );
      expect(hovers).toEqual([]);
      expect(leaves).toEqual([]);
      expect(state).toMatchObject({ value: 5, visibleValue: 5 });

      attachDirectiveAndClick(rating.directives.starDirective, 3);
      expect(state).toMatchObject({ value: 5 });
      expect(stateChangeCount).toBe(2);
    });

    test(`should ignore user value changes when readonly`, () => {
      rating.patch({ readonly: true, value: 5 });
      expect(state).toMatchObject({ disabled: false, readonly: true, value: 5 });
      expect(stateChangeCount).toBe(2);

      // User interactions should be ignored.
      attachDirectiveAndSendEvent(rating.directives.starDirective, 3, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) =>
        node.dispatchEvent(new Event('mouseleave'))
      );
      expect(hovers).toEqual([]);
      expect(leaves).toEqual([]);
      expect(state).toMatchObject({ value: 5, visibleValue: 5 });

      attachDirectiveAndClick(rating.directives.starDirective, 3);
      expect(state).toMatchObject({ value: 5 });
      expect(stateChangeCount).toBe(2);
    });

    test(`should handle known keyboard events`, () => {
      rating.patch({ value: 5 });
      expect(state).toMatchObject({ disabled: false, readonly: false, value: 5, max: 5 });

      let evt = keyboardEvent('ArrowLeft');

      // Known keys
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 4 });
      expect(evt.preventDefault).toHaveBeenCalledOnce();
      expect(evt.stopPropagation).not.toHaveBeenCalled();

      evt = keyboardEvent('ArrowDown');
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 3 });
      expect(evt.preventDefault).toHaveBeenCalledOnce();
      expect(evt.stopPropagation).not.toHaveBeenCalled();

      evt = keyboardEvent('ArrowUp');
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 4 });
      expect(evt.preventDefault).toHaveBeenCalledOnce();
      expect(evt.stopPropagation).not.toHaveBeenCalled();

      evt = keyboardEvent('ArrowRight');
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 5 });
      expect(evt.preventDefault).toHaveBeenCalledOnce();
      expect(evt.stopPropagation).not.toHaveBeenCalled();

      evt = keyboardEvent('Home');
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 0 });
      expect(evt.preventDefault).toHaveBeenCalledOnce();
      expect(evt.stopPropagation).not.toHaveBeenCalled();

      evt = keyboardEvent('PageDown');
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 0 });
      expect(evt.preventDefault).toHaveBeenCalledOnce();
      expect(evt.stopPropagation).not.toHaveBeenCalled();

      evt = keyboardEvent('End');
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 5 });
      expect(evt.preventDefault).toHaveBeenCalledOnce();
      expect(evt.stopPropagation).not.toHaveBeenCalled();

      evt = keyboardEvent('PageUp');
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 5 });
      expect(evt.preventDefault).toHaveBeenCalledOnce();
      expect(evt.stopPropagation).not.toHaveBeenCalled();
    });

    test(`should ignore unknown keyboard events`, () => {
      rating.patch({ value: 5 });
      expect(state).toMatchObject({ disabled: false, readonly: false, value: 5, max: 5 });

      for (const key of ['Enter', 'Escape']) {
        const evt = keyboardEvent(key);
        attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
        expect(state).toMatchObject({ value: 5 });
        expect(evt.preventDefault).not.toHaveBeenCalled();
        expect(evt.stopPropagation).not.toHaveBeenCalled();
      }
    });

    test(`should ignore known keyboard events when disabled or readonly`, () => {
      rating.patch({ value: 5 });
      expect(state).toMatchObject({ disabled: false, readonly: false, value: 5, max: 5 });

      const evt = keyboardEvent('ArrowLeft');

      // Disabled
      rating.patch({ readonly: false, disabled: true });
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 5 });
      expect(evt.preventDefault).toHaveBeenCalledTimes(0);
      expect(evt.stopPropagation).toHaveBeenCalledTimes(0);

      // Readonly
      rating.patch({ readonly: true, disabled: false });
      attachDirectiveAndSendEvent(rating.directives.containerDirective, undefined, (node) => node.dispatchEvent(evt));
      expect(state).toMatchObject({ value: 5 });
      expect(evt.preventDefault).toHaveBeenCalledTimes(0);
      expect(evt.stopPropagation).toHaveBeenCalledTimes(0);
    });

    test(`should follow updated default config as long as it is not overridden`, () => {
      defConfig.set({ value: 2 });
      expect(state).toMatchObject({ value: 2 });
      defConfig.set({});
      expect(state).toMatchObject({ value: 0 });
      defConfig.set({ value: 5 });
      expect(state).toMatchObject({ value: 5 });

      rating.patch({ max: 4 }); // the value is corrected to 4, but not written in the prop
      expect(state).toMatchObject({ value: 4 });
      defConfig.set({ value: 2 }); // so changing the config continues to work
      expect(state).toMatchObject({ value: 2 });
    });

    test('containerDirective', () => {
      const expectedState = {
        'aria-valuemin': '0',
        role: 'slider',
        tabindex: '0',
        'aria-valuemax': '5',
        'aria-valuenow': '0',
        'aria-valuetext': '0 out of 5',
        'aria-label': 'Rating'
      };

      expect(directiveAttributes(rating.directives.containerDirective)).toStrictEqual(expectedState);

      const node = document.createElement('div');
      const directiveInstance = rating.directives.containerDirective(node);
      expect(getAttributes(node)).toStrictEqual(expectedState);
      directiveInstance?.destroy?.();
    });

    test('containerDirective in disabled state', () => {
      rating.patch({ disabled: true });
      const attributes = directiveAttributes(rating.directives.containerDirective);
      expect(attributes).toMatchObject({ tabindex: '-1', 'aria-disabled': 'true' });
      expect(attributes).not.toHaveProperty('aria-readonly');
    });
  });

  describe('without subscription on the state', () => {
    test('should work when subscribing on visibleValue$ only', () => {
      const values: number[] = [];
      const visibleValueValues: number[] = [];
      const ratingWidget = createRating({
        props: {
          max: 10,
          value: 2,
          onValueChange(value) {
            values.push(value);
          }
        }
      });
      const unsubscribe = ratingWidget.stores.visibleValue$.subscribe((value) => visibleValueValues.push(value));
      expect(visibleValueValues).toEqual([2]);

      attachDirectiveAndSendEvent(ratingWidget.directives.starDirective, 7, (node) =>
        node.dispatchEvent(new Event('mouseenter'))
      );
      expect(visibleValueValues).toEqual([2, 8]);
      attachDirectiveAndClick(ratingWidget.directives.starDirective, 7);
      expect(values).toEqual([8]);
      unsubscribe();
    });
  });
});
