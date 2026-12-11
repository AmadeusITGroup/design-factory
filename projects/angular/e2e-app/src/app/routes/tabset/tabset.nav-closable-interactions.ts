import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, isActive, Router, RouterLink } from '@angular/router';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSetNav, DfTabLink, RouterLink],
  styleUrl: './tabset.fixture.scss',
  template: `
    <df-tabset-nav aria-label="Documents">
      <a dfTabLink routerLink="summary">Summary</a>
      @for (link of links(); track link.path) {
        <a
          dfTabLink
          [routerLink]="link.path"
          [disabled]="link.path === 'history'"
          [closable]="link.path !== 'history'"
          (closeRequested)="requestClose(link.path)"
        >
          {{ link.label }}
        </a>
      }
    </df-tabset-nav>
  `
})
export class TabsetNavClosableInteractions {
  protected readonly links = signal([
    { path: 'details', label: 'Details' },
    { path: 'history', label: 'History' },
    { path: 'unlisted', label: 'More' }
  ]);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected async requestClose(path: string): Promise<void> {
    if (
      isActive(this.router.createUrlTree([path], { relativeTo: this.route }), this.router, {
        paths: 'subset',
        queryParams: 'ignored'
      })() &&
      !(await this.router.navigate(['summary'], { relativeTo: this.route }))
    ) {
      return;
    }
    this.links.update((links) => links.filter((link) => link.path !== path));
  }
}
