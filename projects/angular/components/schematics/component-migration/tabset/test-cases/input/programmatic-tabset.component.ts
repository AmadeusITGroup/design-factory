import { Component, ViewChild } from '@angular/core';
import { NgbNav, NgbNavChangeEvent, NgbNavContentContext, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-programmatic-tabset',
  template: `
    <ul ngbNav #nav="ngbNav" class="nav-tabs" aria-label="Programmatic">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav"></div>
  `,
  imports: [NgbNavModule]
})
export class ProgrammaticTabsetComponent {
  @ViewChild(NgbNav) nav?: NgbNav;

  onChange(event: NgbNavChangeEvent) {
    this.nav?.select(event.nextId);
  }

  selectFirst() {
    const nav: NgbNav | undefined = this.nav;
    nav?.select('a');
  }

  isContentActive(context: NgbNavContentContext) {
    return context.$implicit;
  }
}
