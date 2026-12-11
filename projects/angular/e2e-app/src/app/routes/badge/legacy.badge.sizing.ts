import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-badge-sizing',
  template: `
    <section id="badge-sizing" class="d-flex flex-column gap-4">
      <div>
        <div id="badge-sizing-small" class="d-inline-flex flex-wrap gap-2">
          <span id="badge-sizing-small-solid" class="d-inline-flex"
            ><span class="badge rounded-pill bg-info df-badge-sm">Info</span></span
          >
          <span id="badge-sizing-small-outline" class="d-inline-flex"
            ><span class="badge rounded-pill df-badge-outline-info df-badge-sm">Info</span></span
          >
          <span id="badge-sizing-small-dot" class="d-inline-flex"
            ><span class="badge df-badge-dot bg-info df-badge-sm">Info</span></span
          >
        </div>
      </div>

      <div>
        <div id="badge-sizing-default" class="d-inline-flex flex-wrap gap-3">
          <span id="badge-sizing-default-solid" class="d-inline-flex"
            ><span class="badge rounded-pill bg-info">Info</span></span
          >
          <span id="badge-sizing-default-outline" class="d-inline-flex"
            ><span class="badge rounded-pill df-badge-outline-info">Info</span></span
          >
          <span id="badge-sizing-default-dot" class="d-inline-flex"
            ><span class="badge df-badge-dot bg-info">Info</span></span
          >
        </div>
      </div>

      <div>
        <div id="badge-sizing-large" class="d-inline-flex flex-wrap gap-3">
          <span id="badge-sizing-large-solid" class="d-inline-flex"
            ><span class="badge rounded-pill bg-info df-badge-lg">Info</span></span
          >
          <span id="badge-sizing-large-outline" class="d-inline-flex"
            ><span class="badge rounded-pill df-badge-outline-info df-badge-lg">Info</span></span
          >
          <span id="badge-sizing-large-dot" class="d-inline-flex"
            ><span class="badge df-badge-dot bg-info df-badge-lg">Info</span></span
          >
        </div>
      </div>

      <div>
        <div id="badge-sizing-extra-large" class="d-inline-flex flex-wrap gap-3">
          <span id="badge-sizing-extra-large-solid" class="d-inline-flex"
            ><span class="badge rounded-pill bg-info df-badge-xl">Info</span></span
          >
          <span id="badge-sizing-extra-large-outline" class="d-inline-flex"
            ><span class="badge rounded-pill df-badge-outline-info df-badge-xl">Info</span></span
          >
          <span id="badge-sizing-extra-large-dot" class="d-inline-flex"
            ><span class="badge df-badge-dot bg-info df-badge-xl">Info</span></span
          >
        </div>
      </div>
    </section>
  `
})
export class LegacyBadgeSizing {}
