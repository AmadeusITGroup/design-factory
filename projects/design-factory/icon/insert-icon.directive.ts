import { Directive, ElementRef, Renderer2, AfterViewInit } from '@angular/core';

/**
 * @deprecated The DfInsertIconDirective directive (`dfInsertAlertIcon` / `dfInsertToastIcon`) was deprecated in 22.1. It inserted a status icon into a legacy `ngb-alert` / `ngb-toast`; the {@link https://design-factory.amadeus.net/components/alert|new alert} and {@link https://design-factory.amadeus.net/components/toast|new toast} from `@design-factory/angular` render this icon natively, so no separate directive is required.
 */
@Directive({
  selector: 'ngb-alert[dfInsertAlertIcon],ngb-toast[dfInsertToastIcon]',
  host: {
    ngSkipHydration: 'true'
  }
})
export class DfInsertIconDirective implements AfterViewInit {
  private readonly supportedCmps = ['alert', 'toast'];
  constructor(
    // eslint-disable-next-line @angular-eslint/prefer-inject
    private readonly el: ElementRef,
    // eslint-disable-next-line @angular-eslint/prefer-inject
    private readonly renderer: Renderer2
  ) {}

  ngAfterViewInit() {
    const cssClasses = this.el.nativeElement.classList;

    // we create the HTML icon element with the renderer
    const iconEl = this.renderer.createElement('span');
    this.renderer.addClass(iconEl, 'df-insert-icon');
    this.renderer.addClass(iconEl, 'fa-solid');
    this.renderer.addClass(iconEl, this.getIconClassFromClasses(cssClasses));
    this.renderer.setAttribute(iconEl, 'aria-hidden', 'true');

    // we insert the icon element inside the DOM of the alert element
    this.renderer.insertBefore(this.el.nativeElement, iconEl, this.el.nativeElement.firstChild);
  }

  getIconClassFromClasses(cssClasses: DOMTokenList): string {
    const cmp = this.supportedCmps.find((cmp) => cssClasses.contains(cmp));
    if (cmp) {
      if (cssClasses.contains(`${cmp}-success`)) {
        return 'fa-check-circle';
      }
      if (cssClasses.contains(`${cmp}-warning`)) {
        return 'fa-exclamation-triangle';
      }
      if (cssClasses.contains(`${cmp}-danger`)) {
        return 'fa-minus-circle';
      }
      if (cssClasses.contains(`${cmp}-tip`)) {
        return 'fa-lightbulb';
      }
    }
    return 'fa-info-circle';
  }
}
