import { Component, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfSidenavComponent, DfSidenavLinkComponent } from '@design-factory/angular/sidenav';
import { filter } from 'rxjs';
import { uiShellNavLinks } from './data';

@Component({
  selector: 'df-demo-ui-shell-sidenav',
  imports: [DfSidenavComponent, DfSidenavLinkComponent],
  styles: `
    :host {
      display: contents;
    }
  `,
  template: `
    <df-sidenav class="df-sidenav-light-sky" [searchable]="false" [resizable]="false">
      <df-sidenav-link label="Dashboard" linkPath="." [routerLinkActiveOptions]="{ exact: true }" />
      @for (link of navLinks; track link.path) {
        <df-sidenav-link [label]="link.label" [linkPath]="'./' + link.path" />
      }
    </df-sidenav>
  `
})
export class UiShellSidenav {
  private readonly sidenav = viewChild(DfSidenavComponent);
  private readonly isLgUp = trackWindow('lg', true);

  protected readonly navLinks = uiShellNavLinks;

  constructor() {
    // Below lg the sidenav covers the page: close it once a link has been followed
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        if (!this.isLgUp()) {
          this.toggleMinimize(true);
        }
      });
  }

  isMinimized() {
    return this.sidenav()?.isMinimized() ?? true;
  }

  toggleMinimize(minimized?: boolean) {
    this.sidenav()?.toggleMinimize(minimized);
  }
}
