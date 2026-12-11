import {
  AfterContentInit,
  Component,
  contentChildren,
  Directive,
  inject,
  input,
  numberAttribute,
  signal,
  TemplateRef
} from '@angular/core';
import { DfStepperDirective, DfStepperStepDirective } from './stepper.directive';
import { DfStepperNormalizedState, DfStepperService } from './stepper.service';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Directive({ selector: 'ng-template[dfStepperStepContent]' })
export class DfStepperStepContentDirective {
  readonly templateRef: TemplateRef<any> = inject(TemplateRef);
  /**
   * The step index
   * -1 means that the input index is not set
   */
  readonly dfStepperStepContent = input(-1, { transform: (value: unknown) => numberAttribute(value, -1) });
}

/**
 * The Stepper component provides a step by step navigation.
 *
 * There are two ways to navigate through the steps:
 * - Using the linear navigation, where the next step can only be navigated to if the current step is completed
 * - Using the non-linear navigation, with no constraint
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: '[dfStepper]',
  templateUrl: './stepper.component.html',
  imports: [DfStepperStepDirective, NgTemplateOutlet, AsyncPipe],
  hostDirectives: [DfStepperDirective],
  host: {
    role: 'tablist',
    class: 'df-stepper mb-2 d-flex',
    '[class.align-items-start]': 'state()?.isVertical',
    '[class.flex-column]': 'state()?.isVertical',
    '[attr.aria-label]': 'stepperService.stepperAriaLabel',
    '[attr.aria-orientation]': 'state()?.isVertical ? "vertical": null'
  }
})
export class DfStepperComponent implements AfterContentInit {
  readonly stepperService = inject(DfStepperService);
  mapStepToContent: Map<number, TemplateRef<any>> = new Map<number, TemplateRef<any>>();

  readonly tplStepsContent = contentChildren(DfStepperStepContentDirective);
  readonly state = signal<DfStepperNormalizedState | undefined>(undefined);

  readonly stepperLabelClasses = 'd-block fw-medium text-truncate';

  constructor() {
    this.stepperService.stepperState$.pipe(takeUntilDestroyed()).subscribe((state) => {
      this.state.set(state);
    });
  }

  ngAfterContentInit() {
    this.tplStepsContent().forEach((tplStepContent) => {
      if (tplStepContent.dfStepperStepContent() !== -1) {
        this.mapStepToContent.set(tplStepContent.dfStepperStepContent(), tplStepContent.templateRef);
      }
    });
  }
}
