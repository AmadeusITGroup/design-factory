import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { disabled, type FormCheckboxControl, form, FormField, required } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';
import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from './toggle';

@Component({
  template: `<df-toggle [formControl]="control">{{ control.value ? 'On' : 'Off' }}</df-toggle>`,
  imports: [DfToggle, ReactiveFormsModule]
})
class ToggleFormHost {
  control = new FormControl(false);
  toggle = viewChild.required(DfToggle);
}

@Component({
  template: `<df-toggle [formField]="signalForm.connected">
    {{ signalForm.connected().value() ? 'On' : 'Off' }}
  </df-toggle>`,
  imports: [DfToggle, FormField]
})
class ToggleSignalFormHost {
  readonly model = signal({ connected: false });
  readonly disableConnected = signal(false);
  readonly signalForm = form(this.model, (path) => {
    disabled(path.connected, { when: () => this.disableConnected() });
  });
}

@Component({
  template: `<df-toggle [checked]="value()">{{ value() ? 'On' : 'Off' }}</df-toggle>`,
  imports: [DfToggle]
})
class ProjectionHost {
  readonly value = signal(false);
}

describe('DfToggle', () => {
  const getInput = (fixture: { nativeElement: HTMLElement }): HTMLInputElement =>
    fixture.nativeElement.querySelector('input.df-toggle-input')!;

  it('renders a switch-role checkbox', async () => {
    const fixture = TestBed.createComponent(DfToggle);
    await fixture.whenStable();

    const input = getInput(fixture);
    expect(input.type).toBe('checkbox');
    expect(input.getAttribute('role')).toBe('switch');
  });

  describe('id', () => {
    it('auto-generates an id on the internal input', async () => {
      const fixture = TestBed.createComponent(DfToggle);
      await fixture.whenStable();

      expect(getInput(fixture).id).toMatch(/^dfId-\d+$/);
    });

    it('forwards a consumer-supplied id onto the internal input', async () => {
      const fixture = TestBed.createComponent(DfToggle);
      fixture.componentRef.setInput('id', 'custom-toggle');
      await fixture.whenStable();

      expect(getInput(fixture).id).toBe('custom-toggle');
    });

    it('does not duplicate the id onto the host element', async () => {
      @Component({
        template: `<df-toggle id="custom-toggle"></df-toggle>`,
        imports: [DfToggle]
      })
      class IdHost {}

      const fixture = TestBed.createComponent(IdHost);
      await fixture.whenStable();

      const host = fixture.nativeElement.querySelector('df-toggle') as HTMLElement;
      expect(host.hasAttribute('id')).toBe(false);
      expect((host.querySelector('input.df-toggle-input') as HTMLInputElement).id).toBe('custom-toggle');
    });
  });

  describe('aria forwarding', () => {
    it('omits aria-label and aria-labelledby when no label is associated', async () => {
      const fixture = TestBed.createComponent(DfToggle);
      await fixture.whenStable();

      const input = getInput(fixture);
      const content = fixture.nativeElement.querySelector('.df-toggle-content') as HTMLElement;
      expect(input.hasAttribute('aria-label')).toBe(false);
      // The projected content describes state, not purpose, so it never becomes the accessible name.
      expect(input.hasAttribute('aria-labelledby')).toBe(false);
      expect(input.getAttribute('aria-describedby')).toBe(content.id);
    });

    it('forwards aria-label and aria-labelledby to the internal input and strips them off the host', async () => {
      @Component({
        template: `<df-toggle aria-label="Wifi" aria-labelledby="wifi-label"></df-toggle>`,
        imports: [DfToggle]
      })
      class AriaHost {}

      const fixture = TestBed.createComponent(AriaHost);
      await fixture.whenStable();

      const host = fixture.nativeElement.querySelector('df-toggle') as HTMLElement;
      const input = host.querySelector('input.df-toggle-input') as HTMLInputElement;

      expect(input.getAttribute('aria-label')).toBe('Wifi');
      expect(input.getAttribute('aria-labelledby')).toBe('wifi-label');
      expect(host.hasAttribute('aria-label')).toBe(false);
      expect(host.hasAttribute('aria-labelledby')).toBe(false);
    });

    it('exposes projected content as aria-describedby when aria-labelledby is set', async () => {
      @Component({
        template: `
          <span id="connection-label">Connection</span>
          <df-toggle aria-labelledby="connection-label">{{ value() ? 'Enabled' : 'Disabled' }}</df-toggle>
        `,
        imports: [DfToggle]
      })
      class LabelledbyHost {
        readonly value = signal(false);
      }

      const fixture = TestBed.createComponent(LabelledbyHost);
      await fixture.whenStable();

      const input = getInput(fixture);
      const content = fixture.nativeElement.querySelector('.df-toggle-content') as HTMLElement;

      expect(content.id).toMatch(/^dfId-\d+$/);
      expect(input.getAttribute('aria-labelledby')).toBe('connection-label');
      expect(input.getAttribute('aria-describedby')).toBe(content.id);
      expect(content.textContent?.trim()).toBe('Disabled');

      fixture.componentInstance.value.set(true);
      await fixture.whenStable();
      expect(content.textContent?.trim()).toBe('Enabled');
      expect(input.getAttribute('aria-labelledby')).toBe('connection-label');
      expect(input.getAttribute('aria-describedby')).toBe(content.id);
    });

    it('keeps aria-label as the accessible name and does not emit aria-labelledby', async () => {
      @Component({
        template: `<df-toggle aria-label="Connection">Disconnected</df-toggle>`,
        imports: [DfToggle]
      })
      class AriaLabelOnlyHost {}

      const fixture = TestBed.createComponent(AriaLabelOnlyHost);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input.df-toggle-input') as HTMLInputElement;
      const content = fixture.nativeElement.querySelector('.df-toggle-content') as HTMLElement;
      expect(input.getAttribute('aria-label')).toBe('Connection');
      // aria-labelledby wins over aria-label, so emitting it here would rename the switch
      // to the state text ("Disconnected") instead of its purpose ("Connection").
      expect(input.hasAttribute('aria-labelledby')).toBe(false);
      expect(input.getAttribute('aria-describedby')).toBe(content.id);
    });

    it('gives each toggle instance a distinct content id', async () => {
      @Component({
        template: `
          <df-toggle aria-labelledby="a">On</df-toggle>
          <df-toggle aria-labelledby="b">Off</df-toggle>
        `,
        imports: [DfToggle]
      })
      class TwoTogglesHost {}

      const fixture = TestBed.createComponent(TwoTogglesHost);
      await fixture.whenStable();

      const host = fixture.nativeElement as HTMLElement;
      const first = host.querySelector('df-toggle:first-of-type .df-toggle-content') as HTMLElement;
      const second = host.querySelector('df-toggle:last-of-type .df-toggle-content') as HTMLElement;
      expect(first.id).not.toBe(second.id);
    });
  });

  it('applies size classes on the host', async () => {
    const fixture = TestBed.createComponent(DfToggle);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList.contains('df-toggle')).toBe(true);
    expect(host.classList.contains('df-toggle-sm')).toBe(false);
    expect(host.classList.contains('df-toggle-lg')).toBe(false);

    fixture.componentRef.setInput('size', 'sm');
    await fixture.whenStable();
    expect(host.classList.contains('df-toggle-sm')).toBe(true);

    fixture.componentRef.setInput('size', 'lg');
    await fixture.whenStable();
    expect(host.classList.contains('df-toggle-lg')).toBe(true);
    expect(host.classList.contains('df-toggle-sm')).toBe(false);
  });

  it('updates the checked model when the user toggles the input', async () => {
    const fixture = TestBed.createComponent(DfToggle);
    await fixture.whenStable();

    const input = getInput(fixture);
    input.checked = true;
    input.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(fixture.componentInstance.checked()).toBe(true);
  });

  it('reflects the checked input onto the native element', async () => {
    const fixture = TestBed.createComponent(DfToggle);
    fixture.componentRef.setInput('checked', true);
    await fixture.whenStable();

    expect(getInput(fixture).checked).toBe(true);
  });

  describe('@angular/forms integration', () => {
    it('writes value from a form control', async () => {
      const fixture = TestBed.createComponent(ToggleFormHost);
      await fixture.whenStable();

      fixture.componentInstance.control.setValue(true);
      await fixture.whenStable();

      expect(getInput(fixture).checked).toBe(true);
    });

    it('emits to the form control on user change', async () => {
      const fixture = TestBed.createComponent(ToggleFormHost);
      await fixture.whenStable();

      const input = getInput(fixture);
      input.checked = true;
      input.dispatchEvent(new Event('change'));
      await fixture.whenStable();

      expect(fixture.componentInstance.control.value).toBe(true);
    });

    it('disables the native input when the form control is disabled', async () => {
      const fixture = TestBed.createComponent(ToggleFormHost);
      await fixture.whenStable();

      fixture.componentInstance.control.disable();
      await fixture.whenStable();

      expect(getInput(fixture).disabled).toBe(true);
    });

    it('re-enables when the form control is enabled', async () => {
      const fixture = TestBed.createComponent(ToggleFormHost);
      fixture.componentInstance.control.disable();
      await fixture.whenStable();
      expect(getInput(fixture).disabled).toBe(true);

      fixture.componentInstance.control.enable();
      await fixture.whenStable();
      expect(getInput(fixture).disabled).toBe(false);
    });

    it('marks the form control as touched on blur', async () => {
      const fixture = TestBed.createComponent(ToggleFormHost);
      await fixture.whenStable();
      expect(fixture.componentInstance.control.touched).toBe(false);

      getInput(fixture).dispatchEvent(new Event('blur'));
      await fixture.whenStable();

      expect(fixture.componentInstance.control.touched).toBe(true);
    });

    it('keeps working with [(ngModel)]', async () => {
      @Component({
        template: `<df-toggle [(ngModel)]="connected"></df-toggle>`,
        imports: [DfToggle, FormsModule]
      })
      class NgModelHost {
        connected = false;
      }

      const fixture = TestBed.createComponent(NgModelHost);
      await fixture.whenStable();

      const input = getInput(fixture);
      input.checked = true;
      input.dispatchEvent(new Event('change'));
      await fixture.whenStable();

      expect(fixture.componentInstance.connected).toBe(true);
    });
  });

  it('emits the touch output on blur', async () => {
    const fixture = TestBed.createComponent(DfToggle);
    await fixture.whenStable();

    let touched = 0;
    fixture.componentInstance.touch.subscribe(() => touched++);

    getInput(fixture).dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    expect(touched).toBe(1);
  });

  it('moves focus onto the internal input', async () => {
    const fixture = TestBed.createComponent(DfToggle);
    await fixture.whenStable();

    fixture.componentInstance.focus();

    expect(document.activeElement).toBe(getInput(fixture));
  });

  describe('signal forms', () => {
    it('checks the native input when the bound field value is set', async () => {
      const fixture = TestBed.createComponent(ToggleSignalFormHost);
      await fixture.whenStable();
      expect(getInput(fixture).checked).toBe(false);

      fixture.componentInstance.signalForm.connected().value.set(true);
      await fixture.whenStable();

      expect(getInput(fixture).checked).toBe(true);
    });

    it('updates the bound field value on user change', async () => {
      const fixture = TestBed.createComponent(ToggleSignalFormHost);
      await fixture.whenStable();

      const input = getInput(fixture);
      input.checked = true;
      input.dispatchEvent(new Event('change'));
      await fixture.whenStable();

      expect(fixture.componentInstance.signalForm.connected().value()).toBe(true);
    });

    it('marks the bound field as touched on blur', async () => {
      const fixture = TestBed.createComponent(ToggleSignalFormHost);
      await fixture.whenStable();
      expect(fixture.componentInstance.signalForm.connected().touched()).toBe(false);

      getInput(fixture).dispatchEvent(new Event('blur'));
      await fixture.whenStable();

      expect(fixture.componentInstance.signalForm.connected().touched()).toBe(true);
    });

    it('disables the native input from a signal-forms disabled() rule', async () => {
      const fixture = TestBed.createComponent(ToggleSignalFormHost);
      await fixture.whenStable();
      expect(getInput(fixture).disabled).toBe(false);

      fixture.componentInstance.disableConnected.set(true);
      await fixture.whenStable();
      expect(getInput(fixture).disabled).toBe(true);

      fixture.componentInstance.disableConnected.set(false);
      await fixture.whenStable();
      expect(getInput(fixture).disabled).toBe(false);
    });

    it('focuses the native input when the bound field is focused', async () => {
      // Goes through the field API rather than calling `focus()` directly, so it also covers the
      // contract wiring: without a `focus()` method Angular would fall back to focusing the host
      // `<df-toggle>`, which is not focusable, and nothing would happen.
      const fixture = TestBed.createComponent(ToggleSignalFormHost);
      await fixture.whenStable();

      fixture.componentInstance.signalForm.connected().focusBoundControl();

      expect(document.activeElement).toBe(getInput(fixture));
    });

    it('satisfies the FormCheckboxControl contract', () => {
      // Declared on the class, so the compiler enforces it. Asserted at runtime too, because the
      // contract members are the ones Angular's custom-control path binds to: `checked` must be a
      // writable model and `value` must stay absent (the contract reserves it for
      // `FormValueControl`).
      const control: FormCheckboxControl = TestBed.createComponent(DfToggle).componentInstance;
      expect(typeof control.checked.set).toBe('function');
      expect(control.value).toBeUndefined();
    });

    it('projects content driven by the bound field value', async () => {
      const fixture = TestBed.createComponent(ToggleSignalFormHost);
      await fixture.whenStable();

      const content = fixture.nativeElement.querySelector('.df-toggle-content') as HTMLElement;
      expect(content.textContent?.trim()).toBe('Off');

      fixture.componentInstance.signalForm.connected().value.set(true);
      await fixture.whenStable();
      expect(content.textContent?.trim()).toBe('On');
    });

    it('rejects combining [formField] with a legacy form directive', () => {
      @Component({
        template: `<df-toggle [formField]="signalForm.connected" [formControl]="control"></df-toggle>`,
        imports: [DfToggle, FormField, ReactiveFormsModule]
      })
      class BothBindingsHost {
        readonly model = signal({ connected: false });
        readonly signalForm = form(this.model);
        readonly control = new FormControl(false);
      }

      // Both directives claim `DfToggle` as their control, so Angular itself rejects the
      // combination while creating the template - before any `DfToggle` code runs. The component
      // cannot intercept this or downgrade it to a warning.
      expect(() => TestBed.createComponent(BothBindingsHost)).toThrow(/NG01913/);
    });
  });

  describe('disabled', () => {
    it('disables the input when [disabled] is true and there is no form control', async () => {
      const fixture = TestBed.createComponent(DfToggle);
      fixture.componentRef.setInput('disabled', true);
      await fixture.whenStable();

      expect(getInput(fixture).disabled).toBe(true);
    });

    it('lets the form control drive the disabled input, with no [disabled] binding present', async () => {
      const fixture = TestBed.createComponent(ToggleFormHost);
      await fixture.whenStable();
      expect(getInput(fixture).disabled).toBe(false);

      // Angular's custom-control integration writes the control's disabled state into the
      // `disabled` input, so the form owns it - there is no separate CVA-driven channel.
      fixture.componentInstance.control.disable();
      await fixture.whenStable();
      expect(getInput(fixture).disabled).toBe(true);
      expect(fixture.componentInstance.toggle().disabled()).toBe(true);

      fixture.componentInstance.control.enable();
      await fixture.whenStable();
      expect(getInput(fixture).disabled).toBe(false);
      expect(fixture.componentInstance.toggle().disabled()).toBe(false);
    });

    it('honors a FormControl created in the disabled state', async () => {
      @Component({
        template: `<df-toggle [formControl]="control"></df-toggle>`,
        imports: [DfToggle, ReactiveFormsModule]
      })
      class DisabledAtCreationHost {
        control = new FormControl({ value: false, disabled: true });
      }

      const fixture = TestBed.createComponent(DisabledAtCreationHost);
      await fixture.whenStable();

      expect(getInput(fixture).disabled).toBe(true);
    });
  });

  describe('DfFormFieldControl integration', () => {
    it('associates a standalone df-label through aria-labelledby, without a native for', async () => {
      @Component({
        template: `<df-label [for]="toggle">Connection</df-label><df-toggle #toggle>On</df-toggle>`,
        imports: [DfLabel, DfToggle]
      })
      class LabelForHost {}

      const fixture = TestBed.createComponent(LabelForHost);
      await fixture.whenStable();

      const input = getInput(fixture);
      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      const content = fixture.nativeElement.querySelector('.df-toggle-content') as HTMLElement;

      // labelAssociatedThroughFor is false: the accessible name comes from aria-labelledby, not `for`.
      expect(label.hasAttribute('for')).toBe(false);
      expect(input.getAttribute('aria-labelledby')).toBe(label.id);
      expect(input.getAttribute('aria-describedby')).toBe(content.id);
    });

    it('works inside a df-form-field, inheriting size and exposing hint ids', async () => {
      @Component({
        template: `
          <df-form-field size="lg">
            <df-label>Connection</df-label>
            <df-toggle>On</df-toggle>
            <df-hint>Toggling reconnects immediately.</df-hint>
          </df-form-field>
        `,
        imports: [DfFormField, DfLabel, DfHint, DfToggle]
      })
      class FormFieldHost {}

      const fixture = TestBed.createComponent(FormFieldHost);
      await fixture.whenStable();

      const input = getInput(fixture);
      const host = fixture.nativeElement.querySelector('df-toggle') as HTMLElement;
      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      const content = fixture.nativeElement.querySelector('.df-toggle-content') as HTMLElement;
      const hint = fixture.nativeElement.querySelector('df-hint') as HTMLElement;

      expect(input.getAttribute('aria-labelledby')).toBe(label.id);
      // Projected content first, then the form-field hint.
      expect(input.getAttribute('aria-describedby')).toBe(`${content.id} ${hint.id}`);
      // Size is inherited from the parent form field.
      expect(host.classList.contains('df-toggle-lg')).toBe(true);
    });

    it('lets an explicit size input win over the parent form field size', async () => {
      @Component({
        template: `
          <df-form-field size="lg"><df-label>Connection</df-label><df-toggle size="sm">On</df-toggle></df-form-field>
        `,
        imports: [DfFormField, DfLabel, DfToggle]
      })
      class SizeOverrideHost {}

      const fixture = TestBed.createComponent(SizeOverrideHost);
      await fixture.whenStable();

      const host = fixture.nativeElement.querySelector('df-toggle') as HTMLElement;
      expect(host.classList.contains('df-toggle-sm')).toBe(true);
      expect(host.classList.contains('df-toggle-lg')).toBe(false);
    });

    it('drives the df-label required indicator from the attached form control', async () => {
      @Component({
        template: `
          <df-form-field>
            <df-label>Connection</df-label>
            <df-toggle [formControl]="control">On</df-toggle>
          </df-form-field>
        `,
        imports: [DfFormField, DfLabel, DfToggle, ReactiveFormsModule]
      })
      class RequiredHost {
        readonly control = new FormControl(false, Validators.required);
      }

      const fixture = TestBed.createComponent(RequiredHost);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-label-mandatory-indicator')).not.toBeNull();
      // `required` is never forwarded onto the internal <input> - see the ADR in README.md.
      expect(getInput(fixture).required).toBe(false);
      expect(getInput(fixture).hasAttribute('aria-required')).toBe(false);
    });

    it('drives the df-label required indicator from a signal-forms required() rule', async () => {
      @Component({
        template: `
          <df-form-field>
            <df-label>Connection</df-label>
            <df-toggle [formField]="signalForm.connected">On</df-toggle>
          </df-form-field>
        `,
        imports: [DfFormField, DfLabel, DfToggle, FormField]
      })
      class SignalRequiredHost {
        readonly model = signal({ connected: false });
        readonly signalForm = form(this.model, (path) => {
          required(path.connected);
        });
      }

      const fixture = TestBed.createComponent(SignalRequiredHost);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-label-mandatory-indicator')).not.toBeNull();
      expect(getInput(fixture).required).toBe(false);
      expect(getInput(fixture).hasAttribute('aria-required')).toBe(false);
    });
  });

  it('projects content into the toggle-content slot and reacts to signal updates', async () => {
    const fixture = TestBed.createComponent(ProjectionHost);
    await fixture.whenStable();

    const content = fixture.nativeElement.querySelector('.df-toggle-content') as HTMLElement;
    expect(content.textContent?.trim()).toBe('Off');

    fixture.componentInstance.value.set(true);
    await fixture.whenStable();
    expect(content.textContent?.trim()).toBe('On');
  });

  describe('clicking the projected content', () => {
    const getContent = (fixture: { nativeElement: HTMLElement }): HTMLElement =>
      fixture.nativeElement.querySelector('.df-toggle-content')!;

    it('toggles the checked model and the native input', async () => {
      const fixture = TestBed.createComponent(DfToggle);
      await fixture.whenStable();

      getContent(fixture).click();
      await fixture.whenStable();

      expect(fixture.componentInstance.checked()).toBe(true);
      expect(getInput(fixture).checked).toBe(true);
    });

    it('toggles back on a second click', async () => {
      const fixture = TestBed.createComponent(DfToggle);
      fixture.componentRef.setInput('checked', true);
      await fixture.whenStable();

      getContent(fixture).click();
      await fixture.whenStable();

      expect(getInput(fixture).checked).toBe(false);
    });

    it('does not toggle while disabled', async () => {
      const fixture = TestBed.createComponent(DfToggle);
      fixture.componentRef.setInput('disabled', true);
      await fixture.whenStable();

      getContent(fixture).click();
      await fixture.whenStable();

      expect(fixture.componentInstance.checked()).toBe(false);
      expect(getInput(fixture).checked).toBe(false);
    });

    it('does not toggle while disabled through the form control', async () => {
      const fixture = TestBed.createComponent(ToggleFormHost);
      fixture.componentInstance.control.disable();
      await fixture.whenStable();

      getContent(fixture).click();
      await fixture.whenStable();

      expect(fixture.componentInstance.control.value).toBe(false);
      expect(getInput(fixture).checked).toBe(false);
    });

    it('propagates the new value to a bound form control', async () => {
      const fixture = TestBed.createComponent(ToggleFormHost);
      await fixture.whenStable();

      getContent(fixture).click();
      await fixture.whenStable();

      expect(fixture.componentInstance.control.value).toBe(true);
    });

    it('emits checkedChange once per click', async () => {
      @Component({
        template: `<df-toggle (checkedChange)="seen.push($event)">On</df-toggle>`,
        imports: [DfToggle]
      })
      class EmitHost {
        readonly seen: boolean[] = [];
      }

      const fixture = TestBed.createComponent(EmitHost);
      await fixture.whenStable();

      getContent(fixture).click();
      await fixture.whenStable();

      expect(fixture.componentInstance.seen).toEqual([true]);
    });

    it('does not double-toggle when the input itself is clicked', async () => {
      const fixture = TestBed.createComponent(DfToggle);
      await fixture.whenStable();

      getInput(fixture).click();
      await fixture.whenStable();

      expect(fixture.componentInstance.checked()).toBe(true);
      expect(getInput(fixture).checked).toBe(true);
    });
  });
});
