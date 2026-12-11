import { createComponent, DestroyRef, EnvironmentInjector, inject, type Type } from '@angular/core';

const registeredStyles = new WeakMap<EnvironmentInjector, Set<Type<unknown>>>();

/**
 * Registers a style-only component without inserting its host into the rendered view.
 * The carrier is shared by consumers of the same environment injector and destroyed with that injector.
 */
export function useComponentStyles(component: Type<unknown>): void {
  const injector = inject(EnvironmentInjector);

  let styles = registeredStyles.get(injector);
  if (!styles) {
    styles = new Set();
    registeredStyles.set(injector, styles);
  }

  if (styles.has(component)) {
    return;
  }

  const carrier = createComponent(component, { environmentInjector: injector });
  styles.add(component);
  injector.get(DestroyRef).onDestroy(() => carrier.destroy());
}
