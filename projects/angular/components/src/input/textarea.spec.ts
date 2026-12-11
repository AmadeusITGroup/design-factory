import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { DfTextArea } from './textarea';

@Component({
  selector: 'app-plain-textarea',
  template: `<textarea dfTextArea></textarea>`,
  imports: [DfTextArea]
})
class PlainTextAreaComponent {}

@Component({
  selector: 'app-custom-id-textarea',
  template: `<textarea dfTextArea id="custom-id"></textarea>`,
  imports: [DfTextArea]
})
class CustomIdTextAreaComponent {}

@Component({
  selector: 'app-reactive-textarea',
  template: `<textarea dfTextArea [formControl]="control"></textarea>`,
  imports: [DfTextArea, ReactiveFormsModule]
})
class ReactiveTextAreaComponent {
  control = new FormControl('', Validators.required);
}

@Component({
  selector: 'app-ngmodel-textarea',
  template: `<textarea dfTextArea [(ngModel)]="value" required></textarea>`,
  imports: [DfTextArea, FormsModule]
})
class NgModelTextAreaComponent {
  value = '';
}

@Component({
  selector: 'app-valid-textarea',
  template: `<textarea dfTextArea [formControl]="control"></textarea>`,
  imports: [DfTextArea, ReactiveFormsModule]
})
class ValidTextAreaComponent {
  control = new FormControl('valid');
}

describe('DfTextArea', () => {
  it('has the df-textarea host class', async () => {
    const fixture = TestBed.createComponent(PlainTextAreaComponent);
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea.classList.contains('df-textarea')).toBe(true);
  });

  it('has a generated id by default', async () => {
    const fixture = TestBed.createComponent(PlainTextAreaComponent);
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea.getAttribute('id')).toMatch(/^dfId-\d+$/);
  });

  it('uses a custom id when provided', async () => {
    const fixture = TestBed.createComponent(CustomIdTextAreaComponent);
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea.getAttribute('id')).toBe('custom-id');
  });

  it('does not set aria-describedby when describedByIds is empty', async () => {
    const fixture = TestBed.createComponent(PlainTextAreaComponent);
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea.getAttribute('aria-describedby')).toBeNull();
  });

  it('does not set aria-invalid when there is no form control', async () => {
    const fixture = TestBed.createComponent(PlainTextAreaComponent);
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea.getAttribute('aria-invalid')).toBeNull();
  });

  it('does not have df-textarea-invalid class when there is no form control', async () => {
    const fixture = TestBed.createComponent(PlainTextAreaComponent);
    await fixture.whenStable();

    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea.classList.contains('df-textarea-invalid')).toBe(false);
  });

  describe('with reactive form control', () => {
    it('does not apply invalid state when control is untouched', async () => {
      const fixture = TestBed.createComponent(ReactiveTextAreaComponent);
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
      expect(textarea.classList.contains('df-textarea-invalid')).toBe(false);
      expect(textarea.getAttribute('aria-invalid')).toBeNull();
    });

    it('applies invalid state when control is invalid and touched', async () => {
      const fixture = TestBed.createComponent(ReactiveTextAreaComponent);
      const control = fixture.componentInstance.control;
      control.markAsTouched();
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
      expect(textarea.classList.contains('df-textarea-invalid')).toBe(true);
      expect(textarea.getAttribute('aria-invalid')).toBe('true');
    });

    it('removes invalid state when control becomes valid', async () => {
      const fixture = TestBed.createComponent(ReactiveTextAreaComponent);
      const control = fixture.componentInstance.control;
      control.markAsTouched();
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
      expect(textarea.classList.contains('df-textarea-invalid')).toBe(true);

      control.setValue('filled');
      await fixture.whenStable();
      expect(textarea.classList.contains('df-textarea-invalid')).toBe(false);
      expect(textarea.getAttribute('aria-invalid')).toBeNull();
    });

    it('sets aria-required from the required validator', async () => {
      const fixture = TestBed.createComponent(ReactiveTextAreaComponent);
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
      expect(textarea.getAttribute('aria-required')).toBe('true');
    });

    it('does not set aria-required when no required validator', async () => {
      const fixture = TestBed.createComponent(ValidTextAreaComponent);
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
      expect(textarea.getAttribute('aria-required')).toBeNull();
    });
  });

  describe('with ngModel', () => {
    it('sets aria-required when required attribute is present', async () => {
      const fixture = TestBed.createComponent(NgModelTextAreaComponent);
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
      expect(textarea.getAttribute('aria-required')).toBe('true');
    });

    it('applies invalid state when ngModel control is invalid and touched', async () => {
      const fixture = TestBed.createComponent(NgModelTextAreaComponent);
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
      textarea.dispatchEvent(new Event('blur'));
      await fixture.whenStable();

      expect(textarea.classList.contains('df-textarea-invalid')).toBe(true);
      expect(textarea.getAttribute('aria-invalid')).toBe('true');
    });

    it('removes invalid state when ngModel value becomes valid', async () => {
      const fixture = TestBed.createComponent(NgModelTextAreaComponent);
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
      textarea.dispatchEvent(new Event('blur'));
      await fixture.whenStable();
      expect(textarea.classList.contains('df-textarea-invalid')).toBe(true);

      textarea.value = 'hello';
      textarea.dispatchEvent(new Event('input'));
      await fixture.whenStable();
      expect(textarea.classList.contains('df-textarea-invalid')).toBe(false);
      expect(textarea.getAttribute('aria-invalid')).toBeNull();
    });
  });
});
