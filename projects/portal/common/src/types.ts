export type Accessibility = 'WCAG 2.2 AA' | 'WCAG 2.2 AAA' | 'Accessibility issues';
/** How Design Factory supports a catalog entry, used by the A2UI pages. */
export type Support = 'Themed' | 'Token Map' | 'Override' | 'Extension';
export type Status = 'Alpha component' | 'Available' | 'Deprecated';

/**
 * Frontmatter metadata type expected by the df-portal-common-layout and df-md-card components.
 */
export interface FrontmatterMetadata {
  /**
   * Short description of the page.
   */
  description: string;

  /**
   * Meta description for the page.
   */
  metaDescription?: string;

  /**
   * Component category used by the portal navigation and overview.
   */
  category?: 'actions' | 'navigation' | 'forms' | 'feedback' | 'containers' | 'media';

  /**
   * Title of the tab (relevant when tabs are diplayed).
   */
  tabTitle: string;

  /**
   * Hide the route from the UI tab navigation while keeping it directly accessible.
   */
  hidden?: boolean;

  /**
   * Layout version to use for the page.
   */
  layout: undefined | 'v2';

  /**
   * Version of Design Factory since when the component is available.
   */
  since: string;

  /**
   * Accessibility compliance level of the component.
   */
  accessibility: Accessibility | false;

  /**
   * Support level of the page, displayed in the metadata row (A2UI catalog pages).
   */
  support?: Support;

  /**
   * Route of the full Design Factory component specification, displayed as a link badge in the metadata row.
   */
  specification?: string;

  /**
   * Status of the component.
   */
  status: Status;

  /**
   * Do not show any actions
   */
  noActions?: boolean;

  /**
   * Hide scrollspy navigation for the page.
   */
  hideScrollspy?: boolean;

  /**
   * ID of the component, by default is computed from the title.
   * Used by injected providers to resolve image paths and action URLs.
   */
  id?: string;

  /**
   * Owning package for the generated AI docs bundle. Components flagged `angular`
   * are routed to the `@design-factory/angular` bundle, all others to the legacy
   * `@design-factory/design-factory` bundle.
   */
  package?: 'angular' | 'design-factory';

  /**
   * Slug of the component that replaces this one (for deprecated components).
   * Overrides the default `-deprecated` suffix stripping when resolving the
   * replacement referenced by the AI docs deprecation banner.
   */
  replacedBy?: string | null;

  /**
   * Whether the page should display or not the edit link button, which target github source file.
   */
  editable?: boolean;
}

/**
 * Route metadata containing title and frontmatter data.
 */
export interface RouteMetadata<Metadata = FrontmatterMetadata> {
  /**
   * Page title from route.
   */
  title?: string;
  /**
   * Route data from frontmatter.
   */
  data: Partial<Metadata>;
}
