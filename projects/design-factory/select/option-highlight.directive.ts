import {
  AfterViewInit,
  computed,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  Renderer2,
  signal
} from '@angular/core';

// Copy of https://github.com/ng-select/ng-select/blob/master/src/ng-option-highlight/lib/ng-option-highlight.directive.ts
@Directive({
  selector: '[dfOptionHighlight]'
})
export class DfOptionHighlightDirective implements AfterViewInit {
  readonly dfOptionHighlight = input.required<string>();

  private readonly label = signal('');

  private readonly elementRef = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  private readonly canHighlight = computed(() => !!this.dfOptionHighlight() && !!this.label());

  constructor() {
    effect(() => {
      if (this.canHighlight()) {
        const alternationString = this.dfOptionHighlight()
          .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          .replace(' ', '|');
        const termRegex = new RegExp(alternationString, 'gi');
        this.setInnerHtml(this.label().replace(termRegex, `<span class="highlighted">$&</span>`));
      } else if (this.label()) {
        // unhighlight if there was some
        this.setInnerHtml(this.label());
      }
    });
  }

  ngAfterViewInit() {
    this.label.set(this.elementRef.nativeElement.innerHTML);
  }

  private setInnerHtml(html: string) {
    this.renderer.setProperty(this.elementRef.nativeElement, 'innerHTML', html);
  }
}
