import { NgTemplateOutlet } from '@angular/common';
import {
  afterRenderEffect,
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  input,
  linkedSignal,
  LOCALE_ID,
  model,
  signal,
  viewChild,
  viewChildren
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import { DfIconButton } from '@design-factory/angular/button';
import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormFieldControl } from '@design-factory/angular/form-field';
import { DfIcon } from '@design-factory/angular/icon';
import { callWidgetFactory } from '@design-factory/angular/internals';
import { ɵDfOptionContent } from '@design-factory/angular/internals/option';
import { DfTag, DfTagButton } from '@design-factory/angular/tag';
import { ɵDfOverflowTooltipTrigger } from '@design-factory/angular/tooltip/overflow';
import { createSelect } from '@design-factory/core/components/select';
import {
  defaultCompareWith,
  DF_SELECT_I18N_DEFAULTS,
  DfSelectBase,
  type SelectGroup,
  type SelectOption,
  type SelectTarget
} from './select.base';
import type { DfSelectValue } from './select.types';
import type { DfSelectConfig } from './select.config';

const DF_MULTI_SELECT_I18N_DEFAULTS = (): DfSelectConfig => {
  const listFormatter = new Intl.ListFormat(inject(LOCALE_ID));
  return {
    ...DF_SELECT_I18N_DEFAULTS,
    seeLessLabel: $localize`:@@df.multi-select.seeLess:See less`,
    overflowLabel: (count) => $localize`:@@df.multi-select.overflow:+${count}. Show all selected values`,
    selectionLabel: (options) => listFormatter.format(options.map((option) => option.label)),
    tagLabel: (label) => $localize`${label}. Press Delete to remove`
  };
};

/**
 * Non-editable multiple-value select with checkbox choices and removable tags.
 * Uses the same options, templates and configuration as DfSelect; an empty array means no selection.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-multi-select',
  imports: [
    NgTemplateOutlet,
    ɵDfOptionContent,
    DfIcon,
    DfIconButton,
    DfCheckbox,
    DfTag,
    DfTagButton,
    ɵDfOverflowTooltipTrigger
  ],
  providers: [{ provide: DfFormFieldControl, useExisting: DfMultiSelect }],
  host: {
    class: 'df-multi-select',
    '[class.df-multi-select-expanded]': 'expandedApplied()'
  },
  templateUrl: './multi-select.html'
})
export class DfMultiSelect<TValue extends DfSelectValue = string>
  extends DfSelectBase<TValue>
  implements FormValueControl<TValue[]>
{
  /**
   * Selected application values, in selection order, supporting two-way binding through `valueChange`.
   *
   * Matched values render as tags; unmatched values remain in the model without a tag.
   * Duplicate values under `compareWith` render only once.
   *
   * @defaultValue `[]`
   */
  readonly value = model<TValue[]>([]);

  /**
   * Label of the disclosure button when all selected tags are shown.
   *
   * Overrides the scoped select configuration, falling back to the localized "See less" label.
   */
  readonly seeLessLabel = input<string>();
  /**
   * Formats the overflow button's accessible label from the hidden selection count.
   *
   * Include the visible `+N` text in the returned label.
   * Overrides the scoped select configuration; the localized fallback is "+N. Show all selected values".
   */
  readonly overflowLabel = input<(count: number) => string>();
  /**
   * Formats the combobox's accessible description from matched, deduplicated options in selection order.
   *
   * Overrides the scoped select configuration.
   * The fallback formats the option labels with `Intl.ListFormat` using Angular's `LOCALE_ID`.
   */
  readonly selectionLabel = input<(options: readonly { readonly label: string }[]) => string>();
  /**
   * Formats a removable selected tag's accessible label from its full option label.
   *
   * Overrides the scoped select configuration; the localized fallback is "{label}. Press Delete to remove".
   * Disabled, readonly and individually disabled tags use their plain option label instead.
   */
  readonly tagLabel = input<(label: string) => string>();
  /**
   * Enables select-all checkbox rows on option groups, including keyboard navigation and indeterminate state.
   *
   * Group toggles affect only enabled options. Otherwise group headings are non-selectable.
   *
   * @defaultValue `false`
   */
  readonly selectableGroups = input(false, { transform: booleanAttribute });

  protected override readonly multiple = true;
  private readonly optionsByValue = computed(() => {
    if (this.compareWith() !== defaultCompareWith) {
      return undefined;
    }
    return new Map(
      this.entries()
        .flat.filter((option) => !Number.isNaN(option.value))
        .map((option) => [option.value, option])
    );
  });
  private readonly matchedOptions = computed(() => {
    const options = this.entries().flat;
    if (!options.length) {
      return [];
    }
    const optionsByValue = this.optionsByValue();
    const compareWith = this.compareWith();
    return this.value().map((value) =>
      optionsByValue ? optionsByValue.get(value) : options.find((option) => compareWith(option.value, value))
    );
  });
  protected readonly selectedOptions = computed(() => [
    ...new Set(this.matchedOptions().filter((option) => option !== undefined))
  ]);
  private readonly selectedOptionSet = computed(() => new Set(this.selectedOptions()));
  private readonly groupSelections = computed(() => {
    const selections = new Map<SelectGroup<TValue>, { checked: boolean; indeterminate: boolean }>();
    for (const entry of this.entries().entries) {
      if ('options' in entry) {
        const enabled = entry.options.filter((option) => !option.disabled);
        const count = enabled.filter((option) => this.isSelected(option)).length;
        selections.set(entry, {
          checked: enabled.length > 0 && count === enabled.length,
          indeterminate: count > 0 && count < enabled.length
        });
      }
    }
    return selections;
  });
  private readonly tagKeys = linkedSignal<SelectOption<TValue>[], object[]>({
    source: this.selectedOptions,
    computation: (options, previous) => {
      const compareWith = this.compareWith();
      if (compareWith === defaultCompareWith) {
        const keys = new Map(previous?.source.map((option, index) => [option.value, previous.value[index]]));
        return options.map((option) => keys.get(option.value) ?? {});
      }
      return options.map((option) => {
        const index = previous?.source.findIndex((previous) => compareWith(previous.value, option.value)) ?? -1;
        return previous?.value[index] ?? {};
      });
    }
  });
  protected override readonly selected = computed(() => this.selectedOptions()[0]);
  protected override readonly navigationTargets = computed(() =>
    this.selectableGroups()
      ? this.entries().entries.flatMap((entry) => ('options' in entry ? [entry, ...entry.options] : [entry]))
      : this.entries().flat
  );
  private readonly tags = viewChildren<DfTag, ElementRef<HTMLElement>>(DfTag, { read: ElementRef });
  private readonly valuesElement = viewChild.required<ElementRef<HTMLElement>>('values');
  private readonly overflowMeasure = viewChild.required('overflowMeasure', {
    read: ElementRef<HTMLElement>
  });
  private readonly overflowText = viewChild.required<ElementRef<HTMLElement>>('overflowText');
  private readonly visibleCount = signal(0);
  protected readonly hiddenCount = computed(() => Math.max(0, this.selectedOptions().length - this.visibleCount()));
  private readonly expanded = linkedSignal<number, boolean>({
    source: () => this.selectedOptions().length,
    computation: (count, previous) => count > 0 && (previous?.value ?? false)
  });
  private readonly expandedApplied = computed(() => this.readonly() || this.expanded());
  private readonly disclosureLabel = computed(() =>
    this.expanded() ? this.state.seeLessLabel() : this.state.overflowLabel()(this.hiddenCount())
  );
  private readonly selectionDescription = computed(() => this.state.selectionLabel()(this.selectedOptions()));
  private readonly tagToFocus = signal<SelectOption<TValue> | undefined>(undefined);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    super(callWidgetFactory(createSelect, { defaultConfig: DF_MULTI_SELECT_I18N_DEFAULTS() }));
    effect(() => {
      this.widget.patch({
        seeLessLabel: this.seeLessLabel(),
        overflowLabel: this.overflowLabel(),
        selectionLabel: this.selectionLabel(),
        tagLabel: this.tagLabel()
      });
    });
    afterRenderEffect({
      write: () => {
        const option = this.tagToFocus();
        if (!option) {
          return;
        }
        if (this.disabled() || this.readonly()) {
          this.tagToFocus.set(undefined);
          return;
        }
        const options = this.selectedOptions();
        const index = options.findIndex((selected) => this.compareWith()(selected.value, option.value));
        this.tagToFocus.set(undefined);
        const tag = this.tags()[index]?.nativeElement;
        if (tag && !options[index].disabled) {
          tag.focus();
        } else {
          this.focus();
        }
      }
    });
    afterRenderEffect({
      // Measuring tag widths depends on the space cap written in the same pass.
      mixedReadWrite: (onCleanup) => {
        const container = this.valuesElement().nativeElement;
        const tags = this.tags().map((tag) => tag.nativeElement);
        const measure = this.overflowMeasure().nativeElement;
        const text = this.overflowText().nativeElement;
        const readonly = this.readonly();
        // Batch all badge labels out of flow, leaving only the button's padding in its measured width.
        const overflowLabels = tags.map((_, index) => {
          const label = text.ownerDocument.createElement('span');
          label.style.position = 'absolute';
          label.textContent = `+${index + 1}`;
          return label;
        });
        text.replaceChildren(...overflowLabels);
        const update = () => {
          const available = container.getBoundingClientRect().width;
          const gap = Number.parseFloat(getComputedStyle(container).columnGap) || 0;
          const overflowPadding = measure.getBoundingClientRect().width;
          const overflowWidths = overflowLabels.map((label) => label.getBoundingClientRect().width + overflowPadding);
          const reserved = !readonly && tags.length > 1 ? overflowWidths[tags.length - 2] + gap : 0;
          const first = tags[0];
          if (first) {
            // Keep the close control and at least one character visible on narrow controls.
            const label = getComputedStyle(first.querySelector<HTMLElement>('.df-tag-label')!);
            const close = first.querySelector<HTMLElement>('.df-tag-close')!;
            const minimum =
              close.getBoundingClientRect().width +
              Number.parseFloat(label.paddingInlineStart) +
              Number.parseFloat(label.paddingInlineEnd) +
              Number.parseFloat(label.fontSize) +
              first.offsetWidth -
              first.clientWidth;
            container.style.setProperty(
              '--df-internal-multi-tag-space',
              `${Math.max(minimum, available - reserved)}px`
            );
          }
          const widths = tags.map((tag) => tag.getBoundingClientRect().width);
          let visible = widths.length;
          let width = widths.reduce((sum, width) => sum + width, 0) + gap * Math.max(0, visible - 1);
          if (width > available) {
            while (visible > 0) {
              width -= widths[--visible] + (visible ? gap : 0);
              if (width + (visible ? gap : 0) + overflowWidths[widths.length - visible - 1] <= available) {
                break;
              }
            }
          }
          this.visibleCount.set(visible);
          if (visible === tags.length) {
            const active = container.ownerDocument.activeElement;
            if (active?.classList.contains('df-multi-select-overflow') && container.contains(active)) {
              this.focus();
            }
            this.expanded.set(false);
          }
        };
        const observer = new ResizeObserver(update);
        [container, ...tags].forEach((element) => observer.observe(element));
        update();
        onCleanup(() => observer.disconnect());
      }
    });
  }

  protected override onFocusOut() {
    // Removing a focused tag can briefly leave focus on the document until after-render focus restoration.
    // Wait for that restoration, then check the actual focused element rather than the transient relatedTarget.
    queueMicrotask(() => {
      if (!this.destroyRef.destroyed) {
        super.onFocusOut();
      }
    });
  }

  protected override isSelected(option: SelectOption<TValue>) {
    return this.selectedOptionSet().has(option);
  }

  private toggleExpanded() {
    if (!this.disabled()) {
      this.tagToFocus.set(undefined);
      this.expanded.update((expanded) => !expanded);
    }
  }

  protected groupSelection(group: SelectGroup<TValue>) {
    return this.groupSelections().get(group)!;
  }

  protected override commit(target: SelectTarget<TValue> | undefined, restoreFocus = true) {
    if (!target || this.targetDisabled(target) || this.disabled() || this.readonly()) {
      return;
    }
    if ('options' in target) {
      if (!this.selectableGroups()) {
        return;
      }
      this.toggleOptions(target.options);
    } else if (this.isSelected(target)) {
      this.remove(target, false);
    } else {
      this.value.update((values) => [...values, target.value]);
    }
    if (restoreFocus) {
      this.focus();
    }
  }

  private toggleOptions(options: readonly SelectOption<TValue>[]) {
    const enabled = options.filter((option) => !option.disabled);
    if (!enabled.length) {
      return;
    }
    if (enabled.every((option) => this.isSelected(option))) {
      const enabledSet = new Set(enabled);
      const matchedOptions = this.matchedOptions();
      this.value.update((values) =>
        values.filter((_, index) => {
          const option = matchedOptions[index];
          return !option || !enabledSet.has(option);
        })
      );
    } else {
      const added = enabled.filter((option) => !this.isSelected(option)).map((option) => option.value);
      this.value.update((values) => [...values, ...added]);
    }
  }

  private openFromTag(option: SelectOption<TValue>) {
    if (this.disabled() || this.readonly() || option.disabled) {
      return;
    }
    this.tagToFocus.set(undefined);
    this.focus();
    if (!this.state.opened()) {
      this.toggle();
    }
  }

  private focusTag(option: SelectOption<TValue> | undefined) {
    if (option) {
      const index = this.selectedOptions().indexOf(option);
      if (!this.expandedApplied() && index >= this.visibleCount()) {
        this.expanded.set(true);
      }
      this.tagToFocus.set(option);
    } else {
      this.tagToFocus.set(undefined);
      this.focus();
    }
  }

  private tagStep(key: string) {
    if (key !== 'ArrowLeft' && key !== 'ArrowRight') {
      return 0;
    }
    const rtl = getComputedStyle(this.valuesElement().nativeElement).direction === 'rtl';
    return key === (rtl ? 'ArrowRight' : 'ArrowLeft') ? -1 : 1;
  }

  private onTagKeydown(event: KeyboardEvent) {
    const index = this.tags().findIndex((tag) => tag.nativeElement === event.target);
    const options = this.selectedOptions();
    const option = options[index];
    if (!option || option.disabled || this.disabled() || this.readonly() || event.isComposing) {
      return;
    }
    if (event.key === 'Tab') {
      // Let the browser leave the tag area in either direction from its single tab stop.
      this.tagToFocus.set(undefined);
      this.focus();
      return;
    }
    const step = this.tagStep(event.key);
    if (step) {
      event.preventDefault();
      event.stopPropagation();
      let next = index + step;
      while (next >= 0 && next < options.length && options[next].disabled) {
        next += step;
      }
      this.focusTag(options[next]);
    } else if (['ArrowUp', 'ArrowDown', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      this.openFromTag(option);
      this.activeTarget.set(option);
      this.keyboardNavigation.set(true);
    }
  }

  private remove(option: SelectOption<TValue>, restoreFocus = true) {
    if (!option.disabled && !this.disabled() && !this.readonly()) {
      const options = this.selectedOptions();
      const index = options.indexOf(option);
      const adjacent =
        options.slice(index + 1).find((option) => !option.disabled) ??
        options
          .slice(0, index)
          .reverse()
          .find((option) => !option.disabled);
      this.value.update((values) => values.filter((value) => !this.compareWith()(option.value, value)));
      if (restoreFocus) {
        this.focusTag(adjacent);
      }
    }
  }

  protected override resetValue() {
    this.value.set([]);
  }

  private tagLabelApplied(option: SelectOption<TValue>) {
    return this.disabled() || this.readonly() || option.disabled ? option.label : this.state.tagLabel()(option.label);
  }

  protected override onKeydown(event: KeyboardEvent) {
    if (event.key === 'Tab') {
      this.tagToFocus.set(undefined);
    }
    const step = this.tagStep(event.key);
    if (
      !this.state.opened() &&
      !this.disabled() &&
      !this.readonly() &&
      !event.isComposing &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      step
    ) {
      const options = this.selectedOptions().filter((option) => !option.disabled);
      const option = options[step === -1 ? options.length - 1 : 0];
      if (option) {
        event.preventDefault();
        this.focusTag(option);
        return;
      }
    }
    if (
      this.state.opened() &&
      !this.disabled() &&
      !this.readonly() &&
      !event.isComposing &&
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === 'a'
    ) {
      event.preventDefault();
      this.toggleOptions(this.entries().flat);
      return;
    }
    super.onKeydown(event);
  }
}
