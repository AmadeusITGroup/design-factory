import { Component, computed, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfToast } from './toast';
import type { DfToastType } from './toast';
import { injectDfToastConfig, provideDfToastConfig } from './toast.config';

@Component({
  template: `
    <df-toast
      [animated]="false"
      [visible]="visible()"
      [closable]="closable()"
      [type]="type()"
      (visibleChange)="visible.set($event)"
      (shown)="onShown()"
      (closed)="onClosed()"
    >
      Changes saved
    </df-toast>
  `,
  imports: [DfToast]
})
class ToastTestComponent {
  readonly toast = viewChild.required(DfToast);
  readonly visible = signal(true);
  readonly closable = signal(false);
  readonly type = signal<DfToastType>('info');
  onShown = vi.fn();
  onClosed = vi.fn();
}

describe('DfToast', () => {
  it('identifies injectDfToastConfig outside an injection context', () => {
    expect(() => injectDfToastConfig()).toThrow(
      /NG0203: injectDfToastConfig\(\) can only be used within an injection context/
    );
  });

  it('identifies injectDfToastConfig inside a reactive context', () => {
    const config = computed(() => injectDfToastConfig());

    expect(() => config()).toThrow(/NG0602: injectDfToastConfig\(\) cannot be called from within a reactive context/);
  });

  describe('configuration', () => {
    it('applies provideDfToastConfig values to toast state', async () => {
      TestBed.configureTestingModule({
        providers: [
          provideDfToastConfig({
            animated: false,
            ariaCloseButtonLabel: 'Chiudi notifica'
          })
        ]
      });

      const fixture = TestBed.createComponent(DfToast);
      await fixture.whenStable();

      const toastState = (fixture.componentInstance as any).state;
      expect(toastState.animated()).toBe(false);
      expect(toastState.ariaCloseButtonLabel()).toBe('Chiudi notifica');
    });

    it('keeps the input defaults for autoHide and delay, which are not configurable', async () => {
      TestBed.configureTestingModule({
        providers: [provideDfToastConfig({ animated: false })]
      });

      const fixture = TestBed.createComponent(DfToast);
      await fixture.whenStable();

      const toastState = (fixture.componentInstance as any).state;
      expect(toastState.autoHide()).toBe(false);
      expect(toastState.delay()).toBe(5000);
    });

    it('updates semantic classes and live-region role when the type changes', async () => {
      const fixture = TestBed.createComponent(ToastTestComponent);
      await fixture.whenStable();

      const toast = fixture.nativeElement.querySelector('.df-toast') as HTMLElement;
      expect(toast.getAttribute('role')).toBe('status');
      expect(toast.getAttribute('aria-live')).toBe('polite');
      expect(toast.classList.contains('df-toast-info')).toBe(true);

      fixture.componentInstance.type.set('danger');
      await fixture.whenStable();

      expect(toast.getAttribute('role')).toBe('alert');
      expect(toast.getAttribute('aria-live')).toBe('assertive');
      expect(toast.classList.contains('df-toast-danger')).toBe(true);
    });

    it('renders the standard close button only when dismissal is enabled', async () => {
      const fixture = TestBed.createComponent(ToastTestComponent);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-toast-close-button')).toBeNull();

      fixture.componentInstance.closable.set(true);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-toast-close-button')).toBeTruthy();
    });
  });

  describe('lifecycle', () => {
    let fixture: ComponentFixture<ToastTestComponent>;

    beforeEach(async () => {
      fixture = TestBed.createComponent(ToastTestComponent);
      await fixture.whenStable();
    });

    it('emits closed and propagates visibility when close() is called', async () => {
      await fixture.componentInstance.toast().close(false);
      await fixture.whenStable();

      expect(fixture.componentInstance.onClosed).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.visible()).toBe(false);
      expect(fixture.nativeElement.querySelector('.df-toast')).toBeNull();
    });

    it('opens again through the public method', async () => {
      await fixture.componentInstance.toast().close(false);
      await fixture.componentInstance.toast().open(false);
      await fixture.whenStable();

      expect(fixture.componentInstance.visible()).toBe(true);
      expect(fixture.nativeElement.querySelector('.df-toast')).toBeTruthy();
    });

    it('labels the close button and closes the toast when it is clicked', async () => {
      fixture.componentInstance.closable.set(true);
      await fixture.whenStable();

      const closeButton = fixture.nativeElement.querySelector('.df-toast-close-button') as HTMLButtonElement;
      expect(closeButton.getAttribute('aria-label')).toBe('Close');
      expect(closeButton.getAttribute('type')).toBe('button');

      closeButton.click();
      await fixture.whenStable();

      expect(fixture.componentInstance.onClosed).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.visible()).toBe(false);
      expect(fixture.nativeElement.querySelector('.df-toast')).toBeNull();
    });
  });
});
