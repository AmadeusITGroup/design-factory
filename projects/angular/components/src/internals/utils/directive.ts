import type {
  Directive as AgnosUIDirective,
  DirectiveAndParam,
  DirectivesAndOptParam
} from '@design-factory/core/types';
import { multiDirective } from '@design-factory/core/utils/directive';
import { isPlatformServer } from '@angular/common';
import type { OnChanges } from '@angular/core';
import {
  DestroyRef,
  Directive,
  ElementRef,
  Injector,
  PLATFORM_ID,
  afterNextRender,
  inject,
  runInInjectionContext,
  input,
  effect,
  untracked
} from '@angular/core';

/**
 * A utility function to manage the lifecycle of a directive for a host element.
 *
 * This function handles the creation, updating, and destruction of a directive instance
 * associated with a host element. It ensures that the directive is called appropriately
 * based on the platform (server or client) and manages the directive's lifecycle within
 * the Angular injection context.
 *
 * @template T - The type of parameters that the directive accepts.
 *
 * @param [directive] - The directive to be applied to the host element.
 * @param [params] - The parameters to be passed to the directive.
 * @param [injector] - The Angular injector to be used for managing the directive's lifecycle.
 * If not provided, the default injector (from the current injection context) will be used.
 *
 * @returns An object containing an `update` function to update the directive and its parameters.
 */
export const useDirectiveForHost = <T>(
  directive?: AgnosUIDirective<T>,
  params?: T,
  injector: Injector = inject(Injector)
) => {
  const ref = injector.get(ElementRef);
  const platform = injector.get(PLATFORM_ID);

  let instance: undefined | ReturnType<AgnosUIDirective<T>>;
  let plannedCallDirective = false;

  const callDirective = isPlatformServer(platform)
    ? () => {
        instance = directive?.(ref.nativeElement, params as T);
      }
    : () => {
        if (plannedCallDirective || !directive) {
          return;
        }
        plannedCallDirective = true;
        runInInjectionContext(injector, () => {
          afterNextRender(() => {
            plannedCallDirective = false;
            instance = directive?.(ref.nativeElement, params as T);
          });
        });
      };

  function destroyDirectiveInstance() {
    const oldInstance = instance;
    instance = undefined;
    directive = undefined;
    oldInstance?.destroy?.();
  }

  injector.get(DestroyRef).onDestroy(destroyDirectiveInstance);

  function update(newDirective?: AgnosUIDirective<T>, newParams?: T) {
    if (newDirective !== directive) {
      void destroyDirectiveInstance();
      directive = newDirective;
      params = newParams;
      callDirective();
    } else if (newParams != params) {
      params = newParams;
      instance?.update?.(params as T);
    }
  }

  callDirective();
  return { update };
};

/**
 * A directive that allows the use of another directive with optional parameters.
 *
 * @template T - The type of the parameter that can be passed to the directive.
 *
 * @remarks
 * This directive uses a private instance of {@link useDirectiveForHost} to manage the directive and its parameter.
 */
@Directive({
  selector: '[dfUse]'
})
export class UseDirective<T> implements OnChanges {
  readonly use = input.required<AgnosUIDirective | DirectiveAndParam<T>>({ alias: 'dfUse' });
  private readonly useDirective = useDirectiveForHost<T>();

  /** @internal */
  ngOnChanges() {
    const use = this.use();
    const [directive, param] = Array.isArray(use) ? use : [use as any];
    this.useDirective.update(directive, param);
  }
}

/**
 * A directive that allows the use of multiple directives on a host element.
 *
 * @template T - A tuple type representing the directives and their optional parameters.
 */
@Directive({
  selector: '[dfUseMulti]'
})
export class UseMultiDirective<T extends any[]> implements OnChanges {
  /**
   * An input property that takes a tuple of directives and their optional parameters.
   */
  readonly useMulti = input.required<DirectivesAndOptParam<T>>({ alias: 'dfUseMulti' });

  private readonly useDirective = useDirectiveForHost<DirectivesAndOptParam<T>>();

  /** @internal */
  ngOnChanges() {
    this.useDirective.update(multiDirective, this.useMulti());
  }
}

/**
 * A flexible type representing either a direct DOM element, an Angular {@link ElementRef},
 * or a reactive accessor (signal/function) returning one of these.
 *
 * Accepts `null` or `undefined` to represent the absence of an element.
 * When a function is provided, it is called inside an Angular {@link effect} so that
 * changes to the underlying signal automatically re-apply the directive.
 */
export type HTMLElementOrRef =
  HTMLElement | ElementRef | null | undefined | (() => HTMLElement | ElementRef | null | undefined);

/**
 * Applies an AgnosUI directive to an arbitrary DOM element (not necessarily the host element)
 * and manages its lifecycle via an Angular {@link effect}.
 *
 * Unlike {@link useDirectiveForHost}, which targets the component's own host element,
 * this function lets you bind a directive to any element referenced by a signal, an
 * {@link ElementRef}, or a plain `HTMLElement`. The directive instance is automatically
 * created when the element becomes available and destroyed when the element changes or
 * the effect is cleaned up.
 *
 * @param element - The target element or a reactive accessor returning it.
 * @param directive - The AgnosUI directive to apply.
 * @param injector - The Angular {@link Injector} used to create the effect. Defaults to the
 *   current injection context.
 */
export const useDirectiveForElement = (
  element: HTMLElementOrRef,
  directive: AgnosUIDirective,
  injector: Injector = inject(Injector)
) => {
  effect(
    (onCleanup) => {
      const domRef = typeof element === 'function' ? element() : element;
      const domElement = domRef instanceof ElementRef ? domRef.nativeElement : domRef;
      if (domElement) {
        untracked(() => {
          const instance = directive(domElement);
          onCleanup(() => {
            instance?.destroy?.();
          });
        });
      }
    },
    { injector }
  );
};

/**
 * Uses multiple AgnosUI directives from an object (typically a widget instance) on their
 * corresponding DOM elements in a single call.
 *
 * This is a convenience wrapper around {@link useDirectiveForElement} designed for use with
 * widget objects that expose a `directives` map. It iterates over the provided `links` and
 * binds each directive to its target element.
 *
 * The `object` can either directly contain directive properties or expose them under a
 * `directives` key (the standard shape of AgnosUI widgets).
 *
 * @template U - The full type of the object (returned as-is for chaining).
 * @template T - A record mapping directive names to AgnosUI directives.
 *
 * @param object - The widget or directive map to read directives from.
 * @param links - A partial map of directive names to their target elements or element accessors.
 * @param injector - The Angular {@link Injector} used to create effects. Defaults to the
 *   current injection context.
 * @returns The original `object`, unchanged, for convenient chaining.
 */
export const useDirectivesForElements = <U, T extends { [K in keyof T]: AgnosUIDirective }>(
  object: U & (T | { directives: T }),
  links: {
    [K in keyof T]?: HTMLElementOrRef;
  },
  injector: Injector = inject(Injector)
): U => {
  const directives = 'directives' in object ? object.directives : object;
  for (const [key, signalElement] of Object.entries(links)) {
    useDirectiveForElement(signalElement as HTMLElementOrRef, directives[key as keyof T], injector);
  }
  return object;
};
