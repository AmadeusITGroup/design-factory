import { InjectionToken, Signal, TemplateRef } from '@angular/core';
import type { DfCardHeader } from './card';

/** @internal */
export interface ɵDfCardChoiceContextValue {
  readonly header: Signal<DfCardHeader | undefined>;
  readonly inputTemplate: Signal<TemplateRef<unknown> | undefined>;
}

/** @internal */
export const ɵDfCardChoiceContext = new InjectionToken<ɵDfCardChoiceContextValue>('DfCardChoiceContext');
