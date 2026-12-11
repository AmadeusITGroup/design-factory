import { Directive, DoCheck, ElementRef, inject, input, OnInit, Renderer2 } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { hasOverflow, hasOverflowX, hasOverflowY } from './html-element-helper';

/**
 * My dfTooltipTruncate directive
 *
 * @deprecated The dfTooltipTruncate directive was deprecated in 22.0, use the {@link https://design-factory.amadeus.net/components/tooltip/developer#overflow|dfOverflowTooltip} directive from `@design-factory/angular/tooltip/overflow` instead
 */
@Directive({
  exportAs: 'dfTooltipTruncate',
  selector: '[dfTooltipTruncate]'
})
export class DfTooltipTruncateDirective implements OnInit, DoCheck {
  private readonly tooltip = inject(NgbTooltip);
  private readonly elementRef = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  /**
   * The direction considered when detecting overflow, can be 'x', 'y' or ''.
   * @defaultValue ''
   */
  readonly dfTooltipTruncate = input<'x' | 'y' | ''>('');

  ngOnInit() {
    this.renderer.addClass(this.elementRef.nativeElement, 'text-truncate');
  }

  ngDoCheck() {
    let disableToolTip = false;
    switch (this.dfTooltipTruncate()) {
      case 'x':
        disableToolTip = !hasOverflowX(this.elementRef.nativeElement);
        break;
      case 'y':
        disableToolTip = !hasOverflowY(this.elementRef.nativeElement);
        break;
      case '':
        disableToolTip = !hasOverflow(this.elementRef.nativeElement);
        break;
    }
    this.tooltip.disableTooltip = disableToolTip;
    this.renderer.setAttribute(this.elementRef.nativeElement, 'tabIndex', disableToolTip ? '-1' : '0');
  }
}
