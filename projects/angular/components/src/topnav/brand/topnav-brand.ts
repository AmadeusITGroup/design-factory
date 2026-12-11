import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  contentChild,
  Directive,
  input,
  TemplateRef,
  ViewEncapsulation
} from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * A directive to mark the company template in the {@link DfTopNavBrand} brand component.
 *
 * This is used to customize the display of the company logo and name in the {@link DfTopNavBrand} brand component.
 * @since 21.1
 */
@Directive({
  selector: 'ng-template[dfTopNavBrandLinkContent]'
})
export class DfTopNavBrandLinkContent {}

/**
 * The TopNav brand component, used to display the company and product information.
 *
 * See {@link https://design-factory.amadeus.net/components/topnav/developer#brand|Design Factory example}
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-brand',
  template: `
    <div class="df-topnav-brand">
      <a class="df-topnav-brand-link" [routerLink]="href()">
        <ng-template #defaultLink>
          <svg
            class="df-topnav-brand-company-amadeus-logo-mobile"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="20"
            viewBox="0 0 16 20"
            fill="none"
            aria-label="Amadeus"
          >
            <path
              d="M9.4004 0H2.32686V3.82542C5.69729 3.68039 6.64699 3.63205 8.11894 3.63205C10.4449 3.63205 11.822 4.50311 11.822 6.82811V8.32946H8.11894C1.8994 8.32946 0 10.8962 0 14.2372C0 18.547 3.13347 20 6.26693 20C9.4004 20 11.2998 18.4987 11.9168 18.0627V19.7574H16V6.24617C16 1.69471 13.5784 0 9.4004 0ZM11.822 15.5443C10.7776 15.932 8.87815 16.6096 7.07445 16.6096C5.36554 16.6096 3.98838 15.8353 3.98838 13.9463C3.98838 12.2506 5.03287 11.3796 7.31142 11.2829L11.822 11.0886V15.5443Z"
              fill="currentColor"
            />
          </svg>
          @if (amaudeusLogoVector()) {
            <svg
              class="df-topnav-brand-company-amaudeus-logo-desktop"
              viewBox="0 0 112 16"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Amadeus"
            >
              <path
                d="M107.272 6.62415C105.258 5.92656 104.367 5.46175 104.367 4.4161C104.367 3.75718 104.793 2.75021 106.807 2.75021C108.705 2.75021 110.72 3.60249 110.72 3.60249V0.696849C109.868 0.348052 108.357 0 106.652 0C103.746 0 100.958 1.54913 100.958 4.61021C100.958 7.67128 103.747 8.52282 105.646 9.14307C107.428 9.7239 108.629 10.3055 108.629 11.4671C108.629 12.4749 107.931 13.249 105.646 13.249C103.708 13.249 101.384 12.4749 101.384 12.4749V15.3798C101.384 15.3798 103.63 16 105.801 16C108.667 16 112.038 14.9923 112.038 11.2344C112.038 8.67751 109.946 7.55378 107.273 6.62415H107.272Z"
                fill="currentColor"
              />
              <path
                d="M34.2475 15.8059V0H29.8701L25.57 11.7773L21.2692 0H16.8917V15.8059H19.8747V3.87394L24.2135 15.8052H26.7316L31.2645 3.87394V15.8052H34.2475V15.8059Z"
                fill="currentColor"
              />
              <path
                d="M44.7062 0H38.9343V3.06033C41.6853 2.94432 42.4595 2.90564 43.6605 2.90564C45.5585 2.90564 46.6822 3.60249 46.6822 5.46249V6.66357H43.6605C38.5855 6.66357 37.0364 8.71693 37.0364 11.3898C37.0364 14.8376 39.5932 16 42.1501 16C44.7069 16 46.2568 14.7989 46.7603 14.4501V15.8059H50.0921V4.99693C50.0921 1.35502 48.1168 0 44.7069 0H44.7062ZM46.6822 12.4354C45.8299 12.7456 44.28 13.2877 42.8082 13.2877C41.4138 13.2877 40.2901 12.6682 40.2901 11.157C40.2901 9.8005 41.1424 9.10365 43.0016 9.02631L46.6822 8.87087V12.4354Z"
                fill="currentColor"
              />
              <path
                d="M73.8005 2.71154H81.7804V0H70.3906V15.8059H81.7804V13.0944H73.8005V9.25834H80.5793V6.58548H73.8005V2.71154Z"
                fill="currentColor"
              />
              <path
                d="M98.2073 15.8059V0H94.7209V12.048C93.8686 12.4354 92.6675 13.0557 90.9243 13.0557C88.7549 13.0557 88.0967 11.8546 88.0967 9.29776V0H84.6095V9.7239C84.6095 13.7919 85.9266 16 90.072 16C92.3968 16 93.5592 15.1477 94.7982 14.4501V15.8059H98.2073Z"
                fill="currentColor"
              />
              <path
                d="M59.8152 0H53.5398V15.8059H59.8152C65.123 15.8059 67.7958 13.3651 67.7958 7.74863C67.7958 2.8283 64.8902 0.000743702 59.8152 0.000743702V0ZM59.6597 13.0549H57.0255V2.75021H59.6597C62.2947 2.75021 64.2313 4.02863 64.2313 7.74789C64.2313 11.4671 62.9528 13.0549 59.6597 13.0549Z"
                fill="currentColor"
              />
              <path
                d="M7.67054 0H1.89867V3.06033C4.64888 2.94432 5.42382 2.90564 6.6249 2.90564C8.52282 2.90564 9.64656 3.60249 9.64656 5.46249V6.66357H6.6249C1.54987 6.66357 0 8.71693 0 11.3898C0 14.8376 2.55685 16 5.11369 16C7.67054 16 9.22041 14.7989 9.7239 14.4501V15.8059H13.0557V4.99693C13.0557 1.35577 11.0797 0 7.67054 0ZM9.64656 12.4354C8.79427 12.7456 7.2444 13.2877 5.77261 13.2877C4.37817 13.2877 3.25444 12.6682 3.25444 11.157C3.25444 9.8005 4.10672 9.10365 5.96598 9.02631L9.64656 8.87087V12.4354Z"
                fill="currentColor"
              />
            </svg>
          } @else {
            <span class="df-topnav-brand-company-amadeus-text df-topnav-brand-company-desktop">Amadeus</span>
          }
          @if (product()) {
            <span>{{ product() }}</span>
          }
        </ng-template>
        <ng-container *ngTemplateOutlet="brandLinkContent() ?? defaultLink" />
      </a>
      @if (module()) {
        <span class="df-topnav-brand-module-separator" aria-hidden="true"></span>
        <span class="df-topnav-brand-module">{{ module() }}</span>
      }
    </div>
  `,
  styles: "@use '@design-factory/components-styles/topnav/brand';",
  imports: [RouterLink, NgTemplateOutlet],
  encapsulation: ViewEncapsulation.None
})
export class DfTopNavBrand {
  /**
   * The URL to navigate to when the brand is clicked. Defaults to "/".
   */
  readonly href = input('/');
  /**
   * The product.
   */
  readonly product = input<string>();
  /**
   * The module.
   */
  readonly module = input<string>();
  /**
   * Whether to display the Amadeus logo as a vector graphic instead of text.
   */
  readonly amaudeusLogoVector = input(false, { transform: booleanAttribute });

  private readonly brandLinkContent = contentChild(DfTopNavBrandLinkContent, { read: TemplateRef });
}
