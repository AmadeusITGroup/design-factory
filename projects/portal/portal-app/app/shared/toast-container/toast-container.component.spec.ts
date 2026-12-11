import { TestBed } from '@angular/core/testing';
import { ToastService } from '@design-factory/df-portal-common/services/toast';
import { beforeEach, describe, expect, it } from 'vitest';
import { ToastContainerComponent } from './toast-container.component';

describe('ToastContainerComponent', () => {
  let toastService: ToastService;

  beforeEach(() => {
    toastService = TestBed.inject(ToastService);
  });

  it('should overlay the page without intercepting clicks outside the toasts', async () => {
    toastService.addToast('Code copied to clipboard', 'success');

    const fixture = TestBed.createComponent(ToastContainerComponent);
    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const toast = root.querySelector<HTMLElement>('.df-toast')!;
    const stack = getComputedStyle(root.firstElementChild!);
    expect(stack.position).toBe('fixed');
    expect(Number(stack.zIndex)).toBeGreaterThan(0);
    expect(stack.pointerEvents).toBe('none');
    expect(getComputedStyle(toast).pointerEvents).toBe('auto');
  });

  it('should render one df-toast per ToastService entry with the matching type', async () => {
    toastService.addToast('Code copied to clipboard', 'success');
    toastService.addToast('Something failed', 'danger');

    const fixture = TestBed.createComponent(ToastContainerComponent);
    await fixture.whenStable();

    const toasts = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.df-toast'));
    expect(toasts.map((toast) => toast.textContent?.trim())).toEqual(['Code copied to clipboard', 'Something failed']);
    expect(toasts[0].classList).toContain('df-toast-success');
    expect(toasts[1].classList).toContain('df-toast-danger');
  });

  it('should remove the entry from ToastService once the toast is closed', async () => {
    toastService.addToast('Code copied to clipboard', 'success');

    const fixture = TestBed.createComponent(ToastContainerComponent);
    await fixture.whenStable();

    // Simulate the end of the auto-hide / closing transition.
    fixture.debugElement.query((el) => el.name === 'df-toast').triggerEventHandler('closed');
    await fixture.whenStable();

    expect(toastService.toasts()).toEqual([]);
    expect(fixture.nativeElement.querySelector('.df-toast')).toBeNull();
  });
});
