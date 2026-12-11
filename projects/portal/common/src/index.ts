/*
 * Public API Surface of df-portal-common
 */

export { LayoutComponent } from './layout/layout.component';
export { EDIT_URL, EditPageComponent } from './markdown/edit-page.component';
export {
  LAYOUT_ACTIONS_PROVIDER,
  LAYOUT_EDIT_PAGE_PROVIDER,
  BANNER_IMAGE_RESOLVER,
  type LayoutAction,
  type LayoutActionContext,
  type LayoutActionsProviderFn,
  type BannerImageContext,
  type BannerImageResolverFn,
  type LayoutEditPageProviderFn
} from './layout/layout-config';
export { linkToMetadata } from './router-utils';
export type { FrontmatterMetadata, RouteMetadata } from './types';
