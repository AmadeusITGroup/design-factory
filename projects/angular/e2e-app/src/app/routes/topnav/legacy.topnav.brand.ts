import { Component } from '@angular/core';

@Component({
  template: `
    <header>
      <nav class="navbar" aria-label="Main">
        <a class="navbar-brand" href="/">
          <div class="fw-medium">Amadeus</div>
          <div class="fw-normal text-teal h4 mb-0 ms-5">Product name</div>
        </a>
      </nav>
    </header>
    <main class="p-4 p-md-7">Content</main>
  `
})
export class LegacyTopNavBrand {}
