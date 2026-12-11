import { Service, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

@Service({ autoProvided: false })
export class CustomTitleStrategy extends TitleStrategy {
  private title?: string;

  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);
  private readonly demosRegex = /^\/demos\//i;
  private readonly componentsRegex = /^\/components\/([^/?#;]+)(?:\/([^/?#;]+))?/i;
  private readonly patternsRegex = /^\/patterns\//i;

  public override updateTitle(routerState: RouterStateSnapshot) {
    let routeTitle = this.buildTitle(routerState);
    const route = this.extractRoute(routerState);
    const data = route?.data ?? {};
    const url = routerState.url ?? '';

    let description =
      data['metaDescription'] ||
      data['description'] ||
      'Build cohesive, inclusive experiences for the travel industry with Design Factory, the shared design and development foundations for Amadeus products.';

    const componentMatch = this.componentsRegex.exec(url);
    if (componentMatch && componentMatch[1] !== 'overview') {
      const componentRoute = route?.pathFromRoot.find((parent) =>
        parent.url.some((segment) => segment.path === componentMatch[1])
      );
      const componentTitle = componentRoute ? this.getResolvedTitleForRoute(componentRoute) : routeTitle;
      if (componentTitle) {
        const pages: Record<string, { title: string; description: string }> = {
          overview: {
            title: 'Overview',
            description: `Explore the ${componentTitle} component, its purpose and common use cases in Amadeus product experiences.`
          },
          guidelines: {
            title: 'Guidelines',
            description: `Design guidelines and usage recommendations for the ${componentTitle} component in Amadeus product experiences.`
          },
          developer: {
            title: 'Developer guide',
            description: `Learn how to use the ${componentTitle} component with code examples and developer guidance.`
          },
          api: {
            title: 'API',
            description: `Explore the ${componentTitle} component API, including its configuration and implementation reference.`
          },
          accessibility: {
            title: 'Accessibility',
            description: `Accessibility guidance for the ${componentTitle} component, including keyboard interaction and assistive technology support.`
          }
        };
        const pagePath = componentMatch[2];
        const pageTitle = pagePath ? pagePath[0].toUpperCase() + pagePath.slice(1).replace(/-/g, ' ') : undefined;
        const page =
          pages[pagePath] ||
          (pageTitle
            ? {
                title: pageTitle,
                description: `Explore ${componentTitle} component documentation for ${pageTitle.toLowerCase()}.`
              }
            : undefined);
        if (page) {
          routeTitle = `${componentTitle} - ${page.title}`;
        }
        // Parent descriptions explain the component; subpages need their own summaries.
        description =
          route?.routeConfig?.data?.['description'] ||
          page?.description ||
          data['description'] ||
          `Documentation and guidelines for the ${componentTitle} component.`;
      }
    } else if (!data['description'] && this.patternsRegex.test(url) && url !== '/patterns/overview' && routeTitle) {
      description = `Documentation and guidelines for the ${routeTitle} pattern.`;
    }

    const resolvedTitle = routeTitle ? `${routeTitle} | Amadeus Design Factory` : 'Amadeus Design Factory';
    if (resolvedTitle !== this.title) {
      this.title = resolvedTitle;
      this.titleService.setTitle(resolvedTitle);
    }
    this.meta.updateTag({ property: 'og:title', content: resolvedTitle });

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });

    // TODO handle canonical url and og:url here

    // TODO uncomment once the portal can be public
    /* 
    if (this.demosRegex.test(url) || !isProduction()) {
      this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    } else {
      this.meta.removeTag('name="robots"');
    }*/
    // TODO remove once the URL can be public
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
  }

  private extractRoute(routerState: RouterStateSnapshot) {
    let route = routerState.root;
    while (route?.firstChild) {
      route = route.firstChild;
    }
    return route;
  }
}
