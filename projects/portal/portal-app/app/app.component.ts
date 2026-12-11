import { Component, computed, inject, signal } from '@angular/core';
import { isActive, Router, RouterOutlet } from '@angular/router';
import { DemoStackblitzService } from '@design-factory/df-portal-common/components/demo/demo-stackblitz.service';
import { isProduction, isStaging } from './services/environment';
import { DfDemoVersionsComponent } from './demo-versions.component';
import { NAVIGATION } from './services/navigation.service';
import { DemoVersionService } from './services/version.service';
import { DeprecationAlertComponent } from './shared/deprecation-alert/deprecation-alert.component';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavNavigation,
  DfTopNavNavigationItem,
  DfTopNavNavigationLink,
  DfTopNavQuickActions,
  DfTopNavQuickActionThemePicker,
  DfEnvBanner,
  DfTopNavQuickAction,
  DfTopNavQuickActionInTopNav,
  DfTopNavQuickActionInDrawer
} from '@design-factory/angular/topnav';
import { getFoundations } from './foundations/model/components.list';
import { getComponentGroups } from './components/model/components.list';
import { getPatterns } from './patterns/model/pattern.list';
import { getA2uiPages } from './a2ui/model/a2ui.list';
import { ToastContainerComponent } from './shared/toast-container/toast-container.component';
import { getAllAbout } from './all-about/model/all-about.list';
import { getGetStarted, getMigratePages } from './get-started/model/get-started.list';
import { AppSkipLinks } from './app.skip-links';
import { DomSanitizer } from '@angular/platform-browser';
import { GITHUB_ICON } from './shared/icons';
import { DfIconButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    RouterOutlet,
    DfDemoVersionsComponent,
    DeprecationAlertComponent,
    DfTopNavQuickActionThemePicker,
    DfAppContainer,
    DfTopNav,
    DfTopNavBrand,
    DfTopNavQuickActions,
    DfTopNavQuickAction,
    DfTopNavQuickActionInTopNav,
    DfTopNavQuickActionInDrawer,
    DfTopNavNavigation,
    DfTopNavNavigationLink,
    DfTopNavNavigationItem,
    DfEnvBanner,
    ToastContainerComponent,
    AppSkipLinks,
    DfIconButton,
    DfIcon
  ]
})
export class AppComponent {
  readonly navbarCollapsed = signal(true);

  readonly versionService = inject(DemoVersionService);

  private readonly navigation = inject(NAVIGATION);
  readonly urlFragment = computed(() => this.navigation().fragment);
  readonly url = computed(() => this.navigation().baseUrl);
  readonly isStaging = isStaging;

  private readonly router = inject(Router);

  readonly isComponentsPage = isActive('/components', this.router);

  private readonly githubSvg = inject(DomSanitizer).bypassSecurityTrustHtml(GITHUB_ICON);

  constructor() {
    inject(DemoStackblitzService).enabled.set(isProduction());
  }

  readonly a2uiNav = getA2uiPages();
  readonly foundations = getFoundations();
  readonly componentGroups = getComponentGroups().sort((a, b) => a.title.localeCompare(b.title));
  readonly patterns = getPatterns();
  readonly allAbout = getAllAbout();
  readonly getStarted = getGetStarted();
  readonly migratePages = getMigratePages();
}
