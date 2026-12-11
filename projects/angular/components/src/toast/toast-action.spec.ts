import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DfToast } from './toast';
import { DfToastAction } from './toast-action';

@Component({
  template: `
    <df-toast [animated]="false" closable>
      Item deleted
      <button dfToastAction>Undo</button>
    </df-toast>
  `,
  imports: [DfToast, DfToastAction]
})
class ToastActionTestComponent {}

describe('DfToastAction', () => {
  it('applies the toast action style and button type', async () => {
    const fixture = TestBed.createComponent(ToastActionTestComponent);
    await fixture.whenStable();

    const action = fixture.nativeElement.querySelector('button[dfToastAction]') as HTMLButtonElement;
    expect([...action.classList]).toEqual(
      expect.arrayContaining([
        'df-btn',
        'df-btn-primary',
        'df-btn-text',
        'df-btn-transparent',
        'df-btn-sm',
        'df-toast-action'
      ])
    );
    expect(action.type).toBe('button');
  });

  it('is projected into the actions area before the close button', async () => {
    const fixture = TestBed.createComponent(ToastActionTestComponent);
    await fixture.whenStable();

    const actions = fixture.nativeElement.querySelector('.df-toast-actions') as HTMLElement;
    const buttons = [...actions.querySelectorAll('button')];
    expect(buttons.map((button) => button.matches('[dfToastAction]'))).toEqual([true, false]);
    expect(buttons[1].classList).toContain('df-toast-close-button');
    expect(fixture.nativeElement.querySelector('.df-toast-message button')).toBeNull();
  });
});
