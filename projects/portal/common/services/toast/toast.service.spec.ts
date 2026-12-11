import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  let service: ToastService;

  beforeEach(() => {
    service = TestBed.inject(ToastService);
  });

  it('should start without toasts', () => {
    expect(service.toasts()).toEqual([]);
  });

  it('should add toasts with unique ids, in order', () => {
    service.addToast('First', 'success');
    service.addToast('Second', 'danger');

    const toasts = service.toasts();
    expect(toasts.map(({ text, type }) => ({ text, type }))).toEqual([
      { text: 'First', type: 'success' },
      { text: 'Second', type: 'danger' }
    ]);
    expect(toasts[0].id).not.toBe(toasts[1].id);
  });

  it('should remove only the toast with the given id', () => {
    service.addToast('First', 'info');
    service.addToast('Second', 'warning');
    const [first, second] = service.toasts();

    service.removeToast(first.id);

    expect(service.toasts()).toEqual([second]);
  });
});
