import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, ElementRef, inject, input, Signal, signal, TemplateRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { DfScrollSpy, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';
import { filter } from 'rxjs';
import { EDIT_URL, EditPageComponent } from '../markdown/edit-page.component';
import { ComponentStatusComponent } from './component-status.component';
import { primaryOutletData, routerUrl, siblings } from '../router-utils';
import type { FrontmatterMetadata } from '../types';
import { HeaderComponent } from './header.component';
import { createTableOfContent } from './table-of-content';
import { MdImg } from '@design-factory/df-portal-common/tags/df-md-img';
import { DfButton } from '@design-factory/angular/button';
import { DfDropdown, DfDropdownItemLink, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfSeparator } from '@design-factory/angular/separator';
import {
  LAYOUT_ACTIONS_PROVIDER,
  BANNER_IMAGE_RESOLVER,
  type LayoutAction,
  LAYOUT_EDIT_PAGE_PROVIDER
} from './layout-config';
import { DfTabLink, DfTabSetNav, DfTabSetNavPanel } from '@design-factory/angular/tabset';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-portal-common-layout',
  hostDirectives: [DfScrollSpy],
  host: {
    class: 'overflow-x-hidden col-12'
  },
  imports: [
    NgTemplateOutlet,
    RouterOutlet,
    HeaderComponent,
    RouterLink,
    DfDropdown,
    DfDropdownToggle,
    DfDropdownItemLink,
    DfSeparator,
    MdImg,
    EditPageComponent,
    ComponentStatusComponent,
    DfButton,
    DfScrollSpyMenu,
    DfScrollSpyItem,
    DfTabLink,
    DfTabSetNav,
    DfTabSetNavPanel,
    DfIcon
  ],
  template: `
    @let data = routeData.data();
    <div class="container-xl my-6 px-md-7 px-5">
      @if (data['layout'] !== 'v2') {
        <div class="row">
          <div class="col">
            <df-portal-common-header
              [title]="routeData.title() ?? ''"
              [description]="routeData.data()['description'] ?? ''"
            >
              @if (actions().length > 0) {
                <nav class="d-block">
                  <button [dfDropdownToggle]="actionsMenu" appearance="outline">Actions</button>
                  <df-dropdown #actionsMenu>
                    @for (action of actions(); track $index) {
                      @if (action === '--') {
                        <df-separator />
                      } @else {
                        <a dfDropdownItem class="component-link" [href]="action.href" target="_blank">
                          {{ action.label }}
                          <span aria-hidden="true" class="fa-light fa-external-link"></span>
                        </a>
                      }
                    }
                  </df-dropdown>
                </nav>
              }
            </df-portal-common-header>
          </div>
        </div>

        @for (template of headerTemplates(); track template) {
          <div class="px-4 px-lg-7 mt-xs-8 mt-7">
            <ng-container *ngTemplateOutlet="template()" />
          </div>
        }
      } @else {
        <div class="row">
          <div class="col">
            <df-portal-common-header
              [title]="routeData.title() ?? ''"
              [description]="routeData.data()['description'] ?? ''"
            />
          </div>
          <div class="col-3 img-header-col rounded-4 d-none d-xl-block pt-7 ps-7">
            <div class="img-header">
              @if (bannerImages(); as images) {
                <df-md-img
                  [url]="images.light"
                  [darkurl]="images.dark"
                  widthpx="638"
                  heightpx="357"
                  alt="Component image"
                />
              }
            </div>
          </div>
        </div>

        @for (template of headerTemplates(); track template) {
          <ng-container *ngTemplateOutlet="template()" />
        }

        <div class="row">
          <div class="col-12">
            <div class="pt-6 d-flex flex-wrap align-items-end">
              <df-portal-common-component-status
                class="flex-grow-1"
                [since]="data['since']"
                [accessibility]="data['accessibility'] === false ? undefined : data['accessibility'] || 'WCAG 2.2 AA'"
                [support]="data['support']"
                [specification]="data['specification']"
                [status]="data['status']"
              />
              <div class="d-inline-flex flex-wrap gap-6">
                <a class="d-none d-md-inline-flex" dfButton appearance="outline" target="_blank" [href]="url()"
                  ><svg class="fa-svg-github" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512">
                    <!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
                    <path
                      fill="currentColor"
                      d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"
                    />
                  </svg>
                  Improve this page</a
                >
                <nav class="d-none d-md-block">
                  <button [dfDropdownToggle]="otherActionsMenu" appearance="outline">Other actions</button>
                  <df-dropdown #otherActionsMenu>
                    @for (action of actions(); track $index) {
                      @if (action === '--') {
                        <df-separator />
                      } @else {
                        <a dfDropdownItem class="component-link" [href]="action.href" target="_blank">
                          {{ action.label }}
                          <span aria-hidden="true" class="fa-light fa-external-link"></span>
                        </a>
                      }
                    }
                  </df-dropdown>
                </nav>
                <div class="d-md-none">
                  <button iconOnly appearance="outline" aria-label="Actions" [dfDropdownToggle]="mobileActionsMenu">
                    <df-icon class="fal fa-ellipsis-stroke-vertical" />
                  </button>
                  <df-dropdown #mobileActionsMenu>
                    <a dfDropdownItem class="component-link" [href]="url()" target="_blank">
                      Improve this page <span aria-hidden="true" class="fa-light fa-external-link"></span>
                    </a>
                    @for (action of actions(); track $index) {
                      @if (action === '--') {
                        <df-separator />
                      } @else {
                        <a dfDropdownItem class="component-link" [href]="action.href" target="_blank">
                          {{ action.label }}
                          <span aria-hidden="true" class="fa-light fa-external-link"></span>
                        </a>
                      }
                    }
                  </df-dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      }

      @if (showSiblingTabs() && siblings().length > 1) {
        <df-tabset-nav class="mt-xs-8 mt-7" aria-label="Page sections" [panel]="pagePanel">
          @for (sibling of siblings(); track sibling.path) {
            <a dfTabLink [routerLink]="sibling.path" [attr.data-tab-title]="sibling.title">{{ sibling.title }}</a>
          }
        </df-tabset-nav>
      }

      <section class="row pt-9">
        <div class="col-12" [class.col-xxl-10]="!data.hideScrollspy">
          <df-tabset-nav-panel #pagePanel class="p-0">
            <router-outlet class="df-portal-page-content-outlet" />
          </df-tabset-nav-panel>
          @if (showEditPageLink() && this.url()) {
            <df-portal-common-edit-page />
          }
        </div>

        @if (!data.hideScrollspy) {
          <div class="col-2 d-none d-xxl-block contextual-nav">
            <df-scrollspy-menu class="toc-nav" aria-label="Table of contents">
              @for (topic of tableOfContent.value(); track topic) {
                <df-scrollspy-item [fragment]="topic.fragment">{{ topic.title }}</df-scrollspy-item>
              }
            </df-scrollspy-menu>
          </div>
        }
      </section>
    </div>
  `,
  styles: `
    .fa-svg-github {
      vertical-align: baseline;
      height: 1em;
      width: 1em;
      overflow: visible;
      box-sizing: content-box;
      display: inline-block;
      vertical-align: -0.125em;
    }
  `
})
export class LayoutComponent {
  readonly showSiblingTabs = input<boolean>(false);
  readonly routeData = primaryOutletData<FrontmatterMetadata>();
  readonly tableOfContent = createTableOfContent(this.routeData.data);
  readonly siblings = siblings('tabTitle');
  readonly headerTemplates = signal<Signal<TemplateRef<void> | undefined>[]>([]);

  private readonly actionsProvider = inject(LAYOUT_ACTIONS_PROVIDER);
  private readonly bannerImageResolver = inject(BANNER_IMAGE_RESOLVER);
  protected readonly showEditPageLink = inject(LAYOUT_EDIT_PAGE_PROVIDER);

  readonly editUrl = inject(EDIT_URL);
  readonly routerUrl = routerUrl();

  readonly actions = computed<LayoutAction[]>(() => {
    if (this.routeData.data()['noActions']) {
      return [];
    }
    return this.actionsProvider({
      routerUrl: this.routerUrl(),
      routeMetadata: {
        title: this.routeData.title(),
        data: this.routeData.data()
      }
    });
  });

  private readonly bannerImages = computed(() => {
    const context = {
      routeMetadata: {
        title: this.routeData.title(),
        data: this.routeData.data()
      }
    };
    const light = this.bannerImageResolver({ ...context, theme: 'light' });
    const dark = this.bannerImageResolver({ ...context, theme: 'dark' });
    const image = light || dark;
    return image ? { light: light || image, dark: dark || image } : undefined;
  });

  readonly url = computed(() =>
    this.routeData.data()['editable'] === false
      ? undefined
      : `${this.editUrl}${this.routerUrl().replace(/#.*$/, '')}.md?plain=1`
  );

  private currentUrl = '';

  constructor() {
    const nativeElement = inject(ElementRef).nativeElement as HTMLElement;
    inject(Router)
      .events.pipe(
        takeUntilDestroyed(),
        filter((event) => event instanceof NavigationEnd)
      )
      .subscribe((event: NavigationEnd) => {
        const newUrl = event.urlAfterRedirects;
        if (this.currentUrl === newUrl) {
          return;
        }
        // only scroll to top if the first 3 segments of the url are different, to avoid scrolling to top when changing tabsets / fragments
        const newUrlSegments = newUrl.split('/');
        const previousUrlSegments = this.currentUrl.split('/');
        if (
          previousUrlSegments.length <= 2 ||
          newUrlSegments.length <= 2 ||
          newUrlSegments.slice(0, 3).join('/') !== previousUrlSegments.slice(0, 3).join('/')
        ) {
          nativeElement.scrollTop = 0;
        }
        this.currentUrl = newUrl;
      });
  }
}
