import { AfterViewInit, Directive, ElementRef, Renderer2, effect, inject, input } from '@angular/core';

/**
 * @deprecated The DfManageCardSelectionDirective directive was deprecated in 22.1, use the {@link https://design-factory.amadeus.net/components/card|new card} from `@design-factory/angular/card` instead.
 */
@Directive({
  selector: '[dfManageCardSelected]',
  host: {
    '(click)': 'click($event)',
    '(keydown)': 'keydown($event)',
    '[attr.tabindex]': '0'
  }
})
export class DfManageCardSelectionDirective implements AfterViewInit {
  private input!: HTMLInputElement;

  readonly dfManageCardSelected = input.required<boolean>();
  private readonly element = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  constructor() {
    effect(() => {
      const selectedClass = 'df-card-selected';
      if (this.dfManageCardSelected() === true) {
        this.renderer.addClass(this.element.nativeElement, selectedClass);
      } else {
        this.renderer.removeClass(this.element.nativeElement, selectedClass);
      }
    });
  }

  ngAfterViewInit() {
    this.input = this.element.nativeElement.querySelector('.form-check-input');
    this.renderer.setAttribute(this.input, 'tabIndex', '-1');
  }

  click(event: Event) {
    const target = event.target as HTMLElement;
    // If the input or the label is clicked then the selection is already made
    // The card must have only one input
    if (!(target.classList.contains('form-check-input') || target.classList.contains('form-check-label'))) {
      this.input.click();
    } else {
      this.element.nativeElement.focus();
    }
  }

  keydown(event: KeyboardEvent) {
    switch (event.key) {
      case 'Enter':
      case ' ':
        this.click(event);
        event.preventDefault();
        break;
      default:
        return;
    }
  }
}
