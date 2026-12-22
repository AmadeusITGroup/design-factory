import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DfLoaderOverlay, type DfLoaderOverlayBackdrop } from './loader-overlay';

@Component({
  imports: [DfLoaderOverlay],
  template: `
    <section [dfLoaderOverlay]="active()" [dfLoaderOverlayBackdrop]="backdrop()" dfLoaderOverlayLabel="Loading users">
      <button type="button">Next</button>
    </section>
  `
})
class LoaderOverlayTest {
  readonly active = signal(false);
  readonly backdrop = signal<DfLoaderOverlayBackdrop>('alt');
}

describe('DfLoaderOverlay', () => {
  it('covers the host content with a labelled loader and makes the content inert while active', async () => {
    const fixture = TestBed.createComponent(LoaderOverlayTest);
    await fixture.whenStable();
    const host = fixture.nativeElement.querySelector('section') as HTMLElement;
    const content = host.querySelector('.df-loader-overlay-content') as HTMLElement;
    expect(host.classList).toContain('df-loader-overlay');
    expect(content.querySelector('button')).not.toBeNull();
    expect(content.inert).toBe(false);
    expect(host.querySelector('.df-loader-overlay-backdrop')).toBeNull();

    fixture.componentInstance.active.set(true);
    await fixture.whenStable();
    const loader = host.querySelector('.df-loader-overlay-backdrop df-loader') as HTMLElement;
    expect(content.inert).toBe(true);
    expect(loader.getAttribute('role')).toBe('progressbar');
    expect(loader.textContent?.trim()).toBe('Loading users');
    expect(loader.closest('[inert]')).toBeNull();

    fixture.componentInstance.active.set(false);
    await fixture.whenStable();
    expect(content.inert).toBe(false);
    expect(host.querySelector('.df-loader-overlay-backdrop')).toBeNull();
  });

  it('switches to the main backdrop', async () => {
    const fixture = TestBed.createComponent(LoaderOverlayTest);
    fixture.componentInstance.active.set(true);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const backdrop = host.querySelector('.df-loader-overlay-backdrop') as HTMLElement;
    expect(backdrop.classList).not.toContain('df-loader-overlay-backdrop-main');

    fixture.componentInstance.backdrop.set('main');
    await fixture.whenStable();
    expect(backdrop.classList).toContain('df-loader-overlay-backdrop-main');
  });
});
