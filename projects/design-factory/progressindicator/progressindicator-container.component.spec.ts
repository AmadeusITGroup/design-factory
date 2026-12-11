import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DfProgressIndicatorContainerComponent } from './progressindicator-container.component';
import { DfProgressIndicatorContentPosition } from './progressindicator-config';
import { ComponentRef } from '@angular/core';
import { describe, expect, it, beforeEach } from 'vitest';

describe('Progress indicator container component', () => {
  let component: DfProgressIndicatorContainerComponent;
  let fixture: ComponentFixture<DfProgressIndicatorContainerComponent>;
  let element: HTMLElement;
  let componentRef: ComponentRef<DfProgressIndicatorContainerComponent>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(DfProgressIndicatorContainerComponent);
    await fixture.whenStable();
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  it('should specify proper position class when the position is top', async () => {
    componentRef.setInput('position', DfProgressIndicatorContentPosition.TOP);
    await fixture.whenStable();
    expect(component.positionClass()).toBe('align-items-start justify-content-center');
  });

  it('should specify proper position class when the position is bottom', async () => {
    componentRef.setInput('position', DfProgressIndicatorContentPosition.BOTTOM);
    await fixture.whenStable();
    expect(component.positionClass()).toBe('align-items-end justify-content-center');
  });

  it('should specify proper position class when the position is centered', async () => {
    componentRef.setInput('position', DfProgressIndicatorContentPosition.CENTERED);
    await fixture.whenStable();
    expect(component.positionClass()).toBe('align-items-center justify-content-center');
  });

  it('should add the proper host classes', async () => {
    componentRef.setInput('position', DfProgressIndicatorContentPosition.BOTTOM);
    componentRef.setInput('containerClass', 'containerClass');
    await fixture.whenStable();
    const classList = element.classList;
    expect(classList).toContain('df-progressindicator-container');
    expect(classList).toContain('containerClass');
    expect(classList).toContain('align-items-end');
    expect(classList).toContain('justify-content-center');
    expect(classList.length).toBe(10);
  });
});
