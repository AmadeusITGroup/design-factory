import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, signal, TemplateRef, ViewEncapsulation } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import {
  DfProgressIndicatorService,
  DfProgressIndicatorContentType,
  DfProgressIndicatorContentPosition,
  DfProgressIndicatorContent,
  DfProgressIndicatorContentSpinner,
  DfProgressIndicatorContentProgressBar,
  DfProgressIndicatorOptions,
  DfProgressIndicatorDirective
} from '@design-factory/design-factory/progressindicator';
import { DfCard, DfCardBody } from '@design-factory/angular/card';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-customized-indicator',
  template: `
    <div class="spinner-grow text-primary" role="alert">
      <span class="visually-hidden">Loading...</span>
    </div>
  `
})
export class CustomizedIndicatorComponent {}

@Component({
  selector: 'df-demo-progressindicator-deprecated-advanced',
  templateUrl: './progress-indicators-advanced.html',
  imports: [FormField, DfCard, DfCardBody, DfProgressIndicatorDirective, DfSeparator, DfLabel],
  styles: `
    .df-spinner-warning {
      border-left-color: var(--df-color-warning-main-default-background);
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class NgbdProgressIndicatorsAdvanced {
  readonly isProgressing = signal(false);
  readonly contextualType = signal(DfProgressIndicatorContentType.SPINNER);
  readonly contextualTypeForm = form(this.contextualType);
  readonly position = signal(DfProgressIndicatorContentPosition.CENTERED);
  readonly positionForm = form(this.position);
  readonly backdrop = signal<'true' | 'false'>('true');
  readonly backdropForm = form(this.backdrop);
  readonly spinnerCustomized = signal<'true' | 'false'>('false');
  readonly spinnerCustomizedForm = form(this.spinnerCustomized);
  readonly progressIndicatorConfig = signal<
    | {
        content: DfProgressIndicatorContent<unknown>;
        options: DfProgressIndicatorOptions;
      }
    | undefined
  >(undefined);

  private readonly EXAMPLE_TIME = 5000;
  private readonly progressIndicatorService = inject(DfProgressIndicatorService);

  openGlobalIndicator(content?: boolean | TemplateRef<unknown>) {
    const ref = this.progressIndicatorService.open(
      content === true ? CustomizedIndicatorComponent : content || undefined
    );
    setTimeout(() => {
      this.progressIndicatorService.close(ref);
    }, this.EXAMPLE_TIME);
  }

  switchContextProgress() {
    let content: DfProgressIndicatorContent<unknown>;
    if (this.contextualType() === DfProgressIndicatorContentType.SPINNER) {
      content = new DfProgressIndicatorContentSpinner(
        this.spinnerCustomized() ? { contentClass: 'spinner-border df-spinner-warning' } : undefined
      );
    } else {
      content = new DfProgressIndicatorContentProgressBar({ ariaLabel: 'Contextual progress status' }, this.position());
    }
    this.progressIndicatorConfig.set({
      content,
      options: { backdrop: this.backdrop() === 'true', position: this.position() }
    });
    this.isProgressing.update((v) => !v);
  }
}
