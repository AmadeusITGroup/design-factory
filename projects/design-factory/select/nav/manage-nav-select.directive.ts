import { Directive, ElementRef, OnInit, Renderer2, inject } from '@angular/core';
import { NgSelectComponent } from '@ng-select/ng-select';
import { DfDirectionDetectionService, RightToLeftDirectionEnum } from '@design-factory/design-factory/rtl';
import { DF_SELECT_CLASS } from '../select.model';

@Directive({
  selector: '[dfManageNavSelect]',
  host: {
    '(keydown.arrowLeft)': 'handleKeyDownLeft($event)',
    '(keydown.arrowRight)': 'handleKeyDownRight($event)',
    '(keydown.Backspace)': 'handleKeyDownBackspace()'
  }
})
export class DfManageNavSelectDirective implements OnInit {
  private direction!: string;

  private readonly select = inject(NgSelectComponent, { host: true });
  private readonly element = inject(ElementRef);
  private readonly rtlDirectionService = inject(DfDirectionDetectionService);
  private readonly renderer = inject(Renderer2);

  ngOnInit(): void {
    this.direction = this.rtlDirectionService.getPageDirection(this.element);
  }

  handleKeyDownLeft(event: any) {
    if (this.direction === RightToLeftDirectionEnum.LeftToRight) {
      this.arrowLeftInnerHandler(event);
    } else {
      this.arrowRightInnerHandler(event);
    }
  }

  handleKeyDownBackspace() {
    // Clear on backspace is already handled by ng select when clearable is true
    if (!this.select.clearable && !this.select.searchTerm) {
      const listBadge = this.element.nativeElement.querySelectorAll(`.${DF_SELECT_CLASS}`);
      if (listBadge.length > 0) {
        listBadge[listBadge.length - 1].click();
      }
    }
  }

  handleKeyDownRight(event: any) {
    if (this.direction === RightToLeftDirectionEnum.LeftToRight) {
      this.arrowRightInnerHandler(event);
    } else {
      this.arrowLeftInnerHandler(event);
    }
  }

  arrowRightInnerHandler(event: any) {
    const listBadge = this.element.nativeElement.querySelectorAll(`.${DF_SELECT_CLASS}`);
    const currentPos = Array.prototype.indexOf.call(listBadge, document.activeElement);
    // Test if the focus is in the list (otherwise it is in the input and we do nothing)
    if (currentPos !== -1) {
      if (currentPos === listBadge.length - 1) {
        this.select.focus();
      } else {
        (listBadge[currentPos + 1] || document.activeElement).focus();
      }
    } else if (
      event.target.selectionStart === event.target.selectionEnd &&
      event.target.nodeName === 'INPUT' &&
      event.target.selectionStart === event.target.value.length
    ) {
      const clearEl =
        this.element.nativeElement.querySelector('.ng-clear-wrapper') ||
        this.element.nativeElement.querySelector('.ng-clear');
      if (clearEl) {
        // Event if it can be added multiple time it is not an issue I think.
        this.renderer.listen(clearEl, 'keydown.Enter', (e) => {
          e.stopPropagation(); // kill the event to forbid default ng-select behavior (open the dropdown)
          this.select.handleClearClick();
        });
        clearEl.setAttribute('tabindex', '1'); // To be able to focus the element in chrome
        clearEl.focus();
      }
    }
  }

  arrowLeftInnerHandler(event: any) {
    const listBadge = this.element.nativeElement.querySelectorAll(`.${DF_SELECT_CLASS}`);
    if (
      event.target.selectionStart === event.target.selectionEnd &&
      event.target.selectionStart === 0 &&
      event.target.nodeName === 'INPUT'
    ) {
      if (listBadge.length > 0) {
        listBadge[listBadge.length - 1].focus();
      }
    } else if (event.target.classList.contains('ng-clear-wrapper') || event.target.classList.contains('ng-clear')) {
      this.select.focus();
    } else {
      const currentPos = Array.prototype.indexOf.call(listBadge, document.activeElement);
      (listBadge[currentPos - 1] || document.activeElement).focus();
    }
  }
}
