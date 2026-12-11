import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { linkToMetadata, type FrontmatterMetadata, BANNER_IMAGE_RESOLVER } from '@design-factory/df-portal-common';
import { RouterLink } from '@angular/router';
import { DfBadge } from '@design-factory/angular/badge';
import { DfCard, DfCardBody, DfCardHeader, DfCardLink, DfCardMedia } from '@design-factory/angular/card';
import { DfWavesOfProgressDirective } from '@design-factory/design-factory/waves';

@Component({
  selector: 'df-md-card',
  template: `
    <ng-template #content>
      <ng-content>{{ actualDescription() }}</ng-content>
    </ng-template>
    @switch (variant()) {
      @case ('basic-card-img') {
        <ng-template #basicContent>
          @if (actualImages(); as images) {
            <img
              dfCardMedia
              withPadding
              [src]="placeholder()"
              [style.--df-md-card-light]="images.light"
              [style.--df-md-card-dark]="images.dark"
              alt="Example of {{ actualTitle() }}"
              class="df-md-card-img df-md-card-thumbnail"
            />
          }
          <df-card-header>
            <h3>{{ actualTitle() }}</h3>
          </df-card-header>
          <df-card-body class="lh-sm">
            <ng-container *ngTemplateOutlet="content" />
          </df-card-body>
        </ng-template>
        @if (link(); as link) {
          <a dfCardLink [routerLink]="link" class="h-100">
            <ng-container *ngTemplateOutlet="basicContent" />
          </a>
        } @else {
          <df-card class="h-100">
            <ng-container *ngTemplateOutlet="basicContent" />
          </df-card>
        }
      }
      @case ('basic-card-img-large') {
        <df-card class="h-100">
          @if (actualImages(); as images) {
            <img
              dfCardMedia
              [src]="placeholder()"
              [style.aspect-ratio]="aspectratio()"
              [style.--df-md-card-light]="images.light"
              [style.--df-md-card-dark]="images.dark"
              alt="Example of {{ actualTitle() }}"
              class="df-md-card-img"
            />
          }
          <df-card-header class="flex-row justify-content-between">
            <h3>{{ actualTitle() }}</h3>
            @if (badge()) {
              <df-badge class="flex-shrink-0 align-self-start" type="warning" size="sm">{{ badge() }}</df-badge>
            }
          </df-card-header>
          <df-card-body class="flex-grow-1 card-subtle-content lh-sm justify-content-between">
            <ng-container *ngTemplateOutlet="content" />
          </df-card-body>
        </df-card>
      }
      @case ('primary-large-icon') {
        <df-card class="h-100">
          <div class="d-flex w-100 flex-grow-1">
            <div
              class="subtle-image rounded-start-2 m-0 d-flex align-items-center justify-content-center"
              dfWavesOfProgress="circleDiagonal"
              color="dark-sky"
            >
              <span style="font-size: var(--df-typo-sizing-8xlarge)" [class]="'text-primary mb-0 ' + icon()"></span>
            </div>
            <div class="flex-shrink-1 p-5 d-flex flex-column flex-grow-1">
              <div class="d-flex col-12">
                <h3 [class]="badge() ? 'w-100' : ''">{{ title() }}</h3>
                @if (badge()) {
                  <df-badge class="flex-shrink-1" type="info" size="sm">{{ badge() }}</df-badge>
                }
              </div>
              <div class="flex-grow-1 d-flex flex-column card-subtle-content gap-5 lh-sm justify-content-between">
                <ng-container *ngTemplateOutlet="content" />
              </div>
            </div>
          </div>
        </df-card>
      }
      @case ('subtle-highlight') {
        <df-card borderless class="h-100 p-5 rounded-1 bg-primary-subtle gap-0">
          <h3><span class="text-primary fs-1" [class]="icon()"></span><br />{{ title() }}</h3>
          <div class="lh-sm subtle-highlight-content">
            <ng-container *ngTemplateOutlet="content" />
          </div>
        </df-card>
      }
      @case ('subtle-highlight-icon') {
        <df-card borderless class="p-5 p-md-6 h-100 flex-row gap-0 rounded-1 bg-primary-subtle">
          <div
            class="rounded-1 d-flex align-items-center p-3 me-4 flex-shrink-0"
            style="background-color: var(--df-color-primary-soft-default-background);"
          >
            <span class="fs-1 subtle-highlight-icon" [class]="icon()"></span>
          </div>
          <div class="d-flex w-100 flex-column">
            <h3>{{ title() }}</h3>
            <div class="w-100 flex-grow-1 d-flex flex-column card-subtle-content gap-5 lh-sm justify-content-between">
              <ng-container *ngTemplateOutlet="content" />
            </div>
          </div>
        </df-card>
      }
    }
  `,
  imports: [
    RouterLink,
    DfWavesOfProgressDirective,
    NgTemplateOutlet,
    DfBadge,
    DfCard,
    DfCardBody,
    DfCardHeader,
    DfCardLink,
    DfCardMedia
  ],
  host: {
    class: 'col'
  },
  styles: `
    .df-md-card-img {
      background-image: var(--df-md-card-light);
      background-size: 100% 100%;
      background-position: center;
      background-repeat: no-repeat;
    }
    [data-df-theme='dark'] .df-md-card-img {
      background-image: var(--df-md-card-dark);
    }
    .df-md-card-thumbnail {
      background-size: contain;
      max-height: 238px;
      background-color: var(--df-color-inert-neutral-subtle-pageBackground);
    }
    .subtle-image {
      flex: 0 0 auto;
      width: min(128px, 25%);
    }
    .subtle-highlight-icon {
      width: 3rem;
      display: flex;
      justify-content: center;
    }
    .subtle-highlight-content > div:last-child {
      margin-bottom: 0 !important;
    }
    df-md-card df-md-button .df-btn {
      white-space: normal;
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class MdCardComponent {
  readonly variant = input<
    'basic-card-img' | 'basic-card-img-large' | 'primary-large-icon' | 'subtle-highlight' | 'subtle-highlight-icon'
  >('basic-card-img');

  readonly title = input<string>();
  readonly image = input<string>();
  /**
   * Optional dark-theme variant of {@link image}. When provided, it is used instead of
   * `image` while the applied theme is dark. CSS selects the background before hydration and only
   * the selected variant downloads, mirroring the `darkurl` input of `df-md-img`.
   */
  readonly darkimage = input<string>();
  readonly link = input<string>();
  readonly routeMetadata = linkToMetadata<FrontmatterMetadata>(this.link);
  private readonly bannerImageResolver = inject(BANNER_IMAGE_RESOLVER);
  readonly actualTitle = computed(() => this.title() ?? this.routeMetadata().title);
  private readonly actualImages = computed(() => {
    const imageInput = this.image();
    const context = { link: this.link(), routeMetadata: this.routeMetadata() };
    const light = imageInput || this.bannerImageResolver({ ...context, theme: 'light' });
    const dark = imageInput ? this.darkimage() || imageInput : this.bannerImageResolver({ ...context, theme: 'dark' });
    const src = light || dark;
    return src
      ? {
          light: `url(${JSON.stringify(light || src)})`,
          dark: `url(${JSON.stringify(dark || src)})`
        }
      : undefined;
  });
  // Match the original image's intrinsic ratio; large-card images fill their figure instead.
  private readonly placeholder = computed(() => {
    const [width, height] = this.variant() === 'basic-card-img-large' ? [1, 1] : this.link() ? [850, 476] : [410, 238];
    return `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"/>`
    )}`;
  });
  readonly actualDescription = computed(() => this.routeMetadata().data.description ?? '');

  readonly icon = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly badge = input<string>();
  readonly aspectratio = input<string>();
}
