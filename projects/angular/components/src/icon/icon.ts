import {
  Component,
  computed,
  Directive,
  DOCUMENT,
  inject,
  input,
  SecurityContext,
  ViewEncapsulation
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { useComponentStyles } from '@design-factory/angular/internals';
import { ɵDF_SVG } from './component-icons.gen';

const CACHE_SVGS = new Map<string, SafeHtml>();

/**
 * Shared styles for the icon component.
 *
 * @internal
 */
@Component({
  selector: 'df-icon-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/icon';",
  template: ''
})
class DfIconStyles {}

/**
 * Hook to apply the shared icon styles to a component.
 *
 * @internal
 */
export function ɵuseDfIconStyles(): void {
  useComponentStyles(DfIconStyles);
}

@Directive({
  selector: '[dfIconHost]',
  host: {
    class: 'df-icon',
    '[class.df-icon-svg]': 'renderedSvg() !== null',
    '[attr.svg]': 'null',
    '[innerHTML]': 'renderedSvg()'
  }
})
export class ɵDfIconHost {
  /**
   * The SVG content to be rendered inside the icon.
   * Users should provide the SVG content as a SafeHtml object.
   */
  readonly icon = input<SafeHtml>();

  private readonly domSanitizer = inject(DomSanitizer);
  private readonly document = inject(DOCUMENT);

  private readonly renderedSvg = computed(() => {
    const svg = this.icon();
    if (!svg) {
      return null;
    }
    // internal DF svgs already have the correct attributes
    if ((svg as any)[ɵDF_SVG]) {
      const dfSvg = (svg as any).svg as string;
      if (CACHE_SVGS.has(dfSvg)) {
        return CACHE_SVGS.get(dfSvg)!;
      }
      const safeHtml = this.domSanitizer.bypassSecurityTrustHtml(dfSvg);
      CACHE_SVGS.set(dfSvg, safeHtml);
      return safeHtml;
    }
    const sanitizedSvg = this.domSanitizer.sanitize(SecurityContext.HTML, svg) ?? '';
    if (sanitizedSvg === '') {
      return null;
    }
    if (CACHE_SVGS.has(sanitizedSvg)) {
      return CACHE_SVGS.get(sanitizedSvg)!;
    }
    const div = this.document.createElement('div');
    div.innerHTML = sanitizedSvg;
    const svgElement = div.querySelector('svg');
    if (!svgElement) {
      return null;
    }
    svgElement.setAttribute('fit', '');
    svgElement.setAttribute('height', '100%');
    svgElement.setAttribute('width', '100%');
    svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svgElement.setAttribute('focusable', 'false');
    svgElement.setAttribute('aria-hidden', 'true');
    const safeHtml = this.domSanitizer.bypassSecurityTrustHtml(svgElement.outerHTML);
    CACHE_SVGS.set(sanitizedSvg, safeHtml);
    return safeHtml;
  });
}

/**
 * The icon component.
 *
 * It can be used with font awesome icons as well as custom SVG icons.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-icon',
  hostDirectives: [
    {
      directive: ɵDfIconHost,
      inputs: ['icon']
    }
  ],
  host: {
    'aria-hidden': 'true'
  },
  template: ''
})
export class DfIcon {
  constructor() {
    ɵuseDfIconStyles();
  }
}
