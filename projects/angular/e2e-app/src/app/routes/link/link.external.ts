import { Component } from '@angular/core';
import { DfDisabledLink } from '@design-factory/angular/link';

@Component({
  imports: [DfDisabledLink],
  styleUrls: ['./link.demo.scss'],
  template: `
    <div class="demo-grid">
      <p test-id="absolute-href" class="demo-cell">
        Visit <a href="https://amadeus.com" target="_blank" rel="noopener noreferrer">amadeus.com</a> for more details.
      </p>

      <p test-id="mailto-href" class="demo-cell">Email <a href="mailto:contact@amadeus.com">contact@amadeus.com</a>.</p>

      <p test-id="external-input" class="demo-cell">
        Visit <a class="df-link-external" href="/redirect">our partner site</a> for more details.
      </p>

      <p test-id="external-disabled" class="demo-cell">
        Visit
        <a class="df-link-external" href="/redirect" [dfDisabledLink]="true">our partner site</a>
        for more details.
      </p>
    </div>
  `
})
export class LinkExternal {}
