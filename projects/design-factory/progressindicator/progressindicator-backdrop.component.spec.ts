import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DfProgressIndicatorBackdropComponent } from './progressindicator-backdrop.component';
import { describe, expect, it, beforeEach } from 'vitest';

describe('Progress indicator backdrop component', () => {
  let component: DfProgressIndicatorBackdropComponent;
  let fixture: ComponentFixture<DfProgressIndicatorBackdropComponent>;
  let element: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(DfProgressIndicatorBackdropComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  it('should add the proper host classes', async () => {
    fixture.componentRef.setInput('backdropClass', 'testclass');
    await fixture.whenStable();
    const classList = element.classList;
    expect(classList).toContain('df-progressindicator-backdrop');
    expect(classList).toContain('testclass');
    expect(classList.length).toBe(9);
  });
});
