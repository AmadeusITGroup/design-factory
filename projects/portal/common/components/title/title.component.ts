import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'df-portal-common-title',
  host: { class: 'd-flex mb-7 mt-9' },
  imports: [RouterLink],
  styles: [
    `
      :host:first-child {
        margin-top: 0 !important;
      }
      a.title-fragment {
        opacity: 0;
        border-bottom: 0;
        transition: opacity 125ms ease;
        line-height: 0.85em;
        font-size: 0.85em;
        position: absolute;
        outline: none;

        margin-inline-start: -1.4em;

        &:hover {
          border-bottom: 0;
        }
      }
    `,
    `
      h2.title {
        display: flex;
        align-items: center;
        &:hover {
          & > .title-fragment {
            opacity: 1;
          }
        }

        .title-fragment:focus {
          opacity: 1;
        }
      }
    `
  ],
  template: `
    <h2 class="title position-relative flex-grow-1 mb-0" [id]="id()">
      <a [routerLink]="[]" [fragment]="id()" class="title-fragment" title="Anchor link to demo: {{ id() }}">
        <span aria-hidden="true" class="fa fa-link"></span>
      </a>
      {{ title() }}
    </h2>
    <ng-content />
  `
})
export class TitleComponent {
  readonly title = input.required<string>();
  readonly id = computed(() =>
    this.title()
      .split(' ')
      .join('-')
      .replace(/[^-\w]/g, '')
      .toLowerCase()
  );
}
