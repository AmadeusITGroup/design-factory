import {
  booleanAttribute,
  Component,
  computed,
  contentChild,
  Directive,
  inject,
  input,
  OnInit,
  output,
  signal,
  TemplateRef
} from '@angular/core';
import { booleanUndefinedAttribute } from '@design-factory/angular/internals';
import { generateId } from '@design-factory/core/utils/id';
import { DfTabSet } from './tabset';

/**
 * Non-interactive tab label, for example an icon and text.
 *
 * @since 22.1
 */
@Directive({ selector: 'ng-template[dfTabLabel]' })
export class DfTabLabel {}

/**
 * Tab content, created when selected and optionally preserved by `keepContent` on the tab or tabset.
 *
 * @since 22.1
 */
@Directive({ selector: 'ng-template[dfTabContent]' })
export class DfTabContent {}

/**
 * Declares a tab and its templates inside a {@link DfTabSet}.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-tab',
  template: '',
  // The ID belongs to the rendered tab button, not this hidden declaration.
  host: { hidden: '', '[attr.id]': 'null', '[attr.aria-label]': 'null', '[attr.aria-describedby]': 'null' }
})
export class DfTab implements OnInit {
  private readonly tabset = inject(DfTabSet);

  /** Whether this tab is selected, even when its content is retained in the background. */
  readonly isSelected = computed(() => this.tabset.selectedTab() === this);

  /** ID used for selection and the rendered tab button. Generated when omitted. */
  readonly id = input(generateId());

  /** Plain text label. A `dfTabLabel` template takes precedence. */
  readonly label = input('');

  /** Accessible name of the tab. When omitted, uses the text from `label` or `dfTabLabel`. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });

  /** IDs of elements describing the tab, forwarded to the rendered tab button. */
  // eslint-disable-next-line @angular-eslint/no-input-rename -- Exposes the native ARIA attribute name.
  readonly ariaDescribedBy = input<string>(undefined, { alias: 'aria-describedby' });

  /** Disables selection and excludes the tab from keyboard navigation. */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * Overrides the tabset's `keepContent` setting. When omitted or `undefined`, inherits the tabset setting.
   * Use `keepContent` to preserve this tab's content or `[keepContent]="false"` to destroy it on deselection.
   */
  readonly keepContent = input(undefined, { transform: booleanUndefinedAttribute });

  /** Shows a close control. Clicking it, or pressing Delete on the focused tab, emits `closeRequested`. */
  readonly closable = input(false, { transform: booleanAttribute });

  /**
   * Emits when the user clicks the close icon or presses Delete on an enabled, closable tab.
   * The application owns removal and confirmation. Removing the selected tab selects the first enabled tab.
   * Removing a focused tab moves focus to the next enabled tab, or the previous enabled tab if none follows.
   */
  readonly closeRequested = output<void>();

  /** @internal Signals that Angular has assigned the inputs; see the query workaround in DfTabSet. */
  readonly initialized = signal(false);

  /** @internal */
  readonly labelTemplate = contentChild(DfTabLabel, { read: TemplateRef });
  /** @internal */
  readonly contentTemplate = contentChild(DfTabContent, { read: TemplateRef });
  /** @internal */
  readonly panelId = computed(() => `${this.id()}-panel`);

  ngOnInit(): void {
    this.initialized.set(true);
  }
}
