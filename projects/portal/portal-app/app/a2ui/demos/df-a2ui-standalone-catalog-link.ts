import { Component } from '@angular/core';

/**
 * Link to the standalone catalog JSON. It lives in a component because markdown turns every relative
 * `<a href>` into a router link, which cannot reach a static asset.
 */
@Component({
  selector: 'df-demo-a2ui-standalone-catalog-link',
  template: `<a href="assets/a2ui/1.0/catalog.json" target="_blank" rel="noopener noreferrer"
    >standalone full catalog</a
  >`
})
export class DfA2uiStandaloneCatalogLink {}
