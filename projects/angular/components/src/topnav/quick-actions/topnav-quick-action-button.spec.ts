import { Component, signal, viewChild, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfPopover } from '@design-factory/angular/popover';
import { DfTopNav } from '../topnav';
import { DfTopNavQuickActionButton, DfTopNavQuickActionButtonContent } from './topnav-quick-action-button';

@Component({
  selector: 'app-topnav-quick-action-button-host',
  imports: [DfTopNavQuickActionButton, DfTopNavQuickActionButtonContent],
  template: `
    <df-topnav-quick-action-button label="Support" [disabled]="disabled()" (act)="actions = actions + 1">
      @if (withContent()) {
        <ng-template dfTopNavQuickActionButtonContent><button>Contact support</button></ng-template>
      }
    </df-topnav-quick-action-button>
  `
})
class HostComponent {
  readonly action = viewChild.required(DfTopNavQuickActionButton);
  readonly disabled = signal(false);
  readonly withContent = signal(true);
  actions = 0;
}

describe('DfTopNavQuickActionButton popover', () => {
  let fixture: ComponentFixture<HostComponent>;
  let popover: DfPopover;
  let isLg: WritableSignal<boolean>;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: DfTopNav, useValue: { mainNavAppliedStyle: signal('basic') } }]
    });
    fixture = TestBed.createComponent(HostComponent);
    isLg = signal(true);
    vi.spyOn(fixture.componentInstance.action() as any, 'isLg').mockImplementation(isLg);
    await fixture.whenStable();
    popover = fixture.componentInstance.action()['popover']();
    button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
  });

  it('connects projected content, placement and body container and emits actions', async () => {
    expect(popover.placement()).toBe('bottom-end');
    expect(popover.container()).toBe('body');
    button.click();
    await fixture.whenStable();
    expect(popover.isOpen()).toBe(true);
    expect(document.body.querySelector('[role="dialog"]')?.textContent).toContain('Contact support');
    expect(fixture.componentInstance.actions).toBe(1);
    await popover.close(false);
  });

  it('emits an action without opening an empty popover', async () => {
    fixture.componentInstance.withContent.set(false);
    await fixture.whenStable();
    button.click();
    await fixture.whenStable();
    expect(popover.isOpen()).toBe(false);
    expect(fixture.componentInstance.actions).toBe(1);
  });

  it('does not open or emit when disabled', async () => {
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    button.click();
    expect(popover.isOpen()).toBe(false);
    expect(fixture.componentInstance.actions).toBe(0);
  });

  it('closes and removes the popover from body when content is removed', async () => {
    await popover.open(false);
    await fixture.whenStable();
    expect(popover.isOpen()).toBe(true);
    expect(document.body.querySelector('[role="dialog"]')).not.toBeNull();
    fixture.componentInstance.withContent.set(false);
    await fixture.whenStable();
    expect(popover.isOpen()).toBe(false);
    expect(document.body.querySelector('[role="dialog"]')).toBeNull();
  });

  it('closes without animation below lg', async () => {
    await popover.open(false);
    const close = vi.spyOn(popover, 'close');
    isLg.set(false);
    await fixture.whenStable();
    expect(close).toHaveBeenCalledWith(false);
    expect(popover.isOpen()).toBe(false);
  });
});
