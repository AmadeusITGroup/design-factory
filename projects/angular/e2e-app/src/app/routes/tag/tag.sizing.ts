import { Component } from '@angular/core';
import { DfTag } from '@design-factory/angular/tag';
import type { DfTagSize } from '@design-factory/angular/tag';

@Component({
  selector: 'app-df-tag-sizing',
  imports: [DfTag],
  styleUrls: ['./tag.demo.scss'],
  template: `
    <div class="demo-container">
      @for (size of sizes; track size) {
        <section [id]="'df-tag-sizing-' + size" class="demo-group">
          <div [id]="'df-tag-sizing-' + size + '-soft'" class="demo-cell">
            <df-tag type="info" [size]="size" appearance="soft" aria-label="Close">Info</df-tag>
          </div>
          <div [id]="'df-tag-sizing-' + size + '-outline'" class="demo-cell">
            <df-tag type="info" [size]="size" appearance="outline" aria-label="Close">Info</df-tag>
          </div>
        </section>
      }
    </div>
  `
})
export class DfTagSizing {
  readonly sizes: DfTagSize[] = ['md', 'lg'];
}
