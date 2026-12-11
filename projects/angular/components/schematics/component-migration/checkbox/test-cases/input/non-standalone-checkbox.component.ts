import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-checkbox',
  template: `
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="module-updates" formControlName="updates" />
      <label class="form-check-label" for="module-updates">Receive updates</label>
    </div>

    <div class="btn-group" role="group" aria-label="Module content types">
      <input class="btn-check" type="checkbox" id="module-images" formControlName="images" />
      <label class="btn btn-outline-primary" for="module-images">Images</label>
      <input class="btn-check" type="checkbox" id="module-videos" formControlName="videos" />
      <label class="btn btn-outline-primary" for="module-videos">Videos</label>
    </div>
  `,
  standalone: false
})
export class NonStandaloneCheckboxComponent {}
