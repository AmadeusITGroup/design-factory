import { DfDatepickerKeyboardService } from './datepicker-keyboard-nav.service';
import {
  NgbDatepicker,
  NgbCalendar,
  NgbCalendarGregorian,
  NgbDatepickerState,
  NgbDate
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, beforeEach, vi } from 'vitest';

const event = (code: string, altPressed = false): KeyboardEvent => {
  return {
    code,
    altKey: altPressed,
    preventDefault: vi.fn(),
    stopPropagation: vi.fn()
  } as any as KeyboardEvent;
};

describe('Datepicker keyboard service should', () => {
  let service: DfDatepickerKeyboardService;
  let calendar: NgbCalendar;
  let mock: Partial<NgbDatepicker>;
  const state: NgbDatepickerState = {
    focusedDate: { day: 1, month: 1, year: 2018 },
    maxDate: new NgbDate(2025, 12, 1),
    minDate: new NgbDate(2015, 1, 1),
    firstDate: new NgbDate(2017, 1, 1),
    lastDate: new NgbDate(2017, 12, 1)
  } as NgbDatepickerState;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: NgbCalendar, useClass: NgbCalendarGregorian }, DfDatepickerKeyboardService]
    });
    service = TestBed.inject(DfDatepickerKeyboardService);
    calendar = TestBed.inject(NgbCalendar);
    vi.spyOn(calendar, 'getNext');
    vi.spyOn(calendar, 'getPrev');
    mock = { state, focusDate: vi.fn(), focusSelect: vi.fn(), calendar };
  });

  it('should be instantiated', () => {
    expect(service).toBeTruthy();
  });

  it('should prevent default and stop propagation of the key event', () => {
    const e = event('PageUp');

    service.processKey(e, mock as NgbDatepicker);
    expect(e.preventDefault).toHaveBeenCalled();
    expect(e.stopPropagation).toHaveBeenCalled();
  });

  it('should apply proper behavior according to the key event', () => {
    service.processKey(event('PageUp', true), mock as NgbDatepicker);
    expect(calendar.getPrev).toHaveBeenCalledWith(state.focusedDate, 'y');
    service.processKey(event('PageUp', false), mock as NgbDatepicker);
    expect(calendar.getPrev).toHaveBeenCalledWith(state.focusedDate, 'm');

    service.processKey(event('PageDown', true), mock as NgbDatepicker);
    expect(calendar.getNext).toHaveBeenCalledWith(state.focusedDate, 'y');
    service.processKey(event('PageDown', false), mock as NgbDatepicker);
    expect(calendar.getNext).toHaveBeenCalledWith(state.focusedDate, 'm');

    service.processKey(event('End', true), mock as NgbDatepicker);
    expect(mock.focusDate).toHaveBeenCalledWith(state.maxDate);
    service.processKey(event('End', false), mock as NgbDatepicker);
    expect(mock.focusDate).toHaveBeenCalledWith(state.lastDate);

    service.processKey(event('Home', true), mock as NgbDatepicker);
    expect(mock.focusDate).toHaveBeenCalledWith(state.maxDate);
    service.processKey(event('Home', false), mock as NgbDatepicker);
    expect(mock.focusDate).toHaveBeenCalledWith(state.lastDate);
  });
});
