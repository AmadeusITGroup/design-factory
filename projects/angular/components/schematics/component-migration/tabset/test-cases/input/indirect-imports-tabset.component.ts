import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export const TabsetImports = [CommonModule];

@Component({
  selector: 'app-indirect-imports-tabset',
  template: `
    <ul ngbNav #nav="ngbNav" class="nav-tabs" aria-label="Indirect">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav"></div>
  `,
  imports: TabsetImports
})
export class IndirectImportsTabsetComponent {}
