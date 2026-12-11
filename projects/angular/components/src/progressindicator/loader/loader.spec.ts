import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { ɵamadeusLogo, ɵstar, ɵcircleInfo } from '@design-factory/angular/icon';
import { describe, expect, it } from 'vitest';
import { DfLoader } from './loader';
import { injectDfLoaderConfig, provideDfLoaderConfig } from './loader.config';

@Component({
  imports: [DfLoader],
  template: `<df-loader aria-label="Fallback">{{ label() }}</df-loader>`
})
class LoaderTest {
  readonly label = signal('Uploading');
}

describe('DfLoader', () => {
  it('renders a decorative SafeHtml SVG and updates the icon input', async () => {
    const sanitizer = TestBed.inject(DomSanitizer);
    const fixture = TestBed.createComponent(DfLoader);
    fixture.componentRef.setInput(
      'icon',
      sanitizer.bypassSecurityTrustHtml(
        '<svg viewBox="0 0 48 48" fill="currentColor"><path data-custom d="M0 0h48v48z" /></svg>'
      )
    );
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.df-loader-icon')?.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 48 48');
    expect(host.querySelector('[data-custom]')).not.toBeNull();
    expect(host.querySelector('.df-loader-icon-foreground')).toBeNull();
    fixture.componentRef.setInput('icon', ɵcircleInfo);
    await fixture.whenStable();
    expect(host.querySelector('[data-custom]')).toBeNull();
    expect(host.querySelector('[data-icon="circle-info"]')).not.toBeNull();
  });

  it.each(['', '<span>Not an SVG</span>'])(
    'renders no SVG for invalid icon content %j and allows restoring the default',
    async (content) => {
      const sanitizer = TestBed.inject(DomSanitizer);
      const fixture = TestBed.createComponent(DfLoader);
      fixture.componentRef.setInput('icon', sanitizer.bypassSecurityTrustHtml(content));
      await fixture.whenStable();
      const host = fixture.nativeElement as HTMLElement;
      expect(host.querySelector('svg')).toBeNull();
      fixture.componentRef.setInput('icon', undefined);
      await fixture.whenStable();
      expect(host.querySelector('.df-loader-icon-background')).not.toBeNull();
    }
  );

  it('preserves public styling classes on a custom SVG without logo-specific markup', async () => {
    const fixture = TestBed.createComponent(DfLoader);
    fixture.componentRef.setInput(
      'icon',
      TestBed.inject(DomSanitizer).bypassSecurityTrustHtml(
        '<svg viewBox="0 0 48 48"><rect class="df-loader-icon-background" width="48" height="48" /><polygon class="df-loader-icon-foreground" points="24,4 44,44 4,44" /></svg>'
      )
    );
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('rect.df-loader-icon-background')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('polygon.df-loader-icon-foreground')).not.toBeNull();
  });

  it('preserves the shared Amadeus icon styling classes when explicitly configured', async () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig(() => ({ icon: ɵamadeusLogo }))] });
    const fixture = TestBed.createComponent(DfLoader);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-loader-icon-background')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.df-loader-icon-foreground')).not.toBeNull();
  });

  it('uses an icon input and restores the logo when cleared', async () => {
    const fixture = TestBed.createComponent(DfLoader);
    fixture.componentRef.setInput('icon', ɵstar);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[data-icon="star"]')).not.toBeNull();
    expect(host.querySelector('.df-loader-icon-background')).toBeNull();
    expect(host.getAttribute('aria-label')).toBe('Loading...');
    fixture.componentRef.setInput('icon', undefined);
    await fixture.whenStable();
    expect(host.querySelector('.df-loader-icon-background')).not.toBeNull();
    expect(host.querySelector('[data-icon="star"]')).toBeNull();
  });

  it('uses the provided icon unless the input overrides it', async () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig({ icon: ɵstar })] });
    const fixture = TestBed.createComponent(DfLoader);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[data-icon="star"]')).not.toBeNull();
    fixture.componentRef.setInput('icon', ɵcircleInfo);
    await fixture.whenStable();
    expect(host.querySelector('[data-icon="circle-info"]')).not.toBeNull();
    expect(host.querySelector('[data-icon="star"]')).toBeNull();
    fixture.componentRef.setInput('icon', undefined);
    await fixture.whenStable();
    expect(host.querySelector('[data-icon="star"]')).not.toBeNull();
  });

  it('defaults to an indeterminate, non-focusable, localized indicator', async () => {
    const fixture = TestBed.createComponent(DfLoader);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.getAttribute('role')).toBe('progressbar');
    expect(host.getAttribute('aria-label')).toBe('Loading...');
    expect(host.hasAttribute('aria-valuenow')).toBe(false);
    expect(host.hasAttribute('tabindex')).toBe(false);
    fixture.componentRef.setInput('aria-label', 'Fetching');
    await fixture.whenStable();
    expect(host.getAttribute('aria-label')).toBe('Fetching');
    fixture.componentRef.setInput('aria-label', undefined);
    await fixture.whenStable();
    expect(host.getAttribute('aria-label')).toBe('Loading...');
  });

  it('applies configured labels and lets usage inputs override and restore them', async () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig({ ariaLabel: 'Chargement' })] });
    const fixture = TestBed.createComponent(DfLoader);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.getAttribute('aria-label')).toBe('Chargement');
    for (const value of ['Fetching', '', undefined]) {
      fixture.componentRef.setInput('aria-label', value);
      await fixture.whenStable();
      expect(fixture.componentInstance.ariaLabel()).toBe(value);
      expect(host.getAttribute('aria-label')).toBe(value ?? 'Chargement');
    }
  });

  it('reacts to configuration updates and restores built-in defaults when cleared', async () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig()] });
    const config = TestBed.runInInjectionContext(injectDfLoaderConfig);
    const fixture = TestBed.createComponent(DfLoader);
    await fixture.whenStable();
    config.set({ ariaLabel: 'Chargement', icon: ɵstar });
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.getAttribute('aria-label')).toBe('Chargement');
    expect(host.querySelector('[data-icon="star"]')).not.toBeNull();
    config.set({ ariaLabel: '' });
    await fixture.whenStable();
    expect(host.getAttribute('aria-label')).toBe('');
    expect(host.querySelector('.df-loader-icon-background')).not.toBeNull();
    config.set({});
    await fixture.whenStable();
    expect(host.getAttribute('aria-label')).toBe('Loading...');
  });

  it('keeps the projected reference when the label is emptied', async () => {
    TestBed.configureTestingModule({ providers: [provideDfLoaderConfig({ ariaLabel: 'Configured' })] });
    const fixture = TestBed.createComponent(LoaderTest);
    await fixture.whenStable();
    const host = fixture.nativeElement.querySelector('df-loader') as HTMLElement;
    const id = host.getAttribute('aria-labelledby')!;
    expect(document.getElementById(id)?.textContent).toBe('Uploading');
    fixture.componentInstance.label.set('');
    await fixture.whenStable();
    expect(host.getAttribute('aria-labelledby')).toBe(id);
    expect(document.getElementById(id)?.textContent).toBe('');
    expect(host.getAttribute('aria-label')).toBe('Fallback');
  });

  it('allows external references, suppression and restoration', async () => {
    const fixture = TestBed.createComponent(DfLoader);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const generated = host.getAttribute('aria-labelledby');
    for (const value of ['external', '', undefined]) {
      fixture.componentRef.setInput('aria-labelledby', value);
      await fixture.whenStable();
      expect(fixture.componentInstance.ariaLabelledby()).toBe(value);
      expect(host.getAttribute('aria-labelledby')).toBe(value ?? generated);
    }
  });
});
