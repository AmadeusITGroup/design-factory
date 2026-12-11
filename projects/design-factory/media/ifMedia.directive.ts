import { Directive, effect, inject, input, OnDestroy, TemplateRef, ViewContainerRef, ViewRef } from '@angular/core';
import { DfMedia } from './media.service';
import { Subscription } from 'rxjs';

/**
 * Directive using the matchMedia JS feature (https://developer.mozilla.org/fr/docs/Web/API/Window/matchMedia)
 * to be able to add or remove an element like ngIf is doing.
 * Import DfMediaModule from DF to use all media elements provided
 *
 * @deprecated The DfIfMediaDirective directive was deprecated in 22.0, use `trackWindow` from `@design-factory/angular/breakpoints` instead
 */
@Directive({ selector: '[dfIfMedia]' })
export class DfIfMediaDirective implements OnDestroy {
  private _viewInstance: ViewRef | null = null;

  /**
   * Input of the directive
   * @param mediaOrBreakpoints either media query string/Array of string or in case of BS usage a
   * string/Array of string of the breakpoints name (sm...).
   */
  readonly dfIfMedia = input.required<string | string[]>();

  private readonly _viewContainerRef = inject(ViewContainerRef);
  private readonly _template = inject(TemplateRef);
  private readonly _mediaService = inject(DfMedia);
  private _subscription = new Subscription();

  constructor() {
    effect(() => {
      this._subscription.unsubscribe();
      this._subscription = this._mediaService.getObservable(this.dfIfMedia()).subscribe((matches) => {
        this.update(matches);
      });
    });
  }

  ngOnDestroy() {
    if (this._viewInstance) {
      this._viewContainerRef.clear();
    }
    this._subscription.unsubscribe();
  }

  private update(matches: boolean) {
    if (matches && this._viewInstance === null) {
      this._viewInstance = this._viewContainerRef.createEmbeddedView(this._template);
    } else if (!matches) {
      this._viewContainerRef.clear();
      this._viewInstance = null;
    }
  }
}
