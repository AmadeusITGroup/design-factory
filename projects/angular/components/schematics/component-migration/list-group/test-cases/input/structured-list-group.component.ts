import { Component } from '@angular/core';

@Component({
  selector: 'app-structured-list-group',
  template: `
    <ul class="list-group">
      <li class="list-group-item d-flex justify-content-between align-items-center">
        Inbox
        <span class="badge bg-primary rounded-pill">14</span>
      </li>
      <li class="list-group-item d-flex justify-content-between">
        {{ name }}
        <small>{{ date }}</small>
      </li>
    </ul>

    <div class="list-group">
      <button type="button" class="list-group-item list-group-item-action">
        <h5 class="mb-1">Title</h5>
        <p class="mb-1 text-muted">Description</p>
      </button>
      <a class="list-group-item list-group-item-action" href="/a">
        <strong>Title</strong>
        <small class="text-secondary">Description</small>
      </a>
      <div class="list-group-item">
        <h6 class="mb-0">{{ title }}</h6>
        <small class="text-muted">{{ description }}</small>
      </div>
    </div>

    <div class="list-group">
      <a href="/b" class="list-group-item list-group-item-action">
        <div class="d-flex w-100 justify-content-between">
          <h5 class="mb-1">Title</h5>
          <small>3 days ago</small>
        </div>
        <p class="mb-1">Description</p>
      </a>
      <div class="list-group-item">
        <div class="d-flex justify-content-between">
          <h5>Only title</h5>
          <df-badge>New</df-badge>
        </div>
      </div>
    </div>

    <ul class="list-group">
      <li class="list-group-item d-flex justify-content-between" id="extra">
        One
        <small>x</small>
      </li>
      <li class="list-group-item d-flex justify-content-between">
        @if (show) {
        <span>One</span>
        }
        <small>x</small>
      </li>
      <li class="list-group-item d-flex gap-2">
        <span>Icon</span>
        <span>Text</span>
      </li>
      <li class="list-group-item">
        <h5 class="fw-bold">Title</h5>
        <p>Description</p>
      </li>
      <li class="list-group-item">
        <h5 class="mb-1">Title</h5>
        <p>Description</p>
        <small>Footer</small>
      </li>
      <li class="list-group-item">Plain text</li>
    </ul>
  `
})
export class StructuredListGroupComponent {
  name = 'Name';
  date = 'Today';
  title = 'Title';
  description = 'Description';
  show = true;
}
