import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DfProgressbarComponent } from './progressbar.component';
import { Subject } from 'rxjs';
import { describe, expect, it, beforeEach, vi, afterEach } from 'vitest';

describe('Progressbar Component', () => {
  let component: DfProgressbarComponent;
  let fixture: ComponentFixture<DfProgressbarComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DfProgressbarComponent);
    component = fixture.componentInstance;
    vi.spyOn(component.percentageValueChange, 'emit');
  });

  it('should create', async () => {
    await fixture.whenStable();
    expect(component).toBeDefined();
  });

  it('should have progressbar displayed with width of 30% when value = 30', async () => {
    fixture.componentRef.setInput('value', 30);
    await fixture.whenStable();
    expect(component.displayProgressBar()).toBeTruthy();
    expect(component.percentageValueChange.emit).toHaveBeenCalledWith(30);
    expect(component.percentageValue()).toBe(30);
  });

  it('should have progressbar displayed with width of 100% if value is > 100 and no maxValue defined', async () => {
    fixture.componentRef.setInput('value', 180);
    await fixture.whenStable();
    expect(component.displayProgressBar()).toBeTruthy();
    expect(component.percentageValue()).toBe(100);
    expect(component.percentageValueChange.emit).toHaveBeenCalledWith(100);
  });

  it('should have progressbar displayed with width of 50% if value=1 and maxValue=2', async () => {
    fixture.componentRef.setInput('value', 1);
    fixture.componentRef.setInput('maxValue', 2);
    await fixture.whenStable();
    expect(component.displayProgressBar()).toBeTruthy();
    expect(component.percentageValue()).toBe(50);
    expect(component.percentageValueChange.emit).toHaveBeenCalledWith(50);
  });

  it('should have text above progressbar if text input is defined', async () => {
    fixture.componentRef.setInput('value', 30);
    await fixture.whenStable();
    expect(component.computedText()).toBe('');
    const textInputValue = 'test text';
    fixture.componentRef.setInput('text', textInputValue);
    await fixture.whenStable();
    expect(component.computedText()).not.toBe('');
    expect(component.computedText()).toBe(textInputValue);
  });

  it('should correctly update text percentage and bar width on value change', async () => {
    fixture.componentRef.setInput('value', 30);
    fixture.componentRef.setInput('text', 'test text (%PERCENTAGE%)');
    await fixture.whenStable();
    expect(component.computedText()).toBe('test text (30%)');
    expect(component.percentageValue()).toBe(30);
    expect(component.percentageValueChange.emit).toHaveBeenCalledWith(30);

    fixture.componentRef.setInput('value', 50);
    await fixture.whenStable();
    expect(component.computedText()).toBe('test text (50%)');
    expect(component.percentageValue()).toBe(50);
    expect(component.percentageValueChange.emit).toHaveBeenCalledWith(50);
  });

  it('should correctly update text percentage and bar width on maxValue change', async () => {
    fixture.componentRef.setInput('value', 80);
    fixture.componentRef.setInput('maxValue', 100);
    fixture.componentRef.setInput('text', 'test text (%PERCENTAGE%)');
    await fixture.whenStable();
    expect(component.computedText()).toBe('test text (80%)');
    expect(component.percentageValue()).toBe(80);
    expect(component.percentageValueChange.emit).toHaveBeenCalledWith(80);

    fixture.componentRef.setInput('maxValue', 200);
    await fixture.whenStable();
    expect(component.computedText()).toBe('test text (40%)');
    expect(component.percentageValue()).toBe(40);
    expect(component.percentageValueChange.emit).toHaveBeenCalledWith(40);
  });

  describe('progressbar triggered by observables', () => {
    let start$: Subject<any>;
    let end$: Subject<any>;

    beforeEach(async () => {
      vi.useFakeTimers();
      start$ = new Subject<any>();
      end$ = new Subject<any>();
      fixture.componentRef.setInput('start$', start$);
      fixture.componentRef.setInput('end$', end$);
      await fixture.whenStable();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should be displayed once started and bar width should increase', () => {
      expect(component.displayProgressBar()).toBeFalsy();
      start$.next({});
      expect(component.displayProgressBar()).toBeTruthy();
      vi.advanceTimersByTime(200);
      expect(component.percentageValue() > 0).toBeTruthy();
    });

    it('should have a width of 100% when stopped and disappear', () => {
      start$.next({});
      end$.next({});
      vi.advanceTimersByTime(100);
      expect(component.percentageValue()).toBe(100);
      expect(component.percentageValueChange.emit).toHaveBeenCalledWith(100);
      vi.advanceTimersByTime(component.FADING_DELAY_MS);
      expect(component.displayProgressBar()).toBeFalsy();
    });
  });
});
