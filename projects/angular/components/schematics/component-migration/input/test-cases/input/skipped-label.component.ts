import { Component, Directive, input } from '@angular/core';

@Directive({ selector: '[prefixId], [prefixFor]' })
export class PrefixDirective {
  readonly prefixId = input<string>();
  readonly prefixFor = input<string>();
}

@Component({
  selector: 'app-skipped-label',
  imports: [PrefixDirective],
  template: `
    <label prefixFor="street-{{ index }}" i18n="@@street">Street</label>
    <input class="form-control" prefixId="street-{{ index }}" />

    <label class="form-label">No association</label>
    <label class="form-label" for="missing">Missing target</label>
    <label class="form-label" for="duplicate">Duplicate target</label>
    <input class="form-control" id="duplicate" />
    <input class="form-control" id="duplicate" />

    <label class="form-label" for="event-label" (click)="clicked()">Clickable label</label>
    <input class="form-control" id="event-label" />
    <label #nativeLabel class="form-label" for="reference-label">Referenced label</label>
    <input class="form-control" id="reference-label" (click)="nativeLabel.focus()" />
    <label class="form-label" for="aria-label" aria-label="Custom accessible name">ARIA label</label>
    <input class="form-control" id="aria-label" />

    <div class="mb-3">
      <label class="form-label" for="conditional">
        Conditional indicator
        @if (required) { <span class="mandatory-indicator" aria-hidden="true">*</span> }
      </label>
      <input class="form-control" id="conditional" [required]="required" />
    </div>
    <label class="form-label" for="interactive">More information <button (click)="clicked()">Help</button></label>
    <input class="form-control" id="interactive" />
  `
})
export class SkippedLabelComponent {
  index = 0;
  required = true;
  clicked() {}
}
