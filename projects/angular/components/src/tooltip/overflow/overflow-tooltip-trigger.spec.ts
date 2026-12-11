import { ApplicationRef, Component, ElementRef, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { AngularState } from '@design-factory/angular/internals';
import type { TooltipWidget } from '@design-factory/core/components/tooltip';
import { describe, expect, it } from 'vitest';
import { ɵDfOverflowTooltipTrigger } from './overflow-tooltip-trigger';

const fullText = 'A long selected value that does not fit in the text element';

@Component({
  imports: [ɵDfOverflowTooltipTrigger],
  template: `
    <button
      type="button"
      style="width: 1200px"
      [dfOverflowTooltipTrigger]="textElement"
      [dfTooltipDisabled]="disabled()"
    >
      <span #textElement style="display: block; white-space: nowrap; overflow: hidden" [style.width.px]="width()">
        {{ text() }}
      </span>
      Remove
    </button>
  `
})
class Host {
  readonly tooltip = viewChild.required(ɵDfOverflowTooltipTrigger);
  readonly text = signal(fullText);
  readonly width = signal(60);
  readonly disabled = signal(false);
}

describe('ɵDfOverflowTooltipTrigger', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const host = fixture.componentInstance;
    const state = (host.tooltip() as unknown as { readonly state: AngularState<TooltipWidget> }).state;
    return { fixture, host, state };
  }

  it('uses the supplied text element for overflow and content rather than the trigger host', async () => {
    const { fixture, host, state } = await setup();
    expect(state.content()).toBe(fullText);
    expect(state.disabled()).toBe(false);

    host.text.set('A');
    await fixture.whenStable();
    await expect.poll(() => state.content()).toBe('A');
    await expect.poll(() => state.disabled()).toBe(true);

    host.text.set(fullText);
    await fixture.whenStable();
    await expect.poll(() => state.content()).toBe(fullText);
    await expect.poll(() => state.disabled()).toBe(false);
  });

  it('updates tooltip availability when the text element resizes', async () => {
    const { fixture, host, state } = await setup();
    expect(state.disabled()).toBe(false);

    host.width.set(1000);
    await fixture.whenStable();
    await expect.poll(() => state.disabled()).toBe(true);

    host.width.set(60);
    await fixture.whenStable();
    await expect.poll(() => state.disabled()).toBe(false);
  });

  it('respects the disabled input even when the text overflows', async () => {
    const { fixture, host, state } = await setup();
    host.disabled.set(true);
    await fixture.whenStable();
    expect(state.disabled()).toBe(true);

    host.disabled.set(false);
    await fixture.whenStable();
    expect(state.disabled()).toBe(false);

    host.text.set('A');
    await fixture.whenStable();
    await expect.poll(() => state.disabled()).toBe(true);
  });
});

@Component({
  imports: [ɵDfOverflowTooltipTrigger],
  template: `
    <button
      type="button"
      [dfOverflowTooltipTrigger]="reference()"
      [dfTooltip]="content()"
      [dfTooltipDisabled]="disabled()"
    >
      <span #textElement style="display: block; width: 60px; white-space: nowrap; overflow: hidden">
        {{ fullText }}
      </span>
    </button>
  `
})
class OptionalReferenceHost {
  readonly tooltip = viewChild.required(ɵDfOverflowTooltipTrigger);
  readonly textElement = viewChild.required<ElementRef<HTMLElement>>('textElement');
  readonly reference = signal<HTMLElement | undefined>(undefined);
  readonly content = signal('Explicit content');
  readonly disabled = signal(false);
  readonly fullText = fullText;
}

describe('ɵDfOverflowTooltipTrigger without reference', () => {
  async function setup() {
    const fixture = TestBed.createComponent(OptionalReferenceHost);
    await fixture.whenStable();
    const host = fixture.componentInstance;
    const state = (host.tooltip() as unknown as { readonly state: AngularState<TooltipWidget> }).state;
    return { fixture, host, state };
  }

  it('behaves like a plain tooltip: always enabled with the [dfTooltip] content', async () => {
    const { host, state } = await setup();
    expect(state.disabled()).toBe(false);
    expect(state.content()).toBe('Explicit content');
    host.disabled.set(true);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(state.disabled()).toBe(true);
  });

  it('prefers [dfTooltip] content over the reference text and becomes overflow-driven once a reference is set', async () => {
    const { fixture, host, state } = await setup();
    host.reference.set(host.textElement().nativeElement);
    await fixture.whenStable();
    await expect.poll(() => state.disabled()).toBe(false);
    expect(state.content()).toBe('Explicit content');

    host.content.set('');
    await fixture.whenStable();
    await expect.poll(() => state.content()).toBe(fullText);
  });
});
