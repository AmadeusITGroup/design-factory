import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AgnosWidgetDirective } from '@design-factory/angular/internals';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfTooltip } from './tooltip';

@Component({
  template: `
    <dialog open>
      <button dfTooltip="Tooltip content" [dfTooltipAnimated]="false">Trigger</button>
    </dialog>
  `,
  imports: [DfTooltip]
})
class TooltipDialogTestComponent {}

describe('DfTooltip in an open dialog', () => {
  afterEach(() => {
    document.querySelectorAll('df-tooltip-window').forEach((element) => element.remove());
    vi.restoreAllMocks();
  });

  it('appends the tooltip window to the dialog', async () => {
    // DfTooltip has no imperative API for opening it. Its browser event directives are inactive in the Angular jsdom
    // suite, so force only the mounting state under test.
    vi.spyOn(AgnosWidgetDirective.prototype as any, 'state', 'get').mockReturnValue({ hidden: signal(false) });
    const fixture = TestBed.createComponent(TooltipDialogTestComponent);
    await fixture.whenStable();
    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;

    expect(dialog.querySelector(':scope > df-tooltip-window')).not.toBeNull();
  });
});
