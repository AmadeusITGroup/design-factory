import { booleanAttribute, Component, computed, input, numberAttribute, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'df-md-img',
  template: `
    <img
      [src]="placeholder()"
      [style.--df-md-img-light]="lightImage()"
      [style.--df-md-img-dark]="darkImage()"
      [alt]="alt()"
      [width]="widthpx()"
      [height]="heightpx()"
      [style.width.%]="widthpct()"
      [class.containmode]="containmode()"
      [class.inverted]="inverted()"
      [style.max-height.px]="containmode() ? heightpx() / 2 : null"
    />
  `,
  host: {
    class: 'd-block df-md-img'
  },
  encapsulation: ViewEncapsulation.None,
  styles: `
    .df-md-img:not(:has(~ df-md-caption)) {
      margin-bottom: var(--df-spacing-5);
    }
    .df-md-img .containmode {
      object-fit: contain;
      background-size: contain;
    }
    .df-md-img img {
      background-color: var(--df-color-inert-neutral-subtle-pageBackground);
      background-image: var(--df-md-img-light);
      background-size: 100% 100%;
      background-position: center;
      background-repeat: no-repeat;
    }
    .df-md-img img.inverted {
      background-color: var(--df-color-inert-neutral-alt-pageBackground);
    }
    [data-df-theme='dark'] .df-md-img img {
      background-image: var(--df-md-img-dark);
    }
  `
})
export class MdImg {
  readonly url = input.required<string>();
  readonly alt = input.required<string>();
  /**
   * Optional dark image. CSS selects the background before hydration and only the selected variant downloads.
   */
  readonly darkurl = input<string>();
  private readonly lightImage = computed(() => `url(${JSON.stringify(this.url())})`);
  private readonly darkImage = computed(() => `url(${JSON.stringify(this.darkurl() || this.url())})`);
  // A transparent image preserves native dimensions and alt text without fetching either theme variant.
  private readonly placeholder = computed(
    () =>
      `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${this.widthpx()}" height="${this.heightpx()}"/>`
      )}`
  );

  /**
   * The width of the image in pixels. This is required to prevent layout shifts.
   */
  readonly widthpx = input.required({ transform: numberAttribute });
  /**
   * The height of the image in pixels. This is required to prevent layout shifts.
   */
  readonly heightpx = input.required({ transform: numberAttribute });
  /**
   * If `true`, the image will be displayed in [object-fit: contain](https://developer.mozilla.org/fr/docs/Web/CSS/Reference/Properties/object-fit) mode and have a maximum height of half of the provided height.
   * This requires designers to export screenshots at 2x the size of the design, so that the image can be displayed at 1x in contain mode without losing quality.
   */
  readonly containmode = input(false, { transform: booleanAttribute });

  /**
   * If `true`, the area around the image is filled with the inverse page background (dark in light mode, light in dark mode).
   * Use it for images showing content on an inverse surface (e.g. mirror examples), so the fill matches the image edges.
   */
  readonly inverted = input(false, { transform: booleanAttribute });

  /**
   * The width of the image as a percentage of its container. If this is provided, the image will be responsive and scale with the width of its container.
   */
  readonly widthpct = input<string>();
}
