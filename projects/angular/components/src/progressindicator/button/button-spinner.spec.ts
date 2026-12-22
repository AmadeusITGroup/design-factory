import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DfButton } from '@design-factory/angular/button';
import { describe, expect, it } from 'vitest';
import { DfButtonSpinner } from './button-spinner';

@Component({
  imports: [DfButton, DfButtonSpinner],
  template: `
    <button id="save" dfButton>
      Save
      @if (loading()) {
        <df-button-spinner replaceLabel />
      }
    </button>
  `
})
class ButtonSpinnerTest {
  readonly loading = signal(true);
}

describe('DfButtonSpinner', () => {
  it('is decorative', async () => {
    const fixture = TestBed.createComponent(ButtonSpinnerTest);
    await fixture.whenStable();
    const save = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('#save')!;
    const spinner = save.querySelector('df-button-spinner')!;
    expect(spinner.getAttribute('aria-hidden')).toBe('true');
    expect(spinner.childNodes.length).toBe(0);
  });
});
