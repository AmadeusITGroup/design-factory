import { Component, input, model } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DfFormField } from '@design-factory/angular/form-field';
import { describe, expect, it } from 'vitest';
import { DfInput, DfNumberInput } from './input';
import { DfAddonEnd, DfAddonStart, DfAddonText, DfInputClear, DfInputGroup } from './input-group';

@Component({
  selector: 'app-basic-input-group',
  template: `<df-input-group><input dfInput /></df-input-group>`,
  imports: [DfInputGroup, DfInput]
})
class BasicInputGroupComponent {}

@Component({
  selector: 'app-sized-input-group',
  template: `<df-input-group [size]="size()"><input dfInput /></df-input-group>`,
  imports: [DfInputGroup, DfInput]
})
class SizedInputGroupComponent {
  readonly size = input<'sm' | 'md' | 'lg'>('sm');
}

@Component({
  selector: 'app-form-field-input-group',
  template: `
    <df-form-field [size]="size()">
      <df-input-group><input dfInput /></df-input-group>
    </df-form-field>
  `,
  imports: [DfFormField, DfInputGroup, DfInput]
})
class FormFieldInputGroupComponent {
  readonly size = input<'sm' | 'md' | 'lg'>('lg');
}

@Component({
  selector: 'app-addon-input-group',
  template: `
    <df-input-group [size]="size()">
      <button dfAddonStart>start</button>
      <input dfInput />
      <df-addon-text dfAddonEnd>%</df-addon-text>
    </df-input-group>
  `,
  imports: [DfInputGroup, DfInput, DfAddonStart, DfAddonEnd, DfAddonText]
})
class AddonInputGroupComponent {
  readonly size = input<'sm' | 'md' | 'lg'>();
}

@Component({
  selector: 'app-clear-input-group',
  template: `
    <df-input-group [size]="size()">
      <input dfInput [(value)]="value" [disabled]="disabled()" [readonly]="readonly()" />
      @if (ariaLabel(); as label) {
        <df-input-clear dfAddonEnd [aria-label]="label" />
      } @else {
        <df-input-clear dfAddonEnd />
      }
    </df-input-group>
  `,
  imports: [DfInputGroup, DfInput, DfInputClear]
})
class ClearInputGroupComponent {
  readonly size = input<'sm' | 'md' | 'lg'>();
  readonly value = model('');
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly ariaLabel = input<string>();
}

@Component({
  selector: 'app-clear-number-input-group',
  template: `
    <df-input-group>
      <input dfNumberInput [(value)]="value" />
      <df-input-clear dfAddonEnd />
    </df-input-group>
  `,
  imports: [DfInputGroup, DfNumberInput, DfInputClear]
})
class ClearNumberInputGroupComponent {
  readonly value = model<number | null>(null);
}

describe('DfInputGroup', () => {
  it('has the df-input-group host class', async () => {
    const fixture = TestBed.createComponent(BasicInputGroupComponent);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('df-input-group') as HTMLElement;
    expect(group.classList.contains('df-input-group')).toBe(true);
    expect(group.classList.contains('df-input-group-sm')).toBe(false);
    expect(group.classList.contains('df-input-group-lg')).toBe(false);
  });

  it('applies the sm size class', async () => {
    const fixture = TestBed.createComponent(SizedInputGroupComponent);
    fixture.componentRef.setInput('size', 'sm');
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('df-input-group') as HTMLElement;
    expect(group.classList.contains('df-input-group-sm')).toBe(true);
  });

  it('applies the lg size class', async () => {
    const fixture = TestBed.createComponent(SizedInputGroupComponent);
    fixture.componentRef.setInput('size', 'lg');
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('df-input-group') as HTMLElement;
    expect(group.classList.contains('df-input-group-lg')).toBe(true);
  });

  it('falls back to the parent form field size when no size is set', async () => {
    const fixture = TestBed.createComponent(FormFieldInputGroupComponent);
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('df-input-group') as HTMLElement;
    expect(group.classList.contains('df-input-group-lg')).toBe(true);
  });

  it('prefers its own size over the parent form field size', async () => {
    const fixture = TestBed.createComponent(FormFieldInputGroupComponent);
    fixture.componentRef.setInput('size', 'sm');
    await fixture.whenStable();

    const group = fixture.nativeElement.querySelector('df-input-group') as HTMLElement;
    expect(group.classList.contains('df-input-group-lg')).toBe(false);
  });

  it('projects addon start and end content', async () => {
    const fixture = TestBed.createComponent(AddonInputGroupComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('[dfAddonStart]') as HTMLElement;
    const addonText = fixture.nativeElement.querySelector('df-addon-text') as HTMLElement;
    expect(button.classList.contains('df-addon')).toBe(true);
    expect(addonText.classList.contains('df-addon')).toBe(true);
    expect(addonText.classList.contains('df-addon-text')).toBe(true);
  });

  it('focuses the input when the input container is clicked', async () => {
    const fixture = TestBed.createComponent(BasicInputGroupComponent);
    await fixture.whenStable();

    const container = fixture.nativeElement.querySelector('.df-input-container') as HTMLElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    container.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await fixture.whenStable();

    expect(document.activeElement).toBe(input);
  });
});

describe('DfAddonText', () => {
  it('has no size class by default', async () => {
    const fixture = TestBed.createComponent(AddonInputGroupComponent);
    await fixture.whenStable();

    const addonText = fixture.nativeElement.querySelector('df-addon-text') as HTMLElement;
    expect(addonText.classList.contains('df-addon-text-sm')).toBe(false);
    expect(addonText.classList.contains('df-addon-text-lg')).toBe(false);
  });

  it('applies the sm size class matching the input group size', async () => {
    const fixture = TestBed.createComponent(AddonInputGroupComponent);
    fixture.componentRef.setInput('size', 'sm');
    await fixture.whenStable();

    const addonText = fixture.nativeElement.querySelector('df-addon-text') as HTMLElement;
    expect(addonText.classList.contains('df-addon-text-sm')).toBe(true);
    expect(addonText.classList.contains('df-addon-text-lg')).toBe(false);
  });

  it('applies the lg size class matching the input group size', async () => {
    const fixture = TestBed.createComponent(AddonInputGroupComponent);
    fixture.componentRef.setInput('size', 'lg');
    await fixture.whenStable();

    const addonText = fixture.nativeElement.querySelector('df-addon-text') as HTMLElement;
    expect(addonText.classList.contains('df-addon-text-sm')).toBe(false);
    expect(addonText.classList.contains('df-addon-text-lg')).toBe(true);
  });
});

describe('DfInputClear', () => {
  it('does not render a button when the input value is empty', async () => {
    const fixture = TestBed.createComponent(ClearInputGroupComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button');
    expect(button).toBeNull();
  });

  it('renders a button when the input has a value', async () => {
    const fixture = TestBed.createComponent(ClearInputGroupComponent);
    fixture.componentRef.setInput('value', 'hello');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button');
    expect(button).not.toBeNull();
  });

  it('uses a default aria-label', async () => {
    const fixture = TestBed.createComponent(ClearInputGroupComponent);
    fixture.componentRef.setInput('value', 'hello');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button') as HTMLButtonElement;
    expect(button.getAttribute('aria-label')).toBe('Clear input');
  });

  it('uses a custom aria-label when provided', async () => {
    const fixture = TestBed.createComponent(ClearInputGroupComponent);
    fixture.componentRef.setInput('value', 'hello');
    fixture.componentRef.setInput('ariaLabel', 'Reset field');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button') as HTMLButtonElement;
    expect(button.getAttribute('aria-label')).toBe('Reset field');
  });

  it('applies the input group size to the clear button', async () => {
    const fixture = TestBed.createComponent(ClearInputGroupComponent);
    fixture.componentRef.setInput('value', 'hello');
    fixture.componentRef.setInput('size', 'lg');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-lg')).toBe(true);
  });

  it('is disabled when the input is disabled', async () => {
    const fixture = TestBed.createComponent(ClearInputGroupComponent);
    fixture.componentRef.setInput('value', 'hello');
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });

  it('is disabled when the input is readonly', async () => {
    const fixture = TestBed.createComponent(ClearInputGroupComponent);
    fixture.componentRef.setInput('value', 'hello');
    fixture.componentRef.setInput('readonly', true);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });

  it('clears the input value and refocuses the input when clicked', async () => {
    const fixture = TestBed.createComponent(ClearInputGroupComponent);
    fixture.componentRef.setInput('value', 'hello');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button') as HTMLButtonElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe('');
    expect(document.activeElement).toBe(input);
  });

  it('renders a clear button when a number input value is zero', async () => {
    const fixture = TestBed.createComponent(ClearNumberInputGroupComponent);
    fixture.componentRef.setInput('value', 0);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button');
    expect(button).not.toBeNull();
  });

  it('clears a number input value to null and refocuses the input', async () => {
    const fixture = TestBed.createComponent(ClearNumberInputGroupComponent);
    fixture.componentRef.setInput('value', 12.5);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('df-input-clear button') as HTMLButtonElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBeNull();
    expect(document.activeElement).toBe(input);
  });
});
