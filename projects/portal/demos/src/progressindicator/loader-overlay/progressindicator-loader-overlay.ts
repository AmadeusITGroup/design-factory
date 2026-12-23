import { Component, resource } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfLoaderOverlay } from '@design-factory/angular/progressindicator/loader';

@Component({
  selector: 'df-demo-progressindicator-loader-overlay',
  imports: [DfButton, DfCard, DfCardBody, DfCardHeader, DfLoaderOverlay],
  templateUrl: './progressindicator-loader-overlay.html',
  styles: `
    df-card {
      max-inline-size: 20rem;
    }

    .seat-availability {
      display: grid;
      place-items: center;
      min-block-size: 5rem;
    }
  `
})
export class DfDemoProgressindicatorLoaderOverlay {
  protected readonly availability = resource({
    loader: async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return Math.floor(Math.random() * 12) + 2;
    }
  });
}
