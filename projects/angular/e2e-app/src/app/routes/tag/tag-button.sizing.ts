import { Component } from '@angular/core';
import { DfTagButton } from '@design-factory/angular/tag';
import type { DfTagSize } from '@design-factory/angular/tag';

@Component({
  selector: 'app-df-tag-button-sizing',
  imports: [DfTagButton],
  styleUrls: ['./tag.demo.scss'],
  template: `
    <div class="demo-container">
      @for (size of sizes; track size) {
        <section [id]="'df-tag-button-sizing-' + size" class="demo-group">
          <div [id]="'df-tag-button-sizing-' + size + '-soft'" class="demo-cell">
            <df-tag-button type="info" [size]="size" appearance="soft" aria-label="Info">Info</df-tag-button>
          </div>
          <div [id]="'df-tag-button-sizing-' + size + '-outline'" class="demo-cell">
            <df-tag-button type="info" [size]="size" appearance="outline" aria-label="Info">Info</df-tag-button>
          </div>
        </section>
      }
    </div>
  `
})
export class DfTagButtonSizing {
  readonly sizes: DfTagSize[] = ['md', 'lg'];
}
