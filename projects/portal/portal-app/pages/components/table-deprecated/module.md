Module or component name to import: **AgGridAngular** from `ag-grid-angular`

[<img alt="aggrid icon" src="./assets/img/ag-grid_icon.webp" width="15" /> External dependency](https://www.ag-grid.com/)

## Mandatory provider setup

You **must** register `provideAgGrid()` in your application config. Without it, AG Grid will not load the required community modules or the legacy theme.

```typescript
// app.config.ts
import { provideAgGrid } from '@design-factory/design-factory';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideAgGrid()
  ]
};
```

`provideAgGrid()` registers AG Grid community modules and applies the Design Factory legacy theme.
