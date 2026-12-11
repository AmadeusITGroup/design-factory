import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DfDemoNotifications, DfDemoNotificationsService } from './notifications';

describe('DfDemoNotifications', () => {
  it('should render the notifications as closable df-toast elements', async () => {
    const fixture = TestBed.createComponent(DfDemoNotifications);
    await fixture.whenStable();

    const toasts = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.df-toast'));
    expect(toasts.length).toBe(2);
    expect(toasts[0].classList).toContain('df-toast-warning');
    expect(toasts[1].classList).toContain('df-toast-danger');
    for (const toast of toasts) {
      expect(toast.querySelector('.df-toast-close-button')?.getAttribute('aria-label')).toBe('Close this notification');
    }
  });

  it('should remove a notification once its toast is closed and show the empty state at the end', async () => {
    const service = TestBed.inject(DfDemoNotificationsService);
    const fixture = TestBed.createComponent(DfDemoNotifications);
    await fixture.whenStable();

    for (const toast of fixture.debugElement.queryAll((el) => el.name === 'df-toast')) {
      toast.triggerEventHandler('closed');
    }
    await fixture.whenStable();

    expect(service.count()).toBe(0);
    expect(fixture.nativeElement.querySelector('.df-toast')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('No notifications');
  });
});
