import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // AG Grid uses window during initialization, which fails during server-side rendering.
  {
    path: 'legacy/table/ag-grid/**',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
