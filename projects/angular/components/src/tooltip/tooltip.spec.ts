import { AsyncPipe } from '@angular/common';
import { Component, computed, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { AngularState } from '@design-factory/angular/internals';
import type { TooltipWidget } from '@design-factory/core/components/tooltip';
import { Subject } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';
import { DfTooltip, type DfTooltipPlacementArray, type DfTooltipSize } from './tooltip';
import { injectDfTooltipConfig, provideDfTooltipConfig } from './tooltip.config';

const defaultPlacement = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'end',
  'end-end',
  'end-start',
  'start',
  'start-end',
  'start-start'
];

@Component({
  selector: 'df-tooltip-test-host',
  template: `
    <button
      type="button"
      [dfTooltip]="content()"
      dfTooltipOpenDelay="100"
      dfTooltipCloseDelay="0"
      [dfTooltipSize]="size()"
      [dfTooltipPlacement]="placement()"
      [dfTooltipDisabled]="disabled()"
      [dfTooltipAnimated]="animated()"
    >
      Trigger
    </button>
  `,
  imports: [DfTooltip]
})
class TooltipHostComponent {
  readonly tooltip = viewChild.required(DfTooltip);
  readonly content = signal<string | null>('Tooltip content');
  readonly size = signal<DfTooltipSize>('md');
  readonly placement = signal<DfTooltipPlacementArray>('auto');
  readonly disabled = signal(false);
  readonly animated = signal(true);
}

@Component({
  selector: 'df-tooltip-default-test-host',
  template: ` <button type="button" dfTooltip>Trigger</button> `,
  imports: [DfTooltip]
})
class TooltipDefaultHostComponent {
  readonly tooltip = viewChild.required(DfTooltip);
}

@Component({
  selector: 'df-tooltip-config-test-host',
  template: ` <button type="button" dfTooltip="Tooltip">Trigger</button> `,
  imports: [DfTooltip],
  providers: [
    provideDfTooltipConfig({
      animated: false,
      openDelay: 80,
      closeDelay: 40
    })
  ]
})
class TooltipConfigHostComponent {
  readonly tooltip = viewChild.required(DfTooltip);
}

@Component({
  selector: 'df-tooltip-async-test-host',
  template: ` <button type="button" [dfTooltip]="content$ | async">Trigger</button> `,
  imports: [AsyncPipe, DfTooltip]
})
class TooltipAsyncHostComponent {
  readonly tooltip = viewChild.required(DfTooltip);
  readonly content$ = new Subject<string>();
}

const getTooltipState = (tooltip: DfTooltip) =>
  (tooltip as unknown as { readonly state: AngularState<TooltipWidget> }).state;

describe('DfTooltip', () => {
  it('should identify injectDfTooltipConfig when called outside an injection context', () => {
    expect(() => injectDfTooltipConfig()).toThrow(
      /NG0203: injectDfTooltipConfig\(\) can only be used within an injection context/
    );
  });

  it('should identify injectDfTooltipConfig when called within a reactive context', () => {
    const config = computed(() => injectDfTooltipConfig());

    expect(() => config()).toThrow(/NG0602: injectDfTooltipConfig\(\) cannot be called from within a reactive context/);
  });

  describe('default configuration', () => {
    let fixture: ComponentFixture<TooltipDefaultHostComponent>;
    let component: TooltipDefaultHostComponent;
    let state: ReturnType<typeof getTooltipState>;

    beforeEach(async () => {
      fixture = TestBed.createComponent(TooltipDefaultHostComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
      state = getTooltipState(component.tooltip());
    });

    it('uses default config values in tooltip state', () => {
      expect(state.content()).toBe('');
      expect(state.size()).toBe('md');
      expect(state.openDelay()).toBe(200);
      expect(state.closeDelay()).toBe(200);
      expect(state.animated()).toBe(true);
      expect(state.disabled()).toBe(false);
      expect(state.placement()).toEqual(defaultPlacement);
      expect(state.visible()).toBe(false);
      expect(state.hidden()).toBe(true);
    });
  });

  describe('configuration', () => {
    let fixture: ComponentFixture<TooltipConfigHostComponent>;
    let component: TooltipConfigHostComponent;
    let state: ReturnType<typeof getTooltipState>;

    beforeEach(async () => {
      fixture = TestBed.createComponent(TooltipConfigHostComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
      state = getTooltipState(component.tooltip());
    });

    it('applies provideDfTooltipConfig values to tooltip state', () => {
      expect(state.content()).toBe('Tooltip');
      expect(state.size()).toBe('md');
      expect(state.openDelay()).toBe(80);
      expect(state.closeDelay()).toBe(40);
      expect(state.animated()).toBe(false);
      expect(state.disabled()).toBe(false);
      expect(state.placement()).toEqual(defaultPlacement);
    });
  });

  describe('inputs', () => {
    let fixture: ComponentFixture<TooltipHostComponent>;
    let component: TooltipHostComponent;
    let state: ReturnType<typeof getTooltipState>;

    beforeEach(async () => {
      fixture = TestBed.createComponent(TooltipHostComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
      state = getTooltipState(component.tooltip());
    });

    it('accepts separate open and close delays as attributes', () => {
      expect(state.openDelay()).toBe(100);
      expect(state.closeDelay()).toBe(0);
    });

    it('reflects content and size inputs in tooltip state', async () => {
      component.content.set('Blah');
      component.size.set('lg');
      await fixture.whenStable();

      expect(state.content()).toBe('Blah');
      expect(state.size()).toBe('lg');
    });

    it('updates content and size inputs at runtime', async () => {
      component.content.set('Updated tooltip');
      component.size.set('sm');
      await fixture.whenStable();

      expect(state.content()).toBe('Updated tooltip');
      expect(state.size()).toBe('sm');
    });

    it('accepts null content', async () => {
      component.content.set(null);
      await fixture.whenStable();

      expect(state.content()).toBeNull();
    });

    it('accepts placement input values', async () => {
      component.placement.set('top bottom');
      await fixture.whenStable();

      expect(state.placement()).toEqual(['top', 'bottom']);

      component.placement.set(['start', 'end']);
      await fixture.whenStable();

      expect(state.placement()).toEqual(['start', 'end']);
    });

    it('coerces disabled and animated attribute values', async () => {
      component.disabled.set('' as unknown as boolean);
      component.animated.set('false' as unknown as boolean);
      await fixture.whenStable();

      expect(state.disabled()).toBe(true);
      expect(state.animated()).toBe(false);

      component.disabled.set('false' as unknown as boolean);
      component.animated.set('' as unknown as boolean);
      await fixture.whenStable();

      expect(state.disabled()).toBe(false);
      expect(state.animated()).toBe(true);
    });
  });

  describe('async pipe content', () => {
    let fixture: ComponentFixture<TooltipAsyncHostComponent>;
    let component: TooltipAsyncHostComponent;
    let state: ReturnType<typeof getTooltipState>;

    beforeEach(async () => {
      fixture = TestBed.createComponent(TooltipAsyncHostComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
      state = getTooltipState(component.tooltip());
    });

    it('accepts async pipe null before the observable emits', async () => {
      expect(state.content()).toBeNull();

      component.content$.next('Async tooltip content');
      await fixture.whenStable();

      expect(state.content()).toBe('Async tooltip content');
    });
  });
});
