import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { DfTopNavBrand, DfTopNavBrandLinkContent } from './topnav-brand';

describe('DfTopNavBrand', () => {
  let fixture: ComponentFixture<DfTopNavBrand>;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(DfTopNavBrand);
  });

  test('should create', async () => {
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });

  test('should have default href "/"', async () => {
    await fixture.whenStable();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a.df-topnav-brand-link');
    expect(link.getAttribute('href')).toBe('/');
  });

  test('should use custom href', async () => {
    fixture.componentRef.setInput('href', '/custom-path');
    await fixture.whenStable();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a.df-topnav-brand-link');
    expect(link.getAttribute('href')).toBe('/custom-path');
  });

  test('should display product name', async () => {
    fixture.componentRef.setInput('product', 'My Product');
    await fixture.whenStable();
    const productSpan: HTMLSpanElement = fixture.nativeElement.querySelector(
      'a.df-topnav-brand-link span:not([class])'
    );
    expect(productSpan).toBeTruthy();
    expect(productSpan.textContent?.trim()).toBe('My Product');
  });

  test('should not display product span when product is not set', async () => {
    await fixture.whenStable();
    const productSpan = fixture.nativeElement.querySelector('a.df-topnav-brand-link span:not([class])');
    expect(productSpan).toBeNull();
  });

  test('should not display module when module is not set', async () => {
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-module')).toBeNull();
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-module-separator')).toBeNull();
  });

  test('should display module with separator when module is set', async () => {
    fixture.componentRef.setInput('module', 'My Module');
    await fixture.whenStable();
    const moduleEl: HTMLSpanElement = fixture.nativeElement.querySelector('.df-topnav-brand-module');
    expect(moduleEl).toBeTruthy();
    expect(moduleEl.textContent?.trim()).toBe('My Module');
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-module-separator')).toBeTruthy();
  });

  test('should keep mobile logo and desktop text in the DOM when amaudeusLogoVector is false', async () => {
    await fixture.whenStable();
    const amadeusText = fixture.nativeElement.querySelector('.df-topnav-brand-company-amadeus-text');
    expect(amadeusText).toBeTruthy();
    expect(amadeusText.textContent?.trim()).toBe('Amadeus');
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-company-amadeus-logo-mobile')).toBeTruthy();
  });

  test('should show Amadeus desktop SVG logo when amaudeusLogoVector is true', async () => {
    fixture.componentRef.setInput('amaudeusLogoVector', true);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-company-amadeus-logo-mobile')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-company-amaudeus-logo-desktop')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-company-amadeus-text')).toBeNull();
  });
});

describe('DfTopNavBrand with custom brand link content', () => {
  @Component({
    template: `
      <df-topnav-brand>
        <ng-template dfTopNavBrandLinkContent>
          <span class="custom-link-content">Custom Link Content</span>
        </ng-template>
      </df-topnav-brand>
    `,
    imports: [DfTopNavBrand, DfTopNavBrandLinkContent]
  })
  class MockComponent {}

  let fixture: ComponentFixture<MockComponent>;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(MockComponent);
  });

  test('should render custom brand link content', async () => {
    await fixture.whenStable();
    const customContent: HTMLSpanElement = fixture.nativeElement.querySelector('.custom-link-content');
    expect(customContent).toBeTruthy();
    expect(customContent.textContent?.trim()).toBe('Custom Link Content');
  });

  test('should not render default Amadeus content when custom content is provided', async () => {
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-company-amadeus-text')).toBeNull();
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-company-amadeus-logo-mobile')).toBeNull();
    expect(fixture.nativeElement.querySelector('.df-topnav-brand-company-amaudeus-logo-desktop')).toBeNull();
  });
});
