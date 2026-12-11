import { Component, signal } from '@angular/core';
import { type NgbNavChangeEvent, NgbNavModule } from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  imports: [NgbNavModule],
  styleUrl: './tabset.fixture.scss',
  template: `
    <ul
      ngbNav
      #nav="ngbNav"
      class="nav-tabs"
      aria-label="Record"
      [(activeId)]="selected"
      [animation]="false"
      (navChange)="onNavChange($event)"
    >
      <li ngbNavItem="summary">
        <button ngbNavLink>Summary</button>
        <ng-template ngbNavContent>Record summary.</ng-template>
      </li>
      <li ngbNavItem="details">
        <button ngbNavLink>Details</button>
        <ng-template ngbNavContent>Record details.</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav"></div>
    @if (request(); as request) {
      <p>Switch from {{ request.current }} to {{ request.next }}?</p>
      <button type="button" (click)="answer(true)">Allow</button>
      <button type="button" (click)="answer(false)">Stay</button>
    }
  `
})
export class LegacyTabsetCanSelect {
  readonly selected = signal<string | undefined>(undefined);
  readonly request = signal<
    { current: string | undefined; next: string; resolve: (allowed: boolean) => void } | undefined
  >(undefined);

  async onNavChange(event: NgbNavChangeEvent): Promise<void> {
    // NgbNav requires cancelling synchronously, then selecting programmatically after approval.
    event.preventDefault();
    if (this.request()) {
      return;
    }
    const allowed = await new Promise<boolean>((resolve) =>
      this.request.set({ current: event.activeId, next: event.nextId, resolve })
    );
    if (allowed) {
      this.selected.set(event.nextId);
    }
  }

  answer(allowed: boolean): void {
    this.request()?.resolve(allowed);
    this.request.set(undefined);
  }
}
