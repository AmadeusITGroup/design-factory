import { Component, computed, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { AccessibilityTargetDirective, CatalogComponent, type BoundProperty } from '@a2ui/angular';
import { IconApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DfIcon } from '@design-factory/angular/icon';

export const A2UI_ICON_MAP: Record<string, string> = {
  accountCircle: 'fa-light fa-circle-user',
  add: 'fa-light fa-plus',
  arrowBack: 'fa-light fa-arrow-left',
  arrowForward: 'fa-light fa-arrow-right',
  attachFile: 'fa-light fa-paperclip',
  calendarToday: 'fa-light fa-calendar-day',
  call: 'fa-light fa-phone',
  camera: 'fa-light fa-camera',
  check: 'fa-solid fa-check',
  close: 'fa-light fa-xmark',
  delete: 'fa-light fa-trash-can',
  download: 'fa-light fa-download',
  edit: 'fa-light fa-pen',
  event: 'fa-light fa-calendar-days',
  error: 'fa-solid fa-circle-exclamation',
  fastForward: 'fa-light fa-forward',
  favorite: 'fa-solid fa-heart',
  favoriteOff: 'fa-light fa-heart',
  folder: 'fa-light fa-folder',
  help: 'fa-light fa-circle-question',
  home: 'fa-light fa-house',
  info: 'fa-solid fa-circle-info',
  locationOn: 'fa-light fa-location-dot',
  lock: 'fa-light fa-lock',
  lockOpen: 'fa-light fa-lock-open',
  mail: 'fa-light fa-envelope',
  menu: 'fa-light fa-bars',
  moreVert: 'fa-light fa-ellipsis-vertical',
  moreHoriz: 'fa-light fa-ellipsis',
  notificationsOff: 'fa-light fa-bell-slash',
  notifications: 'fa-light fa-bell',
  pause: 'fa-light fa-pause',
  payment: 'fa-light fa-credit-card',
  person: 'fa-light fa-user',
  phone: 'fa-light fa-phone',
  photo: 'fa-light fa-image',
  play: 'fa-light fa-play',
  print: 'fa-light fa-print',
  refresh: 'fa-light fa-rotate-right',
  rewind: 'fa-light fa-backward',
  search: 'fa-light fa-magnifying-glass',
  send: 'fa-light fa-paper-plane',
  settings: 'fa-light fa-gear',
  share: 'fa-light fa-share-nodes',
  shoppingCart: 'fa-light fa-cart-shopping',
  skipNext: 'fa-light fa-forward-step',
  skipPrevious: 'fa-light fa-backward-step',
  star: 'fa-solid fa-star',
  starHalf: 'fa-solid fa-star-half-stroke',
  starOff: 'fa-light fa-star',
  stop: 'fa-light fa-stop',
  upload: 'fa-light fa-upload',
  visibility: 'fa-light fa-eye',
  visibilityOff: 'fa-light fa-eye-slash',
  volumeDown: 'fa-light fa-volume-low',
  volumeMute: 'fa-light fa-volume-xmark',
  volumeOff: 'fa-light fa-volume-off',
  volumeUp: 'fa-light fa-volume-high',
  warning: 'fa-solid fa-triangle-exclamation'
};

/**
 * Design Factory renderer for the A2UI Icon (1.0). Maps standard A2UI icon names
 * to Font Awesome classes on a df-icon, or renders custom SVG paths.
 */
@Component({
  selector: 'df-a2ui-icon',
  imports: [AccessibilityTargetDirective, DfIcon],
  template: `
    <df-icon
      [class]="iconClass()"
      [icon]="svg()"
      a2uiAccessibilityTarget
      [attr.aria-hidden]="labelled() ? null : 'true'"
      [attr.role]="labelled() ? 'img' : null"
      [style.flex]="weight()"
    />
  `
})
export class DfIconComponent extends CatalogComponent<typeof IconApi> {
  readonly rawName = computed(() => this.props()['name']?.value());

  readonly svgPath = computed(() => {
    const raw = this.rawName();
    if (typeof raw === 'object' && raw !== null) {
      const obj = raw as { svgPath?: string; path?: string };
      return obj.svgPath ?? obj.path ?? null;
    }
    return null;
  });

  // Custom paths use the DF vector configuration: df-icon takes the svg through its [icon] input.
  // The path goes through the DOM so that its attribute value is escaped.
  private readonly sanitizer = inject(DomSanitizer);
  readonly svg = computed(() => {
    const path = this.svgPath();
    if (!path) {
      return undefined;
    }
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('d', path);
    svg.appendChild(pathEl);
    return this.sanitizer.bypassSecurityTrustHtml(svg.outerHTML);
  });

  readonly iconClass = computed(() => {
    const raw = this.rawName();
    if (typeof raw === 'string') {
      return A2UI_ICON_MAP[raw] ?? `fa-light fa-${raw}`;
    }
    return '';
  });

  readonly weight = computed(() => this.props()['weight']?.value() ?? null);

  // The label itself lands on the df- element through a2uiAccessibilityTarget; the icon only needs to know
  // whether it has one, to tell an informative icon (role img) from a decorative one (aria-hidden).
  // A description alone gives role img no accessible name, so only a nonempty label makes the icon informative.
  readonly labelled = computed(() => {
    const a11y = (this.props() as unknown as Record<string, BoundProperty>)['@accessibility']?.value() as
      { label?: unknown } | undefined;
    return typeof a11y?.label === 'string' && a11y.label.trim() !== '';
  });
}
