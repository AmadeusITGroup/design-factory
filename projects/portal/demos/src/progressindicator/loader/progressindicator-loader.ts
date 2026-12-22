import { Component, resource } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfLoader } from '@design-factory/angular/progressindicator/loader';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-progressindicator-loader',
  imports: [DfButton, DfCard, DfCardBody, DfCardHeader, DfLoader, DfSeparator],
  templateUrl: './progressindicator-loader.html',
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
export class DfDemoProgressindicatorLoader {
  protected readonly availability = resource({
    loader: async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return Math.floor(Math.random() * 12) + 2;
    }
  });
}
