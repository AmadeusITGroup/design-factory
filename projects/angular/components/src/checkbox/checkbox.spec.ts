import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { apply, FormField, form, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { describe, expect, it } from 'vitest';
import { DfCheckbox } from './checkbox';
import { DfCheckboxButton, DfCheckboxButtonGroup } from '@design-factory/angular/buttongroup/checkbox';
import { DfCheckboxGroup } from './checkbox-group';
import { DfCheckboxGroupParent } from './checkbox-group-parent';
import { atLeastOneChecked } from './index';

@Component({
  template: `<df-checkbox [formControl]="control">Accept terms</df-checkbox>`,
  imports: [DfCheckbox, ReactiveFormsModule]
})
class CheckboxFormHost {
  readonly control = new FormControl(false, { nonNullable: true });
}

@Component({
  template: `
    <df-form-field>
      <df-label>Terms</df-label>
      <df-checkbox [formField]="preferences.terms">Accept terms</df-checkbox>
      <df-hint>Required to continue</df-hint>
      <df-error on="required">Accept the terms</df-error>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfError, DfFormField, DfHint, DfLabel, FormField]
})
class CheckboxFormFieldHost {
  readonly model = signal({ terms: false });
  readonly preferences = form(this.model, (schema) => required(schema.terms));
}

@Component({
  template: `
    <df-form-field>
      <df-checkbox [formControl]="control">Accept terms</df-checkbox>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfFormField, ReactiveFormsModule]
})
class CheckboxRequiredFormControlHost {
  readonly control = new FormControl(false, Validators.required);
}

@Component({
  template: `
    <df-form-field>
      <df-checkbox [formField]="preferences.terms">Accept terms</df-checkbox>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfFormField, FormField]
})
class CheckboxRequiredSignalFormsHost {
  readonly model = signal({ terms: false });
  readonly preferences = form(this.model, (schema) => required(schema.terms));
}

@Component({
  template: `
    <df-form-field>
      <df-label>Preferences</df-label>
      <df-checkbox-group>
        <df-checkbox-group-parent><span class="select-all-label">Select all</span></df-checkbox-group-parent>
        <df-checkbox [checked]="values()[0]" (checkedChange)="setOption(0, $event)">First option</df-checkbox>
        <df-checkbox [checked]="values()[1]" (checkedChange)="setOption(1, $event)">Second option</df-checkbox>
      </df-checkbox-group>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfFormField, DfLabel]
})
class CheckboxGroupHost {
  readonly values = signal([true, false]);

  setOption(index: number, checked: boolean): void {
    this.values.update((values) => values.map((value, valueIndex) => (valueIndex === index ? checked : value)));
  }
}

@Component({
  template: `
    <df-form-field [size]="formFieldSize()">
      <df-checkbox [size]="checkboxSize()">Accept terms</df-checkbox>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfFormField]
})
class CheckboxSizeHost {
  readonly formFieldSize = signal<'sm' | 'md' | 'lg'>('lg');
  readonly checkboxSize = signal<'sm' | 'md' | 'lg' | undefined>(undefined);
}

@Component({
  template: `
    <df-form-field size="lg">
      <df-label [infoTooltip]="'Preference help'" infoAriaLabel="About preferences">Preferences</df-label>
      <df-checkbox-group>
        <df-checkbox [checked]="true">First option</df-checkbox>
        <df-checkbox>Second option</df-checkbox>
      </df-checkbox-group>
      <df-error id="group-error">Select at least one option.</df-error>
      <df-hint id="group-hint">Choose all that apply.</df-hint>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfCheckboxGroup, DfError, DfFormField, DfHint, DfLabel]
})
class CheckboxGroupFormFieldHost {}

@Component({
  template: `
    <df-form-field>
      <df-label>Preferences</df-label>
      <df-checkbox-group disabled>
        <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
        <df-checkbox>First option</df-checkbox>
      </df-checkbox-group>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfFormField, DfLabel]
})
class CheckboxGroupDisabledHost {}

@Component({
  template: `
    <form [formGroup]="form">
      <df-form-field>
        <df-label>Preferences</df-label>
        <df-checkbox-group>
          <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
          <df-checkbox formControlName="first">First option</df-checkbox>
          <df-checkbox formControlName="second">Second option</df-checkbox>
        </df-checkbox-group>
      </df-form-field>
    </form>
  `,
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfFormField, DfLabel, ReactiveFormsModule]
})
class CheckboxGroupFormHost {
  readonly form = new FormGroup({
    first: new FormControl(true, { nonNullable: true }),
    second: new FormControl(false, { nonNullable: true })
  });
}

@Component({
  template: `
    <df-form-field>
      <df-label>Preferences</df-label>
      <df-checkbox-group>
        <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
        <df-checkbox [formField]="preferences.channels[0]">First option</df-checkbox>
        <df-checkbox [formField]="preferences.channels[1]">Second option</df-checkbox>
      </df-checkbox-group>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfFormField, DfLabel, FormField]
})
class CheckboxGroupSignalFormsHost {
  readonly model = signal({ channels: [true, false] });
  readonly preferences = form(this.model);
}

@Component({
  template: `
    <df-form-field>
      <df-label>Preferences</df-label>
      <df-checkbox-group [formField]="preferences.channels">
        <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
        <df-checkbox [formField]="preferences.channels.option1">First option</df-checkbox>
        <df-checkbox [formField]="preferences.channels.option2">Second option</df-checkbox>
      </df-checkbox-group>
      <df-error on="atLeastOneChecked">Select at least one option.</df-error>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfError, DfFormField, DfLabel, FormField]
})
class CheckboxGroupSignalFormsValidationHost {
  readonly model = signal({ channels: { option1: true, option2: false } });
  readonly preferences = form(this.model, (schemaPath) => {
    apply(schemaPath.channels, atLeastOneChecked);
  });
}

function atLeastOneReactiveChecked(control: AbstractControl): ValidationErrors | null {
  const errors = Object.values(control.value as Record<string, boolean>).some(Boolean)
    ? null
    : { atLeastOneChecked: true };

  Object.values((control as FormGroup).controls).forEach((child) => child.setErrors(errors, { emitEvent: false }));

  return errors;
}

@Component({
  template: `
    <form [formGroup]="form">
      <df-form-field>
        <df-label>Preferences</df-label>
        <df-checkbox-group formGroupName="channels">
          <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
          <df-checkbox formControlName="option1">First option</df-checkbox>
          <df-checkbox formControlName="option2">Second option</df-checkbox>
        </df-checkbox-group>
        <df-error on="atLeastOneChecked">Select at least one option.</df-error>
      </df-form-field>
    </form>
  `,
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfError, DfFormField, DfLabel, ReactiveFormsModule]
})
class CheckboxGroupReactiveFormsValidationHost {
  readonly form = new FormGroup({
    channels: new FormGroup(
      {
        option1: new FormControl(true, { nonNullable: true }),
        option2: new FormControl(false, { nonNullable: true })
      },
      { validators: atLeastOneReactiveChecked }
    )
  });
}

@Component({
  template: ``
})
class CheckboxAtLeastOneCheckedHost {
  readonly model = signal({ channels: { option1: false, option2: false } });
  readonly preferences = form(this.model, (schemaPath) => {
    apply(schemaPath.channels, atLeastOneChecked);
  });
}

@Component({
  template: `
    <df-form-field size="sm">
      <df-label>Content types</df-label>
      <df-checkbox-button-group appearance="outline" spaced mirror orientation="vertical">
        <df-checkbox-button [checked]="true">Images</df-checkbox-button>
        <df-checkbox-button>Videos</df-checkbox-button>
        <df-checkbox-button disabled>Documents</df-checkbox-button>
      </df-checkbox-button-group>
    </df-form-field>
  `,
  imports: [DfCheckboxButton, DfCheckboxButtonGroup, DfFormField, DfLabel]
})
class CheckboxButtonGroupHost {}

@Component({
  template: `
    <df-label [for]="checkbox">Terms</df-label>
    <df-checkbox #checkbox>Accept terms</df-checkbox>
  `,
  imports: [DfCheckbox, DfLabel]
})
class StandaloneCheckboxLabelHost {}

@Component({
  template: `
    <df-label [for]="checkboxButton">Images</df-label>
    <df-checkbox-button #checkboxButton>Images</df-checkbox-button>
  `,
  imports: [DfCheckboxButton, DfLabel]
})
class StandaloneCheckboxButtonLabelHost {}

@Component({
  template: `
    <df-label [for]="checkboxButtonGroup">Content types</df-label>
    <df-checkbox-button-group #checkboxButtonGroup>
      <df-checkbox-button>Images</df-checkbox-button>
    </df-checkbox-button-group>
  `,
  imports: [DfCheckboxButton, DfCheckboxButtonGroup, DfLabel]
})
class StandaloneCheckboxButtonGroupLabelHost {}

describe('DfCheckbox', () => {
  const getInput = (fixture: { nativeElement: HTMLElement }): HTMLInputElement =>
    fixture.nativeElement.querySelector('input.df-checkbox-input')!;

  it('uses projected content as the native checkbox label', async () => {
    @Component({
      template: `<df-checkbox>Accept terms</df-checkbox>`,
      imports: [DfCheckbox]
    })
    class ProjectionHost {}

    const fixture = TestBed.createComponent(ProjectionHost);
    await fixture.whenStable();

    const input = getInput(fixture);
    const content = fixture.nativeElement.querySelector('.df-checkbox-content') as HTMLLabelElement;
    expect(input.type).toBe('checkbox');
    expect(content.htmlFor).toBe(input.id);
    expect(content.id).toBe(`${input.id}-content`);
    expect(content.textContent).toContain('Accept terms');
    expect(input.getAttribute('aria-labelledby')).toBeNull();
    expect(content.classList.contains('df-btn')).toBe(false);
  });

  it('reflects checked and indeterminate state', async () => {
    const fixture = TestBed.createComponent(DfCheckbox);
    fixture.componentRef.setInput('checked', true);
    fixture.componentRef.setInput('indeterminate', true);
    await fixture.whenStable();

    expect(getInput(fixture).checked).toBe(true);
    expect(getInput(fixture).indeterminate).toBe(true);

    getInput(fixture).checked = false;
    getInput(fixture).dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(getInput(fixture).indeterminate).toBe(false);
    expect(fixture.nativeElement.classList.contains('df-checkbox-indeterminate')).toBe(false);
  });

  it('focuses the internal native input', async () => {
    const fixture = TestBed.createComponent(DfCheckbox);
    await fixture.whenStable();

    fixture.componentInstance.focus();

    expect(document.activeElement).toBe(getInput(fixture));
  });

  it('preserves an explicit aria-labelledby association', async () => {
    @Component({
      template: `<span id="custom-label">Custom checkbox label</span><df-checkbox aria-labelledby="custom-label" />`,
      imports: [DfCheckbox]
    })
    class ExplicitAriaLabelledbyHost {}

    const fixture = TestBed.createComponent(ExplicitAriaLabelledbyHost);
    await fixture.whenStable();

    expect(getInput(fixture).getAttribute('aria-labelledby')).toBe('custom-label');
  });

  it('associates a standalone label through a checkbox template reference', async () => {
    const fixture = TestBed.createComponent(StandaloneCheckboxLabelHost);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    expect(label.htmlFor).toBe('');
    expect(getInput(fixture).getAttribute('aria-labelledby')?.split(' ')).toContain(label.id);
  });

  it('associates a standalone label through a checkbox button template reference', async () => {
    const fixture = TestBed.createComponent(StandaloneCheckboxButtonLabelHost);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const input = fixture.nativeElement.querySelector('input.df-checkbox-input') as HTMLInputElement;
    expect(label.htmlFor).toBe('');
    expect(input.getAttribute('aria-labelledby')?.split(' ')).toContain(label.id);
  });

  it('associates a standalone label through a checkbox button group template reference', async () => {
    const fixture = TestBed.createComponent(StandaloneCheckboxButtonGroupLabelHost);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const group = fixture.nativeElement.querySelector('df-checkbox-button-group') as HTMLElement;
    expect(label.htmlFor).toBe('');
    expect(group.getAttribute('aria-labelledby')).toBe(label.id);
  });

  it('updates the model and reactive form on user change', async () => {
    const fixture = TestBed.createComponent(CheckboxFormHost);
    await fixture.whenStable();

    const input = getInput(fixture);
    input.checked = true;
    input.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(fixture.componentInstance.control.value).toBe(true);
  });

  it('honors its explicit disabled input', async () => {
    @Component({
      template: `<df-checkbox [disabled]="disabled()" />`,
      imports: [DfCheckbox]
    })
    class ExplicitDisabledHost {
      readonly disabled = signal(false);
    }

    const fixture = TestBed.createComponent(ExplicitDisabledHost);
    await fixture.whenStable();

    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(getInput(fixture).disabled).toBe(true);
  });

  it('honors disabled state from a Reactive Forms control', async () => {
    const fixture = TestBed.createComponent(CheckboxFormHost);
    await fixture.whenStable();

    fixture.componentInstance.control.disable();
    await fixture.whenStable();
    expect(getInput(fixture).disabled).toBe(true);

    fixture.componentInstance.control.enable();
    await fixture.whenStable();
    expect(getInput(fixture).disabled).toBe(false);
  });

  it('integrates label, hint, required state, and matching touched errors with df-form-field', async () => {
    const fixture = TestBed.createComponent(CheckboxFormFieldHost);
    await fixture.whenStable();

    const input = getInput(fixture);
    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const content = fixture.nativeElement.querySelector('label.df-checkbox-content') as HTMLLabelElement;
    const hint = fixture.nativeElement.querySelector('df-hint') as HTMLElement;

    expect(label.htmlFor).toBe('');
    expect(content.htmlFor).toBe(input.id);
    expect(fixture.nativeElement.querySelectorAll(`label[for="${input.id}"]`)).toHaveLength(1);
    expect(input.getAttribute('aria-labelledby')).toBe(`${label.id} ${content.id}`);
    expect(input.required).toBe(true);
    expect(input.getAttribute('aria-describedby')).toBe(hint.id);
    expect(fixture.nativeElement.querySelector('.df-error')).toBeNull();

    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    const error = fixture.nativeElement.querySelector('.df-error') as HTMLElement;
    expect(error.textContent).toContain('Accept the terms');
    expect(input.getAttribute('aria-describedby')?.split(' ')).toEqual([error.id, hint.id]);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(fixture.nativeElement.querySelector('.df-checkbox-mandatory-indicator')).toBeNull();
  });

  it('focuses the native input through the bound Signal Forms field', async () => {
    const fixture = TestBed.createComponent(CheckboxFormFieldHost);
    await fixture.whenStable();

    fixture.componentInstance.preferences.terms().focusBoundControl();

    expect(document.activeElement).toBe(getInput(fixture));
  });

  it('shows the mandatory indicator from a required form control without an explicit required input', async () => {
    const fixture = TestBed.createComponent(CheckboxRequiredFormControlHost);
    await fixture.whenStable();

    expect(getInput(fixture).required).toBe(true);
    expect(fixture.nativeElement.querySelector('.df-checkbox-mandatory-indicator')).not.toBeNull();
  });

  it('shows the mandatory indicator from a Signal Forms required validator without a native required attribute', async () => {
    const fixture = TestBed.createComponent(CheckboxRequiredSignalFormsHost);
    await fixture.whenStable();

    expect(getInput(fixture).required).toBe(true);
    expect(fixture.nativeElement.querySelector('.df-checkbox-mandatory-indicator')).not.toBeNull();
  });

  it('applies its explicit size or inherits the size of its form field', async () => {
    const fixture = TestBed.createComponent(CheckboxSizeHost);
    await fixture.whenStable();

    const checkbox = fixture.nativeElement.querySelector('df-checkbox') as HTMLElement;
    expect(checkbox.classList.contains('df-checkbox-lg')).toBe(true);

    fixture.componentInstance.checkboxSize.set('sm');
    await fixture.whenStable();
    expect(checkbox.classList.contains('df-checkbox-sm')).toBe(true);
    expect(checkbox.classList.contains('df-checkbox-lg')).toBe(false);

    fixture.componentInstance.checkboxSize.set(undefined);
    fixture.componentInstance.formFieldSize.set('md');
    await fixture.whenStable();
    expect(checkbox.classList.contains('df-checkbox-sm')).toBe(false);
    expect(checkbox.classList.contains('df-checkbox-lg')).toBe(false);
  });

  it('renders an accessible checkbox button group without changing native checkbox behavior', async () => {
    const fixture = TestBed.createComponent(CheckboxButtonGroupHost);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('df-checkbox-button-group') as HTMLElement;
    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    const checkboxButtons: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('df-checkbox-button'));
    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('aria-label')).toBeNull();
    expect(group.getAttribute('aria-labelledby')).toBe(label.id);
    expect(label.htmlFor).toBe('');
    expect(group.classList.contains('df-btn')).toBe(false);
    expect(group.classList.contains('df-btn-group-detached')).toBe(true);
    expect(group.classList.contains('df-btn-group-vertical')).toBe(true);
    expect(checkboxButtons).toHaveLength(3);
    expect(checkboxButtons.every((button) => button.classList.contains('df-btn'))).toBe(true);
    expect(checkboxButtons.every((button) => button.classList.contains('df-btn-outline'))).toBe(true);
    expect(checkboxButtons.every((button) => button.classList.contains('df-btn-mirror'))).toBe(true);
    expect(checkboxButtons.every((button) => button.classList.contains('df-btn-sm'))).toBe(true);
    expect(inputs.map((input) => input.type)).toEqual(['checkbox', 'checkbox', 'checkbox']);
    expect(inputs.map((input) => input.checked)).toEqual([true, false, false]);
    expect(inputs[2].disabled).toBe(true);

    inputs[1].checked = true;
    inputs[1].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(inputs.map((input) => input.checked)).toEqual([true, true, false]);
  });

  it('integrates labelled group semantics, inherited size, and parent feedback with df-form-field', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupFormFieldHost);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('df-checkbox-group') as HTMLElement;
    const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
    const checkboxes: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('df-checkbox'));

    expect(group.classList.contains('df-checkbox-group-lg')).toBe(true);
    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('aria-labelledby')).toBe(label.id);
    expect(label.htmlFor).toBe('');
    expect(label.textContent).toContain('Preferences');
    expect(label.classList.contains('df-label-lg')).toBe(true);
    expect(label.parentElement?.querySelector('.df-label-info-tooltip-icon')?.getAttribute('aria-label')).toBe(
      'About preferences'
    );
    expect(group.getAttribute('aria-describedby')).toBe('group-error group-hint');
    expect(group.querySelector('.df-nested-checkboxes')).toBeNull();
    expect(
      checkboxes.every((checkbox) => checkbox.querySelector('input')?.getAttribute('aria-labelledby') === null)
    ).toBe(true);
    expect(checkboxes.every((checkbox) => checkbox.classList.contains('df-checkbox-lg'))).toBe(true);
    expect(fixture.nativeElement.querySelectorAll('.df-form-field-feedback')).toHaveLength(1);
  });

  it('coerces a bare disabled attribute and disables projected checkboxes', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupDisabledHost);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('df-checkbox-group') as HTMLElement;
    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    expect(group.getAttribute('role')).toBe('group');
    expect(inputs).toHaveLength(2);
    expect(inputs.every((input) => input.disabled && input.matches(':disabled'))).toBe(true);
  });

  it('coordinates a group-owned select-all checkbox from application-owned signal state', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupHost);
    await fixture.whenStable();

    const groupElement = fixture.nativeElement.querySelector('df-checkbox-group') as HTMLElement;
    const parent = groupElement.querySelector('df-checkbox-group-parent') as HTMLElement;
    const nestedCheckboxes = groupElement.querySelector('.df-nested-checkboxes') as HTMLElement;
    expect(nestedCheckboxes).not.toBeNull();
    expect(parent.parentElement).toBe(groupElement);
    expect(nestedCheckboxes.parentElement).toBe(groupElement);
    expect(Array.from(nestedCheckboxes.children).map((child) => child.tagName.toLowerCase())).toEqual([
      'df-checkbox',
      'df-checkbox'
    ]);
    expect(fixture.nativeElement.querySelector('.select-all-label')?.textContent).toContain('Select all');
    expect(groupElement.classList.contains('df-checkbox-group')).toBe(true);
    const group = fixture.debugElement.query(
      (debugElement) => debugElement.componentInstance instanceof DfCheckboxGroup
    ).componentInstance as DfCheckboxGroup;
    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    expect(inputs.map((input) => input.checked)).toEqual([false, true, false]);
    expect(inputs[0].indeterminate).toBe(true);
    expect(group['indeterminate']()).toBe(true);
    expect(inputs[0].closest('df-checkbox')?.classList.contains('df-checkbox-indeterminate')).toBe(true);

    inputs[0].checked = true;
    inputs[0].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.values()).toEqual([true, true]);
    expect(inputs[0].indeterminate).toBe(false);
    expect(group['indeterminate']()).toBe(false);

    inputs[2].checked = true;
    inputs[2].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.values()).toEqual([true, true]);

    fixture.componentInstance.values.set([false, true]);
    await fixture.whenStable();
    expect(inputs.map((input) => input.checked)).toEqual([false, false, true]);
    expect(inputs[0].indeterminate).toBe(true);
    expect(group['indeterminate']()).toBe(true);
  });

  it('coordinates a select-all click when its rendered state is derived from selected children', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupHost);
    await fixture.whenStable();

    fixture.componentInstance.values.set([true, true]);
    await fixture.whenStable();

    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    expect(inputs.map((input) => input.checked)).toEqual([true, true, true]);

    inputs[0].checked = false;
    inputs[0].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.values()).toEqual([false, false]);
  });

  it('coordinates individual reactive-form controls without becoming a ControlValueAccessor', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupFormHost);
    await fixture.whenStable();

    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    expect(inputs.map((input) => input.checked)).toEqual([false, true, false]);

    inputs[2].checked = true;
    inputs[2].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.form.getRawValue()).toEqual({ first: true, second: true });

    fixture.componentInstance.form.setValue({ first: false, second: true });
    await fixture.whenStable();
    expect(inputs.map((input) => input.checked)).toEqual([false, false, true]);
  });

  it('coordinates Signal Forms fields without becoming a Signal Forms control', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupSignalFormsHost);
    await fixture.whenStable();

    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    expect(inputs.map((input) => input.checked)).toEqual([false, true, false]);

    inputs[2].checked = true;
    inputs[2].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.model().channels).toEqual([true, true]);
  });

  it('propagates aggregate Signal Forms invalid state to its projected checkboxes', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupSignalFormsValidationHost);
    await fixture.whenStable();

    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    const group = fixture.nativeElement.querySelector('df-checkbox-group') as HTMLElement;
    const checkboxes: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('df-checkbox'));

    inputs[1].checked = false;
    inputs[1].dispatchEvent(new Event('change'));
    inputs[1].dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    expect(fixture.componentInstance.preferences.channels().touched()).toBe(true);
    expect(fixture.componentInstance.preferences.channels.option1().invalid()).toBe(true);
    expect(fixture.componentInstance.preferences.channels.option2().invalid()).toBe(true);
    expect(group.classList.contains('df-checkbox-group-invalid')).toBe(true);
    expect(checkboxes.every((checkbox) => checkbox.classList.contains('df-checkbox-invalid'))).toBe(true);
    expect(inputs.every((input) => input.getAttribute('aria-invalid') === 'true')).toBe(true);
    expect(fixture.nativeElement.querySelector('.df-error')?.textContent).toContain('Select at least one option.');

    inputs[1].checked = true;
    inputs[1].dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(group.classList.contains('df-checkbox-group-invalid')).toBe(false);
    expect(fixture.componentInstance.preferences.channels.option1().invalid()).toBe(false);
    expect(fixture.componentInstance.preferences.channels.option2().invalid()).toBe(false);
    expect(checkboxes.some((checkbox) => checkbox.classList.contains('df-checkbox-invalid'))).toBe(false);
    expect(fixture.nativeElement.querySelector('.df-error')).toBeNull();
  });

  it('propagates aggregate Reactive Forms validation state from its host FormGroup to projected checkboxes', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupReactiveFormsValidationHost);
    await fixture.whenStable();

    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    const group = fixture.nativeElement.querySelector('df-checkbox-group') as HTMLElement;
    const checkboxes: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('df-checkbox'));
    const controls = fixture.componentInstance.form.controls.channels.controls;

    inputs[0].dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(fixture.componentInstance.form.controls.channels.touched).toBe(true);

    inputs[1].checked = false;
    inputs[1].dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(group.classList.contains('df-checkbox-group-invalid')).toBe(true);
    expect(controls.option1.errors).toEqual({ atLeastOneChecked: true });
    expect(controls.option2.errors).toEqual({ atLeastOneChecked: true });
    expect(checkboxes.every((checkbox) => checkbox.classList.contains('df-checkbox-invalid'))).toBe(true);
    expect(inputs.every((input) => input.getAttribute('aria-invalid') === 'true')).toBe(true);
    expect(fixture.nativeElement.querySelector('.df-error')?.textContent).toContain('Select at least one option.');

    inputs[2].checked = true;
    inputs[2].dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(group.classList.contains('df-checkbox-group-invalid')).toBe(false);
    expect(controls.option1.errors).toBeNull();
    expect(controls.option2.errors).toBeNull();
    expect(checkboxes.some((checkbox) => checkbox.classList.contains('df-checkbox-invalid'))).toBe(false);
    expect(fixture.nativeElement.querySelector('.df-error')).toBeNull();
  });

  it('marks the aggregate Signal Forms field touched when the unbound select-all checkbox blurs', async () => {
    const fixture = TestBed.createComponent(CheckboxGroupSignalFormsValidationHost);
    await fixture.whenStable();

    const inputs: HTMLInputElement[] = Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));
    inputs[0].dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    expect(fixture.componentInstance.preferences.channels().touched()).toBe(true);
  });
});

describe('atLeastOneChecked', () => {
  it('requires a selected checkbox value', async () => {
    const fixture = TestBed.createComponent(CheckboxAtLeastOneCheckedHost);
    await fixture.whenStable();

    const channels = fixture.componentInstance.preferences.channels;
    const errors = channels().errors();
    expect(errors).toMatchObject([{ kind: 'atLeastOneChecked' }]);
    expect(errors).toHaveLength(1);
    expect(channels.option1().invalid()).toBe(true);
    expect(channels.option2().invalid()).toBe(true);

    fixture.componentInstance.model.set({ channels: { option1: true, option2: false } });
    await fixture.whenStable();
    expect(channels().valid()).toBe(true);
    expect(channels.option1().valid()).toBe(true);
    expect(channels.option2().valid()).toBe(true);

    fixture.componentInstance.model.set({ channels: { option1: false, option2: false } });
    await fixture.whenStable();
    expect(channels().errors()).toMatchObject([{ kind: 'atLeastOneChecked' }]);
    expect(channels.option1().invalid()).toBe(true);
    expect(channels.option2().invalid()).toBe(true);
  });
});

describe('DfCheckboxGroup automatic select-all coordination', () => {
  const inputsOf = (fixture: { nativeElement: HTMLElement }): HTMLInputElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll('input.df-checkbox-input'));

  it('derives and writes child Signal Forms fields through a group-owned select-all checkbox', async () => {
    @Component({
      template: `
        <df-form-field>
          <df-label>Preferences</df-label>
          <df-checkbox-group>
            <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
            <df-checkbox [formField]="preferences.option1">Option 1</df-checkbox>
            <df-checkbox [formField]="preferences.option2">Option 2</df-checkbox>
            <df-checkbox [formField]="preferences.option3">Option 3</df-checkbox>
          </df-checkbox-group>
        </df-form-field>
      `,
      imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfFormField, DfLabel, FormField]
    })
    class SignalFormsHost {
      readonly model = signal({ option1: false, option2: true, option3: false });
      readonly preferences = form(this.model);
    }

    const fixture = TestBed.createComponent(SignalFormsHost);
    await fixture.whenStable();

    const inputs = inputsOf(fixture);
    expect(inputs.map((input) => input.checked)).toEqual([false, false, true, false]);
    expect(inputs[0].indeterminate).toBe(true);

    inputs[0].checked = true;
    inputs[0].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.model()).toEqual({ option1: true, option2: true, option3: true });
    expect(inputs[0].checked).toBe(true);
    expect(inputs[0].indeterminate).toBe(false);

    inputs[3].checked = false;
    inputs[3].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(inputs[0].checked).toBe(false);
    expect(inputs[0].indeterminate).toBe(true);
  });

  it('derives and writes child Reactive Forms controls through a group-owned select-all checkbox', async () => {
    @Component({
      template: `
        <form [formGroup]="preferences">
          <df-form-field>
            <df-label>Preferences</df-label>
            <df-checkbox-group>
              <df-checkbox-group-parent>Select all</df-checkbox-group-parent>
              <df-checkbox formControlName="option1">Option 1</df-checkbox>
              <df-checkbox formControlName="option2">Option 2</df-checkbox>
              <df-checkbox formControlName="option3">Option 3</df-checkbox>
            </df-checkbox-group>
          </df-form-field>
        </form>
      `,
      imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfFormField, DfLabel, ReactiveFormsModule]
    })
    class ReactiveFormsHost {
      readonly preferences = new FormGroup({
        option1: new FormControl(false, { nonNullable: true }),
        option2: new FormControl(true, { nonNullable: true }),
        option3: new FormControl(false, { nonNullable: true })
      });
    }

    const fixture = TestBed.createComponent(ReactiveFormsHost);
    await fixture.whenStable();

    const inputs = inputsOf(fixture);
    expect(inputs.map((input) => input.checked)).toEqual([false, false, true, false]);
    expect(inputs[0].indeterminate).toBe(true);

    inputs[0].checked = true;
    inputs[0].dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.preferences.getRawValue()).toEqual({
      option1: true,
      option2: true,
      option3: true
    });

    fixture.componentInstance.preferences.controls.option2.setValue(false);
    await fixture.whenStable();
    expect(inputs[0].checked).toBe(false);
    expect(inputs[0].indeterminate).toBe(true);
  });
});
