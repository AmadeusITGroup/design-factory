import { TestBed } from '@angular/core/testing';
import { NgbDate } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerRangeService } from './datepicker-range.service';
import { describe, expect, it, beforeEach, vi } from 'vitest';

describe('DfDatepickerRangeService', () => {
  let service: DfDatepickerRangeService;

  beforeEach(() => {
    service = TestBed.inject(DfDatepickerRangeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should trigger correct function on openChange', () => {
    vi.spyOn(service, 'setFocus');
    vi.spyOn(service, 'returnFocus');
    expect(service.setFocus).not.toHaveBeenCalled();
    expect(service.returnFocus).not.toHaveBeenCalled();
    service.openChange(true);
    expect(service.returnFocus).not.toHaveBeenCalled();
    expect(service.setFocus).toHaveBeenCalledTimes(1);
    service.openChange(false);
    expect(service.setFocus).toHaveBeenCalledTimes(1);
    expect(service.returnFocus).toHaveBeenCalledTimes(1);
  });

  it('should be empty after creation', () => {
    expect(service.fromDate).toBeNull();
    expect(service.toDate).toBeNull();
    expect(service.hoveredDate).toBeNull();
    expect(service.startDate).toBeNull();
    expect(service.fromDateAsStr).toBe('');
    expect(service.toDateAsStr).toBe('');
  });

  it('should test onDateSelection logic', () => {
    const fromDate = new NgbDate(2021, 11, 9);
    const toDate = new NgbDate(2021, 11, 29);
    const beforeDate = new NgbDate(2021, 11, 8);
    service.onDateSelection(fromDate);
    expect(service.fromDate).toBe(fromDate);
    expect(service.fromDateAsStr).toBe('2021-11-09');
    expect(service.toDate).toBeNull();
    expect(service.hoveredDate).toBeNull();
    expect(service.startDate).toBeNull();
    expect(service.toDateAsStr).toBe('');
    service.onDateSelection(toDate);
    expect(service.fromDate).toBe(fromDate);
    expect(service.fromDateAsStr).toBe('2021-11-09');
    expect(service.toDate).toBe(toDate);
    expect(service.toDateAsStr).toBe('2021-11-29');
    expect(service.hoveredDate).toBeNull();
    expect(service.startDate).toBeNull();
    service.onDateSelection(beforeDate);
    expect(service.fromDate).toBe(beforeDate);
    expect(service.fromDateAsStr).toBe('2021-11-08');
    expect(service.toDate).toBeNull();
    expect(service.toDateAsStr).toBe('');
    expect(service.hoveredDate).toBeNull();
    expect(service.startDate).toBeNull();
  });

  it('should test onDateSelection with same selected date', () => {
    const fromDate = new NgbDate(2021, 11, 9);
    const toDate = new NgbDate(2021, 11, 9);
    service.onDateSelection(fromDate);
    service.onDateSelection(toDate);
    expect(service.fromDate).toBe(fromDate);
    expect(service.fromDateAsStr).toBe('2021-11-09');
    expect(service.toDate).toBe(toDate);
    expect(service.toDateAsStr).toBe('2021-11-09');
    expect(service.hoveredDate).toBeNull();
    expect(service.startDate).toBeNull();
  });

  it('should test isSelected logic', () => {
    const fromDate = new NgbDate(2021, 11, 9);
    const toDate = new NgbDate(2021, 11, 29);
    const neitherDate = new NgbDate(2021, 11, 10);
    service.onDateSelection(fromDate);
    service.onDateSelection(toDate);
    expect(service.isSelected(fromDate)).toBe(true);
    expect(service.isSelected(toDate)).toBe(true);
    expect(service.isSelected(neitherDate)).toBe(false);
  });

  it('should test isFrom logic', () => {
    const fromDate = new NgbDate(2021, 11, 9);
    const toDate = new NgbDate(2021, 11, 29);
    service.onDateSelection(fromDate);
    service.onDateSelection(toDate);
    expect(service.isFrom(fromDate)).toBe(true);
    expect(service.isFrom(toDate)).toBe(false);
  });

  it('should test isTo logic', () => {
    const fromDate = new NgbDate(2021, 11, 9);
    const toDate = new NgbDate(2021, 11, 29);
    const hoveredDate = new NgbDate(2021, 11, 10);
    service.onDateSelection(fromDate);
    service.hoveredDate = hoveredDate;
    expect(service.isTo(fromDate)).toBe(false);
    expect(service.isTo(toDate)).toBe(false);
    expect(service.isTo(hoveredDate)).toBe(true);
    service.onDateSelection(toDate);
    expect(service.isTo(toDate)).toBe(true);
    expect(service.isTo(hoveredDate)).toBe(false);
  });

  it('should test isBetween logic', () => {
    const fromDate = new NgbDate(2021, 11, 9);
    const toDate = new NgbDate(2021, 11, 29);
    const hoveredDate = new NgbDate(2021, 11, 16);
    const betweenDate = new NgbDate(2021, 11, 15);
    const notbetweenallDate = new NgbDate(2021, 11, 1);
    const notbetweenhoverdDate = new NgbDate(2021, 11, 21);

    service.onDateSelection(fromDate);
    service.hoveredDate = hoveredDate;
    expect(service.isBetween(betweenDate)).toBe(true);
    expect(service.isBetween(notbetweenhoverdDate)).toBe(false);
    service.onDateSelection(toDate);
    expect(service.isBetween(notbetweenallDate)).toBe(false);
    expect(service.isBetween(notbetweenhoverdDate)).toBe(true);
  });

  it('should test effectiveToDate logic', () => {
    const toDate = new NgbDate(2021, 11, 29);
    const hoveredDate = new NgbDate(2021, 11, 16);
    service.hoveredDate = hoveredDate;
    expect(service.effectiveToDate()).toBe(hoveredDate);
    service.toDate = toDate;
    expect(service.effectiveToDate()).toBe(toDate);
  });

  it('should test parseInput logic', () => {
    const toDate = new NgbDate(2021, 11, 29);
    const typedDate = new NgbDate(2021, 11, 10);
    expect(service.parseInput(toDate, '')).toBe(toDate);
    expect(service.parseInput(toDate, '2021-11-10')).toEqual(typedDate);
  });

  it('should test updateFrom logic', () => {
    const fromDate = new NgbDate(2021, 11, 29);
    const expectedTypedFromDate = new NgbDate(2021, 11, 21);
    const expectedTypedFromDateStr = '2021-11-21';
    service.onDateSelection(fromDate);
    service.updateFrom(expectedTypedFromDateStr);
    expect(service.fromDate).toEqual(expectedTypedFromDate);
    expect(service.fromDateAsStr).toEqual(expectedTypedFromDateStr);
  });

  it('should allow updateFrom when fromDate is null', () => {
    const expectedTypedFromDate = new NgbDate(2021, 11, 21);
    const expectedTypedFromDateStr = '2021-11-21';
    service.updateFrom(expectedTypedFromDateStr);
    expect(service.fromDate).toEqual(expectedTypedFromDate);
    expect(service.fromDateAsStr).toEqual(expectedTypedFromDateStr);
  });

  it('should test updateTo logic', () => {
    const fromDate = new NgbDate(2021, 11, 29);
    const toDate = new NgbDate(2021, 11, 30);
    const expectedTypedToDate = new NgbDate(2021, 12, 21);
    const expectedTypedToDateStr = '2021-12-21';
    service.onDateSelection(fromDate);
    service.onDateSelection(toDate);
    service.updateTo(expectedTypedToDateStr);
    expect(service.toDate).toEqual(expectedTypedToDate);
    expect(service.toDateAsStr).toEqual(expectedTypedToDateStr);
  });

  it('should allow updateTo when toDate is null', () => {
    const expectedTypedToDate = new NgbDate(2021, 12, 21);
    const expectedTypedToDateStr = '2021-12-21';
    service.updateTo(expectedTypedToDateStr);
    expect(service.toDate).toEqual(expectedTypedToDate);
    expect(service.toDateAsStr).toEqual(expectedTypedToDateStr);
  });
});
