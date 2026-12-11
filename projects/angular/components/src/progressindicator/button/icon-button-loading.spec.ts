import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { describe, expect, it } from 'vitest';
import { DfButtonSpinner } from './button-spinner';
import { DfIconButtonLoading } from './icon-button-loading';

@Component({
  imports: [DfButton, DfIconButton, DfButtonSpinner, DfIconButtonLoading],
  template: `
    <button id="save" dfButton>
      Save
      @if (loading()) {
        <df-button-spinner replaceLabel />
      }
    </button>
    <button
      id="icon"
      dfIconButton
      class="fa-light fa-trash"
      aria-label="Delete"
      [dfIconButtonLoading]="loading()"
    ></button>
  `
})
class ButtonLoadingTest {
  readonly loading = signal(true);
}

const setup = async () => {
  const fixture = TestBed.createComponent(ButtonLoadingTest);
  await fixture.whenStable();
  const element = fixture.nativeElement as HTMLElement;
  return {
    fixture,
    save: element.querySelector<HTMLButtonElement>('#save')!,
    icon: element.querySelector<HTMLButtonElement>('#icon')!
  };
};

describe('DfButtonSpinner', () => {
  it('is decorative', async () => {
    const { save } = await setup();
    const spinner = save.querySelector('df-button-spinner')!;
    expect(spinner.getAttribute('aria-hidden')).toBe('true');
    expect(spinner.childNodes.length).toBe(0);
  });
});

describe('DfIconButtonLoading', () => {
  it('keeps the button focusable with its name', async () => {
    const { fixture, icon } = await setup();
    for (const loading of [true, false]) {
      fixture.componentInstance.loading.set(loading);
      await fixture.whenStable();
      expect(icon.hasAttribute('disabled')).toBe(false);
      expect(icon.hasAttribute('aria-disabled')).toBe(false);
      expect(icon.hasAttribute('aria-busy')).toBe(false);
      expect(icon.getAttribute('aria-label')).toBe('Delete');
      icon.focus();
      expect(document.activeElement).toBe(icon);
    }
  });
});

@Component({
  imports: [DfIconButton, DfIconButtonLoading],
  template: `<button
    dfIconButton
    class="fa-light fa-trash"
    aria-label="Delete"
    [dfIconButtonLoading]="loading()"
  ></button>`
})
class IconButtonOnlyTest {
  readonly loading = signal(true);
}

describe('DfIconButtonLoading without DfButtonSpinner', () => {
  it('loads the spinner styles', async () => {
    const fixture = TestBed.createComponent(IconButtonOnlyTest);
    await fixture.whenStable();
    const icon = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(getComputedStyle(icon, '::after').content).toBe('""');
    fixture.componentInstance.loading.set(false);
    await fixture.whenStable();
    expect(getComputedStyle(icon, '::after').content).toBe('none');
  });
});
