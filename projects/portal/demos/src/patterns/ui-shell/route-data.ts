import { type ActivatedRoute } from '@angular/router';

/** Route data used by the shell to adapt its layout to the current page */
export interface UiShellRouteData {
  title: string;
  hideSidenav?: boolean;
  showAiPanel?: boolean;
}

/** Returns the deepest activated route below the given shell route */
export function getLeafRoute(route: ActivatedRoute): ActivatedRoute {
  let leaf = route;
  while (leaf.firstChild) {
    leaf = leaf.firstChild;
  }
  return leaf;
}
