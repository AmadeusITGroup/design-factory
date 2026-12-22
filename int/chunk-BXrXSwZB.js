import{t as c}from"./chunk-B-KmAyg-.js";import{n as j,t as L$1}from"./chunk-Dg8-btgR.js";import{t as P$1}from"./chunk-BQrSFhs9.js";import{t as r}from"./chunk-DBsWy7e3.js";import"./chunk-D-EdzfWC.js";import"./chunk-B0g_OCtD.js";import{Bo as aE,Cs as lS,Pa as Nv,Ui as $s,Us as sM,Wo as bd,Zo as dS,ho as WS,ms as ib,tc as wN,to as Sv,ys as k$,zs as q$}from"./main-UKKWR5MP.js";function I(o,d){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function B(o,d){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var x=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Brand`);this.layout=k$(`default`);this.files=[{name:`topnav-brand.ts`,code:`import { Component, signal } from '@angular/core';
import { DfToggle } from '@design-factory/angular/toggle';
import { DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavBrandLinkContent } from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-topnav-basic',
  template: \`
    <df-app-container>
      <df-topnav>
        <df-topnav-brand
          product="Design Factory"
          [module]="showModule() ? 'My Module' : undefined"
          [amaudeusLogoVector]="showVectorLogo()"
          href="."
        >
          @if (showCustomLink()) {
            <ng-template dfTopNavBrandLinkContent>
              <div
                aria-hidden="true"
                class="outpayced-logo"
                [style.mask-image]="'url(assets/img/components/topnav/demos/brand/outpayced-logo.svg)'"
              ></div>
              <span>Checkout</span>
            </ng-template>
          }
        </df-topnav-brand>
      </df-topnav>
      <main class="p-4 p-md-7">
        <h3>Options</h3>
        <div class="d-flex flex-column gap-2">
          <df-toggle size="sm" [(checked)]="showModule" aria-label="Module visibility">Show module</df-toggle>
          <df-toggle size="sm" [(checked)]="showCustomLink" aria-label="Custom look"> Show custom look </df-toggle>
          <df-toggle
            size="sm"
            [(checked)]="showVectorLogo"
            [disabled]="showCustomLink()"
            aria-label="Vector logo visibility"
          >
            Show vector logo
          </df-toggle>
        </div>
      </main>
    </df-app-container>
  \`,
  styles: \`
    .outpayced-logo {
      width: 97px;
      height: 30px;
      background-color: currentColor;
    }
  \`,
  imports: [DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavBrandLinkContent, DfToggle]
})
export class DfDemoTopNavBrand {
  readonly showModule = signal(false);
  readonly showCustomLink = signal(false);
  readonly showVectorLogo = signal(false);
}
`}];this.mainImport={name:`DfDemoTopNavBrand`,path:`topnav-brand`,tag:`df-demo-topnav-brand`};this.componentName=`TopNav`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-topnav-brand-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,m){e&1&&lS(0,I,3,9,`df-portal-common-demo-compact`,0)(1,B,3,10,`df-portal-common-demo`,1),e&2&&dS(m.layout()===`compact`?0:1)},dependencies:[j,L$1,c],encapsulation:2})}};function A(o,d){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function P(o,d){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var w=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Flat navigation`);this.layout=k$(`default`);this.files=[{name:`routes.ts`,code:`import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  template: \`Home Page\`
})
export class Home {}

@Component({
  template: \`Features Page\`
})
export class Features {}

@Component({
  template: \`Policy Page\`
})
export class Policy {}

@Component({
  template: \`Help Page\`
})
export class Help {}

@Component({
  template: \`Blog Page\`
})
export class Blog {}

export const childRoutes: Routes = [
  { path: '', component: Home },
  { path: 'features', component: Features },
  { path: 'policy', component: Policy },
  { path: 'help', component: Help },
  { path: 'blog', component: Blog }
];
`},{name:`topnav-navigation-flat.ts`,code:`import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';
import { DfToggle } from '@design-factory/angular/toggle';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-topnav-navigation-flat',
  template: \`
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" href="." />
        <df-topnav-navigation>
          <df-topnav-navigation-link routerLink="." label="Home" [routerLinkActiveOptions]="{ exact: true }" />
          <df-topnav-navigation-link routerLink="./features" label="Features" />
          <df-topnav-navigation-link href="https://amadeus.com/en" label="Amadeus.com" />
          @if (showFlatSuperheader()) {
            <df-topnav-navigation-link routerLink="./policy" label="Policy" />
            <df-topnav-navigation-link routerLink="./help" label="Help" />
            <df-topnav-navigation-link routerLink="./blog" label="Blog" />
          }
        </df-topnav-navigation>
      </df-topnav>
      <main class="p-4 p-md-7">
        <div class="row">
          <div class="col">
            <h3>Options</h3>
            <df-toggle size="sm" [(checked)]="showFlatSuperheader" aria-label="Layout with many links">
              Show layout with many links
            </df-toggle>
          </div>
          <div class="col">
            <h3>Page content</h3>
            <router-outlet />
          </div>
        </div>
      </main>
    </df-app-container>
  \`,
  imports: [DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavNavigation, DfTopNavNavigationLink, DfToggle, RouterOutlet]
})
export class DfDemoTopNavNavigationFlat {
  readonly showFlatSuperheader = signal(false);
}
`}];this.mainImport={name:`DfDemoTopNavNavigationFlat`,path:`topnav-navigation-flat`,tag:`df-demo-topnav-navigation-flat`};this.componentName=`TopNav`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-topnav-navigation-flat-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,m){e&1&&lS(0,A,3,9,`df-portal-common-demo-compact`,0)(1,P,3,10,`df-portal-common-demo`,1),e&2&&dS(m.layout()===`compact`?0:1)},dependencies:[j,L$1,c],encapsulation:2})}};function L(o,d){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function _(o,d){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var C=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Tree navigation`);this.layout=k$(`default`);this.files=[{name:`routes.ts`,code:`import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  template: \`Home Page\`
})
export class Home {}

@Component({
  template: \`First Feature Page\`
})
export class FirstFeature {}

@Component({
  template: \`Second Feature Page\`
})
export class SecondFeature {}

@Component({
  template: \`Pricing Page\`
})
export class Pricing {}

@Component({
  template: \`Policy Page\`
})
export class Policy {}

@Component({
  template: \`Help Page\`
})
export class Help {}

@Component({
  template: \`Blog End of Chinese New Year\`
})
export class BlogChineseNewYear {}

@Component({
  template: \`Blog Restrospective of 2025\`
})
export class BlogRetrospective {}

export const childRoutes: Routes = [
  { path: '', component: Home },
  {
    path: 'features',
    children: [
      { path: 'first', component: FirstFeature },
      { path: 'second', component: SecondFeature },
      { path: '', redirectTo: 'first', pathMatch: 'full' }
    ]
  },
  { path: 'pricing', component: Pricing },
  { path: 'policy', component: Policy },
  { path: 'help', component: Help },
  {
    path: 'blog',
    children: [
      { path: '2026-02-26', component: BlogChineseNewYear },
      { path: '2026-01-01', component: BlogRetrospective },
      { path: '', redirectTo: '2026-02-26', pathMatch: 'full' }
    ]
  }
];
`},{name:`topnav-navigation-tree.ts`,code:`import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationItem,
  DfTopNavNavigationLink
} from '@design-factory/angular/topnav';
import { DfToggle } from '@design-factory/angular/toggle';
export { childRoutes } from './routes';

@Component({
  selector: 'df-demo-topnav-navigation-tree',
  template: \`
    <df-app-container>
      <df-topnav [mode]="showDropdown() ? 'dropdown' : 'sidenav'">
        <df-topnav-brand product="Design Factory" href="." />
        <df-topnav-navigation>
          <df-topnav-navigation-link routerLink="." label="Home" [routerLinkActiveOptions]="{ exact: true }" />
          <df-topnav-navigation-item routerLink="./features" label="Features">
            <df-topnav-navigation-link routerLink="./features/first" label="First Feature" />
            <df-topnav-navigation-link routerLink="./features/second" label="Second Feature" />
          </df-topnav-navigation-item>
          <df-topnav-navigation-link routerLink="./pricing" label="Pricing" />
          @if (showFlatSuperheader()) {
            <df-topnav-navigation-link routerLink="./policy" label="Policy" />
            <df-topnav-navigation-link routerLink="./help" label="Help" />
            <df-topnav-navigation-item routerLink="./blog" label="Blog">
              <df-topnav-navigation-link routerLink="./blog/2026-02-26" label="End of Chinese New Year" />
              <df-topnav-navigation-link routerLink="./blog/2026-01-01" label="Restrospective of 2025" />
            </df-topnav-navigation-item>
          }
        </df-topnav-navigation>
      </df-topnav>
      <main class="p-4 p-md-7">
        <div class="row">
          <div class="col">
            <h3>Options</h3>
            <div class="d-flex flex-column gap-2">
              <df-toggle size="sm" [(checked)]="showFlatSuperheader" aria-label="Layout with many links">
                Show layout with many links
              </df-toggle>
              <df-toggle size="sm" [(checked)]="showDropdown" aria-label="Dropdown mode"> Use dropdown mode </df-toggle>
            </div>
          </div>
          <div class="col">
            <h3>Page content</h3>
            <router-outlet />
          </div>
        </div>
      </main>
    </df-app-container>
  \`,
  imports: [
    DfAppContainer,
    DfTopNav,
    DfTopNavBrand,
    DfTopNavNavigation,
    DfTopNavNavigationLink,
    DfTopNavNavigationItem,
    DfToggle,
    RouterOutlet
  ]
})
export class DfDemoTopNavNavigationTree {
  readonly showFlatSuperheader = signal(false);
  readonly showDropdown = signal(false);
}
`}];this.mainImport={name:`DfDemoTopNavNavigationTree`,path:`topnav-navigation-tree`,tag:`df-demo-topnav-navigation-tree`};this.componentName=`TopNav`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-topnav-navigation-tree-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,m){e&1&&lS(0,L,3,9,`df-portal-common-demo-compact`,0)(1,_,3,10,`df-portal-common-demo`,1),e&2&&dS(m.layout()===`compact`?0:1)},dependencies:[j,L$1,c],encapsulation:2})}};function F(o,d){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function q(o,d){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var T=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Quick actions`);this.layout=k$(`default`);this.files=[{name:`notifications.spec.ts`,code:`import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DfDemoNotifications, DfDemoNotificationsService } from './notifications';

describe('DfDemoNotifications', () => {
  it('should render the notifications as closable df-toast elements', async () => {
    const fixture = TestBed.createComponent(DfDemoNotifications);
    await fixture.whenStable();

    const toasts = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.df-toast'));
    expect(toasts.length).toBe(2);
    expect(toasts[0].classList).toContain('df-toast-warning');
    expect(toasts[1].classList).toContain('df-toast-danger');
    for (const toast of toasts) {
      expect(toast.querySelector('.df-toast-close-button')?.getAttribute('aria-label')).toBe('Close this notification');
    }
  });

  it('should remove a notification once its toast is closed and show the empty state at the end', async () => {
    const service = TestBed.inject(DfDemoNotificationsService);
    const fixture = TestBed.createComponent(DfDemoNotifications);
    await fixture.whenStable();

    for (const toast of fixture.debugElement.queryAll((el) => el.name === 'df-toast')) {
      toast.triggerEventHandler('closed');
    }
    await fixture.whenStable();

    expect(service.count()).toBe(0);
    expect(fixture.nativeElement.querySelector('.df-toast')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('No notifications');
  });
});
`},{name:`notifications.ts`,code:`import { Component, computed, inject, Service, signal, ViewEncapsulation } from '@angular/core';
import { DfToast, type DfToastType } from '@design-factory/angular/toast';

type Notification = {
  type: DfToastType;
  message: string;
};

@Service()
export class DfDemoNotificationsService {
  private readonly _notifications = signal<Notification[]>([
    {
      type: 'warning',
      message: 'Your session will expire in 5 minutes.'
    },
    {
      type: 'danger',
      message: 'An error occurred while processing your request.'
    }
  ]);
  readonly notifications = this._notifications.asReadonly();
  readonly count = computed(() => this._notifications().length);

  close(notification: Notification) {
    this._notifications.update((notifications) => notifications.filter((n) => n !== notification));
  }
}

@Component({
  selector: 'df-demo-notifications',
  template: \`
    <div class="d-flex flex-column gap-3 notification-center">
      @for (notification of notifications(); track notification) {
        <df-toast
          [type]="notification.type"
          closable
          ariaCloseButtonLabel="Close this notification"
          (closed)="close(notification)"
        >
          {{ notification.message }}
        </df-toast>
      }
      @if (notifications().length === 0) {
        <div class="text-center text-muted px-5">No notifications</div>
      }
    </div>
  \`,
  imports: [DfToast],
  styles: \`
    .notification-center .df-toast {
      inline-size: 100%;
    }
  \`,
  encapsulation: ViewEncapsulation.None
})
export class DfDemoNotifications {
  private readonly notificationsService = inject(DfDemoNotificationsService);
  readonly notifications = this.notificationsService.notifications;

  close(notification: Notification) {
    this.notificationsService.close(notification);
  }
}
`},{name:`topnav-quick-actions.ts`,code:`import { Component, inject } from '@angular/core';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavQuickActions,
  DfTopNavQuickActionButton,
  DfTopNavQuickActionButtonContent,
  DfTopNavQuickActionButtonIcon,
  DfTopNavQuickActionSearch,
  DfTopNavQuickActionThemePicker
} from '@design-factory/angular/topnav';
import { DfIcon } from '@design-factory/angular/icon';
import { DfInput, DfInputGroup } from '@design-factory/angular/input';
import { DfModal, DfModalBody, DfModalHeader } from '@design-factory/angular/modal';
import { DfDemoNotifications, DfDemoNotificationsService } from './notifications';
import { DfDemoUserAccount } from './user-account';

@Component({
  selector: 'df-demo-topnav-quick-actions',
  template: \`
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" href="." />
        <df-topnav-quick-actions>
          <df-topnav-quick-action-search>
            <ng-template>
              <df-input-group>
                <df-icon class="fal fa-search" />
                <input dfInput type="search" placeholder="Search" aria-label="Search" />
              </df-input-group>
            </ng-template>
          </df-topnav-quick-action-search>
          <df-topnav-quick-action-button label="Support" icon="fa-question-circle" (act)="supportModal.open()" />
          <df-topnav-quick-action-button label="Notifications">
            <ng-template dfTopNavQuickActionButtonContent>
              <df-demo-notifications />
            </ng-template>
            <ng-template dfTopNavQuickActionButtonIcon>
              <span class="position-relative d-inline-flex">
                <df-icon class="fal fa-bell" />
                @if (notificationsCount() > 0) {
                  <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger rounded-circle">
                    <span class="visually-hidden">New notifications</span>
                  </span>
                }
              </span>
            </ng-template>
          </df-topnav-quick-action-button>
          <df-topnav-quick-action-button label="Login" icon="fa-user" appearance="primary">
            <ng-template dfTopNavQuickActionButtonContent>
              <df-demo-user-account />
            </ng-template>
          </df-topnav-quick-action-button>
          <df-topnav-quick-action-theme-picker
            [themeOptions]="[
              { themeMode: 'auto', icon: 'fa-circle-half-stroke' },
              { themeMode: 'light', icon: 'fa-sun-bright' },
              { themeMode: 'dark', icon: 'fa-moon-stars' }
            ]"
          />
        </df-topnav-quick-actions>
      </df-topnav>
      <main class="p-4 p-md-7">
        <h3>Content</h3>
        <p>Page content goes here</p>
      </main>
    </df-app-container>
    <df-modal #supportModal>
      <ng-template>
        <df-modal-header>
          <df-icon class="fal fa-question-circle" />
          Support
        </df-modal-header>
        <df-modal-body>
          <p>Do you have a question regarding Example Product?</p>
          <div>Please contact us through one of the below channels:</div>
          <ul>
            <li><a href="mailto:support@example.com">Email</a></li>
            <li><a href="https://example.com/forum" target="_blank">Support forum</a></li>
            <li>Check <a href="https://example.com/faq" target="_blank">Our FAQ</a></li>
          </ul>
        </df-modal-body>
      </ng-template>
    </df-modal>
  \`,
  imports: [
    DfAppContainer,
    DfTopNav,
    DfTopNavBrand,
    DfTopNavQuickActions,
    DfTopNavQuickActionButton,
    DfTopNavQuickActionButtonContent,
    DfTopNavQuickActionButtonIcon,
    DfTopNavQuickActionSearch,
    DfTopNavQuickActionThemePicker,
    DfIcon,
    DfInput,
    DfInputGroup,
    DfModal,
    DfModalBody,
    DfModalHeader,
    DfDemoNotifications,
    DfDemoUserAccount
  ]
})
export class DfDemoTopNavQuickActions {
  readonly notificationsCount = inject(DfDemoNotificationsService).count;
}
`},{name:`user-account.ts`,code:`import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-user-account',
  template: \`
    <div class="d-flex align-items-center gap-2">
      <df-icon class="fal fa-user" />
      <strong>JSMITH</strong>
    </div>
    <df-separator class="my-3" />
    <button dfButton appearance="text">
      <df-icon class="fal fa-sign-out" />
      <span>Sign out</span>
    </button>
  \`,
  host: {
    '[style.display]': "'block'",
    '[style.min-width.px]': '180'
  },
  imports: [DfButton, DfIcon, DfSeparator]
})
export class DfDemoUserAccount {}
`}];this.mainImport={name:`DfDemoTopNavQuickActions`,path:`topnav-quick-actions`,tag:`df-demo-topnav-quick-actions`};this.componentName=`TopNav`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-topnav-quick-actions-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,m){e&1&&lS(0,F,3,9,`df-portal-common-demo-compact`,0)(1,q,3,10,`df-portal-common-demo`,1),e&2&&dS(m.layout()===`compact`?0:1)},dependencies:[j,L$1,c],encapsulation:2})}};function Q(o,d){if(o&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function H(o,d){if(o&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),o&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var k=class o{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Environment banner`);this.layout=k$(`default`);this.files=[{name:`topnav-environment-banner.ts`,code:`import { Component } from '@angular/core';
import { DfAppContainer, DfEnvBanner, DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-topnav-environment-banner',
  template: \`
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" href="." />
      </df-topnav>
      <df-env-banner>Test Environment</df-env-banner>
      <main class="p-4 p-md-7">
        <h3>Content</h3>
        <p>Page content goes here</p>
      </main>
    </df-app-container>
  \`,
  imports: [DfAppContainer, DfTopNav, DfTopNavBrand, DfEnvBanner]
})
export class DfDemoTopNavEnvironmentBanner {}
`}];this.mainImport={name:`DfDemoTopNavEnvironmentBanner`,path:`topnav-environment-banner`,tag:`df-demo-topnav-environment-banner`};this.componentName=`TopNav`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`df-demo-topnav-environment-banner-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,m){e&1&&lS(0,Q,3,9,`df-portal-common-demo-compact`,0)(1,H,3,10,`df-portal-common-demo`,1),e&2&&dS(m.layout()===`compact`?0:1)},dependencies:[j,L$1,c],encapsulation:2})}};var S=class o{constructor(){this.f1=`Brand`;this.f2=`Navigation`;this.f3=`Quick actions`;this.f4=`Environment banner`;this.f5=`tip`;this.f6=`Please note that all examples of the TopNav are responsive.`;this.f7=`compact`;this.f8=`demos/topnav-brand`;this.f9=`250`;this.f10=`demos/topnav-navigation-flat`;this.f11=`270`;this.f12=`demos/topnav-navigation-tree`;this.f13=`demos/topnav-quick-actions`;this.f14=`demos/topnav-environment-banner`}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=sM({type:o,selectors:[[`md-route-components-topnav-developer`]],decls:100,vars:21,consts:[[3,`type`,`title`],[1,`mb-5`],[3,`title`],[3,`layout`,`url`,`height`]],template:function(e,m){e&1&&($s(0,`df-md-alert`,0)(1,`div`,1),wN(2,`Open them in a new tab with the button `),$s(3,`strong`),wN(4,`Open in new tab`),bd(),wN(5,` to observe the layout on different screen breakpoints.`),bd()(),Nv(6,`df-portal-common-title`,2),$s(7,`div`,1),wN(8,`The first part of a TopNav is the brand, which is used to display the product logo and name. It is a link re-directing to the homepage of the product.`),bd(),$s(9,`div`,1),wN(10,`The default behavior is showing Amadeus as the brand company, but it can be customized by providing a custom template with the `),$s(11,`code`),wN(12,`dfTopNavBrandLinkContent`),bd(),wN(13,` directive.`),bd(),Nv(14,`df-demo-topnav-brand-wrapped`,3)(15,`df-portal-common-title`,2),$s(16,`div`,1),wN(17,`The second part of a TopNav is the navigation. It is used to configure the links of the app.`),bd(),$s(18,`div`,1),wN(19,`The default behavior creates one nav when the number of root nodes is `),$s(20,`strong`),wN(21,`five or less`),bd(),wN(22,` and two navs when the number of root nodes is `),$s(23,`strong`),wN(24,`more than five`),bd(),wN(25,`.`),Nv(26,`br`),wN(27,`This behavior can be overriden by setting the `),$s(28,`code`),wN(29,`superheader`),bd(),wN(30,` input of the topnav.`),bd(),$s(31,`div`,1),wN(32,`This first example showcases a flat navigation i.e. only root links.`),bd(),Nv(33,`df-demo-topnav-navigation-flat-wrapped`,3),$s(34,`div`,1),wN(35,`This second example showcases a tree navigation i.e. links with sub-links.`),bd(),$s(36,`div`,1),wN(37,`You can set the input `),$s(38,`code`),wN(39,`mode`),bd(),wN(40,` to `),$s(41,`code`),wN(42,`dropdown`),bd(),wN(43,` in order to show dropdowns instead of a sidenav on desktop. Note that this is only supported for a navigation nesting level of two or less.`),bd(),Nv(44,`df-demo-topnav-navigation-tree-wrapped`,3)(45,`df-portal-common-title`,2),$s(46,`div`,1),wN(47,`The third part of the TopNav contains the quick actions.`),Nv(48,`br`),wN(49,`Quick actions can be user login, settings, notiications and more.`),bd(),$s(50,`div`,1),wN(51,`The component `),$s(52,`code`),wN(53,`DfTopNavQuickActionButton`),bd(),wN(54,` allows to configure the look and the content of a quick action.`),bd(),$s(55,`ul`),wN(56,`
`),$s(57,`li`),wN(58,`For things like settings and notifications, you may set a template using the `),$s(59,`code`),wN(60,`dfTopNavQuickActionButtonContent`),bd(),wN(61,` directive that will be shown in a popover in desktop and in the drawer in mobile.`),bd(),wN(62,`
`),$s(63,`li`),wN(64,`For other actions, you can listen to the `),$s(65,`code`),wN(66,`act`),bd(),wN(67,` output and perform the desired action.`),bd(),wN(68,`
`),bd(),wN(69,`
`),$s(70,`div`,1),wN(71,`You can also use:`),bd(),$s(72,`ul`),wN(73,`
`),$s(74,`li`)(75,`code`),wN(76,`DfTopNavQuickActionSearch`),bd(),wN(77,` to setup a global search.`),bd(),wN(78,`
`),$s(79,`li`)(80,`code`),wN(81,`DfTopNavQuickActionThemePicker`),bd(),wN(82,` to allow users to select a theme mode for the application.`),bd(),wN(83,`
`),$s(84,`li`)(85,`code`),wN(86,`DfTopNavQuickAction`),bd(),wN(87,` for full control over the quick action content.`),bd(),wN(88,`
`),$s(89,`li`)(90,`code`),wN(91,`DfTopNavQuickActionThemePicker`),bd(),wN(92,` to setup a light / dark mode picker`),bd(),wN(93,`
`),bd(),wN(94,`
`),Nv(95,`df-demo-topnav-quick-actions-wrapped`,3)(96,`df-portal-common-title`,2),$s(97,`div`,1),wN(98,`The environment banner is used to display the current environment of the application, such as "Test Environment" or "Production Environment".`),bd(),Nv(99,`df-demo-topnav-environment-banner-wrapped`,3)),e&2&&(Sv(`type`,m.f5)(`title`,m.f6),ib(6),Sv(`title`,m.f1),ib(8),Sv(`layout`,m.f7)(`url`,m.f8)(`height`,m.f9),ib(),Sv(`title`,m.f2),ib(18),Sv(`layout`,m.f7)(`url`,m.f10)(`height`,m.f11),ib(11),Sv(`layout`,m.f7)(`url`,m.f12)(`height`,m.f11),ib(),Sv(`title`,m.f3),ib(50),Sv(`layout`,m.f7)(`url`,m.f13)(`height`,m.f11),ib(),Sv(`title`,m.f4),ib(3),Sv(`layout`,m.f7)(`url`,m.f14)(`height`,m.f11))},dependencies:[r,P$1,x,w,C,T,k],encapsulation:2})}};export{S as default};