import { Component, signal } from '@angular/core';
import { CanDeactivateFn, RouterLink, Routes } from '@angular/router';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';

@Component({ template: `Record summary.` })
class Summary {}

@Component({
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--df-spacing-3);
    }
    input {
      width: 8rem;
    }
  `,
  template: `
    <label id="note">Note <input [value]="note()" (input)="note.set($any($event.target).value)" /></label>
    @if (confirmLeave()) {
      <div role="group" aria-label="Unsaved changes">
        Leave without saving?
        <button type="button" (click)="answer(false)">Stay</button>
        <button type="button" (click)="answer(true)">Leave</button>
      </div>
    }
  `
})
class Notes {
  readonly note = signal('Draft');
  readonly confirmLeave = signal(false);
  private resolveLeave?: (allow: boolean) => void;

  canLeave(): boolean | Promise<boolean> {
    if (this.note() === 'Draft') {
      return true;
    }
    this.confirmLeave.set(true);
    return new Promise<boolean>((resolve) => {
      this.resolveLeave = resolve;
    });
  }

  answer(allow: boolean): void {
    this.confirmLeave.set(false);
    this.resolveLeave?.(allow);
  }
}

@Component({
  imports: [DfTabSetNav, DfTabLink, RouterLink],
  template: `
    <df-tabset-nav aria-label="Record details">
      <a dfTabLink routerLink="./" queryParamsHandling="merge" [routerLinkActiveOptions]="{ exact: true }">Notes</a>
      <a dfTabLink routerLink="activity" queryParamsHandling="merge">Activity</a>
    </df-tabset-nav>
  `
})
class Details {}

@Component({ template: `Record activity.` })
class Activity {}

@Component({ template: `Record history.` })
class History {}

@Component({ template: `Unlisted record.` })
class Unlisted {}

const canLeaveNotes: CanDeactivateFn<Notes> = (component) => component.canLeave();

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'summary' },
  { path: 'summary', component: Summary },
  {
    path: 'details',
    component: Details,
    children: [
      { path: '', pathMatch: 'full', component: Notes, canDeactivate: [canLeaveNotes] },
      { path: 'activity', component: Activity }
    ]
  },
  { path: 'history', component: History },
  { path: 'unlisted', component: Unlisted }
];

export default routes;
