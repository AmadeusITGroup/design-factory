import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, FormRoot, form, required } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';
import { DfFormField } from './form-field';
import { DfFormFieldControl } from './form-field-control';
import { DfLabel } from './label';
import { DfInput } from '@design-factory/angular/input';
import { DfTooltip } from '@design-factory/angular/tooltip';

describe('DfLabel', () => {
  describe('inputs', () => {
    it('applies a custom id to the native label', async () => {
      const fixture = TestBed.createComponent(DfLabel);
      fixture.componentRef.setInput('id', 'custom-label-id');
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      expect(label.id).toBe('custom-label-id');
    });

    it('supports an explicit required state', async () => {
      const fixture = TestBed.createComponent(DfLabel);

      fixture.componentRef.setInput('required', true);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('.df-label-mandatory-indicator')).not.toBeNull();

      fixture.componentRef.setInput('required', false);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('.df-label-mandatory-indicator')).toBeNull();
    });

    it('applies size classes to the label', async () => {
      const fixture = TestBed.createComponent(DfLabel);
      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;

      await fixture.whenStable();
      expect(label.classList.contains('df-label-sm')).toBe(false);
      expect(label.classList.contains('df-label-lg')).toBe(false);

      fixture.componentRef.setInput('size', 'sm');
      await fixture.whenStable();
      expect(label.classList.contains('df-label-sm')).toBe(true);
      expect(label.classList.contains('df-label-lg')).toBe(false);

      fixture.componentRef.setInput('size', 'lg');
      await fixture.whenStable();
      expect(label.classList.contains('df-label-sm')).toBe(false);
      expect(label.classList.contains('df-label-lg')).toBe(true);
    });

    it('renders an accessible info tooltip using the label size', async () => {
      const fixture = TestBed.createComponent(DfLabel);
      fixture.componentRef.setInput('infoTooltip', 'Helpful context');
      fixture.componentRef.setInput('infoAriaLabel', 'More information');
      fixture.componentRef.setInput('size', 'sm');
      await fixture.whenStable();

      const tooltipIcon = fixture.nativeElement.querySelector('.df-label-info-tooltip-icon') as HTMLSpanElement;
      const tooltip = fixture.debugElement.query(By.directive(DfTooltip)).injector.get(DfTooltip);
      expect(tooltipIcon.getAttribute('role')).toBe('button');
      expect(tooltipIcon.tabIndex).toBe(0);
      expect(tooltipIcon.getAttribute('aria-label')).toBe('More information');
      expect(tooltipIcon.classList.contains('df-label-info-tooltip-icon-sm')).toBe(true);
      expect(tooltip.content()).toBe('Helpful context');
      expect(tooltip.size()).toBe('sm');
    });

    it('does not render an info tooltip without content', async () => {
      const fixture = TestBed.createComponent(DfLabel);
      fixture.componentRef.setInput('infoAriaLabel', 'More information');
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-label-info-tooltip-icon')).toBeNull();
      expect(fixture.debugElement.query(By.directive(DfTooltip))).toBeNull();
    });
  });

  describe('when used in a form field', () => {
    @Component({
      selector: 'app-label-in-required-field',
      template: `
        <df-form-field>
          <df-label>Required field</df-label>
          <input dfInput [formControl]="control" />
        </df-form-field>
      `,
      imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
    })
    class LabelInRequiredFieldComponent {
      control = new FormControl('', Validators.required);
    }

    @Component({
      selector: 'app-label-in-optional-field',
      template: `
        <df-form-field>
          <df-label>Optional field</df-label>
          <input dfInput [formControl]="control" />
        </df-form-field>
      `,
      imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
    })
    class LabelInOptionalFieldComponent {
      control = new FormControl('');
    }

    @Component({
      selector: 'app-label-size-in-field',
      template: `
        <df-form-field [size]="formFieldSize()">
          <df-label [size]="labelSize()">Label</df-label>
          <input dfInput [formControl]="control" [dfSize]="controlSize()" />
        </df-form-field>
      `,
      imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
    })
    class LabelSizeInFieldComponent {
      readonly control = new FormControl('');
      readonly formFieldSize = signal<'sm' | 'md' | 'lg'>('sm');
      readonly controlSize = signal<'sm' | 'md' | 'lg' | undefined>(undefined);
      readonly labelSize = signal<'sm' | 'md' | 'lg' | undefined>(undefined);
    }

    it('shows mandatory indicator when form field control is required', async () => {
      const fixture = TestBed.createComponent(LabelInRequiredFieldComponent);
      await fixture.whenStable();

      const indicator = fixture.nativeElement.querySelector('.df-label-mandatory-indicator');
      expect(indicator).not.toBeNull();
      expect(indicator!.textContent).toBe('*');
      expect(indicator!.getAttribute('aria-hidden')).toBe('true');
    });

    it('does not show mandatory indicator when form field control is optional', async () => {
      const fixture = TestBed.createComponent(LabelInOptionalFieldComponent);
      await fixture.whenStable();

      const indicator = fixture.nativeElement.querySelector('.df-label-mandatory-indicator');
      expect(indicator).toBeNull();
    });

    it('inherits size from the control and supports a label override', async () => {
      const fixture = TestBed.createComponent(LabelSizeInFieldComponent);
      const component = fixture.componentInstance;
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      expect(label.classList.contains('df-label-sm')).toBe(true);

      component.controlSize.set('lg');
      await fixture.whenStable();
      expect(label.classList.contains('df-label-sm')).toBe(false);
      expect(label.classList.contains('df-label-lg')).toBe(true);

      component.labelSize.set('sm');
      await fixture.whenStable();
      expect(label.classList.contains('df-label-sm')).toBe(true);
      expect(label.classList.contains('df-label-lg')).toBe(false);
    });
  });

  describe('when used in a form field with Signal Forms', () => {
    @Component({
      selector: 'app-label-in-signal-forms-required-field',
      template: `
        <form [formRoot]="form">
          <df-form-field>
            <df-label>Required field</df-label>
            <input dfInput [formField]="form.value" />
          </df-form-field>
        </form>
      `,
      imports: [DfFormField, DfLabel, DfInput, FormRoot, FormField]
    })
    class LabelInSignalFormsRequiredFieldComponent {
      private readonly model = signal({ value: '' });
      readonly form = form(this.model, (schemaPath) => {
        required(schemaPath.value);
      });
    }

    @Component({
      selector: 'app-label-in-signal-forms-optional-field',
      template: `
        <form [formRoot]="form">
          <df-form-field>
            <df-label>Optional field</df-label>
            <input dfInput [formField]="form.value" />
          </df-form-field>
        </form>
      `,
      imports: [DfFormField, DfLabel, DfInput, FormRoot, FormField]
    })
    class LabelInSignalFormsOptionalFieldComponent {
      private readonly model = signal({ value: '' });
      readonly form = form(this.model);
    }

    it('shows mandatory indicator when the Signal Forms control has a required validator', async () => {
      const fixture = TestBed.createComponent(LabelInSignalFormsRequiredFieldComponent);
      await fixture.whenStable();

      const indicator = fixture.nativeElement.querySelector('.df-label-mandatory-indicator');
      expect(indicator).not.toBeNull();
      expect(indicator!.textContent).toBe('*');
      expect(indicator!.getAttribute('aria-hidden')).toBe('true');
    });

    it('does not show mandatory indicator when the Signal Forms control has no required validator', async () => {
      const fixture = TestBed.createComponent(LabelInSignalFormsOptionalFieldComponent);
      await fixture.whenStable();

      const indicator = fixture.nativeElement.querySelector('.df-label-mandatory-indicator');
      expect(indicator).toBeNull();
    });
  });

  describe('for input', () => {
    @Component({
      selector: 'app-label-default-for-in-form-field',
      template: `
        <df-form-field>
          <df-label>Username</df-label>
          <input dfInput [formControl]="control" />
        </df-form-field>
      `,
      imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
    })
    class LabelDefaultForInFormFieldComponent {
      control = new FormControl('');
    }

    @Component({
      selector: 'app-label-explicit-string-for',
      template: `
        <df-form-field>
          <df-label for="custom-target-id">Username</df-label>
          <input dfInput [formControl]="control" />
        </df-form-field>
      `,
      imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
    })
    class LabelExplicitStringForComponent {
      control = new FormControl('');
    }

    @Component({
      selector: 'app-label-control-instance-for',
      template: `
        <df-label [for]="inputControl()">Username</df-label>
        <input dfInput [formControl]="control" />
      `,
      imports: [DfLabel, DfInput, ReactiveFormsModule]
    })
    class LabelControlInstanceForComponent {
      control = new FormControl('');
      readonly inputControl = viewChild.required(DfInput);
    }

    @Component({
      selector: 'app-fake-control-without-for-association',
      template: '',
      host: {
        '[attr.aria-labelledby]': 'associatedLabelId()'
      },
      providers: [{ provide: DfFormFieldControl, useExisting: FakeControlWithoutForAssociation }]
    })
    class FakeControlWithoutForAssociation extends DfFormFieldControl {}

    @Component({
      selector: 'app-label-with-non-for-associated-control',
      template: `
        <df-form-field>
          <df-label>Choice</df-label>
          <app-fake-control-without-for-association />
        </df-form-field>
      `,
      imports: [DfFormField, DfLabel, FakeControlWithoutForAssociation]
    })
    class LabelWithNonForAssociatedControlComponent {}

    @Component({
      selector: 'app-standalone-label-with-non-for-associated-control',
      template: `
        @if (showLabel()) {
          <df-label id="choice-label" [for]="control()">Choice</df-label>
        }
        <app-fake-control-without-for-association />
      `,
      imports: [DfLabel, FakeControlWithoutForAssociation]
    })
    class StandaloneLabelWithNonForAssociatedControlComponent {
      readonly control = viewChild.required(FakeControlWithoutForAssociation);
      readonly showLabel = signal(true);
    }

    @Component({
      selector: 'app-label-standalone-no-for',
      template: `<df-label>Standalone</df-label>`,
      imports: [DfLabel]
    })
    class LabelStandaloneNoForComponent {}

    it('defaults to the form field control id when no for is set', async () => {
      const fixture = TestBed.createComponent(LabelDefaultForInFormFieldComponent);
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(label.getAttribute('for')).toBe(input.getAttribute('id'));
    });

    it('uses an explicit string for over the form field control id', async () => {
      const fixture = TestBed.createComponent(LabelExplicitStringForComponent);
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      expect(label.getAttribute('for')).toBe('custom-target-id');
    });

    it('uses the id of a form field control instance passed directly to for', async () => {
      const fixture = TestBed.createComponent(LabelControlInstanceForComponent);
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(label.getAttribute('for')).toBe(input.getAttribute('id'));
    });

    it('does not set for when the associated control is not label-associated through for', async () => {
      const fixture = TestBed.createComponent(LabelWithNonForAssociatedControlComponent);
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      expect(label.getAttribute('for')).toBeNull();
    });

    it('registers a standalone label with a control associated through aria-labelledby', async () => {
      const fixture = TestBed.createComponent(StandaloneLabelWithNonForAssociatedControlComponent);
      await fixture.whenStable();

      const control = fixture.nativeElement.querySelector('app-fake-control-without-for-association') as HTMLElement;
      expect(control.getAttribute('aria-labelledby')).toBe('choice-label');
    });

    it('unregisters a standalone label from its control when destroyed', async () => {
      const fixture = TestBed.createComponent(StandaloneLabelWithNonForAssociatedControlComponent);
      await fixture.whenStable();

      const control = fixture.nativeElement.querySelector('app-fake-control-without-for-association') as HTMLElement;
      expect(control.getAttribute('aria-labelledby')).toBe('choice-label');

      fixture.componentInstance.showLabel.set(false);
      await fixture.whenStable();
      expect(control.getAttribute('aria-labelledby')).toBeNull();
    });

    it('does not set for when the label is standalone with no form field or control', async () => {
      const fixture = TestBed.createComponent(LabelStandaloneNoForComponent);
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      expect(label.getAttribute('for')).toBeNull();
    });
  });
});
