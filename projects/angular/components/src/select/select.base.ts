import { NgTemplateOutlet } from '@angular/common';
import {
  ApplicationRef,
  afterRenderEffect,
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  createComponent,
  Directive,
  DOCUMENT,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  Injector,
  input,
  LOCALE_ID,
  output,
  type Signal,
  signal,
  TemplateRef,
  untracked,
  viewChild,
  ViewEncapsulation
} from '@angular/core';
import { DfSizeableFormFieldControl } from '@design-factory/angular/form-field';
import { ɵchevronDown, ɵchevronUp, ɵxmark } from '@design-factory/angular/icon';
import { DfInputGroup } from '@design-factory/angular/input';
import { DfOption, DfOptionGroup } from '@design-factory/angular/internals/option';
import { type AngularWidget, useComponentStyles, useDirectiveForElement } from '@design-factory/angular/internals';
import type { SelectWidget } from '@design-factory/core/components/select';
import { resolveOverlayContainer } from '@design-factory/core/services/overlayContainer';
import {
  DfSelectFooterTemplate,
  DfSelectHeaderTemplate,
  DfSelectOptionTemplate,
  DfSelectValueTemplate
} from './select-template';
import type {
  DfSelectEntry,
  DfSelectOption,
  DfSelectOptionGroup,
  DfSelectTemplateContext,
  DfSelectValue
} from './select.types';

@Component({
  selector: 'df-select-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/select';",
  template: ''
})
class DfSelectStyles {}

/** @internal */
export const defaultCompareWith = (a: DfSelectValue, b: DfSelectValue) => a === b;

/** @internal */
export const DF_SELECT_I18N_DEFAULTS = {
  ariaClearButtonLabel: $localize`:@@df.select.clear:Clear selection`
};

/** @internal */
export interface SelectOption<TValue extends DfSelectValue> extends DfSelectOption<TValue> {
  readonly declaration?: DfOption<TValue>;
  readonly index: number;
}

/** @internal */
export interface SelectGroup<TValue extends DfSelectValue> {
  readonly source: DfSelectOptionGroup<TValue> | DfOptionGroup;
  readonly label: string;
  readonly options: SelectOption<TValue>[];
}

/** @internal */
export type SelectTarget<TValue extends DfSelectValue> = SelectOption<TValue> | SelectGroup<TValue>;

/** @internal */
@Component({
  selector: 'df-select-window',
  imports: [NgTemplateOutlet],
  host: { class: 'df-select-window' },
  template: '<ng-container [ngTemplateOutlet]="content()" />'
})
export class ɵDfSelectWindow {
  readonly content = input.required<TemplateRef<unknown>>();
}

/**
 * Shared option, popup and navigation behavior for standard select variants.
 *
 * @internal
 */
@Directive({
  host: {
    class: 'df-select',
    '[class.df-select-sm]': 'sizeApplied() === "sm"',
    '[class.df-select-lg]': 'sizeApplied() === "lg"',
    '[class.df-select-invalid]': 'touchedInvalid()',
    '[class.df-select-disabled]': 'disabled()',
    '[class.df-select-readonly]': 'readonly()',
    '[attr.id]': 'null',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
    '[attr.aria-describedby]': 'null',
    '(focusout)': 'onFocusOut($event)'
  }
})
export abstract class DfSelectBase<TValue extends DfSelectValue = string> extends DfSizeableFormFieldControl {
  protected readonly xmarkIcon = ɵxmark;
  protected readonly chevronDownIcon = ɵchevronDown;
  protected readonly chevronUpIcon = ɵchevronUp;

  protected override readonly labelAssociatedThroughFor = true;

  private readonly inputGroup = inject(DfInputGroup, { optional: true });
  protected override readonly sizeApplied = computed(
    () => this.size() ?? this.inputGroup?.['sizeApplied']() ?? this.formField?.['sizeApplied']() ?? 'md'
  );

  /**
   * Array of primitives, option descriptors and one-level option groups, exclusive with option declarations.
   *
   * Primitives retain their value and use `String(value)` as their label, including within groups.
   * Option values must be non-null and unique under `compareWith`.
   * Omit this input to use declarations; explicitly binding null or undefined is invalid.
   */
  readonly options = input<readonly DfSelectEntry<TValue>[] | undefined, readonly DfSelectEntry<TValue>[]>(undefined, {
    transform: (options) => {
      if (!Array.isArray(options)) {
        throw new Error('df-select options must be an array.');
      }
      return options;
    }
  });
  /**
   * Compares non-null option and model values to determine identity, selection and uniqueness.
   *
   * Supply a comparator when equivalent objects do not share the same reference.
   *
   * @defaultValue `(a, b) => a === b`
   */
  readonly compareWith = input<(a: TValue, b: TValue) => boolean>(defaultCompareWith);
  /**
   * Removes the control from tab navigation and prevents opening, clearing and user selection changes.
   * Model writes remain supported.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });
  /**
   * Keeps the control focusable, but prevents opening, clearing and user selection changes.
   * Model writes remain supported; multiple select displays all selected tags without removal controls.
   *
   * @defaultValue `false`
   */
  readonly readonly = input(false, { transform: booleanAttribute });
  /**
   * Displays a clear button when the model is non-empty and the control is neither disabled nor readonly.
   * Clearing resets single select to null and multiple select to an empty array, even when required.
   *
   * @defaultValue `false`
   */
  readonly clearable = input(false, { transform: booleanAttribute });
  /**
   * Which element should contain the popup DOM element.
   * - `'body'`: appends the popup to `document.body`, or the closest open dialog when the select is inside one,
   *   to escape clipping ancestors.
   * - `null` (default): renders the popup inline, inside the select.
   *
   * @defaultValue `null`
   * @since 23.0
   */
  readonly container = input<'body' | null>(null);
  /**
   * Width of the popup.
   * - `'trigger'` (default): matches the trigger width; long options wrap.
   * - `'content'`: at least as wide as the trigger, grows to fit the options within the available space.
   *
   * @defaultValue `'trigger'`
   * @since 23.0
   */
  readonly popupWidth = input<'trigger' | 'content'>('trigger');
  /** Text displayed when no model value matches an available option. */
  readonly placeholder = input<string>();
  /**
   * Accessible name of the clear button.
   *
   * Overrides the scoped select configuration, falling back to the localized "Clear selection" label.
   */
  readonly ariaClearButtonLabel = input<string>();
  /**
   * Standalone accessible name, bound as `aria-label` and forwarded to the trigger and listbox.
   * Takes precedence over the associated DF label, unless `aria-labelledby` is supplied.
   */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });
  /**
   * Space-separated naming element IDs, bound as `aria-labelledby` on the trigger and listbox.
   * Takes precedence over `aria-label` and the associated DF label.
   */
  readonly ariaLabelledby = input<string>(undefined, { alias: 'aria-labelledby' });
  /** Emitted when focus leaves the composite control, excluding transitions between its trigger, tags and popup. */
  readonly touch = output<void>();
  /** Emitted when the popup changes from closed to open. */
  readonly open = output<void>();
  /** Emitted when the popup changes from open to closed; not emitted for the initial closed state. */
  // eslint-disable-next-line @angular-eslint/no-output-native
  readonly close = output<void>();

  protected readonly labelledByApplied = computed(
    () => this.ariaLabelledby() ?? (this.ariaLabel() === undefined ? this.associatedLabelId() : undefined)
  );
  private readonly declarations = contentChildren<DfOption<TValue>>(DfOption, { descendants: true });
  private readonly groups = contentChildren(DfOptionGroup, { descendants: true });
  private readonly optionTemplates = contentChildren<
    DfSelectOptionTemplate<TValue>,
    TemplateRef<DfSelectTemplateContext<TValue>>
  >(DfSelectOptionTemplate, { read: TemplateRef });
  private readonly valueTemplates = contentChildren<
    DfSelectValueTemplate<TValue>,
    TemplateRef<DfSelectTemplateContext<TValue>>
  >(DfSelectValueTemplate, { read: TemplateRef });
  private readonly headerTemplates = contentChildren<DfSelectHeaderTemplate, TemplateRef<unknown>>(
    DfSelectHeaderTemplate,
    { read: TemplateRef }
  );
  private readonly footerTemplates = contentChildren<DfSelectFooterTemplate, TemplateRef<unknown>>(
    DfSelectFooterTemplate,
    { read: TemplateRef }
  );
  protected readonly headerTemplate = computed(() => this.displayTemplate(this.headerTemplates()));
  protected readonly footerTemplate = computed(() => this.displayTemplate(this.footerTemplates()));
  protected readonly optionTemplate = computed(() => this.displayTemplate(this.optionTemplates()));
  protected readonly valueTemplate = computed(() => this.displayTemplate(this.valueTemplates()));
  protected readonly entries = computed(() => {
    const source = this.options();
    const declarations = this.declarations();
    if (source !== undefined && (declarations.length || this.groups().length)) {
      throw new Error('df-select cannot combine options with df-option or df-option-group declarations.');
    }
    const flat: SelectOption<TValue>[] = [];
    const entries: SelectTarget<TValue>[] = [];
    const compareWith = this.compareWith();
    const seen = compareWith === defaultCompareWith ? new Set<TValue>() : undefined;
    const add = (
      entry: DfSelectOptionGroup<TValue>['options'][number],
      disabled = false,
      declaration?: DfOption<TValue>
    ) => {
      if (entry == null) {
        throw new Error('df-select option values must not be null or undefined.');
      }
      const option =
        typeof entry === 'object' || typeof entry === 'function' ? entry : { value: entry, label: String(entry) };
      if (option.value == null) {
        throw new Error('df-select option values must not be null or undefined.');
      }
      if (seen ? seen.has(option.value) : flat.some((previous) => compareWith(previous.value, option.value))) {
        throw new Error('df-select option values must be unique under compareWith.');
      }
      // Unlike Set membership, strict equality does not match NaN.
      if (seen && !Number.isNaN(option.value)) {
        seen.add(option.value);
      }
      const normalized = { ...option, disabled: disabled || !!option.disabled, declaration, index: flat.length };
      flat.push(normalized);
      return normalized;
    };
    if (source !== undefined) {
      for (const entry of source) {
        if (entry !== null && typeof entry === 'object' && 'options' in entry) {
          if (entry.options.length) {
            entries.push({
              source: entry,
              label: entry.label,
              options: entry.options.map((option) => add(option, entry.disabled))
            });
          }
        } else {
          entries.push(add(entry));
        }
      }
    } else {
      const groups = new Map<DfOptionGroup, SelectGroup<TValue>>();
      for (const declaration of declarations) {
        const option = add(declaration.descriptor(), false, declaration);
        const parent = declaration.owningGroup();
        if (parent) {
          let group = groups.get(parent);
          if (!group) {
            group = { source: parent, label: parent.label(), options: [] };
            groups.set(parent, group);
            entries.push(group);
          }
          group.options.push(option);
        } else {
          entries.push(option);
        }
      }
    }
    return { entries, flat };
  });
  protected abstract readonly selected: Signal<SelectOption<TValue> | undefined>;
  protected abstract isSelected(option: SelectOption<TValue>): boolean;
  protected abstract commit(option: SelectTarget<TValue> | undefined, restoreFocus?: boolean): void;
  protected abstract resetValue(): void;
  protected readonly multiple: boolean = false;
  protected readonly navigationTargets = computed<readonly SelectTarget<TValue>[]>(() => this.entries().flat);

  protected readonly keyboardNavigation = signal(false);
  protected readonly activeTarget = signal<SelectTarget<TValue> | undefined>(undefined);
  protected readonly active = computed(() => {
    if (!this.state.opened()) {
      return undefined;
    }
    const target = this.activeTarget();
    const enabled = this.navigationTargets().filter((option) => !this.targetDisabled(option));
    return (
      enabled.find((option) => {
        if (!target) {
          return false;
        }
        return 'value' in target
          ? 'value' in option && this.compareWith()(option.value, target.value)
          : 'options' in option && option.source === target.source;
      }) ?? enabled[0]
    );
  });
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly popupTemplate = viewChild.required<TemplateRef<unknown>>('popup');
  private readonly popupElement = signal<HTMLElement | undefined>(undefined);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);
  private readonly locale = inject(LOCALE_ID);
  protected readonly widget: AngularWidget<SelectWidget>;

  protected get state(): AngularWidget<SelectWidget>['state'] {
    return this.widget.state;
  }

  protected get directives(): AngularWidget<SelectWidget>['directives'] {
    return this.widget.directives;
  }
  private typePrefix = '';
  private lastTypedAt = 0;

  // eslint-disable-next-line @angular-eslint/prefer-inject
  protected constructor(widget: AngularWidget<SelectWidget>) {
    super();
    useComponentStyles(DfSelectStyles);
    this.widget = widget;
    let wasOpened = false;
    effect(() => {
      const opened = this.state.opened();
      if (opened !== wasOpened) {
        wasOpened = opened;
        untracked(() => (opened ? this.open : this.close).emit());
      }
    });
    useDirectiveForElement(() => this.trigger().nativeElement, this.directives.anchorDirective);
    useDirectiveForElement(this.popupElement, this.directives.popupDirective);
    effect(() => {
      this.widget.patch({
        disabled: this.disabled(),
        readonly: this.readonly(),
        popupWidth: this.popupWidth(),
        ariaClearButtonLabel: this.ariaClearButtonLabel()
      });
      if (this.disabled() || this.readonly()) {
        this.widget.api.close();
      }
    });
    const applicationRef = inject(ApplicationRef);
    const elementInjector = inject(Injector);
    const environmentInjector = inject(EnvironmentInjector);
    effect((onCleanup) => {
      if (this.state.opened()) {
        const container = this.container();
        untracked(() => {
          const parent = container === 'body' ? resolveOverlayContainer(this.host, this.document.body) : this.host;
          const element = parent.appendChild(this.document.createElement('df-select-window'));
          const window = createComponent(ɵDfSelectWindow, {
            hostElement: element,
            elementInjector,
            environmentInjector
          });
          window.setInput('content', this.popupTemplate());
          applicationRef.attachView(window.hostView);
          window.changeDetectorRef.detectChanges();
          this.popupElement.set(element);
          onCleanup(() => {
            this.popupElement.set(undefined);
            applicationRef.detachView(window.hostView);
            window.destroy();
            element.remove();
          });
        });
      }
    });
    effect(() => {
      const popup = this.popupElement();
      if (popup && this.state.positioned()) {
        untracked(() => this.activeElement(popup)?.scrollIntoView({ block: 'nearest' }));
      }
    });
    afterRenderEffect({
      earlyRead: () => {
        if (this.keyboardNavigation() && this.state.positioned()) {
          const popup = this.popupElement();
          return popup ? this.activeElement(popup) : undefined;
        }
        return undefined;
      },
      write: (option) => {
        option()?.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  private activeElement(popup: HTMLElement) {
    const active = this.active();
    return active ? popup.querySelector<HTMLElement>(`[id="${this.optionId(active)}"]`) : undefined;
  }

  /**
   * Focuses the interactive trigger unless the control is disabled.
   *
   * @param options - Native focus options, such as `preventScroll`.
   */
  focus(options?: FocusOptions): void {
    if (!this.disabled()) {
      this.trigger().nativeElement.focus(options);
    }
  }

  private displayTemplate<T>(templates: readonly TemplateRef<T>[]) {
    if (templates.length > 1) {
      throw new Error('A select display slot accepts one template declared inside the select.');
    }
    return templates[0];
  }

  protected optionId(option: SelectTarget<TValue>) {
    return 'options' in option
      ? `${this.id()}-group-${this.entries().entries.indexOf(option)}`
      : `${this.id()}-option-${option.index}`;
  }

  protected targetDisabled(target: SelectTarget<TValue>) {
    return 'options' in target ? target.options.every((option) => option.disabled) : !!target.disabled;
  }

  protected context(option: SelectOption<TValue>, selectedValue = false): DfSelectTemplateContext<TValue> {
    return {
      $implicit: { value: option.value, label: option.label, disabled: !!option.disabled },
      selected: selectedValue || this.isSelected(option),
      active: !selectedValue && this.active() === option,
      disabled: !!option.disabled || this.disabled() || this.readonly()
    };
  }

  private openPopup(last = false) {
    if (this.disabled() || this.readonly()) {
      return;
    }
    const enabled = this.navigationTargets().filter((option) => !this.targetDisabled(option));
    const selected = this.selected();
    this.activeTarget.set(selected && !selected.disabled ? selected : last ? enabled.at(-1) : enabled[0]);
    this.typePrefix = '';
    this.widget.api.open();
  }

  protected toggle() {
    this.keyboardNavigation.set(false);
    if (this.state.opened()) {
      this.widget.api.close();
    } else {
      this.openPopup();
    }
  }

  protected clear() {
    if (!this.disabled() && !this.readonly()) {
      this.resetValue();
      this.widget.api.close();
      this.focus();
    }
  }

  protected onFocusOut(event?: FocusEvent) {
    const focused = event ? (event.relatedTarget as Node | null) : this.document.activeElement;
    if (!this.host.contains(focused) && !this.popupElement()?.contains(focused)) {
      this.widget.api.close();
      this.touch.emit();
    }
  }

  protected onKeydown(event: KeyboardEvent) {
    if (this.disabled() || this.readonly() || event.isComposing) {
      return;
    }
    this.keyboardNavigation.set(true);
    const key = event.key;
    if (key === 'Tab') {
      if (this.state.opened()) {
        this.widget.api.close();
      }
      return;
    }
    if (event.altKey && key === 'ArrowUp') {
      if (this.state.opened()) {
        event.preventDefault();
        this.widget.api.close();
      }
      return;
    }
    if (key === 'ArrowDown' || key === 'ArrowUp' || (this.state.opened() && (key === 'Home' || key === 'End'))) {
      event.preventDefault();
      this.typePrefix = '';
      if (!this.state.opened()) {
        this.openPopup(key === 'ArrowUp');
        return;
      }
      const enabled = this.navigationTargets().filter((option) => !this.targetDisabled(option));
      const index = enabled.indexOf(this.active()!);
      const next = key === 'Home' ? 0 : key === 'End' ? enabled.length - 1 : index + (key === 'ArrowDown' ? 1 : -1);
      this.activeTarget.set(enabled.length ? enabled[(next + enabled.length) % enabled.length] : undefined);
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      if (this.state.opened()) {
        this.commit(this.active());
      } else {
        this.openPopup();
      }
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      const now = Date.now();
      this.typePrefix = (now - this.lastTypedAt < 700 ? this.typePrefix : '') + key.toLocaleLowerCase(this.locale);
      this.lastTypedAt = now;
      const repeated = [...this.typePrefix].every((character) => character === this.typePrefix[0]);
      const prefix = repeated ? this.typePrefix[0] : this.typePrefix;
      const enabled = this.entries().flat.filter((option) => !option.disabled);
      const target = this.state.opened() ? this.active() : this.selected();
      const current = target && 'value' in target ? target : undefined;
      const start = Math.max(0, enabled.indexOf(current!) + (repeated ? 1 : 0));
      const ordered = [...enabled.slice(start), ...enabled.slice(0, start)];
      const match = ordered.find((option) => option.label.toLocaleLowerCase(this.locale).startsWith(prefix));
      if (match) {
        if (this.state.opened() || this.multiple) {
          if (!this.state.opened()) {
            this.widget.api.open();
          }
          this.activeTarget.set(match);
        } else {
          this.commit(match);
        }
      }
    }
  }
}
