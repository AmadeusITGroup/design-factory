import { ApplicationRef, Component, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { ɵstar, ɵcircleInfo } from '@design-factory/angular/icon';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfModalService } from '../../modal/modal.service';
import { DfPageLoader } from './page-loader';
import { injectDfLoaderConfig, provideDfLoaderConfig } from './loader.config';

@Component({ template: '' })
class ModalContent {}

describe('DfPageLoader', () => {
  it('renders the first SafeHtml icon in the page overlay', () => {
    const icon = TestBed.inject(DomSanitizer).bypassSecurityTrustHtml(
      '<svg viewBox="0 0 48 48" fill="currentColor"><path data-custom d="M0 0h48v48z" /></svg>'
    );
    const service = TestBed.inject(DfPageLoader);
    const first = service.open({ icon });
    const second = service.open({ icon: ɵcircleInfo });
    const dialog = document.querySelector<HTMLDialogElement>('dialog[open]')!;
    expect(dialog.querySelector('[data-custom]')).not.toBeNull();
    dialog.style.setProperty('--df-color-loader-alt-background', 'rgb(197, 213, 249)');
    dialog.style.setProperty('--df-color-inert-neutral-main-foreground', 'rgb(0, 0, 0)');
    expect(getComputedStyle(dialog.querySelector('[data-custom]')!).fill).toBe('rgb(197, 213, 249)');
    expect(dialog.querySelector('[data-icon="circle-info"]')).toBeNull();
    first.close();
    expect(dialog.querySelector('[data-custom]')).not.toBeNull();
    second.close();
    expect(service.isOpen()).toBe(false);
  });

  it('allows an empty icon for the first opening without falling back to the configured icon', () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig({ icon: ɵstar })] });
    const icon = TestBed.inject(DomSanitizer).bypassSecurityTrustHtml('');
    const service = TestBed.inject(DfPageLoader);
    const first = service.open({ icon });
    expect(document.querySelector('dialog[open] svg')).toBeNull();
    first.close();
    const next = service.open();
    expect(document.querySelector('dialog[open] [data-icon="star"]')).not.toBeNull();
    next.close();
  });

  it('keeps the first icon until all refs close, then resolves the next opening', () => {
    TestBed.configureTestingModule({
      providers: [provideDfLoaderConfig({ ariaLabel: 'Chargement', icon: ɵcircleInfo })]
    });
    const service = TestBed.inject(DfPageLoader);
    const first = service.open({ icon: ɵstar });
    const second = service.open({ icon: ɵcircleInfo });
    const dialog = document.querySelector('dialog.df-page-loader')!;
    expect(dialog.querySelector('[data-icon="star"]')).not.toBeNull();
    expect(dialog.querySelector('[data-icon="circle-info"]')).toBeNull();
    first.close();
    expect(dialog.querySelector('[data-icon="star"]')).not.toBeNull();
    second.close();
    const next = service.open();
    expect(document.querySelector('dialog[open] [data-icon="circle-info"]')).not.toBeNull();
    expect(document.querySelector('dialog[open]')?.getAttribute('aria-label')).toBe('Chargement');
    next.close();
  });

  it('keeps the first configured label and icon until closing, then reads current defaults', async () => {
    TestBed.configureTestingModule({
      providers: [provideDfLoaderConfig({ ariaLabel: 'Chargement', icon: ɵstar })]
    });
    const config = TestBed.runInInjectionContext(injectDfLoaderConfig);
    const service = TestBed.inject(DfPageLoader);
    const first = service.open();
    config.set({ ariaLabel: 'Fetching', icon: ɵcircleInfo });
    const second = service.open({ ariaLabel: 'Later operation', icon: ɵcircleInfo });
    await TestBed.inject(ApplicationRef).whenStable();
    const dialog = document.querySelector('dialog[open]')!;
    expect(dialog.getAttribute('aria-label')).toBe('Chargement');
    expect(dialog.querySelector('[data-icon="star"]')).not.toBeNull();
    expect(dialog.querySelector('[data-icon="circle-info"]')).toBeNull();
    first.close();
    second.close();
    const next = service.open();
    expect(document.querySelector('dialog[open]')?.getAttribute('aria-label')).toBe('Fetching');
    expect(document.querySelector('dialog[open] [data-icon="circle-info"]')).not.toBeNull();
    next.close();
    config.set({});
    const restored = service.open();
    expect(document.querySelector('dialog[open]')?.getAttribute('aria-label')).toBe('Chargement');
    expect(document.querySelector('dialog[open] [data-icon="star"]')).not.toBeNull();
    restored.close();
  });

  it('preserves an explicitly empty accessible label over configured text', () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig({ ariaLabel: 'Chargement' })] });
    const service = TestBed.inject(DfPageLoader);
    const ref = service.open({ ariaLabel: '' });
    const dialog = document.querySelector('dialog[open]')!;
    expect(dialog.getAttribute('aria-label')).toBe('');
    ref.close();
  });

  it('does not replace the first defaults with later configuration or usage overrides', async () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig()] });
    const config = TestBed.runInInjectionContext(injectDfLoaderConfig);
    const service = TestBed.inject(DfPageLoader);
    const first = service.open();
    config.set({ ariaLabel: 'Chargement', icon: ɵcircleInfo });
    const second = service.open({ ariaLabel: 'Later operation', icon: ɵstar });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(document.querySelector('dialog[open] .df-loader-icon-background')).not.toBeNull();
    expect(document.querySelector('dialog[open] [data-icon="star"]')).toBeNull();
    expect(document.querySelector('dialog[open] [data-icon="circle-info"]')).toBeNull();
    expect(document.querySelector('dialog[open]')?.getAttribute('aria-label')).toBe('Loading...');
    first.close();
    second.close();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  it('shares a modal dialog, prevents cancel, locks scrolling and closes idempotently', () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig({ ariaLabel: 'Chargement' })] });
    const service = TestBed.inject(DfPageLoader);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'scroll';
    expect(service.isOpen()).toBe(false);
    const first = service.open({ ariaLabel: 'Loading booking' });
    const second = service.open({ ariaLabel: 'Other operation' });
    const dialog = document.querySelector('dialog.df-page-loader') as HTMLDialogElement;
    expect(service.isOpen()).toBe(true);
    expect(dialog.matches(':modal')).toBe(true);
    expect(document.querySelectorAll('dialog.df-page-loader')).toHaveLength(1);
    expect(dialog.getAttribute('aria-label')).toBe('Loading booking');
    expect(dialog.querySelector('df-loader')?.getAttribute('aria-hidden')).toBe('true');
    expect(document.body.style.overflow).toBe('hidden');
    const cancel = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancel);
    expect(cancel.defaultPrevented).toBe(true);
    first.close();
    first.close();
    expect(service.isOpen()).toBe(true);
    expect(dialog.open).toBe(true);
    second.close();
    expect(service.isOpen()).toBe(false);
    expect(dialog.open).toBe(false);
    expect(document.body.style.overflow).toBe('scroll');
    second.close();
    document.body.style.overflow = previousOverflow;
  });

  it('marks the body busy until the last ref closes', () => {
    const service = TestBed.inject(DfPageLoader);
    expect(document.body.hasAttribute('aria-busy')).toBe(false);
    const first = service.open();
    const second = service.open();
    expect(document.body.getAttribute('aria-busy')).toBe('true');
    first.close();
    expect(document.body.getAttribute('aria-busy')).toBe('true');
    second.close();
    expect(document.body.hasAttribute('aria-busy')).toBe(false);
  });

  it('shields the underlying DF modal from Escape until the loader closes', async () => {
    const modalRef = TestBed.inject(DfModalService).open(ModalContent, { animated: false });
    await TestBed.inject(ApplicationRef).whenStable();
    const modal = document.querySelector<HTMLDialogElement>('dialog.df-modal[open]')!;
    const service = TestBed.inject(DfPageLoader);
    const loaderRef = service.open();
    const loader = document.querySelector<HTMLDialogElement>('dialog.df-page-loader[open]')!;
    const pressEscape = (target: EventTarget) =>
      target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));

    pressEscape(loader);
    pressEscape(document.body);
    expect(modal.open).toBe(true);
    expect(loader.open).toBe(true);

    loaderRef.close();
    pressEscape(modal);
    await expect(modalRef.outcome).resolves.toEqual({ status: 'dismissed', reason: 'escape' });
    await modalRef.hidden;
    expect(modal.open).toBe(false);
  });

  it.each(['modal', 'loader'])('keeps scrolling locked when the %s closes first', async (first) => {
    const originalOverflow = document.body.style.overflow;
    const modalRef = TestBed.inject(DfModalService).open(ModalContent, { animated: false });
    await TestBed.inject(ApplicationRef).whenStable();
    const loaderRef = TestBed.inject(DfPageLoader).open();
    expect(document.body.style.overflow).toBe('hidden');

    const closeModal = () => {
      modalRef.close();
      return modalRef.hidden;
    };
    const closeLoader = () => loaderRef.close();
    const [closeFirst, closeLast] = first === 'modal' ? [closeModal, closeLoader] : [closeLoader, closeModal];
    await closeFirst();
    expect(document.body.style.overflow).toBe('hidden');
    await closeLast();
    expect(document.body.style.overflow).toBe(originalOverflow);
  });

  it.each(['', 'scroll', 'hidden'])(
    'restores overflow %j on injector destruction and permits reopening',
    (overflow) => {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = overflow;
      const service = TestBed.inject(DfPageLoader);
      const ref = service.open();
      expect(document.querySelector('dialog.df-page-loader')?.getAttribute('aria-label')).toBe('Loading...');
      ref.close();
      const next = service.open({ ariaLabel: 'Again' });
      expect(service.isOpen()).toBe(true);
      TestBed.resetTestingModule();
      expect(service.isOpen()).toBe(false);
      expect(document.querySelector('dialog.df-page-loader[open]')).toBeNull();
      expect(document.body.style.overflow).toBe(overflow);
      expect(document.body.hasAttribute('aria-busy')).toBe(false);
      next.close();
      document.body.style.overflow = previousOverflow;
    }
  );

  it('cleans up a failed opening and permits retry', () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig({ ariaLabel: 'Chargement' })] });
    const service = TestBed.inject(DfPageLoader);
    const originalOverflow = document.body.style.overflow;
    const show = vi.spyOn(HTMLDialogElement.prototype, 'showModal').mockImplementationOnce(() => {
      throw new Error('Cannot open');
    });
    expect(() => service.open()).toThrow('Cannot open');
    expect(service.isOpen()).toBe(false);
    expect(document.querySelector('df-page-loader-overlay')).toBeNull();
    expect(document.body.hasAttribute('aria-busy')).toBe(false);
    expect(document.body.style.overflow).toBe(originalOverflow);
    show.mockRestore();
    const ref = service.open();
    expect(service.isOpen()).toBe(true);
    expect(document.querySelector('dialog[open]')?.getAttribute('aria-label')).toBe('Chargement');
    ref.close();
  });

  it('does not create DOM on the server', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    const service = TestBed.inject(DfPageLoader);
    const ref = service.open();
    const second = service.open();
    expect(service.isOpen()).toBe(true);
    expect(document.querySelector('dialog.df-page-loader[open]')).toBeNull();
    expect(document.body.hasAttribute('aria-busy')).toBe(false);
    ref.close();
    ref.close();
    expect(service.isOpen()).toBe(true);
    second.close();
    expect(service.isOpen()).toBe(false);
  });
});
