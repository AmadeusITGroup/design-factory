import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, DebugElement, signal } from '@angular/core';
import { DfDatepickerRangeDirective } from './datepicker-range.directive';
import { By } from '@angular/platform-browser';
import { NgbCalendar, NgbDateAdapter, NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { beforeEach, describe, expect, it, vi } from 'vitest';

@Component({
  template: `
    <form class="container" [attr.dir]="dir()">
      <div class="row w-50">
        <div class="w-100 d-flex flex-nowrap">
          <label for="datepicker-singlerange-from-date1" class="w-50">From date:</label>
          <label for="datepicker-singlerange-to-date1" class="w-50">To date:</label>
        </div>
        <div class="form-group w-100 d-flex flex-nowrap" dfDatepickerRange>
          <div class="input-group w-50">
            <input id="datepicker-singlerange-from-date1" class="form-control" [disabled]="disabled()" />
            <div class="input-group-append">
              <span class="fa-long-arrow-right">
                <span class="visually-hidden">Focus to Date</span>
              </span>
            </div>
          </div>
          <div class="input-group w-50">
            <input id="datepicker-singlerange-to-date1" class="form-control" [disabled]="disabled()" />
            <div class="input-group-append">
              <button class="input-group-text fa-calendar" type="button" [disabled]="disabled()">
                <span class="visually-hidden">Toggle datepicker</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  `,

  imports: [DfDatepickerRangeDirective]
})
class TestComponent {
  dir = signal<'ltr' | 'rtl'>('ltr');
  disabled = signal<boolean>(false);
}

describe('DfDatepickerRangeDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let debugElement: DebugElement;
  let dfDatepickerRange: DebugElement;
  let dfDatepickerRangeDirective: DfDatepickerRangeDirective;
  let toggleCalendar: DebugElement;

  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      providers: [NgbCalendar, NgbDateParserFormatter, NgbDateAdapter]
    }).createComponent(TestComponent);

    await fixture.whenStable();
    debugElement = fixture.debugElement;
    dfDatepickerRange = debugElement.query(By.directive(DfDatepickerRangeDirective));
    dfDatepickerRangeDirective = dfDatepickerRange.injector.get(DfDatepickerRangeDirective);
    toggleCalendar = debugElement.query(By.css('.fa-calendar'));
  });

  it('should be defined', () => {
    expect(debugElement).toBeDefined();
    expect(dfDatepickerRange).toBeDefined();
    expect(toggleCalendar).toBeDefined();
  });

  it('should update direction', async () => {
    let iconForLTR = debugElement.query(By.css('.fa-long-arrow-right'));
    let iconForRTL = debugElement.query(By.css('.fa-long-arrow-left'));
    expect(iconForRTL).toBeNull();
    expect(iconForLTR).not.toBeNull();
    fixture.componentInstance.dir.set('rtl');
    await fixture.whenStable();
    dfDatepickerRangeDirective.updateDirection();
    iconForLTR = debugElement.query(By.css('.fa-long-arrow-right'));
    iconForRTL = debugElement.query(By.css('.fa-long-arrow-left'));
    expect(iconForRTL).not.toBeNull();
    expect(iconForLTR).toBeNull();
  });

  it.skip('should add correct class', () => {
    const div = debugElement.query(By.css('.df-input-datepicker-range'));
    expect(div).not.toBeNull();
    expect(div.nativeElement).toEqual(dfDatepickerRangeDirective.el.nativeElement);
    const directiveArray = [...dfDatepickerRangeDirective.el.nativeElement.querySelectorAll('input')];
    const divArrayWithIcon = debugElement.queryAll(By.css('.df-input-withicon'));
    const divArAppend = debugElement.queryAll(By.css('.append'));
    const divInputParent = debugElement.queryAll(By.css('.df-input-append'));
    expect(directiveArray).not.toBeNull();
    expect(directiveArray.length).toBe(2);
    expect(divArrayWithIcon.length).toEqual(directiveArray.length);
    expect(divArAppend.length).toEqual(directiveArray.length);
    expect(divInputParent.length).toEqual(directiveArray.length);
    directiveArray.forEach((input, index) => {
      expect(divArrayWithIcon[index].nativeElement).not.toBeNull();
      expect(divArAppend[index].nativeElement).not.toBeNull();
      expect(divInputParent[index].nativeElement).not.toBeNull();
      expect(input).toEqual(divArrayWithIcon[index].nativeElement);
      expect(input).toEqual(divArAppend[index].nativeElement);
      expect(input.parentNode).toEqual(divInputParent[index].nativeElement);
    });
    directiveArray[1].focus();
    const divFocusedBefore = debugElement.query(By.css('.df-focused'));
    expect(divFocusedBefore).not.toBeNull();
    expect(divFocusedBefore.nativeElement).toEqual(dfDatepickerRangeDirective.el.nativeElement);
    directiveArray[1].blur();
    vi.advanceTimersByTime(10);
    const divFocusedBlur = debugElement.query(By.css('.df-focused'));
    expect(divFocusedBlur).toBeNull();
    directiveArray[0].focus();
    const divFocusedAfter = debugElement.query(By.css('.df-focused'));
    expect(divFocusedAfter).not.toBeNull();
    expect(divFocusedAfter.nativeElement).toEqual(dfDatepickerRangeDirective.el.nativeElement);
  });

  it('should test disabled class', async () => {
    const divDisabled = debugElement.query(By.css('.df-disabled'));
    expect(divDisabled).toBeNull();
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    dfDatepickerRangeDirective.ngAfterViewChecked();
    const siblings = debugElement.queryAll(By.css('.input-group-append'));
    siblings.forEach((div) => {
      expect(div.nativeElement.classList.contains('df-disabled')).toBe(true);
    });
    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    dfDatepickerRangeDirective.ngAfterViewChecked();
    siblings.forEach((div) => {
      expect(div.nativeElement.classList.contains('df-disabled')).toBe(false);
    });
  });
});
