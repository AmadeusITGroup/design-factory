import{t as c}from"./chunk-BBeuetlH.js";import{n as j$1,t as L$1}from"./chunk-CgQpYPvy.js";import{t as r}from"./chunk-B_nwdTiF.js";import"./chunk-B1717pHL.js";import{$a as Sv,$s as wN,Ho as bd,Ia as Ov,Ls as q$,Ma as Nv,Oi as en,Po as _N,Qs as wE,Ro as aE,Vi as $s,Vs as sM,Yo as dS,_s as k$,di as Lt,fs as ib,ma as JS,ms as it,pa as JN,po as WS,to as TE,ts as fv,xs as lS}from"./main-ICBTC4J6.js";import{i as Ye,t as Je}from"./chunk-CeT7OzNX.js";import"./chunk-BD6xlsd3.js";var z=class a{constructor(){this.page=it(1)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-basic`]],decls:1,vars:1,consts:[[`aria-label`,`Search result pages`,`collectionSize`,`50`,`pageSize`,`10`,3,`pageChange`,`page`]],template:function(e,i){e&1&&($s(0,`df-pagination`,0),wE(`pageChange`,function(h){return _N(i.page,h)||(i.page=h),h}),bd()),e&2&&TE(`page`,i.page)},dependencies:[Ye],encapsulation:2})}};function J(a,l){a&1&&Nv(0,`df-demo-pagination-basic`)}function H(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function K(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var k=class a{constructor(){this.title=k$(`Basic Usage`);this.layout=k$(`default`);this.files=[{name:`pagination-basic.ts`,code:`import { Component, signal } from '@angular/core';
import { DfPagination } from '@design-factory/angular/pagination';

@Component({
  selector: 'df-demo-pagination-basic',
  template: \` <df-pagination aria-label="Search result pages" collectionSize="50" pageSize="10" [(page)]="page" /> \`,
  imports: [DfPagination]
})
export class DfDemoPaginationBasic {
  readonly page = signal(1);
}
`}];this.mainImport={name:`DfDemoPaginationBasic`,path:`pagination-basic`,tag:`df-demo-pagination-basic`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-basic-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,J,1,0,`ng-template`,null,0,JN),lS(2,H,2,4,`df-portal-common-demo-compact`,1)(3,K,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[z,j$1,L$1,en],encapsulation:2})}};var L=class a{constructor(){this.page=it(5)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-ellipses`]],decls:1,vars:1,consts:[[`aria-label`,`Search result pages`,`collectionSize`,`100`,`pageSize`,`10`,`boundaryLinks`,``,3,`pageChange`,`page`]],template:function(e,i){e&1&&($s(0,`df-pagination`,0),wE(`pageChange`,function(h){return _N(i.page,h)||(i.page=h),h}),bd()),e&2&&TE(`page`,i.page)},dependencies:[Ye],encapsulation:2})}};function Q(a,l){a&1&&Nv(0,`df-demo-pagination-ellipses`)}function X(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function Y(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var A=class a{constructor(){this.title=k$(`Ellipses and Boundary Links`);this.layout=k$(`default`);this.files=[{name:`pagination-ellipses.ts`,code:`import { Component, signal } from '@angular/core';
import { DfPagination } from '@design-factory/angular/pagination';

@Component({
  selector: 'df-demo-pagination-ellipses',
  template: \`
    <df-pagination aria-label="Search result pages" collectionSize="100" pageSize="10" [(page)]="page" boundaryLinks />
  \`,
  imports: [DfPagination]
})
export class DfDemoPaginationEllipses {
  readonly page = signal(5);
}
`}];this.mainImport={name:`DfDemoPaginationEllipses`,path:`pagination-ellipses`,tag:`df-demo-pagination-ellipses`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-ellipses-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,Q,1,0,`ng-template`,null,0,JN),lS(2,X,2,4,`df-portal-common-demo-compact`,1)(3,Y,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[L,j$1,L$1,en],encapsulation:2})}};var U=class a{constructor(){this.page=it(1)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-input`]],decls:1,vars:1,consts:[[`aria-label`,`Search result pages`,`collectionSize`,`500`,`pageSize`,`10`,`boundaryLinks`,``,3,`pageChange`,`page`]],template:function(e,i){e&1&&($s(0,`df-pagination-input`,0),wE(`pageChange`,function(h){return _N(i.page,h)||(i.page=h),h}),bd()),e&2&&TE(`page`,i.page)},dependencies:[Je],encapsulation:2})}};function $(a,l){a&1&&Nv(0,`df-demo-pagination-input`)}function ee(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,1),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}function te(a,l){if(a&1&&($s(0,`df-portal-common-demo`,2),Ov(1,3),bd()),a&2){let e=WS(),i=JS(1);Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),Sv(`ngTemplateOutlet`,i)}}var B=class a{constructor(){this.title=k$(`Input Variant`);this.layout=k$(`default`);this.files=[{name:`pagination-input.ts`,code:`import { Component, signal } from '@angular/core';
import { DfPaginationInput } from '@design-factory/angular/pagination';

@Component({
  selector: 'df-demo-pagination-input',
  template: \`
    <df-pagination-input
      aria-label="Search result pages"
      collectionSize="500"
      pageSize="10"
      [(page)]="page"
      boundaryLinks
    />
  \`,
  imports: [DfPaginationInput]
})
export class DfDemoPaginationInput {
  readonly page = signal(1);
}
`}];this.mainImport={name:`DfDemoPaginationInput`,path:`pagination-input`,tag:`df-demo-pagination-input`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-input-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{title:[1,`title`],layout:[1,`layout`]},decls:4,vars:1,consts:[[`demoContent`,``],[3,`files`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`],[3,`ngTemplateOutlet`]],template:function(e,i){e&1&&(fv(0,$,1,0,`ng-template`,null,0,JN),lS(2,ee,2,4,`df-portal-common-demo-compact`,1)(3,te,2,5,`df-portal-common-demo`,2)),e&2&&(ib(2),dS(i.layout()===`compact`?2:3))},dependencies:[U,j$1,L$1,en],encapsulation:2})}};function ne(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function oe(a,l){if(a&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var j=class a{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Routed Pagination`);this.layout=k$(`default`);this.files=[{name:`pagination-routed.html`,code:`<div class="p-5 d-flex flex-column align-items-center">
  <p class="pb-3 mb-3 text-break border-bottom">
    <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
  </p>
  <h2 class="h4 mb-5">User directory (fake data from DummyJSON.com)</h2>

  <div
    style="min-height: 200px"
    class="position-relative"
    [dfProgressIndicator]="showLoading()"
    [dfProgressIndicatorConfig]="progressIndicatorConfig"
  >
    @if (userResource.error()) {
      <df-alert type="danger">The user list could not be loaded.</df-alert>
    } @else if (data(); as data) {
      <table class="table">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">First name</th>
            <th scope="col">Last name</th>
            <th scope="col">Age</th>
          </tr>
        </thead>
        <tbody>
          @for (user of data.users; track user.id) {
            <tr>
              <th scope="row">{{ user.id }}</th>
              <td>{{ user.firstName }}</td>
              <td>{{ user.lastName }}</td>
              <td>{{ user.age }}</td>
            </tr>
          }
        </tbody>
      </table>
    }
  </div>

  @if (!userResource.error() && data(); as data) {
    <df-pagination-routed
      aria-label="User directory pages"
      [collectionSize]="data.total"
      [pageSize]="pageSize"
      [pageRoute]="pageRoute"
      boundaryLinks
    />
  }
</div>
`},{name:`pagination-routed.ts`,code:`import { httpResource } from '@angular/common/http';
import { Component, computed, debounced, inject, input, linkedSignal, numberAttribute } from '@angular/core';
import { DfPaginationRouted } from '@design-factory/angular/pagination';
import { DfAlert } from '@design-factory/angular/alert';
import {
  DfProgressIndicatorContentPosition,
  DfProgressIndicatorContentSpinner,
  DfProgressIndicatorDirective
} from '@design-factory/design-factory/progressindicator';
import { Router } from '@angular/router';

const PAGE_SIZE = 8;

interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
}

interface UserResponse {
  users: User[];
  total: number;
}

@Component({
  selector: 'df-demo-pagination-routed',
  templateUrl: './pagination-routed.html',
  imports: [
    DfPaginationRouted,
    DfAlert,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    DfProgressIndicatorDirective
  ]
})
export class DfDemoPaginationRouted {
  readonly page = input(1, { transform: (value: unknown) => numberAttribute(value, 1) });
  readonly pageSize = PAGE_SIZE;

  private readonly router = inject(Router);

  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? '');

  readonly progressIndicatorConfig = {
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    content: new DfProgressIndicatorContentSpinner(),
    options: {
      backdrop: true,
      // eslint-disable-next-line @typescript-eslint/no-deprecated
      position: DfProgressIndicatorContentPosition.CENTERED
    }
  };

  readonly userResource = httpResource<UserResponse>(
    () => \`https://dummyjson.com/users?limit=\${PAGE_SIZE}&skip=\${(this.page() - 1) * PAGE_SIZE}\`,
    {
      parse: (value) => {
        const data = value as UserResponse;
        if (
          !Array.isArray(data?.users) ||
          typeof data.total !== 'number' ||
          !Number.isFinite(data.total) ||
          data.total < 0
        ) {
          throw new Error('Invalid user directory response');
        }
        return data;
      }
    }
  );
  readonly data = linkedSignal<UserResponse | undefined, UserResponse | undefined>({
    source: () => (this.userResource.hasValue() ? this.userResource.value() : undefined),
    computation: (value, previous) => value ?? previous?.value
  });

  readonly pageRoute = (page: number) => ({
    url: [],
    queryParams: { page }
  });

  readonly debouncedLoading = debounced(this.userResource.isLoading, 200);
  readonly showLoading = computed(() => this.debouncedLoading.value() && this.userResource.isLoading());
}
`}];this.mainImport={name:`DfDemoPaginationRouted`,path:`pagination-routed`,tag:`df-demo-pagination-routed`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-routed-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,ne,3,9,`df-portal-common-demo-compact`,0)(1,oe,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j$1,L$1,c],encapsulation:2})}};function ae(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function ie(a,l){if(a&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var O=class a{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`Routed Input Pagination`);this.layout=k$(`default`);this.files=[{name:`pagination-routed-input.ts`,code:`import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DfPaginationRoutedInput } from '@design-factory/angular/pagination';

const DATA = Array.from({ length: 500 }, (_, i) => \`Item \${i + 1}\`);
const PAGE_SIZE = 6;

const countries = new Intl.DisplayNames(['en'], {
  type: 'region'
});

const regionCodes = [
  'FR',
  'DE',
  'IT',
  'ES',
  'GB',
  'IE',
  'PT',
  'NL',
  'BE',
  'CH',
  'AT',
  'SE',
  'NO',
  'DK',
  'PL',
  'CZ',
  'GR'
];

const flights = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  flightNumber: \`AM\${1000 + i}\`,
  destination: countries.of(regionCodes[i % regionCodes.length])
}));

@Component({
  selector: 'df-demo-pagination-routed-input',
  template: \`
    <div class="p-5 d-flex flex-column align-items-center">
      <p class="pb-3 mb-3 text-break border-bottom">
        <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
      </p>
      <table class="table w-auto">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Flight Number</th>
            <th scope="col">Destination</th>
          </tr>
        </thead>
        <tbody>
          @for (flight of flights(); track flight.id) {
            <tr>
              <th scope="row">{{ flight.id }}</th>
              <td>{{ flight.flightNumber }}</td>
              <td>{{ flight.destination }}</td>
            </tr>
          }
        </tbody>
      </table>
      <df-pagination-routed-input
        aria-label="Search result pages"
        [collectionSize]="collectionSize"
        [pageSize]="pageSize"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        (pageChange)="page.set($event)"
        boundaryLinks
      />
    </div>
  \`,
  imports: [DfPaginationRoutedInput]
})
export class DfDemoPaginationRoutedInput {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? '');

  private readonly collectionSize = DATA.length;
  private readonly pageSize = PAGE_SIZE;

  readonly page = signal(1);
  readonly flights = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return flights.slice(start, start + this.pageSize);
  });
}
`}];this.mainImport={name:`DfDemoPaginationRoutedInput`,path:`pagination-routed-input`,tag:`df-demo-pagination-routed-input`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-routed-input-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,ae,3,9,`df-portal-common-demo-compact`,0)(1,ie,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j$1,L$1,c],encapsulation:2})}};function re(a,l){if(a&1&&($s(0,`df-portal-common-demo-compact`,0)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let e=WS();Sv(`files`,e.files)(`url`,e.url())(`mainImport`,e.mainImport)(`componentName`,e.componentName),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}function me(a,l){if(a&1&&($s(0,`df-portal-common-demo`,1)(1,`div`,2),Nv(2,`df-md-iframe`,3),bd()()),a&2){let e=WS();Sv(`title`,e.title())(`files`,e.files)(`mainImport`,e.mainImport)(`componentName`,e.componentName)(`url`,e.url()),ib(),aE(`max-width`,e.viewportwidth(),`px`),ib(),Sv(`url`,e.url())(`title`,e.title())(`height`,e.height())}}var F=class a{constructor(){this.url=k$.required();this.height=k$(void 0);this.viewportwidth=k$(void 0,{transform:q$});this.title=k$(`States and Sizes`);this.layout=k$(`default`);this.files=[{name:`pagination-states-sizes.ts`,code:`import { Component, signal } from '@angular/core';
import {
  DfPagination,
  DfPaginationInput,
  DfPaginationRouted,
  DfPaginationRoutedInput
} from '@design-factory/angular/pagination';

@Component({
  selector: 'df-demo-pagination-states-sizes',
  template: \`
    <div class="d-flex flex-column gap-5 p-5">
      <section>
        <h2 class="h5 mb-3">Small and disabled</h2>
        <df-pagination
          aria-label="Disabled search result pages"
          collectionSize="50"
          pageSize="10"
          [(page)]="disabledPage"
          size="sm"
          disabled
        />
      </section>

      <section>
        <h2 class="h5 mb-3">Read-only input</h2>
        <df-pagination-input
          aria-label="Read-only search result pages"
          collectionSize="100"
          pageSize="10"
          [(page)]="readonlyPage"
          readonly
        />
      </section>

      <section>
        <h2 class="h5 mb-3">Large routed pagination with ellipses</h2>
        <df-pagination-routed
          aria-label="Routed search result pages"
          collectionSize="100"
          pageSize="10"
          [pageRoute]="pageRoute"
          size="lg"
        />
      </section>

      <section>
        <h2 class="h5 mb-3">Small and disabled routed input</h2>
        <df-pagination-routed-input
          aria-label="Disabled routed search result pages"
          collectionSize="100"
          pageSize="10"
          [pageRoute]="pageRoute"
          size="sm"
          disabled
        />
      </section>
    </div>
  \`,
  imports: [DfPagination, DfPaginationInput, DfPaginationRouted, DfPaginationRoutedInput]
})
export class DfDemoPaginationStatesSizes {
  readonly disabledPage = signal(3);
  readonly readonlyPage = signal(5);

  readonly pageRoute = (page: number) => ({
    url: [],
    queryParams: { page }
  });
}
`}];this.mainImport={name:`DfDemoPaginationStatesSizes`,path:`pagination-states-sizes`,tag:`df-demo-pagination-states-sizes`};this.componentName=`Pagination`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`df-demo-pagination-states-sizes-wrapped`]],hostAttrs:[1,`d-block`,`position-relative`,`df-demo-section`],inputs:{url:[1,`url`],height:[1,`height`],viewportwidth:[1,`viewportwidth`],title:[1,`title`],layout:[1,`layout`]},decls:2,vars:1,consts:[[3,`files`,`url`,`mainImport`,`componentName`],[1,`d-block`,`mt-9`,3,`title`,`files`,`mainImport`,`componentName`,`url`],[1,`mx-auto`,`w-100`],[3,`url`,`title`,`height`]],template:function(e,i){e&1&&lS(0,re,3,9,`df-portal-common-demo-compact`,0)(1,me,3,10,`df-portal-common-demo`,1),e&2&&dS(i.layout()===`compact`?0:1)},dependencies:[j$1,L$1,c],encapsulation:2})}};var W=class a{constructor(){this.f1=`Basic Usage`;this.f2=`Default / Parent Controlled`;this.f3=`Routed Pagination`;this.f4=`States and Sizes`;this.f5=`compact`;this.f6=`/demos/pagination-routed`;this.f7=`620`;this.f8=`/demos/pagination-routed-input?page=1`;this.f9=`500`;this.f10=`/demos/pagination-states-sizes?page=5`;this.f11=`360`}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=sM({type:a,selectors:[[`md-route-components-pagination-developer`]],decls:194,vars:16,consts:[[3,`title`],[1,`mb-5`],[1,`mt-8`,`mb-6`],[`routerLink`,`/components/pagination/developer`,`fragment`,`default--parent-controlled`],[`routerLink`,`/components/pagination/developer`,`fragment`,`routed-pagination`],[`href`,`https://angular.dev/api/router/withComponentInputBinding`,`target`,`_blank`],[`href`,`https://angular.dev/guide/routing/data-resolvers`,`target`,`_blank`],[`href`,`https://angular.dev/api/router/ActivatedRoute`,`target`,`_blank`],[3,`layout`],[`href`,`https://dummyjson.com/`,`target`,`_blank`],[3,`layout`,`url`,`height`]],template:function(e,i){e&1&&(Nv(0,`df-portal-common-title`,0),$s(1,`div`,1),wN(2,`A pagination component lets users navigate through paginated content, whether it is table data or routes with dynamic data.`),bd(),Nv(3,`df-demo-pagination-basic`),$s(4,`h3`,2),wN(5,`Flavors and Variants`),bd(),$s(6,`div`,1),wN(7,`Design Factory provides two flavors, each coming with two variants, for a total of four components.`),bd(),$s(8,`div`,1),wN(9,`The `),$s(10,`a`,3)(11,`strong`),wN(12,`default`),bd(),wN(13,` or `),$s(14,`strong`),wN(15,`parent-controlled`),bd(),wN(16,` pagination flavor`),bd(),wN(17,` allows users to select a page without changing the URL.`),Nv(18,`br`),wN(19,`It implements the ARIA `),$s(20,`code`),wN(21,`navigation`),bd(),wN(22,` role but uses `),$s(23,`strong`),wN(24,`buttons`),bd(),wN(25,` to navigate. The parent needs to bind the `),$s(26,`code`),wN(27,`page`),bd(),wN(28,` both ways.`),bd(),$s(29,`div`,1),wN(30,`The `),$s(31,`a`,4)(32,`strong`),wN(33,`routed`),bd(),wN(34,` pagination`),bd(),wN(35,` flavor synchronizes its state with Angular's router.`),Nv(36,`br`),wN(37,`It implements the ARIA `),$s(38,`code`),wN(39,`navigation`),bd(),wN(40,` role but uses `),$s(41,`strong`),wN(42,`links`),bd(),wN(43,` to navigate. There is no `),$s(44,`code`),wN(45,`page`),bd(),wN(46,` input; the pagination updates the active page using the router.`),Nv(47,`br`),wN(48,`To update the paginated content, the parent can either listen to the router state (using `),$s(49,`a`,5),wN(50,`withComponentInputBinding`),bd(),wN(51,`, `),$s(52,`a`,6),wN(53,`data resolvers`),bd(),wN(54,`, or `),$s(55,`a`,7),wN(56,`ActivatedRoute`),bd(),wN(57,`) or listen to `),$s(58,`code`),wN(59,`pageChange`),bd(),wN(60,` events.`),bd(),Nv(61,`df-portal-common-title`,0),$s(62,`h3`,2),wN(63,`Numbered Buttons Variant`),bd(),$s(64,`div`,1),wN(65,`Use `),$s(66,`code`),wN(67,`DfPagination`),bd(),wN(68,` when selecting a page updates content without changing the URL. Bind `),$s(69,`code`),wN(70,`page`),bd(),wN(71,` in both directions to a
writable signal, provide the total item count with `),$s(72,`code`),wN(73,`collectionSize`),bd(),wN(74,`, and provide an accessible name with `),$s(75,`code`),wN(76,`aria-label`),bd(),wN(77,`.`),bd(),Nv(78,`df-demo-pagination-basic-wrapped`,8),$s(79,`div`,1),wN(80,`When more than seven page positions are available, `),$s(81,`code`),wN(82,`DfPagination`),bd(),wN(83,` keeps the relevant page range visible and replaces
omitted ranges with non-interactive ellipses. Add `),$s(84,`code`),wN(85,`boundaryLinks`),bd(),wN(86,` to display first-page and last-page controls alongside
the previous-page and next-page controls.`),bd(),Nv(87,`df-demo-pagination-ellipses-wrapped`,8),$s(88,`h3`,2),wN(89,`Input Variant`),bd(),$s(90,`div`,1),wN(91,`Use `),$s(92,`code`),wN(93,`DfPaginationInput`),bd(),wN(94,` when users need to jump directly to one of many pages. It uses the same `),$s(95,`code`),wN(96,`page`),bd(),wN(97,` model and
collection inputs as the numbered variant.`),bd(),Nv(98,`df-demo-pagination-input-wrapped`,8),$s(99,`div`,1),wN(100,`The component commits the typed value and emits `),$s(101,`code`),wN(102,`pageChange`),bd(),wN(103,` only when the input loses focus or the user presses Enter.
It restores invalid text and constrains valid numbers to the available page range.`),bd(),Nv(104,`df-portal-common-title`,0),$s(105,`h3`,2),wN(106,`Numbered Links Variant`),bd(),$s(107,`div`,1),wN(108,`Use `),$s(109,`code`),wN(110,`DfPaginationRouted`),bd(),wN(111,` when each page must have a shareable URL. Define `),$s(112,`code`),wN(113,`pageRoute`),bd(),wN(114,` to return the route and query
parameters for every page.`),Nv(115,`br`),wN(116,`There is no `),$s(117,`code`),wN(118,`page`),bd(),wN(119,` input; the pagination updates the active page using the router.`),Nv(120,`br`),wN(121,`To update the paginated content, the parent can either listen to the router state (using `),$s(122,`a`,5),wN(123,`withComponentInputBinding`),bd(),wN(124,`, `),$s(125,`a`,6),wN(126,`data resolvers`),bd(),wN(127,`, or `),$s(128,`a`,7),wN(129,`ActivatedRoute`),bd(),wN(130,`) or listen to `),$s(131,`code`),wN(132,`pageChange`),bd(),wN(133,` events.`),bd(),$s(134,`div`,1),wN(135,`The following example binds the `),$s(136,`code`),wN(137,`page`),bd(),wN(138,` query parameter to an input with `),$s(139,`code`),wN(140,`withComponentInputBinding()`),bd(),wN(141,`,
then uses that input to request the corresponding `),$s(142,`a`,9),wN(143,`DummyJSON user`),bd(),wN(144,` result page through `),$s(145,`code`),wN(146,`httpResource`),bd(),wN(147,`.`),bd(),Nv(148,`df-demo-pagination-routed-wrapped`,10),$s(149,`h3`,2),wN(150,`Input Variant`),bd(),$s(151,`div`,1),wN(152,`Use `),$s(153,`code`),wN(154,`DfPaginationRoutedInput`),bd(),wN(155,` when routed content has enough pages that direct page entry is more practical than numbered
links. It combines the input variant's blur and Enter commit behavior with route synchronization.`),Nv(156,`br`),wN(157,`Open the following example with the button `),$s(158,`strong`),wN(159,`Open in a new tab`),bd(),wN(160,` to observe the URL synchronization.`),bd(),Nv(161,`df-demo-pagination-routed-input-wrapped`,10)(162,`df-portal-common-title`,0),$s(163,`div`,1),wN(164,`All pagination variants support `),$s(165,`code`),wN(166,`sm`),bd(),wN(167,`, `),$s(168,`code`),wN(169,`md`),bd(),wN(170,`, and `),$s(171,`code`),wN(172,`lg`),bd(),wN(173,` sizes through the `),$s(174,`code`),wN(175,`size`),bd(),wN(176,` input. The default is `),$s(177,`code`),wN(178,`md`),bd(),wN(179,`. Use one size
consistently within the surrounding interface. Set `),$s(180,`code`),wN(181,`disabled`),bd(),wN(182,` on any variant to prevent interaction and expose its
disabled state.`),bd(),$s(183,`div`,1)(184,`code`),wN(185,`DfPaginationInput`),bd(),wN(186,` and `),$s(187,`code`),wN(188,`DfPaginationRoutedInput`),bd(),wN(189,` also support `),$s(190,`code`),wN(191,`readonly`),bd(),wN(192,`. This prevents page entry and makes their
navigation controls unavailable without marking the whole pagination component as disabled.`),bd(),Nv(193,`df-demo-pagination-states-sizes-wrapped`,10)),e&2&&(Sv(`title`,i.f1),ib(61),Sv(`title`,i.f2),ib(17),Sv(`layout`,i.f5),ib(9),Sv(`layout`,i.f5),ib(11),Sv(`layout`,i.f5),ib(6),Sv(`title`,i.f3),ib(44),Sv(`layout`,i.f5)(`url`,i.f6)(`height`,i.f7),ib(13),Sv(`layout`,i.f5)(`url`,i.f8)(`height`,i.f9),ib(),Sv(`title`,i.f4),ib(31),Sv(`layout`,i.f5)(`url`,i.f10)(`height`,i.f11))},dependencies:[r,z,Lt,k,A,B,j,O,F],encapsulation:2})}};export{W as default};