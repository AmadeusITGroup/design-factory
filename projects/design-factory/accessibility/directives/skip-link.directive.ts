import { Directive, DOCUMENT, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[dfSkipLink]',
  host: {
    '(click)': 'focusOnTarget()',
    class: 'list-group-item list-group-item-action'
  }
})
export class SkipLinkDirective {
  private readonly element = inject(ElementRef);
  private readonly document = inject(DOCUMENT);

  focusOnTarget() {
    const href = String(this.element.nativeElement.getAttribute('href'));
    const parts = href.split('#');
    if (parts.length < 2) {
      return;
    }
    const id = parts.pop();
    if (!id) {
      return;
    }
    setTimeout(() => {
      this.document.getElementById(id)?.focus();
    });
  }
}
