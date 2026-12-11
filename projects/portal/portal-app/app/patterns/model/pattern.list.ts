import mdPatternRoutes from '../../../pages.gen/patterns';

/**
 * Get the list of patterns (including its title and its route).
 */
export function getPatterns(): { title: string; route: string }[] {
  return mdPatternRoutes
    .filter((route) => !route.redirectTo)
    .map((route) => ({
      title: route.title ?? route.path[0].toUpperCase() + route.path.slice(1).replace(/-/g, ' '),
      route: '/patterns/' + route.path
    }));
}
