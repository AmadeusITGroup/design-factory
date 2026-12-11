import mdAllAboutRoutes from '../../../pages.gen/all-about';

/**
 * Get the list of allAbout (including its title and its route).
 */

export function getAllAbout(): { title: string; route: string }[] {
  return mdAllAboutRoutes
    .filter((route) => !route.redirectTo)
    .map((route) => ({
      title: route.title ?? route.path[0].toUpperCase() + route.path.slice(1).replace(/-/g, ' '),
      route: '/all-about/' + route.path
    }));
}
