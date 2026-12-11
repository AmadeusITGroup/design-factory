import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { AngularState } from '@design-factory/angular/internals';
import { defaultPlacement } from '@design-factory/core/components/tooltip';
import type { OverflowTooltipWidget } from '@design-factory/core/components/tooltip-overflow';
import { describe, expect, test } from 'vitest';
import { provideDfTooltipConfig } from '../tooltip.config';
import { DfOverflowTooltip } from './overflow-tooltip';

const getState = (overflowTooltip: DfOverflowTooltip) =>
  (overflowTooltip as unknown as { readonly state: AngularState<OverflowTooltipWidget> }).state;

@Component({
  selector: 'app-overflow-tooltip-simple-use-case',
  template: `<span [dfOverflowTooltip]>Text from element</span>`,
  imports: [DfOverflowTooltip]
})
class OverflowTooltipSimpleUseCase {
  readonly overflowTooltip = viewChild.required(DfOverflowTooltip);
}

@Component({
  selector: 'app-overflow-tooltip-with-injected-config',
  template: `<span [dfOverflowTooltip]>Text from element</span>`,
  imports: [DfOverflowTooltip],
  providers: [provideDfTooltipConfig({ animated: false, iconAriaLabel: 'Customized show text' })]
})
class OverflowTooltipWithInjectedConfig {
  readonly overflowTooltip = viewChild.required(DfOverflowTooltip);
}

@Component({
  selector: 'app-overflow-tooltip-explicit-configuration',
  template: `<span
    [dfOverflowTooltip]="'custom content'"
    [dfOverflowTooltipSize]="'lg'"
    [dfOverflowTooltipPlacement]="'bottom'"
    [dfOverflowTooltipAnimated]="false"
    [dfOverflowTooltipIconAriaLabel]="'overflow icon'"
    >Some text content</span
  >`,
  imports: [DfOverflowTooltip]
})
class OverflowTooltipExplicitConfiguration {
  readonly overflowTooltip = viewChild.required(DfOverflowTooltip);
}

describe('DfOverflowTooltip', () => {
  test('default configuration', async () => {
    const fixture = TestBed.createComponent(OverflowTooltipSimpleUseCase);
    const component = fixture.componentInstance;
    await fixture.whenStable();
    const state = getState(component.overflowTooltip());

    expect(state.size()).toBe('md');
    expect(state.animated()).toBe(true);
    expect(state.placement()).toEqual(defaultPlacement);
    expect(state.overflowing()).toBe(false);
    expect(state.iconAriaLabel()).toBe('Show full text');
  });

  test('injected configuration', async () => {
    const fixture = TestBed.createComponent(OverflowTooltipWithInjectedConfig);
    const component = fixture.componentInstance;
    await fixture.whenStable();
    const state = getState(component.overflowTooltip());

    expect(state.size()).toBe('md');
    expect(state.animated()).toBe(false);
    expect(state.placement()).toEqual(defaultPlacement);
    expect(state.overflowing()).toBe(false);
    expect(state.iconAriaLabel()).toBe('Customized show text');
  });

  test('explicit configuration', async () => {
    const fixture = TestBed.createComponent(OverflowTooltipExplicitConfiguration);
    const component = fixture.componentInstance;
    await fixture.whenStable();
    const state = getState(component.overflowTooltip());

    expect(state.size()).toBe('lg');
    expect(state.animated()).toBe(false);
    expect(state.placement()).toEqual(['bottom']);
    expect(state.overflowing()).toBe(false);
    expect(state.iconAriaLabel()).toBe('overflow icon');
  });
});
