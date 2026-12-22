import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DfIconButton } from '@design-factory/angular/button';
import { describe, expect, it } from 'vitest';
import { DfIconButtonLoading } from './icon-button-loading';

@Component({
  imports: [DfIconButton, DfIconButtonLoading],
  template: `<button
    dfIconButton
    class="fa-light fa-trash"
    aria-label="Delete"
    [dfIconButtonLoading]="loading()"
  ></button>`
})
class IconButtonLoadingTest {
  readonly loading = signal(true);
}

const setup = async () => {
  const fixture = TestBed.createComponent(IconButtonLoadingTest);
  await fixture.whenStable();
  const icon = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button')!;
  return { fixture, icon };
};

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

  it('loads the spinner styles', async () => {
    const { fixture, icon } = await setup();
    expect(getComputedStyle(icon, '::after').content).toBe('""');
    fixture.componentInstance.loading.set(false);
    await fixture.whenStable();
    expect(getComputedStyle(icon, '::after').content).toBe('none');
  });
});
