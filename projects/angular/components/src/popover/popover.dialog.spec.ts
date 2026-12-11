import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfPopover } from './popover';
import { DfPopoverAnchor } from './popover-anchor';

@Component({
  template: `
    <dialog open>
      <button [dfPopover]="popover">Trigger</button>
      <df-popover #popover container="body" [animated]="false"><ng-template>Popover content</ng-template></df-popover>
    </dialog>
  `,
  imports: [DfPopover, DfPopoverAnchor]
})
class PopoverDialogTestComponent {
  readonly popover = viewChild.required<DfPopover>('popover');
}

describe('DfPopover in an open dialog', () => {
  afterEach(() => {
    document.querySelectorAll('df-popover-window').forEach((element) => element.remove());
    vi.restoreAllMocks();
  });

  it('appends the body-container window to the closest open dialog', async () => {
    const fixture = TestBed.createComponent(PopoverDialogTestComponent);
    await fixture.whenStable();
    fixture.componentInstance.popover().open();
    await fixture.whenStable();

    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    expect(dialog.querySelector(':scope > df-popover-window')).not.toBeNull();

    fixture.destroy();
  });
});
