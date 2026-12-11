import { beforeEach, describe, expect, test } from 'vitest';
import type { AlertWidget } from './alert';
import { createAlert } from './alert';
import type { WidgetState } from '../../types';
import { promiseWithResolve } from '../../utils/internal/promise';

describe(`Alert`, () => {
  let alert: AlertWidget;
  let state: WidgetState<AlertWidget>;

  beforeEach(() => {
    alert = createAlert();
    alert.state$.subscribe((newState) => {
      state = newState;
    });
  });

  test(`should create alert with a default state`, () => {
    expect(state).toEqual({
      className: '',
      dismissible: false,
      visible: true,
      hidden: false,
      ariaCloseButtonLabel: 'Close',
      animated: true,
      type: 'warning',
      appearance: 'default',
      size: 'md',
      expandLabel: 'Show more',
      collapseLabel: 'See less',
      expandable: false,
      expanded: false,
      role: 'alert'
    });
  });

  test('should allow dismissal to be enabled', () => {
    alert.patch({ dismissible: true });
    expect(state.dismissible).toBe(true);
  });

  test(`should close on method call`, async () => {
    const element = document.createElement('div');
    alert.directives.transitionDirective(element);
    expect(state.visible).toBe(true);
    await alert.api.close();
    expect(state.visible).toBe(false);
    expect(state.hidden).toBe(true);
  });

  test(`should open on method call`, async () => {
    const element = document.createElement('div');
    alert.directives.transitionDirective(element);
    alert.patch({ visible: false });
    expect(state.visible).toBe(false);
    await alert.api.open();
    expect(state.visible).toBe(true);
    expect(state.hidden).toBe(false);
  });

  test('should update alert-specific state when patched', () => {
    alert.patch({
      type: 'danger',
      appearance: 'banner',
      size: 'lg',
      expandable: true
    });

    expect(state.type).toBe('danger');
    expect(state.appearance).toBe('banner');
    expect(state.size).toBe('lg');
    expect(state.expandable).toBe(true);
    expect(state.role).toBe('alert');
  });

  test('should update role based on alert type', () => {
    const expectedRoles = {
      success: 'status',
      info: 'status',
      tip: 'status',
      warning: 'alert',
      danger: 'alert'
    } as const;

    for (const [type, role] of Object.entries(expectedRoles)) {
      alert.patch({ type: type as keyof typeof expectedRoles });
      expect(state.role).toBe(role);
    }
  });

  test('should ignore expanded state when alert is not expandable', () => {
    alert.patch({ expanded: true });
    expect(state.expanded).toBe(false);
  });

  test('should update expanded state when alert is expandable', () => {
    alert.patch({ expandable: true, expanded: true });
    expect(state.expandable).toBe(true);
    expect(state.expanded).toBe(true);

    alert.patch({ expanded: false });
    expect(state.expanded).toBe(false);
  });

  test('should emit events on change of the visibility', async () => {
    let onShownCounter = 0;
    let onHiddenCounter = 0;
    let onVisibleChangeCounter = 0;
    let promiseOnShown = promiseWithResolve();
    let promiseOnHidden = promiseWithResolve();
    const element = document.createElement('div');
    element.innerHTML = '<div>body</div>';
    const alertEvents = createAlert({
      props: {
        onShown() {
          promiseOnShown.resolve();
          onShownCounter++;
          promiseOnShown = promiseWithResolve();
        },
        onHidden() {
          promiseOnHidden.resolve();
          onHiddenCounter++;
          promiseOnHidden = promiseWithResolve();
        },
        onVisibleChange() {
          onVisibleChangeCounter++;
        }
      }
    });
    alertEvents.directives.transitionDirective(element);

    void alertEvents.api.close();
    await promiseOnHidden.promise;
    expect(onVisibleChangeCounter).toBe(1);
    expect(onShownCounter).toBe(0);
    expect(onHiddenCounter).toBe(1);

    void alertEvents.api.open();
    await promiseOnShown.promise;
    expect(onVisibleChangeCounter).toBe(2);
    expect(onShownCounter).toBe(1);
    expect(onHiddenCounter).toBe(1);
  });

  test('should emit collapse events when expanded state changes', async () => {
    let onExpandedCounter = 0;
    let onCollapsedCounter = 0;
    let onExpanded = promiseWithResolve();
    let onCollapsed = promiseWithResolve();

    const element = document.createElement('div');
    element.innerHTML = '<div>body</div>';

    const alertEvents = createAlert({
      props: {
        expandable: true,
        onExpanded() {
          onExpandedCounter++;
          onExpanded.resolve();
          onExpanded = promiseWithResolve();
        },
        onCollapsed() {
          onCollapsedCounter++;
          onCollapsed.resolve();
          onCollapsed = promiseWithResolve();
        }
      }
    });
    alertEvents.directives.collapseDirective(element);

    alertEvents.patch({ expanded: true });
    await onExpanded.promise;
    expect(onExpandedCounter).toBe(1);
    expect(onCollapsedCounter).toBe(0);

    alertEvents.patch({ expanded: false });
    await onCollapsed.promise;
    expect(onExpandedCounter).toBe(1);
    expect(onCollapsedCounter).toBe(1);
  });
});
