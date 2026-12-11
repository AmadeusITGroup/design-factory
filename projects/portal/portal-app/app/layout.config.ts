import { computed, inject } from '@angular/core';
import {
  type LayoutActionsProviderFn,
  type BannerImageResolverFn,
  type LayoutAction,
  type RouteMetadata,
  type LayoutEditPageProviderFn
} from '@design-factory/df-portal-common';
import { NAVIGATION } from './services/navigation.service';

const GITHUB_REPO_ISSUES = 'https://github.com/AmadeusITGroup/design-factory/issues';

const extractComponentId = (routeMetadata: RouteMetadata): string =>
  routeMetadata.data.id || routeMetadata.title!.replace(' [Deprecated]', '').toLowerCase().replace(/\s+/g, '-');

export const dfLayoutActionsProvider: LayoutActionsProviderFn = ({ routerUrl, routeMetadata }) => {
  const isComponent = routerUrl.includes('/components/');
  const componentId = extractComponentId(routeMetadata);
  const encodedId = componentId.replace(/-/g, '%20');

  const actions: LayoutAction[] = [];

  if (isComponent) {
    actions.push(
      {
        label: 'Check bugs',
        href: `${GITHUB_REPO_ISSUES}?q=is%3Aissue%20state%3Aopen%20label%3A${encodedId.includes('%20') ? `%22${encodedId}%22` : encodedId}`
      },
      '--'
    );
  }

  actions.push({
    label: 'Request a fix in Figma',
    href: `${GITHUB_REPO_ISSUES}/new?template=2-bug_figma.yml&component=${encodedId}`
  });

  if (isComponent) {
    actions.push({
      label: 'Report a bug in the library',
      href: `${GITHUB_REPO_ISSUES}/new?template=1-bug_dev.yml&component=${encodedId}`
    });
  }

  actions.push(
    {
      label: 'Report a bug in the demo',
      href: `${GITHUB_REPO_ISSUES}/new?template=3-bug_portal.yml&component=${encodedId}`
    },
    {
      label: 'New feature proposal',
      href: `${GITHUB_REPO_ISSUES}/new?template=4-feature.yml`
    }
  );

  return actions;
};

export const dfBannerImageResolver: BannerImageResolverFn = ({ theme, link, routeMetadata }) => {
  const componentId = extractComponentId(routeMetadata);

  if (routeMetadata.data.layout === 'v2') {
    return `assets/img/components/overview/${componentId}${theme === 'dark' ? '_dark' : ''}.webp`;
  }
  const folder = link?.startsWith('/patterns') ? 'patterns' : 'components';
  return `assets/img/${folder}/overview/${componentId}.webp`;
};

export const dfLayoutEditPageProvideFactory: () => LayoutEditPageProviderFn = () => {
  const navigation = inject(NAVIGATION);
  return computed(() => {
    const baseUrl = navigation().baseUrl;
    return (
      !baseUrl.endsWith('/api') &&
      !baseUrl.endsWith('/developer') &&
      !baseUrl.endsWith('/components/overview') &&
      !baseUrl.endsWith('/patterns/overview')
    );
  });
};
