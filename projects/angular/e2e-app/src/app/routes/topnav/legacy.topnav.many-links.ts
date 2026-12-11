import { Component } from '@angular/core';

@Component({
  template: `
    <header class="df-superheader w-100">
      <div class="navbar navbar-expand-lg">
        <!-- Toggle -->
        <button
          class="navbar-toggler"
          type="button"
          aria-controls="nav-content-nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <svg class="navbar-toggler-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-miterlimit="10"
              stroke-width="2"
              d="M4 7h22M4 15h22M4 23h22"
            />
          </svg>
        </button>
        <a class="navbar-brand me-auto" href="/" aria-current="page">
          <div class="fw-bold">Amadeus</div>
          <div class="text-teal h4 mb-0 ms-5">Product name</div>
        </a>
        <form role="search" class="form-inline mx-3 my-1 d-none d-lg-block">
          <div class="input-group">
            <div class="input-group-prepend" aria-hidden="true">
              <span class="input-group-text fa-light fa-search"></span>
            </div>
            <input
              type="search"
              id="search-input"
              class="form-control df-input-withicon"
              placeholder="Search"
              aria-label="Search"
            />
          </div>
        </form>
      </div>
      <nav class="navbar navbar-expand-lg bg-dark-primary d-none d-lg-block" aria-label="Main">
        <ul class="navbar-nav me-auto">
          <li class="nav-item active">
            <a class="nav-link" href="/" aria-current="page">Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/features">Features</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/pricing">Pricing</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/showcase">Showcase</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/blog">Blog</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/about">About</a>
          </li>
        </ul>
      </nav>
    </header>
  `
})
export class LegacyTopnavManyLinks {}
