import { InjectionToken } from '@angular/core';

/**
 * An Injection Token for the DfTopNavQuickActionElement interface, which represents a navigation quick action in the top navigation component.
 *
 * @since 22.0
 */
export const DF_TOPNAV_QUICK_ACTION_ELEMENT = new InjectionToken<DfTopNavQuickActionElement>(
  'DF_TOPNAV_QUICK_ACTION_ELEMENT'
);

/**
 * An abstract class that defines the structure of a quick action element in the top navigation component.
 *
 * @since 22.0
 */
export abstract class DfTopNavQuickActionElement {}
