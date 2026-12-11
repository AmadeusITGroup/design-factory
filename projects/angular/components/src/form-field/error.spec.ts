import { Component, inject, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  AbstractControl,
  ControlContainer,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { DfFormFieldControl } from './form-field-control';
import { DfFormField } from './form-field';
import { DfError } from './error';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'app-basic-error-test',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
      <df-error>Default error</df-error>
    </df-form-field>
  `,
  imports: [DfFormField, DfInput, DfError, ReactiveFormsModule]
})
class BasicErrorTestComponent {
  control = new FormControl('', Validators.required);
}

@Component({
  selector: 'app-custom-id-error-test',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
      <df-error [id]="customId()">Custom id error</df-error>
    </df-form-field>
  `,
  imports: [DfFormField, DfInput, DfError, ReactiveFormsModule]
})
class CustomIdErrorTestComponent {
  control = new FormControl('');
  customId = signal('my-custom-id');
}

@Component({
  selector: 'app-error-codes-test',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
      <df-error [on]="errorCodes()">Required error</df-error>
    </df-form-field>
  `,
  imports: [DfFormField, DfInput, DfError, ReactiveFormsModule]
})
class ErrorCodesTestComponent {
  control = new FormControl('', [Validators.required, Validators.minLength(3)]);
  errorCodes = signal<string | string[]>(['required']);
}

@Component({
  selector: 'app-always-show-invalid-error-test',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" alwaysShowInvalid />
      <df-error on="required">Required error</df-error>
    </df-form-field>
  `,
  imports: [DfFormField, DfInput, DfError, ReactiveFormsModule]
})
class AlwaysShowInvalidErrorTestComponent {
  control = new FormControl('', Validators.required);
}

@Component({
  selector: 'app-space-separated-error-codes-test',
  template: `
    <df-form-field>
      <input dfInput [formControl]="control" />
      <df-error on="required minlength">Multiple codes</df-error>
    </df-form-field>
  `,
  imports: [DfFormField, DfInput, DfError, ReactiveFormsModule]
})
class SpaceSeparatedErrorCodesTestComponent {
  control = new FormControl('', [Validators.required, Validators.minLength(3)]);
}

function atLeastOneChecked(control: AbstractControl): ValidationErrors | null {
  return control.get('option')?.value ? null : { atLeastOneChecked: true };
}

@Component({
  selector: 'app-validation-control-override',
  providers: [{ provide: DfFormFieldControl, useExisting: ValidationControlOverrideComponent }],
  template: ''
})
class ValidationControlOverrideComponent extends DfFormFieldControl {
  private readonly controlContainer = inject(ControlContainer, { self: true });

  protected override validationControl(): AbstractControl | null {
    return this.controlContainer.control;
  }
}

@Component({
  selector: 'app-validation-control-override-test',
  template: `
    <form [formGroup]="form">
      <df-form-field>
        <app-validation-control-override formGroupName="channels" />
        <df-error on="atLeastOneChecked">Select at least one option.</df-error>
      </df-form-field>
    </form>
  `,
  imports: [DfError, DfFormField, ReactiveFormsModule, ValidationControlOverrideComponent]
})
class ValidationControlOverrideTestComponent {
  readonly form = new FormGroup({
    channels: new FormGroup(
      {
        option: new FormControl(false, { nonNullable: true })
      },
      { validators: atLeastOneChecked }
    )
  });
}

describe('DfError', () => {
  it('has a generated id attribute by default', async () => {
    const fixture = TestBed.createComponent(BasicErrorTestComponent);
    await fixture.whenStable();

    const errorEl = fixture.nativeElement.querySelector('.df-error') as HTMLElement;
    expect(errorEl.getAttribute('id')).toMatch(/^dfId-\d+$/);
  });

  it('uses a custom id when provided', async () => {
    const fixture = TestBed.createComponent(CustomIdErrorTestComponent);
    await fixture.whenStable();

    const errorEl = fixture.nativeElement.querySelector('.df-error') as HTMLElement;
    expect(errorEl.getAttribute('id')).toBe('my-custom-id');
  });

  it('updates the id when the input changes', async () => {
    const fixture = TestBed.createComponent(CustomIdErrorTestComponent);
    await fixture.whenStable();

    const errorEl = fixture.nativeElement.querySelector('.df-error') as HTMLElement;
    expect(errorEl.getAttribute('id')).toBe('my-custom-id');

    fixture.componentInstance.customId.set('new-id');
    await fixture.whenStable();

    expect(errorEl.getAttribute('id')).toBe('new-id');
  });

  it('shows error when control is invalid and touched with matching error code', async () => {
    const fixture = TestBed.createComponent(ErrorCodesTestComponent);
    await fixture.whenStable();

    const control = fixture.componentInstance.control;
    control.markAsTouched();
    await fixture.whenStable();

    const errorEl = fixture.nativeElement.querySelector('df-error') as HTMLElement;
    expect(errorEl.textContent).toContain('Required error');
  });

  it('shows a conditional error immediately when alwaysShowInvalid is set', async () => {
    const fixture = TestBed.createComponent(AlwaysShowInvalidErrorTestComponent);
    await fixture.whenStable();

    expect(fixture.componentInstance.control.invalid).toBe(true);
    expect(fixture.componentInstance.control.touched).toBe(false);
    expect(fixture.nativeElement.querySelector('.df-error')?.textContent).toContain('Required error');
  });

  it('hides error when control is valid', async () => {
    const fixture = TestBed.createComponent(ErrorCodesTestComponent);
    const control = fixture.componentInstance.control;
    control.setValue('valid');
    control.markAsTouched();
    await fixture.whenStable();

    const errorEl = fixture.nativeElement.querySelector('df-error') as HTMLElement;
    expect(errorEl.textContent).not.toContain('Required error');
  });

  it('hides error when control is invalid but not touched', async () => {
    const fixture = TestBed.createComponent(ErrorCodesTestComponent);
    await fixture.whenStable();

    const errorEl = fixture.nativeElement.querySelector('df-error') as HTMLElement;
    // Control is invalid (empty value, required validator) but not touched
    expect(fixture.componentInstance.control.invalid).toBe(true);
    expect(fixture.componentInstance.control.touched).toBe(false);
    expect(errorEl.textContent).not.toContain('Required error');
  });

  it('hides error when control has a different error code than specified', async () => {
    const fixture = TestBed.createComponent(ErrorCodesTestComponent);
    const control = fixture.componentInstance.control;
    control.setValue('ab'); // triggers minlength but not required
    control.markAsTouched();
    await fixture.whenStable();

    // errorCodes is ['required'], but the error is 'minlength'
    const errorEl = fixture.nativeElement.querySelector('df-error') as HTMLElement;
    expect(errorEl.textContent).not.toContain('Required error');
  });

  it('shows error when control has one of multiple specified error codes', async () => {
    const fixture = TestBed.createComponent(ErrorCodesTestComponent);
    fixture.componentInstance.errorCodes.set(['required', 'minlength']);
    const control = fixture.componentInstance.control;
    control.setValue('ab'); // triggers minlength
    control.markAsTouched();
    await fixture.whenStable();

    const errorEl = fixture.nativeElement.querySelector('df-error') as HTMLElement;
    expect(errorEl.textContent).toContain('Required error');
  });

  it('parses space-separated errorCodes string into an array', async () => {
    const fixture = TestBed.createComponent(SpaceSeparatedErrorCodesTestComponent);
    const control = fixture.componentInstance.control;
    control.markAsTouched();
    await fixture.whenStable();

    // 'required' is in 'required minlength', and control has required error
    const errorEl = fixture.nativeElement.querySelector('df-error') as HTMLElement;
    expect(errorEl.textContent).toContain('Multiple codes');
  });

  it('renders the icon when error is shown', async () => {
    const fixture = TestBed.createComponent(ErrorCodesTestComponent);
    const control = fixture.componentInstance.control;
    control.markAsTouched();
    await fixture.whenStable();

    const icon = fixture.nativeElement.querySelector('df-error df-icon') as HTMLElement;
    expect(icon).not.toBeNull();
    expect(icon.classList.contains('df-error-icon')).toBe(true);
  });

  it('does not render the icon when error is hidden', async () => {
    const fixture = TestBed.createComponent(ErrorCodesTestComponent);
    await fixture.whenStable();

    const icon = fixture.nativeElement.querySelector('df-error df-icon') as HTMLElement;
    expect(icon).toBeNull();
  });

  it('toggles visibility when control state changes', async () => {
    const fixture = TestBed.createComponent(ErrorCodesTestComponent);
    const control = fixture.componentInstance.control;
    await fixture.whenStable();

    const errorEl = fixture.nativeElement.querySelector('df-error') as HTMLElement;

    // Initially: invalid but untouched → hidden
    expect(errorEl.textContent).not.toContain('Required error');

    // Mark touched → shown
    control.markAsTouched();
    await fixture.whenStable();
    expect(errorEl.textContent).toContain('Required error');

    // Set valid value → hidden
    control.setValue('valid value');
    await fixture.whenStable();
    expect(errorEl.textContent).not.toContain('Required error');

    // Set invalid value again → shown
    control.setValue('');
    await fixture.whenStable();
    expect(errorEl.textContent).toContain('Required error');
  });

  it('uses a validationControl override to match errors on a same-host nested FormGroup', async () => {
    const fixture = TestBed.createComponent(ValidationControlOverrideTestComponent);
    await fixture.whenStable();

    const channels = fixture.componentInstance.form.controls.channels;
    channels.markAsTouched();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-error')?.textContent).toContain('Select at least one option.');

    channels.controls.option.setValue(true);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.df-error')).toBeNull();
  });
});
