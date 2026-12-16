import { useDfTabSetStyles } from './tabset-styles';
import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  DestroyRef,
  effect,
  ElementRef,
  forwardRef,
  inject,
  input,
  linkedSignal,
  model,
  TemplateRef,
  viewChild,
  viewChildren
} from '@angular/core';
import {
  booleanUndefinedAttribute,
  injectWidgetConfig,
  suppressInitialTransition,
  toAngularSignal
} from '@design-factory/angular/internals';
import { DfTab } from './tab';
import { DfTabClose } from './tab-close';
import { TABSET_CONFIG_KEY, type DfTabSetConfig } from './tabset.config';
import { DfTabSetOutlet } from './tabset-outlet';
import { useTabSetTransition } from './tabset-transition';
import { useTabSetFocus } from './tabset-focus';
import { ɵuseDfButtonStyles } from '@design-factory/angular/button';

/**
 * Decides whether a user may switch from the current tab ID to the requested tab ID.
 *
 * @since 22.1
 */
export type DfTabSetCanSelect = (selection: {
  current: string | undefined;
  next: string;
}) => boolean | Promise<boolean>;

/**
 * Displays related content in tabs and shows the selected tab's panel. It manages selection with a bindable
 * `selected` model, letting the application choose a tab or respond when the user switches tabs.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-tabset',
  imports: [NgTemplateOutlet, DfTabClose],
  host: {
    class: 'df-tabset',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null'
  },
  template: `
    <ng-content select="df-tab" />
    <div
      class="df-tabset-list"
      [class.df-tabset-justified]="alignment() === 'justified'"
      role="tablist"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledBy()"
      (focusout)="focus.onFocusOut($event)"
    >
      @for (tab of tabs(); track tab) {
        <button
          #trigger
          type="button"
          class="df-tabset-tab"
          role="tab"
          [id]="tab.id()"
          [attr.aria-label]="tab.ariaLabel()"
          [attr.aria-describedby]="tab.ariaDescribedBy()"
          [attr.aria-keyshortcuts]="tab.closable() && !tab.disabled() ? 'Delete' : null"
          [disabled]="tab.disabled()"
          [attr.aria-disabled]="tab.disabled()"
          [attr.aria-selected]="tab.isSelected()"
          [attr.aria-controls]="tab.panelId()"
          [tabIndex]="focus.tabIndex(tab)"
          (focus)="focus.onFocus(tab)"
          (keydown)="onKeyDown($event, tab)"
          (click)="select(tab)"
        >
          <span class="df-tabset-label">
            @if (tab.labelTemplate(); as label) {
              <ng-container [ngTemplateOutlet]="label" />
            } @else {
              {{ tab.label() }}
            }
          </span>
          @if (tab.closable()) {
            <span dfTabClose [disabled]="tab.disabled()" (closeRequested)="tab.closeRequested.emit()"></span>
          }
        </button>
      }
    </div>
    @if (!panelOutlet()) {
      <ng-container [ngTemplateOutlet]="panels" />
    }
    <ng-template #panels>
      @for (tab of tabs(); track tab) {
        <div
          #panel
          class="df-tabset-panel"
          [class.df-tabset-animated]="animationEnabled()"
          role="tabpanel"
          [id]="tab.panelId()"
          [attr.aria-labelledby]="tab.id()"
          [hidden]="tab !== displayedTab()"
          [inert]="!tab.isSelected()"
          [attr.aria-hidden]="tab.isSelected() ? null : true"
        >
          @if (contentTabs().includes(tab)) {
            <ng-container [ngTemplateOutlet]="tab.contentTemplate() ?? null" />
          }
        </div>
      }
    </ng-template>
  `
})
export class DfTabSet {
  /**
   * Selected tab ID. Supports `[(selected)]` and the associated `selectedChange` output.
   * An absent, unknown, removed or disabled ID falls back to the first enabled tab, or `undefined` when none exist.
   * Direct updates bypass `canSelect`. Selection changes before panel fades finish.
   */
  readonly selected = model<string>();

  /**
   * Guards clicks and keyboard activation. Return `true` to allow selection, or `false` to keep the current tab.
   * While a promise is pending, selection is unchanged and further activations are ignored.
   * A thrown error or rejected promise cancels selection. Direct `selected` updates and initial selection bypass the guard.
   */
  readonly canSelect = input<DfTabSetCanSelect>();

  /** Aligns content-sized tabs to the start, or gives tabs equal widths across the row. */
  readonly alignment = input<'start' | 'justified'>('start');

  /**
   * Fades out the previous panel, then fades in the selected panel. Respects reduced-motion preferences.
   * An explicit value overrides DI configuration; `undefined` inherits it. Initial rendering does not fade.
   * @defaultValue true
   */
  readonly animated = input(undefined, { transform: booleanUndefinedAttribute });

  /** Optional outlet for rendering panels elsewhere. When omitted, panels render inside the tabset. */
  readonly panelOutlet = input<DfTabSetOutlet>();

  /**
   * Retains a tab's content after switching away from it. Defaults to `false`.
   * Content is created on first display, even when retained. Retained components stay alive while hidden.
   * Individual tabs can override this setting. Removing a tab releases its content.
   */
  readonly keepContent = input(false, { transform: booleanAttribute });

  /** Accessible name of the tab list. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });

  /** ID of the visible label for the tab list. Takes precedence over `aria-label`. */
  // eslint-disable-next-line @angular-eslint/no-input-rename -- Exposes the native ARIA attribute name.
  readonly ariaLabelledBy = input<string>(undefined, { alias: 'aria-labelledby' });

  private readonly config = toAngularSignal(injectWidgetConfig<DfTabSetConfig>(TABSET_CONFIG_KEY));
  protected readonly animationEnabled = computed(() => this.animated() ?? this.config()?.animated ?? true);
  private readonly projectedTabs = contentChildren<DfTab>(forwardRef(() => DfTab));
  // Angular queries can expose projected @for children before their required inputs are assigned (NG0950).
  // Follow the Angular team's workaround: each child marks itself initialized in ngOnInit, and the query
  // is filtered before reading its inputs. This also handles children added later.
  // Avoid afterNextRender/afterRenderEffect here: selection must also work during SSR, where they do not run.
  // https://github.com/angular/angular/issues/59067#issuecomment-2880931140
  protected readonly tabs = computed(() => this.projectedTabs().filter((tab) => tab.initialized()));
  /** @internal */
  readonly selectedTab = computed(() => this.tabs().find((tab) => tab.id() === this.selected()));
  private readonly panelElements = viewChildren<ElementRef<HTMLElement>>('panel');
  protected readonly displayedTab = useTabSetTransition({
    selected: this.selectedTab,
    panels: this.panelElements,
    animated: this.animationEnabled
  });
  protected readonly contentTabs = linkedSignal({
    source: () => ({ tabs: this.tabs(), displayed: this.displayedTab(), keepContent: this.keepContent() }),
    computation: ({ tabs, displayed, keepContent }, previous): readonly DfTab[] =>
      // Retain only content that was already rendered, and release removed tabs or disabled retention.
      tabs.filter((tab) => tab === displayed || ((tab.keepContent() ?? keepContent) && previous?.value.includes(tab)))
  }).asReadonly();
  private readonly panelsTemplate = viewChild<TemplateRef<unknown>>('panels');
  private readonly triggers = viewChildren<ElementRef<HTMLButtonElement>>('trigger');
  protected readonly focus = useTabSetFocus({
    items: this.tabs,
    selected: this.selectedTab,
    disabled: (tab) => tab.disabled(),
    element: (tab) => this.triggers()[this.tabs().indexOf(tab)]?.nativeElement
  });
  private readonly destroyRef = inject(DestroyRef);
  private selecting = false;

  constructor() {
    suppressInitialTransition();
    ɵuseDfButtonStyles();

    // Keep the external outlet connected to this tabset's panels, clearing it when disconnected.
    effect((onCleanup) => {
      const outlet = this.panelOutlet();
      if (outlet) {
        outlet.content.set(this.panelsTemplate() ?? null);
        onCleanup(() => outlet.content.set(null));
      }
    });

    effect(() => {
      // Wait for all tabs to initialize before choosing a fallback selection.
      if (this.tabs().length !== this.projectedTabs().length) {
        return;
      }
      const selectedTab = this.selectedTab();
      if (!selectedTab || selectedTab.disabled()) {
        this.selected.set(
          this.tabs()
            .find((tab) => !tab.disabled())
            ?.id()
        );
      }
    });
    useDfTabSetStyles();
  }

  protected onKeyDown(event: KeyboardEvent, tab: DfTab): void {
    if (event.key === 'Delete' && tab.closable() && !tab.disabled()) {
      tab.closeRequested.emit();
    }
    this.focus.onKeyDown(event, tab);
  }

  protected async select(tab: DfTab): Promise<void> {
    if (this.selecting || tab.disabled() || tab === this.selectedTab()) {
      return;
    }

    const current = this.selected();
    const next = tab.id();
    let allowed: boolean;
    this.selecting = true;
    try {
      const decision = this.canSelect()?.({ current, next }) ?? true;
      allowed = typeof decision === 'boolean' ? decision : await decision;
    } catch {
      return;
    } finally {
      this.selecting = false;
    }

    // The selected tab or available tabs may have changed while awaiting the guard.
    if (
      allowed &&
      !this.destroyRef.destroyed &&
      this.selected() === current &&
      this.tabs().includes(tab) &&
      tab.id() === next &&
      !tab.disabled()
    ) {
      this.selected.set(next);
    }
  }
}
