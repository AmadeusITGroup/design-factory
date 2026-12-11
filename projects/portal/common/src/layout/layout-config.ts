import { InjectionToken } from '@angular/core';
import type { RouteMetadata } from '../types';

/**
 * Represents an action item or separator in the layout's action dropdown.
 * Use '--' to render a separator (horizontal rule).
 */
export type LayoutAction =
  | '--'
  | {
      /**
       * Display label of the action.
       */
      label: string;
      /**
       * URL to navigate to (external link).
       */
      href: string;
    };

/**
 * Context passed to the layout actions provider function.
 */
export interface LayoutActionContext {
  /**
   * Current router URL.
   */
  routerUrl: string;
  /**
   * Route metadata (title and frontmatter data).
   */
  routeMetadata: RouteMetadata;
}

/**
 * Factory function that receives context and returns the list of actions to render.
 * Returning an empty array hides the dropdown entirely.
 */
export type LayoutActionsProviderFn = (context: LayoutActionContext) => LayoutAction[];

/**
 * Default layout actions provider that returns an empty array (no actions).
 */
const defaultLayoutActionsProvider: LayoutActionsProviderFn = () => [];

/**
 * Injection token for the layout actions provider.
 * Consumer applications can provide an implementation that returns the appropriate actions
 * based on the current page context.
 * Defaults to returning an empty array (no actions dropdown).
 */
export const LAYOUT_ACTIONS_PROVIDER = new InjectionToken<LayoutActionsProviderFn>('LAYOUT_ACTIONS_PROVIDER', {
  providedIn: 'root',
  factory: () => defaultLayoutActionsProvider
});

/**
 * Function that determines whether the "Edit Page" link should be displayed in the layout.
 * Returning true means the link will be shown, false means it will be hidden.
 * Consumer applications can provide an implementation that checks the current route or user permissions.
 * Defaults to returning true (link is shown).
 */
export type LayoutEditPageProviderFn = () => boolean;

export const LAYOUT_EDIT_PAGE_PROVIDER = new InjectionToken<LayoutEditPageProviderFn>('LAYOUT_EDIT_PAGE_PROVIDER', {
  providedIn: 'root',
  factory: () => () => true
});

/**
 * Context passed to the banner image resolver function.
 */
export interface BannerImageContext {
  /**
   * Current theme: 'dark' or 'light'.
   */
  theme: string;
  /**
   * The route link (used by card component).
   */
  link?: string;
  /**
   * Route metadata (title and frontmatter data).
   */
  routeMetadata: RouteMetadata;
}

/**
 * Resolves the image path for a component banner or card.
 * Returning undefined or empty string means no image.
 */
export type BannerImageResolverFn = (context: BannerImageContext) => string | undefined;

/**
 * Default banner image resolver that returns undefined (no image).
 */
const defaultBannerImageResolver: BannerImageResolverFn = () => undefined;

/**
 * Injection token for the banner image resolver.
 * Consumer applications can provide an implementation that returns the appropriate image path
 * based on the component context.
 * Defaults to returning undefined (no banner image).
 */
export const BANNER_IMAGE_RESOLVER = new InjectionToken<BannerImageResolverFn>('BANNER_IMAGE_RESOLVER', {
  providedIn: 'root',
  factory: () => defaultBannerImageResolver
});
