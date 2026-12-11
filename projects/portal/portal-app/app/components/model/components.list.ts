import mdComponentRoutes from '../../../pages.gen/components';
import { type FrontmatterMetadata } from '@design-factory/df-portal-common';

export type ComponentCategory = NonNullable<FrontmatterMetadata['category']>;

/** Shared by the components and A2UI navigation so both use the same categories and icons. */
export const componentCategories: { id: ComponentCategory; title: string; icon: string }[] = [
  { id: 'actions', title: 'Actions and controls', icon: 'fa-toggle-on' },
  { id: 'navigation', title: 'Navigation', icon: 'fa-table-layout' },
  { id: 'forms', title: 'Forms and inputs', icon: 'fa-pen-field' },
  { id: 'feedback', title: 'Info and feedback', icon: 'fa-light-emergency-on' },
  { id: 'containers', title: 'Containers', icon: 'fa-diagram-cells' },
  { id: 'media', title: 'Content and media', icon: 'fa-photo-film' }
];

export function getComponents() {
  return mdComponentRoutes
    .filter((route) => !route.redirectTo && !route.path.endsWith('-deprecated'))
    .map((route) => ({
      title: route.title ?? route.path[0].toUpperCase() + route.path.slice(1).replace(/-/g, ' '),
      route: '/components/' + route.path,
      category: route.data?.category
    }));
}

/**
 * Get the list of components (including its title and its route), organized by category.
 */
export function getComponentGroups() {
  const components = getComponents();
  return componentCategories.map(({ id, title, icon }) => {
    const children = components
      .filter((component) => component.category === id)
      .sort((a, b) => a.title.localeCompare(b.title));
    return { title, route: children[0]?.route ?? '/components/overview', children, icon };
  });
}
