import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SkipLinksContainerComponent, SkipLinkDirective } from '@design-factory/design-factory/accessibility';

@Component({
  selector: 'df-demo-app-skip-links',
  template: `
    <df-skip-links-container>
      <a [class.active]="urlFragment() === 'nav'" [routerLink]="url()" accessKey="S" dfSkipLink fragment="nav"
        >Skip to navigation</a
      >
      <a [class.active]="urlFragment() === 'components'" dfSkipLink fragment="content" routerLink="/components"
        >Skip to components list</a
      >
      <a [class.active]="urlFragment() === 'content'" [routerLink]="url()" dfSkipLink fragment="content"
        >Skip to content</a
      >
    </df-skip-links-container>
  `,
  imports: [SkipLinksContainerComponent, SkipLinkDirective, RouterLink]
})
export class AppSkipLinks {
  readonly url = input<string>();
  readonly urlFragment = input<string>();
}
