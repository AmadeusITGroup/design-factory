import foundationRoutes from '../../../pages.gen/foundations';

/**
 * Get the list of components (including its title and its route).
 */
export function getFoundations(): { title: string; route: string }[] {
  return foundationRoutes
    .filter((route) => !route.redirectTo)
    .map((route) => ({
      title: route.title ?? route.path[0].toUpperCase() + route.path.slice(1).replace(/-/g, ' '),
      route: '/foundations/' + route.path
    }));
}
