import { Routes } from '@angular/router';
import { provideDfA2UI } from '@design-factory/a2ui';
import DfDemoPageComponent from '../shared/demoPage/demoPage.component';
import ROUTES from './model/a2ui.list.route';

// Exported as children-level config (path: '') so app-routing can mount it lazily
// with loadChildren under `path: 'a2ui'`. Lazy-loading this branch keeps provideDfA2UI
// and the A2UI renderer out of the initial bundle until an a2ui/** route is requested.
export const routes: Routes = [
  {
    path: '',
    component: DfDemoPageComponent,
    providers: [
      provideDfA2UI({
        actionHandler: (action) => console.log('[A2UI Action]', JSON.stringify(action, null, 2))
      })
    ],
    children: ROUTES,
    title: 'A2UI'
  }
];
