import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, RouterOutlet, withRouterConfig } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, test } from 'vitest';
import { linkToMetadata, primaryOutletData, routerUrl } from './router-utils';

@Component({
  template: `
    <div class="url">{{ url() }}</div>
    <div class="title">{{ routeData.title() }}</div>
    <div class="data">{{ stringify(routeData.data()) }}</div>
    <router-outlet />
  `,
  imports: [RouterOutlet]
})
class CustomLayoutComponent {
  readonly routeData = primaryOutletData();
  readonly url = routerUrl();
  readonly stringify = JSON.stringify;
}

const extractData = (html: HTMLElement) => {
  return {
    url: html.querySelector('.url')!.textContent,
    title: html.querySelector('.title')!.textContent,
    data: JSON.parse(html.querySelector('.data')!.textContent)
  };
};

@Component({ template: '<router-outlet/>', imports: [RouterOutlet] })
class DummyComponent {}

describe('router-utils', () => {
  let harness: RouterTestingHarness;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [
            {
              path: '',
              component: CustomLayoutComponent,
              children: [
                { path: '', component: DummyComponent, title: 'Home page', data: {} },
                { path: 'path1', component: DummyComponent, title: '', data: {} },
                {
                  path: 'path2',
                  title: 'Path 2 title',
                  data: {
                    data1: 'value1',
                    data2: 'value2'
                  },
                  component: DummyComponent,
                  children: [
                    {
                      path: 'subpath1',
                      component: DummyComponent,
                      data: {
                        data1: 'overriddenValue1'
                      }
                    },
                    { path: 'subpath2', component: DummyComponent, title: 'Subpath 2 title', data: {} }
                  ]
                },
                {
                  path: 'path3',
                  loadChildren: () => [
                    {
                      path: 'subpath1',
                      title: 'Lazy loaded path',
                      data: {
                        data1: 'value1'
                      },
                      component: DummyComponent
                    }
                  ]
                }
              ]
            }
          ],
          withRouterConfig({
            paramsInheritanceStrategy: 'always'
          })
        )
      ]
    });
    harness = await RouterTestingHarness.create();
  });

  test('route data', async () => {
    await harness.navigateByUrl('/');
    expect(extractData(harness.fixture.nativeElement)).toEqual({
      url: '/',
      title: 'Home page',
      data: {}
    });
    await harness.navigateByUrl('/path1');
    expect(extractData(harness.fixture.nativeElement)).toEqual({
      url: '/path1',
      title: '',
      data: {}
    });
    await harness.navigateByUrl('/path2');
    expect(extractData(harness.fixture.nativeElement)).toEqual({
      url: '/path2',
      title: 'Path 2 title',
      data: { data1: 'value1', data2: 'value2' }
    });
    await harness.navigateByUrl('/path2/subpath1');
    expect(extractData(harness.fixture.nativeElement)).toEqual({
      url: '/path2/subpath1',
      title: 'Path 2 title',
      data: { data1: 'overriddenValue1', data2: 'value2' }
    });
    await harness.navigateByUrl('/path2/subpath2');
    expect(extractData(harness.fixture.nativeElement)).toEqual({
      url: '/path2/subpath2',
      title: 'Subpath 2 title',
      data: { data1: 'value1', data2: 'value2' }
    });
  });

  test('linkToMetadata works with lazy-loaded routes', async () => {
    await harness.navigateByUrl('/path3/subpath1');

    TestBed.runInInjectionContext(() => {
      const link = signal<string | undefined>(undefined);
      const metadata = linkToMetadata(link);

      expect(metadata()).toEqual({ title: undefined, data: {} });

      link.set('/path3/subpath1');

      expect(metadata()).toEqual({
        title: 'Lazy loaded path',
        data: { data1: 'value1' }
      });
    });
  });
});
