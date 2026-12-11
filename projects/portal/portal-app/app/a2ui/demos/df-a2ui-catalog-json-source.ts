import { HttpClient } from '@angular/common/http';
import { Component, inject, resource } from '@angular/core';
import { CodeComponent } from '@design-factory/df-portal-common/components/code';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'df-demo-a2ui-catalog-json-source',
  standalone: true,
  imports: [CodeComponent],
  template: `
    @if (catalogJson.value(); as source) {
      <df-portal-common-code [code]="source" language="json" />
    } @else {
      <p>Loading catalog JSON.</p>
    }
  `
})
export class DfA2uiCatalogJsonSource {
  private readonly http = inject(HttpClient);

  readonly catalogJson = resource({
    defaultValue: '',
    loader: async () => firstValueFrom(this.http.get('assets/a2ui/1.0/source.catalog.json', { responseType: 'text' }))
  });
}
