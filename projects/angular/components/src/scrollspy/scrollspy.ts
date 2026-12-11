import {
  afterNextRender,
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  model,
  Signal,
  untracked,
  ViewEncapsulation
} from '@angular/core';
import { DfScrollSpyProcessChanges, DfScrollSpyService } from './scrollspy.service';
import { DfScrollSpyConfig, SCROLLSPY_CONFIG_KEY } from './scrollspy.config';
import { RouterLink } from '@angular/router';
import { DfIcon, ɵcircleMinusSolid, ɵtriangleExclamationSolid } from '@design-factory/angular/icon';
import { injectWidgetConfig } from '@design-factory/angular/internals';

/**
 * The icon classes used for each item status.
 *
 * The status class carries the semantic color at rest, and lets the menu stylesheet take the icon over
 * to the row's foreground on hover / active / pressed.
 */
const DF_SCROLLSPY_STATUS_ICONS = {
  error: 'df-scrollspy-item-error',
  warning: 'df-scrollspy-item-warning'
} as const;

/**
 * The default, localizable text announced for each item status. The icon itself is decorative, so this
 * text is what carries the status to assistive technologies.
 */
const DF_SCROLLSPY_STATUS_I18N_DEFAULTS = {
  error: $localize`:@@df.scrollspy.status.error:Error`,
  warning: $localize`:@@df.scrollspy.status.warning:Warning`
} as const;

/**
 * The config key holding the announced text for each item status.
 */
const DF_SCROLLSPY_STATUS_CONFIG_KEYS = {
  error: 'errorStatusLabel',
  warning: 'warningStatusLabel'
} as const;

/**
 * Common interface for the scroll spy API.
 *
 * @internal
 */
export interface DfScrollSpyController {
  /** The currently active fragment id, empty string if none. */
  readonly active: Signal<string>;
  scrollTo(fragment: string | HTMLElement, options?: ScrollOptions): void;
}

/**
 * A menu item, used inside a {@link DfScrollSpyMenu}, that links a scroll spy menu entry to a fragment.
 *
 * Renders an `<a [routerLink]="[]" [fragment]>` so the entry is a real, shareable link that keeps the URL
 * in sync, and marks it with the `.df-active` class and `aria-current="location"` while its fragment is
 * active. Requires `@angular/router`.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-scrollspy-item',
  template: `
    <a
      class="df-scrollspy-item"
      [class.df-scrollspy-nested-item]="nested()"
      [class.df-active]="isActive()"
      [attr.aria-current]="isActive() ? 'location' : null"
      [routerLink]="[]"
      [fragment]="fragment()"
      (click)="scrollTo()"
    >
      <ng-content />
      @if (statusEffective(); as status) {
        <df-icon [class]="status.iconClass" [icon]="status.svg" />
        <span class="df-scrollspy-item-status-label">{{ status.label }}</span>
      }
    </a>
  `,
  imports: [RouterLink, DfIcon]
})
export class DfScrollSpyItem {
  private readonly scrollSpyMenu = inject(DfScrollSpyMenu);
  private readonly config = injectWidgetConfig<DfScrollSpyConfig>(SCROLLSPY_CONFIG_KEY);
  private readonly statusSvgs = {
    error: ɵcircleMinusSolid,
    warning: ɵtriangleExclamationSolid
  } as const;

  /**
   * The id of the associated fragment.
   */
  readonly fragment = input<string>();

  /**
   * Whether the entry is a sub-level entry, indented under the preceding top level one.
   *
   * A single level of nesting is supported: the indentation is purely presentational and has no effect
   * on activation.
   */
  readonly nested = input(false, { transform: booleanAttribute });

  /**
   * An optional status for the entry. When set, a matching icon is displayed at the end of the item.
   *
   * The icon is decorative: the status is announced through a visually hidden text and can be overridden with `statusLabel`.
   */
  readonly status = input<'error' | 'warning'>();

  /**
   * The text announced for the current `status`, appended to the entry's accessible name.
   *
   * Falls back to the config provided with `provideDfScrollSpyConfig`, then to the localized default.
   */
  readonly statusLabel = input<string>();

  /**
   * The icon classes and announced text for the current status, or `null` when there is no status to
   * show.
   *
   */
  private readonly statusEffective = computed(() => {
    const status = this.status();
    return status
      ? {
          iconClass: DF_SCROLLSPY_STATUS_ICONS[status],
          svg: this.statusSvgs[status],
          label:
            this.statusLabel() ??
            this.config()?.[DF_SCROLLSPY_STATUS_CONFIG_KEYS[status]] ??
            DF_SCROLLSPY_STATUS_I18N_DEFAULTS[status]
        }
      : null;
  });

  /**
   * Whether the associated fragment is the active one.
   *
   * Only the item owning the active fragment is active - a top level entry keeps its default state
   * while one of the nested entries below it is active.
   * This is also what backs `aria-current`, which must mark a single element.
   */
  readonly isActive = computed<boolean>(() => {
    const self = this.fragment();
    return !!self && this.scrollSpyMenu.active() === self;
  });

  /**
   * Scrolls to the associated fragment. No-op when the item has no fragment.
   */
  scrollTo(options?: ScrollOptions): void {
    const fragment = this.fragment();
    if (fragment) {
      this.scrollSpyMenu.scrollTo(fragment, options);
    }
  }
}

/**
 * An optional scroll spy menu component to build hierarchical menus
 * and simplify the [`DfScrollSpyItem`](#/components/scrollspy/api#DfScrollSpyItem) configuration.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-scrollspy-menu',
  template: `<ng-content select="df-scrollspy-item" />`,
  styles: "@use '@design-factory/components-styles/scrollspy';",
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'df-scrollspy-menu',
    role: 'navigation',
    '[attr.aria-label]': 'ariaLabel()'
  }
})
export class DfScrollSpyMenu implements DfScrollSpyController {
  private readonly fallbackRef = inject(DfScrollSpyService);

  /** Accessible name for the navigation landmark (`aria-label`). */
  readonly ariaLabel = input.required<string>({ alias: 'aria-label' });

  /**
   * The scroll spy whose active fragment drives this menu. Falls back to the injected service.
   */
  readonly scrollSpy = input<DfScrollSpy>();

  private readonly ref = computed<DfScrollSpyController>(() => this.scrollSpy() ?? this.fallbackRef);

  /**
   * The currently active fragment id, empty string if none.
   */
  readonly active = computed(() => this.ref().active());

  scrollTo(fragment: string | HTMLElement, options?: ScrollOptions): void {
    this.ref().scrollTo(fragment, options);
  }
}

/**
 * A directive to put on a scrollable container.
 *
 * It will instantiate a [`DfScrollSpyService`](#/components/scrollspy/api#DfScrollSpyService).
 *
 * @since 22.1
 */
@Directive({
  selector: '[dfScrollSpy]',
  exportAs: 'dfScrollSpy',
  host: {
    tabindex: '0',
    '[style.overflow-y]': '"auto"'
  },
  providers: [DfScrollSpyService]
})
export class DfScrollSpy implements DfScrollSpyController {
  private readonly service = inject(DfScrollSpyService);
  private readonly nativeElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /**
   * A function that is called when the `IntersectionObserver` detects a change.
   *
   * See [`DfScrollSpyOptions`](#/components/scrollspy/api#DfScrollSpyOptions) for more details.
   */
  readonly processChanges = input<DfScrollSpyProcessChanges>();

  /**
   * An `IntersectionObserver` root margin.
   */
  readonly rootMargin = input<string>();

  /**
   * The scroll behavior for the `.scrollTo()` method.
   */
  readonly scrollBehavior = input<'auto' | 'smooth'>();

  /**
   * An `IntersectionObserver` threshold.
   */
  readonly threshold = input<number | number[]>();

  /**
   * The currently active fragment id, empty string if none.
   *
   * This is a signal-backed model, so it can be read reactively and bound with `[(active)]`.
   * Setting it requests scrolling to the corresponding fragment.
   */
  readonly active = model<string>('');

  constructor() {
    let hasStarted = false;

    // The service owns the scrollspy state. Mirror service changes into the model without making the
    // model-to-service effect treat that mirror as a consumer request. Reading the model untracked is
    // important: a consumer changing `active` must be handled by the other effect below rather than
    // being immediately overwritten with the service's previous value. Before startup, the service's
    // empty default must not overwrite an initial model value.
    effect(() => {
      const serviceActive = this.service.active();
      if (hasStarted && untracked(this.active) !== serviceActive) {
        this.active.set(serviceActive);
      }
    });

    // A consumer can set the model to request programmatic navigation. The service update caused by
    // that navigation will be mirrored back above, but this equality check prevents a second scroll.
    effect(() => {
      const requested = this.active();
      if (requested && requested !== this.service.active()) {
        this.scrollTo(requested);
      }
    });

    afterNextRender(() => {
      hasStarted = true;
      const initialFragment = this.active();
      this.service.start({
        processChanges: this.processChanges(),
        root: this.nativeElement,
        rootMargin: this.rootMargin(),
        threshold: this.threshold(),
        ...(initialFragment && { initialFragment })
      });
    });
  }

  protected registerFragment(fragment: DfScrollSpyFragment): void {
    this.service.observe(fragment.id());
  }

  protected unregisterFragment(fragment: DfScrollSpyFragment): void {
    this.service.unobserve(fragment.id());
  }

  /**
   * Scrolls to a fragment that is identified by the `dfScrollSpyFragment` directive.
   * An id or an element reference can be passed.
   */
  scrollTo(fragment: string | HTMLElement, options?: ScrollOptions): void {
    const behavior = this.scrollBehavior();
    this.service.scrollTo(fragment, {
      ...(behavior && { behavior }),
      ...options
    });
  }
}

/**
 * A directive to put on a fragment observed inside a scrollspy container.
 *
 * @since 22.1
 */
@Directive({
  selector: '[dfScrollSpyFragment]',
  host: {
    '[id]': 'id()'
  }
})
export class DfScrollSpyFragment {
  private readonly scrollSpy = inject(DfScrollSpy);

  /**
   * The unique id of the fragment.
   * It must be a string unique to the document, as it will be set as the id of the element.
   */
  readonly id = input.required<string>({ alias: 'dfScrollSpyFragment' });

  constructor() {
    afterNextRender(() => {
      this.scrollSpy['registerFragment'](this);
    });
    inject(DestroyRef).onDestroy(() => this.scrollSpy['unregisterFragment'](this));
  }
}
