import { Directive } from '@angular/core';

/**
 * Utility directive for marking icon content in sidenav items and links.
 * Needed for identification of the projected icon content.
 * Use in case if there is no icon provided with font-awesome.
 * @since 21.0.0
 */
@Directive({
  selector: '[dfSidenavIcon]'
})
export class DfSidenavIconDirective {}
