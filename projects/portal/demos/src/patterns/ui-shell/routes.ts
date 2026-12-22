import { type Routes } from '@angular/router';
import { type UiShellRouteData } from './route-data';
import { UiShellDashboardPage } from './page-dashboard';
import { UiShellFruitDetailPage } from './page-fruit-detail';
import { UiShellFruitsPage } from './page-fruits';
import { UiShellInventoryPage } from './page-inventory';
import { UiShellPlaceholderPage } from './page-placeholder';

const placeholder = (path: string, title: string) => ({
  path,
  component: UiShellPlaceholderPage,
  data: { title } satisfies UiShellRouteData
});

// Nested routes, so that relative links such as '..' go up one level of the hierarchy
export const childRoutes: Routes = [
  { path: '', component: UiShellDashboardPage, data: { title: 'Dashboard' } satisfies UiShellRouteData },
  {
    path: 'inventory',
    children: [
      {
        path: '',
        component: UiShellInventoryPage,
        data: { title: 'Inventory', showAiPanel: true } satisfies UiShellRouteData
      },
      {
        path: 'fruits',
        children: [
          {
            path: '',
            component: UiShellFruitsPage,
            data: { title: 'Fruits', showAiPanel: true } satisfies UiShellRouteData
          },
          {
            path: ':fruit',
            component: UiShellFruitDetailPage,
            data: { title: 'Fruit details', showAiPanel: true, hideSidenav: true } satisfies UiShellRouteData
          }
        ]
      }
    ]
  },
  placeholder('orders', 'Orders'),
  placeholder('suppliers', 'Suppliers'),
  placeholder('deliveries', 'Deliveries'),
  placeholder('reports', 'Reports'),
  placeholder('administration', 'Administration')
];
