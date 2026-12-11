import { Component } from '@angular/core';

@Component({
  template: `
    <header>
      <nav class="navbar navbar-expand-lg bg-dark-primary" aria-label="Main">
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

        <!-- Brand -->
        <a class="navbar-brand me-auto me-lg-0" href="/">Design Factory</a>

        <!-- Links -->
        <div class="collapse navbar-collapse hide" id="nav-content-nav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <a class="nav-link" href="/link1">Link 1</a>
            </li>
            <li class="nav-item active">
              <a class="nav-link" href="/link2" aria-current="page">Link active</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="/link3">Link 3</a>
            </li>
          </ul>
        </div>

        <!-- Search -->
        <form role="search" class="form-inline mx-3 my-1 d-none d-lg-block">
          <div class="input-group">
            <div class="input-group-prepend text-bg-neutral-alt" aria-hidden="true">
              <span class="input-group-text fa-light fa-search"></span>
            </div>
            <input
              type="search"
              id="search-input"
              class="form-control text-bg-neutral-alt df-input-withicon"
              placeholder="Search"
              aria-label="Search"
            />
          </div>
        </form>
      </nav>
    </header>
  `
})
export class LegacyTopnavFewLinks {}
