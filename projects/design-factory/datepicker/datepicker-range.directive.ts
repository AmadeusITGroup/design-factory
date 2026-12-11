import {
  Directive,
  ElementRef,
  Renderer2,
  OnInit,
  OnDestroy,
  AfterViewInit,
  inject,
  PLATFORM_ID,
  AfterViewChecked
} from '@angular/core';
import { DfDirectionDetectionService, RightToLeftDirectionEnum } from '@design-factory/design-factory/rtl';
import { isPlatformBrowser } from '@angular/common';

/**
 * My dfDatepickerRange directive
 */
@Directive({
  exportAs: 'dfDatepickerRange',
  selector: '[dfDatepickerRange]'
})
export class DfDatepickerRangeDirective implements OnInit, OnDestroy, AfterViewChecked, AfterViewInit {
  private inputsElements!: HTMLInputElement[];
  private isDisabled = false;
  private readonly siblingsNode: Element[] = [];
  private readonly removeListener: (() => void)[] = [];
  private focusState: boolean[] = [];
  private direction?: string;

  private readonly renderer = inject(Renderer2);
  readonly el = inject(ElementRef);
  private readonly dfDirectionServ = inject(DfDirectionDetectionService);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit() {
    this.renderer.addClass(this.el.nativeElement, 'df-input-datepicker-range');
    if (isPlatformBrowser(this.platformId)) {
      this.inputsElements = [...this.el.nativeElement.querySelectorAll('input')];
    } else {
      this.inputsElements = [];
    }
    if (this.inputsElements.length === 2) {
      this.inputsElements.forEach((el, index) => this.initInput(el, index));
    }
  }

  initInput(el: HTMLInputElement, index: number) {
    this.renderer.addClass(el, 'df-input-withicon');
    this.renderer.addClass(el, 'append');
    this.renderer.addClass(el.parentNode, 'df-input-append');
    const sibling = el.parentNode!.querySelector('.input-group-append');
    if (sibling) {
      this.siblingsNode.push(sibling);
    }
    this.removeListener.push(
      this.renderer.listen(el, 'focus', () => {
        this.focusState[index] = true;
        this.renderer.addClass(this.el.nativeElement, 'df-focused');
      })
    );
    this.removeListener.push(
      this.renderer.listen(el, 'blur', () => {
        this.focusState[index] = false;
        setTimeout(() => this.removeFocus(), 10);
      })
    );
  }

  removeFocus() {
    if (!this.focusState.reduce((prev, curr) => prev || curr)) {
      this.renderer.removeClass(this.el.nativeElement, 'df-focused');
    }
  }

  ngAfterViewInit() {
    this.updateDirection();
  }

  /**
   * You need to manually update the direction or update the icon
   * if the direction (rtl / ltr) is changing dynamically
   */
  updateDirection() {
    const currentDirection = this.dfDirectionServ.getPageDirection(this.el);
    if (this.direction !== currentDirection) {
      this.direction = currentDirection;
      const icon =
        this.el.nativeElement.querySelector('.fa-long-arrow-right') ||
        this.el.nativeElement.querySelector('.fa-long-arrow-left');
      if (icon) {
        if (currentDirection === RightToLeftDirectionEnum.RightToLeft) {
          this.renderer.removeClass(icon, 'fa-long-arrow-right');
          this.renderer.addClass(icon, 'fa-long-arrow-left');
        } else {
          this.renderer.removeClass(icon, 'fa-long-arrow-left');
          this.renderer.addClass(icon, 'fa-long-arrow-right');
        }
      }
    }
  }

  ngAfterViewChecked() {
    // Update this to support disabled
    const currentStatus = this.inputsElements.reduce((prev, current) => prev || current.disabled, false);
    if (this.isDisabled !== currentStatus) {
      this.isDisabled = currentStatus;
      this.siblingsNode.forEach((siblings) => {
        if (this.isDisabled) {
          this.renderer.addClass(siblings, 'df-disabled');
        } else {
          this.renderer.removeClass(siblings, 'df-disabled');
        }
      });
    }
  }

  ngOnDestroy() {
    this.removeListener.forEach((item) => item());
  }
}
