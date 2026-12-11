import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, FormRoot, form, required } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';
import { DfFormField } from './form-field';
import { DfError } from './error';
import { DfHint } from './hint';
import { DfLabel } from './label';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'app-minimal-form-field',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
    </df-form-field>
  `,
  imports: [DfFormField, DfInput, ReactiveFormsModule]
})
class MinimalFormFieldComponent {
  control = new FormControl('');
}

@Component({
  selector: 'app-form-field-with-label',
  template: `
    <df-form-field>
      <df-label>Username</df-label>
      <input dfInput [formControl]="control" />
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
})
class FormFieldWithLabelComponent {
  control = new FormControl('');
}

@Component({
  selector: 'app-form-field-with-custom-id',
  template: `
    <df-form-field>
      <df-label>Name</df-label>
      <input dfInput id="my-input" [formControl]="control" />
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
})
class FormFieldWithCustomIdComponent {
  control = new FormControl('');
}

@Component({
  selector: 'app-form-field-with-hints',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
      <df-hint id="hint-1">Hint 1</df-hint>
      <df-hint id="hint-2">Hint 2</df-hint>
    </df-form-field>
  `,
  imports: [DfFormField, DfHint, DfInput, ReactiveFormsModule]
})
class FormFieldWithHintsComponent {
  control = new FormControl('');
}

@Component({
  selector: 'app-form-field-with-errors',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
      <df-error id="error-1">Error 1</df-error>
      <df-error id="error-2">Error 2</df-error>
    </df-form-field>
  `,
  imports: [DfFormField, DfError, DfInput, ReactiveFormsModule]
})
class FormFieldWithErrorsComponent {
  control = new FormControl('', Validators.required);
}

@Component({
  selector: 'app-form-field-with-errors-and-hints',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
      <df-error id="error-1">Error</df-error>
      <df-hint id="hint-1">Hint</df-hint>
    </df-form-field>
  `,
  imports: [DfFormField, DfError, DfHint, DfInput, ReactiveFormsModule]
})
class FormFieldWithErrorsAndHintsComponent {
  control = new FormControl('', Validators.required);
}

@Component({
  selector: 'app-form-field-no-hints-no-errors',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
    </df-form-field>
  `,
  imports: [DfFormField, DfInput, ReactiveFormsModule]
})
class FormFieldNoHintsNoErrorsComponent {
  control = new FormControl('');
}

describe('DfFormField', () => {
  it('has the df-form-field host class', async () => {
    const fixture = TestBed.createComponent(MinimalFormFieldComponent);
    await fixture.whenStable();

    const formField = fixture.nativeElement.querySelector('df-form-field') as HTMLElement;
    expect(formField.classList.contains('df-form-field')).toBe(true);
  });

  it('renders a label with for attribute pointing to the control id', async () => {
    const fixture = TestBed.createComponent(FormFieldWithLabelComponent);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(label).not.toBeNull();
    expect(label.getAttribute('for')).toBe(input.getAttribute('id'));
  });

  it('renders the label with for pointing to a custom id', async () => {
    const fixture = TestBed.createComponent(FormFieldWithCustomIdComponent);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    expect(label.getAttribute('for')).toBe('my-input');
  });

  it('does not render a label element when df-label is absent', async () => {
    const fixture = TestBed.createComponent(MinimalFormFieldComponent);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    expect(label).toBeNull();
  });

  it('has an aria-live polite region for errors and hints', async () => {
    const fixture = TestBed.createComponent(FormFieldWithErrorsComponent);
    await fixture.whenStable();

    const liveRegion = fixture.nativeElement.querySelector('[aria-live="polite"]') as HTMLElement;
    expect(liveRegion).not.toBeNull();
    expect(liveRegion.getAttribute('aria-atomic')).toBe('true');
  });

  it('sets describedByIds on the control from error IDs', async () => {
    const fixture = TestBed.createComponent(FormFieldWithErrorsComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('error-1');
    expect(describedBy).toContain('error-2');
  });

  it('sets describedByIds on the control from hint IDs', async () => {
    const fixture = TestBed.createComponent(FormFieldWithHintsComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('hint-1');
    expect(describedBy).toContain('hint-2');
  });

  it('sets describedByIds with errors first, then hints', async () => {
    const fixture = TestBed.createComponent(FormFieldWithErrorsAndHintsComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const describedBy = input.getAttribute('aria-describedby')!;
    const errorIndex = describedBy.indexOf('error-1');
    const hintIndex = describedBy.indexOf('hint-1');
    expect(errorIndex).toBeLessThan(hintIndex);
  });

  it('does not set aria-describedby when there are no errors or hints', async () => {
    const fixture = TestBed.createComponent(FormFieldNoHintsNoErrorsComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-describedby')).toBeNull();
  });

  it('projects the input control in the template', async () => {
    const fixture = TestBed.createComponent(MinimalFormFieldComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input.df-input') as HTMLInputElement;
    expect(input).not.toBeNull();
  });
});

// --- ngModel test components ---

@Component({
  selector: 'app-form-field-with-ngmodel',
  template: `
    <df-form-field>
      <df-label>Email</df-label>
      <input dfInput [(ngModel)]="value" #ctrl="ngModel" required />
      <df-error id="ngmodel-error" on="required">Required</df-error>
      <df-hint id="ngmodel-hint">Enter your email</df-hint>
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, DfError, DfHint, FormsModule]
})
class FormFieldWithNgModelComponent {
  value = '';
  ngModel = viewChild.required<NgModel>('ctrl');
}

@Component({
  selector: 'app-form-field-with-ngmodel-and-hint-only',
  template: `
    <df-form-field>
      <df-label>Name</df-label>
      <input dfInput [(ngModel)]="value" />
      <df-hint id="ngmodel-hint-only">Your full name</df-hint>
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, DfHint, FormsModule]
})
class FormFieldNgModelWithHintComponent {
  value = '';
}

describe('DfFormField with ngModel', () => {
  it('renders label with for attribute pointing to the control id', async () => {
    const fixture = TestBed.createComponent(FormFieldWithNgModelComponent);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(label).not.toBeNull();
    expect(label.getAttribute('for')).toBe(input.getAttribute('id'));
  });

  it('sets aria-describedby from error and hint IDs', async () => {
    const fixture = TestBed.createComponent(FormFieldWithNgModelComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    let describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).not.toContain('ngmodel-error');
    expect(describedBy).toContain('ngmodel-hint');

    fixture.componentInstance.ngModel().control.markAsTouched();
    await fixture.whenStable();
    describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('ngmodel-error');
    expect(describedBy).toContain('ngmodel-hint');
  });

  it('sets aria-required on the input when required attribute is present', async () => {
    const fixture = TestBed.createComponent(FormFieldWithNgModelComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-required')).toBe('true');
  });

  it('sets aria-describedby from hint IDs without errors', async () => {
    const fixture = TestBed.createComponent(FormFieldNgModelWithHintComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('ngmodel-hint-only');
  });

  it('does not set aria-required when required is not specified', async () => {
    const fixture = TestBed.createComponent(FormFieldNgModelWithHintComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-required')).toBeNull();
  });
});

// --- Signal Forms test components ---

@Component({
  selector: 'app-form-field-with-signal-forms',
  template: `
    <form [formRoot]="form">
      <df-form-field>
        <df-label>Email</df-label>
        <input dfInput [formField]="form.email" />
        <df-error id="signal-forms-error" on="required">Required</df-error>
        <df-hint id="signal-forms-hint">Enter your email</df-hint>
      </df-form-field>
    </form>
  `,
  imports: [DfFormField, DfLabel, DfInput, DfError, DfHint, FormRoot, FormField]
})
class FormFieldWithSignalFormsComponent {
  private readonly model = signal({ email: '' });
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath.email);
  });
}

describe('DfFormField with Signal Forms', () => {
  it('renders label with for attribute pointing to the control id', async () => {
    const fixture = TestBed.createComponent(FormFieldWithSignalFormsComponent);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(label).not.toBeNull();
    expect(label.getAttribute('for')).toBe(input.getAttribute('id'));
  });

  it('sets aria-required on the input from a required Signal Forms validator', async () => {
    const fixture = TestBed.createComponent(FormFieldWithSignalFormsComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-required')).toBe('true');
  });

  it('sets aria-describedby from visible error and hint IDs', async () => {
    const fixture = TestBed.createComponent(FormFieldWithSignalFormsComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    let describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).not.toContain('signal-forms-error');
    expect(describedBy).toContain('signal-forms-hint');

    fixture.componentInstance.form.email().markAsTouched();
    await fixture.whenStable();

    describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('signal-forms-error');
    expect(describedBy).toContain('signal-forms-hint');
  });

  it('applies invalid state when the Signal Forms control is invalid and touched', async () => {
    const fixture = TestBed.createComponent(FormFieldWithSignalFormsComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.classList.contains('df-input-invalid')).toBe(false);
    expect(input.getAttribute('aria-invalid')).toBeNull();

    fixture.componentInstance.form.email().markAsTouched();
    await fixture.whenStable();

    expect(input.classList.contains('df-input-invalid')).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });
});

// --- No form directive test components ---

@Component({
  selector: 'app-form-field-plain-input',
  template: `
    <df-form-field>
      <df-label>Search</df-label>
      <input dfInput />
      <df-hint id="plain-hint">Type to search</df-hint>
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, DfHint]
})
class FormFieldPlainInputComponent {}

@Component({
  selector: 'app-form-field-plain-input-with-error',
  template: `
    <df-form-field>
      <input dfInput id="plain-input" />
      <df-error id="plain-error">Always visible error</df-error>
    </df-form-field>
  `,
  imports: [DfFormField, DfInput, DfError]
})
class FormFieldPlainInputWithErrorComponent {}

@Component({
  selector: 'app-form-field-plain-input-full',
  template: `
    <df-form-field>
      <df-label>Plain</df-label>
      <input dfInput />
      <df-error id="plain-err">Error</df-error>
      <df-hint id="plain-hnt">Hint</df-hint>
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, DfError, DfHint]
})
class FormFieldPlainInputFullComponent {}

describe('DfFormField without form directive', () => {
  it('renders the df-form-field host class', async () => {
    const fixture = TestBed.createComponent(FormFieldPlainInputComponent);
    await fixture.whenStable();

    const formField = fixture.nativeElement.querySelector('df-form-field') as HTMLElement;
    expect(formField.classList.contains('df-form-field')).toBe(true);
  });

  it('renders label with for attribute pointing to the input id', async () => {
    const fixture = TestBed.createComponent(FormFieldPlainInputComponent);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(label).not.toBeNull();
    expect(label.getAttribute('for')).toBe(input.getAttribute('id'));
  });

  it('sets aria-describedby from hint IDs', async () => {
    const fixture = TestBed.createComponent(FormFieldPlainInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('plain-hint');
  });

  it('sets aria-describedby from error IDs', async () => {
    const fixture = TestBed.createComponent(FormFieldPlainInputWithErrorComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toContain('plain-error');
  });

  it('uses a custom id on the input', async () => {
    const fixture = TestBed.createComponent(FormFieldPlainInputWithErrorComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('id')).toBe('plain-input');
  });

  it('sets describedByIds with errors first then hints', async () => {
    const fixture = TestBed.createComponent(FormFieldPlainInputFullComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const describedBy = input.getAttribute('aria-describedby')!;
    const errorIndex = describedBy.indexOf('plain-err');
    const hintIndex = describedBy.indexOf('plain-hnt');
    expect(errorIndex).toBeLessThan(hintIndex);
  });

  it('does not set aria-invalid when there is no form control', async () => {
    const fixture = TestBed.createComponent(FormFieldPlainInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-invalid')).toBeNull();
  });

  it('does not set aria-required when there is no form control', async () => {
    const fixture = TestBed.createComponent(FormFieldPlainInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-required')).toBeNull();
  });
});
