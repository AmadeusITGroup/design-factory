import { AfterViewChecked, Directive, ElementRef, OnDestroy, OnInit, Renderer2, inject } from '@angular/core';
import { DfDirectionDetectionService, RightToLeftDirectionEnum } from '@design-factory/design-factory/rtl';
import { DfStepperService } from './stepper.service';
export const DF_STEP_CLASS = 'df-stepper-step';

@Directive({
  selector: '[dfStepperStep]',
  exportAs: 'dfStepperStep'
})
export class DfStepperStepDirective implements OnInit, OnDestroy {
  private readonly unlistener: Array<() => void> = [];

  private readonly renderer2: Renderer2 = inject(Renderer2);
  private readonly element: ElementRef = inject(ElementRef);

  ngOnInit() {
    this.unlistener.push(
      this.renderer2.listen(this.element.nativeElement, 'focus', () => {
        this.handleFocusTabIndex();
      })
    );
    this.unlistener.push(
      this.renderer2.listen(this.element.nativeElement, 'blur', (event: FocusEvent) => {
        this.handleBlurTabIndex(event);
      })
    );
  }

  handleFocusTabIndex() {
    this.element.nativeElement.tabIndex = 0;
  }

  handleBlurTabIndex(event: FocusEvent) {
    if (
      event.relatedTarget &&
      'classList' in event.relatedTarget &&
      (event.relatedTarget.classList as DOMTokenList).contains(DF_STEP_CLASS)
    ) {
      this.element.nativeElement.tabIndex = -1;
    }
  }

  ngOnDestroy() {
    this.unlistener.forEach((ul) => ul());
  }
}

@Directive({
  selector: '[dfStepperLogic]',
  exportAs: 'dfStepperLogic',
  host: {
    '(keydown.enter)': 'handleEnterDown()',
    '(keydown.space)': 'handleSpaceDown()',
    '(keydown.arrowRight)': 'handleKeyDownRight($event)',
    '(keydown.arrowLeft)': 'handleKeyDownLeft($event)',
    '(keydown.arrowDown)': 'handleKeyDownDown($event)',
    '(keydown.arrowUp)': 'handleKeyDownUp($event)'
  }
})
export class DfStepperDirective implements OnInit, AfterViewChecked {
  private direction!: string;
  stepperService = inject(DfStepperService);
  private readonly element: ElementRef = inject(ElementRef);
  private readonly rtlDirectionService: DfDirectionDetectionService = inject(DfDirectionDetectionService);

  ngOnInit(): void {
    this.direction = this.rtlDirectionService.getPageDirection(this.element);
  }

  handleEnterDown() {
    this.handleSelect();
  }

  handleSpaceDown() {
    this.handleSelect();
  }

  private handleGoPrevious() {
    if (this.direction === RightToLeftDirectionEnum.LeftToRight) {
      this.arrowLeftInnerHandler();
    } else {
      this.arrowRightInnerHandler();
    }
  }

  private handleGoNext() {
    if (this.direction === RightToLeftDirectionEnum.LeftToRight) {
      this.arrowRightInnerHandler();
    } else {
      this.arrowLeftInnerHandler();
    }
  }

  handleKeyDownRight(event: Event) {
    if (!this.stepperService.state.isVertical) {
      this.stepperService.resetFocus();
      this.handleGoNext();
      event.preventDefault();
    }
  }

  handleKeyDownLeft(event: Event) {
    if (!this.stepperService.state.isVertical) {
      this.stepperService.resetFocus();
      this.handleGoPrevious();
      event.preventDefault();
    }
  }

  handleKeyDownDown(event: Event) {
    if (this.stepperService.state.isVertical) {
      this.stepperService.resetFocus();
      this.handleGoNext();
      event.preventDefault();
    }
  }

  handleKeyDownUp(event: Event) {
    if (this.stepperService.state.isVertical) {
      this.stepperService.resetFocus();
      this.handleGoPrevious();
      event.preventDefault();
    }
  }

  getSteps(): HTMLButtonElement[] {
    return this.element.nativeElement.querySelectorAll(`:scope .${DF_STEP_CLASS}`);
  }

  private handleSelect() {
    const listStep = this.getSteps();
    const currentPos = Array.prototype.indexOf.call(listStep, document.activeElement);
    if (currentPos !== -1) {
      listStep[currentPos].click();
    }
  }

  private arrowRightInnerHandler() {
    const listStep = this.getSteps();
    const currentPos = Array.prototype.indexOf.call(listStep, document.activeElement);
    // Test if the focus is in the list (otherwise we do nothing)
    if (currentPos !== -1) {
      // we put the focus on the next element.
      if (currentPos === listStep.length - 1) {
        listStep[0].focus();
      } else {
        listStep[currentPos + 1].focus();
      }
    }
  }

  private arrowLeftInnerHandler() {
    const listStep = this.getSteps();
    const currentPos = Array.prototype.indexOf.call(listStep, document.activeElement);
    // Test if the focus is in the list (otherwise we do nothing)
    if (currentPos !== -1) {
      // we put the focus on the next element.
      if (currentPos === 0) {
        listStep[listStep.length - 1].focus();
      } else {
        listStep[currentPos - 1].focus();
      }
    }
  }

  ngAfterViewChecked() {
    // Put back the focus on the active elements
    if (this.stepperService.setFocus) {
      const listStep: HTMLButtonElement[] = this.getSteps();
      listStep[this.stepperService.state.active].focus();
      this.stepperService.resetFocus();
    }
  }
}
