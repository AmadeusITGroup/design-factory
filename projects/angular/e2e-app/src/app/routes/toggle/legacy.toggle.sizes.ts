import { Component } from '@angular/core';

@Component({
  template: `
    <div id="sizes" class="d-flex flex-column gap-2" style="width: fit-content; padding: 5px">
      <form class="form-sm mb-3">
        <div id="size-sm">
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" id="size-sm-input" />
            <label for="size-sm-input" class="form-check-label">Small</label>
          </div>
        </div>
      </form>

      <form class="mb-3">
        <div id="size-default">
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" id="size-default-input" />
            <label for="size-default-input" class="form-check-label">Default</label>
          </div>
        </div>
      </form>

      <form class="form-lg">
        <div id="size-lg">
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" id="size-lg-input" />
            <label for="size-lg-input" class="form-check-label">Large</label>
          </div>
        </div>
      </form>
    </div>
  `
})
export class LegacyToggleSizes {}
