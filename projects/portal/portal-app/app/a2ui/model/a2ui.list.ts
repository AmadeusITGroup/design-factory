import a2uiRoutes from '../../../pages.gen/a2ui';
import { componentCategories } from '../../components/model/components.list';

export interface A2uiNavPage {
  title: string;
  route: string;
}

export interface A2uiNavLink extends A2uiNavPage {
  icon: string;
}

export interface A2uiNavGroup extends A2uiNavLink {
  id: string;
  children: A2uiNavPage[];
}

const pageTitle = (path: string) => a2uiRoutes.find((route) => route.path === path)?.title ?? path;

/**
 * A2UI sidenav: the overview first, then the catalog components grouped with the same categories
 * (and icons) as the Components section, so there is a single level of nesting.
 */
export function getA2uiPages(): { pages: A2uiNavLink[]; groups: A2uiNavGroup[]; reference: A2uiNavLink[] } {
  const pages: A2uiNavLink[] = [
    { title: pageTitle('overview'), route: '/a2ui/overview', icon: 'fa-book-open' },
    // Same label and icon as "Components overview"
    { title: 'Catalog overview', route: '/a2ui/catalog', icon: 'fa-layer-group' }
  ];
  const components = a2uiRoutes
    .filter((route) => !route.redirectTo && route.data?.category)
    .map((route) => ({
      title: route.title as string,
      route: `/a2ui/${route.path}`,
      category: route.data?.category
    }));
  const groups: A2uiNavGroup[] = componentCategories
    .map(({ id, title, icon }) => {
      const children = components
        .filter((component) => component.category === id)
        .sort((a, b) => a.title.localeCompare(b.title))
        .map(({ title, route }) => ({ title, route }));
      return { id, title, route: children[0]?.route ?? '/a2ui/catalog', icon, children };
    })
    .filter((group) => group.children.length);
  return {
    pages,
    groups: groups.sort((a, b) => a.title.localeCompare(b.title)),
    reference: [{ title: pageTitle('catalog-json'), route: '/a2ui/catalog-json', icon: 'fa-brackets-curly' }]
  };
}
