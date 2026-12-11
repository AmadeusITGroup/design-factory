import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-separator',
  template: `
    <!-- TODO(df-migration separator.non-visual-hr): [human] Borderless horizontal rule may be spacing-only. Replace it with layout spacing or a separator after review. -->
    <hr class="mt-0 mb-3 border-0" />
    <!-- TODO(df-migration separator.dynamic-orientation): [human] Separator orientation is dynamic. Convert it to the DfSeparator orientation input after review. -->
    <hr [class.vertical-separator]="vertical" />
    <!-- TODO(df-migration separator.non-empty): [human] Semantic separator contains content. Decide whether it is a textual delimiter or a visual DfSeparator. -->
    <span role="separator" aria-hidden="true"> | </span>
  `
})
export class SkippedSeparatorComponent {
  vertical = false;
}
