import mdGetStartedRoutes from '../../../pages.gen/get-started';
import mdMigrateRoutes from '../../../pages.gen/get-started/migrate';

export function getGetStarted(): { title: string; route: string }[] {
  return mdGetStartedRoutes
    .filter((route) => !route.redirectTo)
    .map((route) => ({
      title: route.title ?? route.path[0].toUpperCase() + route.path.slice(1).replace(/-/g, ' '),
      route: '/get-started/' + route.path
    }));
}

export function getMigratePages(): { title: string; route: string }[] {
  return mdMigrateRoutes
    .filter((route) => !route.redirectTo)
    .map((route) => ({
      title: route.title ?? route.path[0].toUpperCase() + route.path.slice(1).replace(/-/g, ' '),
      route: '/get-started/migrate/' + route.path
    }));
}
