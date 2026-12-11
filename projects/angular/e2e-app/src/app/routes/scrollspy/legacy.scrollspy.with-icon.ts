import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  NgbScrollSpy,
  NgbScrollSpyFragment,
  NgbScrollSpyItem,
  NgbScrollSpyMenu
} from '@ng-bootstrap/ng-bootstrap/scrollspy';
import { SCROLLSPY_BODY } from './scrollspy.demo';

@Component({
  template: `
    <div class="scrollspy-demo row">
      <div class="col-4">
        <nav [ngbScrollSpyMenu]="spy" class="h-100 flex-column align-items-stretch pe-4 border-end">
          <nav class="nav nav-pills flex-column">
            <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="with-icon-nested-1">Item 1</a>
            <nav class="nav nav-pills flex-column ps-5">
              <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="with-icon-nested-1-1"
                >Item 1-1</a
              >
              <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="with-icon-nested-1-2"
                >Item 1-2</a
              >
            </nav>
            <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="with-icon-nested-2">
              Item 2
              <span class="df-icon-inlink text-warning fa-solid fa-exclamation-triangle float-end" aria-hidden="true">
              </span>
            </a>
            <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="with-icon-nested-3">Item 3</a>
            <nav class="nav nav-pills flex-column ps-5">
              <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="with-icon-nested-3-1">
                Item 3-1
                <span class="df-icon-inlink text-danger fa-solid fa-minus-circle float-end" aria-hidden="true"> </span>
              </a>
              <a role="button" class="nav-link" ngbScrollSpyItem routerLink="." fragment="with-icon-nested-3-2"
                >Item 3-2</a
              >
            </nav>
          </nav>
        </nav>
      </div>

      <div class="col-8">
        <div ngbScrollSpy #spy="ngbScrollSpy" rootMargin="16px" class="scrollspy-content p-3 rounded-2 mb-3">
          <h4 ngbScrollSpyFragment="with-icon-nested-1">Item 1</h4>
          <p>{{ BODY }}</p>
          <h5 ngbScrollSpyFragment="with-icon-nested-1-1">Item 1-1</h5>
          <p>{{ BODY }}</p>
          <h5 ngbScrollSpyFragment="with-icon-nested-1-2">Item 1-2</h5>
          <p>{{ BODY }}</p>
          <h4 ngbScrollSpyFragment="with-icon-nested-2">Item 2</h4>
          <p>{{ BODY }}</p>
          <h4 ngbScrollSpyFragment="with-icon-nested-3">Item 3</h4>
          <p>{{ BODY }}</p>
          <h5 ngbScrollSpyFragment="with-icon-nested-3-1">Item 3-1</h5>
          <p>{{ BODY }}</p>
          <h5 ngbScrollSpyFragment="with-icon-nested-3-2">Item 3-2</h5>
          <p>{{ BODY }}</p>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./legacy.scrollspy.demo.scss'],
  imports: [NgbScrollSpy, NgbScrollSpyItem, NgbScrollSpyFragment, NgbScrollSpyMenu, RouterLink]
})
export class LegacyScrollspyWithIcon {
  readonly BODY = SCROLLSPY_BODY;
}
