import { Directive, ElementRef, inject } from '@angular/core';

/**
 * @deprecated The DfTriggerClickDirective directive was deprecated in 22.1, avoid setting click handlers on non-native DOM elements.
 */
@Directive({
  selector: '[dfTriggerClick]',
  host: {
    '(keydown.enter)': 'triggerClick($event)',
    '(keydown.space)': 'triggerClick($event)'
  }
})
export class DfTriggerClickDirective {
  private readonly elementRef = inject(ElementRef);

  triggerClick(event: Event) {
    event.stopPropagation();
    event.preventDefault();
    this.elementRef.nativeElement.click();
  }
}
