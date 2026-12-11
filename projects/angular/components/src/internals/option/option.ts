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
  signal,
  viewChild
} from '@angular/core';

/**
 * Declares a single-level group of choices for a standard select.
 * The heading is non-selectable unless the owning multiple select enables `selectableGroups`.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-option-group',
  template: '<ng-content />'
})
export class DfOptionGroup {
  /** Plain group heading. */
  readonly label = input.required<string>();
  /**
   * Prevents user interaction with every choice in the group.
   * Existing model selections are retained.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  constructor() {
    if (inject(DfOptionGroup, { optional: true, skipSelf: true })) {
      throw new Error('df-option-group does not support nested groups.');
    }
  }
}

/**
 * Declares one non-null choice for a standard select.
 * Inline content customizes the popup display and must be non-interactive.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-option',
  template: '<span #content><ng-content /></span>'
})
export class DfOption<TValue extends NonNullable<unknown> = string> {
  /** Application value, non-null and unique among the owning select's options under `compareWith`. */
  readonly value = input.required<TValue>();
  /**
   * Plain label used for the selected display, accessible name and type-to-select matching.
   * When omitted, the label is derived from normalized inline text.
   */
  readonly label = input<string>();
  /**
   * Prevents user interaction with this choice without discarding an externally supplied selection.
   * The choice is also disabled when its enclosing `df-option-group` is disabled.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');
  private readonly text = signal('');
  private readonly contentPresent = signal(false);
  private readonly group = inject(DfOptionGroup, { optional: true });
  private readonly plainLabel = computed(() => this.label() ?? this.text());

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const element = this.content().nativeElement;
      const update = () => {
        this.text.set(element.textContent?.replace(/\s+/g, ' ').trim() ?? '');
        this.contentPresent.set(
          [...element.childNodes].some(
            (node) => node.nodeType === 1 || (node.nodeType === 3 && !!node.textContent?.trim())
          )
        );
      };
      update();
      const observer = new MutationObserver(update);
      observer.observe(element, { childList: true, characterData: true, subtree: true });
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** @internal Returns the option's current value, plain label and effective disabled state. */
  descriptor() {
    return {
      value: this.value(),
      label: this.plainLabel(),
      disabled: this.disabled() || !!this.group?.disabled()
    };
  }

  /** @internal Returns the enclosing group, if any. */
  owningGroup() {
    return this.group;
  }

  /** @internal Moves the existing Angular-owned content, without cloning it or losing bindings. */
  mount(target: HTMLElement) {
    const element = this.content().nativeElement;
    target.appendChild(element);
    return () => {
      if (element.parentNode === target) {
        this.host.appendChild(element);
      }
    };
  }

  /** @internal Reports whether the declaration has non-empty inline display content. */
  hasContent() {
    return this.contentPresent();
  }
}

/** @internal */
@Directive({ selector: '[dfOptionContent]' })
export class ɵDfOptionContent {
  readonly option = input.required<DfOption<NonNullable<unknown>>>({ alias: 'dfOptionContent' });
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    effect((onCleanup) => onCleanup(this.option().mount(this.element)));
  }
}
