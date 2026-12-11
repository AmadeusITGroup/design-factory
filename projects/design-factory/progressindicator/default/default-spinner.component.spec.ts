import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DfDefaultSpinnerComponent } from './default-spinner.component';
import { ComponentRef } from '@angular/core';
import { describe, expect, it, beforeEach } from 'vitest';

describe('Default spinner component', () => {
  let component: DfDefaultSpinnerComponent;
  let fixture: ComponentFixture<DfDefaultSpinnerComponent>;
  let element: HTMLElement;
  let componentRef: ComponentRef<DfDefaultSpinnerComponent>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(DfDefaultSpinnerComponent);
    await fixture.whenStable();
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  it('should add properly the classes for the content', async () => {
    componentRef.setInput('contentClass', 'testClasses');
    await fixture.whenStable();
    const rootElement = element.querySelector('div')!;
    expect(rootElement).toBeDefined();
    const classList = rootElement.classList;
    expect(classList.length).toBe(1);
    expect(classList).toContain('testClasses');
  });

  it('should use the specified aria-label', async () => {
    componentRef.setInput('ariaLabel', 'testAriaLabel');
    await fixture.whenStable();
    const rootElement = element.querySelector('.visually-hidden');
    expect(rootElement).toBeDefined();
    expect(rootElement!.textContent.trim()).toEqual('testAriaLabel');
  });

  it('should use default label if no aria label specified', async () => {
    componentRef.setInput('ariaLabel', '');
    await fixture.whenStable();
    const rootElement = element.querySelector('.visually-hidden');
    expect(rootElement).toBeDefined();
    expect(rootElement!.textContent).toEqual('Loading...');
  });

  it('should have an alert role if it is a global spinner', async () => {
    componentRef.setInput('isGlobalSpinner', true);
    await fixture.whenStable();
    const rootElement = element.querySelector('div')!;
    expect(rootElement.getAttribute('role')).toEqual('alert');
  });

  it('should have an status role if it is not a global spinner', async () => {
    componentRef.setInput('isGlobalSpinner', false);
    await fixture.whenStable();
    const rootElement = element.querySelector('div')!;
    expect(rootElement.getAttribute('role')).toEqual('status');
  });
});
