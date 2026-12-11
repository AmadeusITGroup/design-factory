import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { describe, expect, it } from 'vitest';
import { DfRadioButton, DfRadioButtonGroup } from './radiobutton';

@Component({
  standalone: true,
  imports: [DfFormField, DfRadioButton, DfRadioButtonGroup],
  template: `
    <df-form-field size="sm">
      <df-radio-button-group>
        <df-radio-button value="option1">Option 1</df-radio-button>
        <df-radio-button value="option2">Option 2</df-radio-button>
      </df-radio-button-group>
    </df-form-field>
  `
})
class SizeFromFormFieldTestHostComponent {}

@Component({
  standalone: true,
  imports: [DfFormField, DfRadioButton, DfRadioButtonGroup],
  template: `
    <df-form-field size="sm">
      <df-radio-button-group size="lg">
        <df-radio-button value="option1">Option 1</df-radio-button>
        <df-radio-button value="option2">Option 2</df-radio-button>
      </df-radio-button-group>
    </df-form-field>
  `
})
class SizeFromRadioButtonGroupTestHostComponent {}

@Component({
  imports: [DfLabel, DfRadioButton, DfRadioButtonGroup],
  template: `
    <df-label [for]="group">Payment method</df-label>
    <df-radio-button-group #group>
      <df-radio-button value="card">Card</df-radio-button>
    </df-radio-button-group>
  `
})
class StandaloneLabelTestHostComponent {}

describe('RadioButtonComponent', () => {
  it('inherits its size from df-form-field when not overridden', async () => {
    const fixture = TestBed.createComponent(SizeFromFormFieldTestHostComponent);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('df-radio-button').classList).toContain('df-btn-sm');
  });

  it('inherits its size from df-radio-button-group when overridden', async () => {
    const fixture = TestBed.createComponent(SizeFromRadioButtonGroupTestHostComponent);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('df-radio-button').classList).toContain('df-btn-lg');
  });

  it('associates a standalone label through a group template reference', async () => {
    const fixture = TestBed.createComponent(StandaloneLabelTestHostComponent);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const group = fixture.nativeElement.querySelector('df-radio-button-group') as HTMLElement;
    expect(label.htmlFor).toBe('');
    expect(group.getAttribute('aria-labelledby')).toBe(label.id);
  });
});
