import { NgTemplateOutlet } from '@angular/common';
import {
  ApplicationRef,
  booleanAttribute,
  Component,
  createComponent,
  DOCUMENT,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  Injector,
  input,
  output,
  signal,
  TemplateRef,
  untracked,
  viewChild,
  ViewEncapsulation
} from '@angular/core';
import {
  AgnosWidgetDirective,
  AngularWidget,
  callWidgetFactory,
  useDirectiveForElement,
  useDirectiveForHost
} from '@design-factory/angular/internals';
import {
  createDropdown,
  type DropdownRole,
  type DropdownSize,
  type DropdownWidget
} from '@design-factory/core/components/dropdown';
import { resolveOverlayContainer } from '@design-factory/core/services/overlayContainer';
import { Placement } from '@design-factory/core/services/positioning';
import { ɵuseDfButtonStyles } from '@design-factory/angular/button';

/**
 * Supported placement values for the dropdown overlay.
 * @since 22.0
 */
export type DfDropdownPlacement = Placement;

/**
 * Available dropdown sizes.
 * @since 22.0
 */
export type DfDropdownSize = DropdownSize;

/**
 * Popup types that can be announced by the dropdown toggle through `aria-haspopup`.
 * @since 23.0
 */
export type DfDropdownRole = DropdownRole;

@Component({
  selector: 'df-dropdown-window',
  imports: [NgTemplateOutlet],
  template: `<ng-container *ngTemplateOutlet="content()" />`,
  host: {
    class: 'df-dropdown',
    '[class.df-show]': 'this.widget().state.opened()',
    '[class.df-dropdown-sm]': "this.widget().state.size() === 'sm'",
    '[class.df-dropdown-lg]': "this.widget().state.size() === 'lg'"
  }
})
/**
 * Internal host component used to render dropdown content in an overlay container.
 * It wires the menu directive to the host element and projects the dropdown template.
 *
 * @internal
 */
export class DfDropdownWindow {
  readonly injector = inject(Injector);
  readonly widget = input.required<AngularWidget<DropdownWidget>>();
  readonly content = input.required<TemplateRef<unknown>>();
}

/**
 * Dropdown is a component to provide a button combined to a menu with a list of options.
 * @since 22.0
 */
@Component({
  selector: 'df-dropdown',
  host: { class: 'df-dropdown-host', '[attr.role]': 'null' },
  styles: "@use '@design-factory/components-styles/dropdown';",
  encapsulation: ViewEncapsulation.None,
  template: `
    <ng-template #dropdownWindow>
      <ng-content />
    </ng-template>
  `
})
export class DfDropdown extends AgnosWidgetDirective<DropdownWidget> {
  /**
   * If `true`, the dropdown is open.
   *
   * @defaultValue `false`
   */
  readonly opened = input(false, { transform: booleanAttribute });

  /**
   * Event emitted when the open state changes.
   */
  readonly openedChange = output<boolean>();

  /**
   * The dropdown placement relative to its anchor.
   *
   * @defaultValue `['bottom-start', 'bottom-end', 'top-start', 'top-end']`
   */
  readonly placement = input<string | readonly DfDropdownPlacement[]>([
    'bottom-start',
    'bottom-end',
    'top-start',
    'top-end'
  ]);

  /**
   * Visual size configuration for dropdown items.
   *
   * @defaultValue `'md'`
   */
  readonly size = input<DfDropdownSize>('md');

  /**
   * Which element should contain the dropdown menu DOM element.
   * - `'body'`: the menu is appended to `document.body`, or to the closest open dialog when the toggle is inside one
   *   (useful when the toggle is inside an element that clips its content via `overflow` or creates a stacking context).
   * - `null` (default): the menu is rendered inline, where the dropdown is declared.
   *
   * @defaultValue `null`
   */
  readonly container = input<'body' | null>(null);

  /**
   * Role of the popup, also rendered as `aria-haspopup` on the toggle.
   *
   * When `null`, neither attribute is rendered, which is the expected value for content that is not one of these popup
   * types (e.g. a form or a list of links).
   *
   * @defaultValue `null`
   * @since 23.0
   */
  readonly role = input<DfDropdownRole | null>(null);

  private readonly dropdownWindow = viewChild.required<TemplateRef<unknown>>('dropdownWindow');

  private readonly toggleElement = signal<HTMLElement | undefined>(undefined);

  constructor() {
    super(
      callWidgetFactory(createDropdown, {
        events: {
          onOpenedChange: (opened) => this.openedChange.emit(opened)
        }
      })
    );
    ɵuseDfButtonStyles();
    useDirectiveForHost(this.directives.dropdownDirective);
    useDirectiveForElement(this.toggleElement, this.directives.anchorDirective);

    const applicationRef = inject(ApplicationRef);
    const document = inject(DOCUMENT);
    const elementInjector = inject(Injector);
    const environmentInjector = inject(EnvironmentInjector);
    const elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
    effect((onCleanup) => {
      if (this.state.opened()) {
        const container = this.container();
        untracked(() => {
          const parent =
            container === 'body'
              ? resolveOverlayContainer(this.toggleElement() ?? elementRef.nativeElement, document.body)
              : elementRef.nativeElement;
          const hostElement = parent.appendChild(document.createElement('df-dropdown-window'));
          const dropdownWindow = createComponent(DfDropdownWindow, {
            hostElement,
            elementInjector,
            environmentInjector
          });
          useDirectiveForElement(
            dropdownWindow.location.nativeElement,
            this.directives.menuDirective,
            dropdownWindow.injector
          );
          dropdownWindow.setInput('widget', this._agnosWidget);
          dropdownWindow.setInput('content', this.dropdownWindow());
          applicationRef.attachView(dropdownWindow.hostView);
          dropdownWindow.changeDetectorRef.detectChanges();
          onCleanup(() => {
            applicationRef.detachView(dropdownWindow.hostView);
            dropdownWindow.destroy();
            hostElement.remove();
          });
        });
      }
    });
  }

  /**
   * Toggles the dropdown menu visibility programmatically.
   */
  public toggle(): void {
    this.api.toggle();
  }

  /**
   * Opens the dropdown menu programmatically.
   */
  public open(): void {
    this.api.open();
  }

  /**
   * Closes the dropdown menu programmatically.
   */
  public close(): void {
    this.api.close();
  }

  /**
   * Get whether the dropdown menu is currently open.
   */
  public isOpen(): boolean {
    return this.state.opened();
  }
}
