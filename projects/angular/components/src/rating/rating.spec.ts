import { Component, computed, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  disabled,
  form,
  FormField,
  max as maxValue,
  min as minValue,
  readonly as readonlyField,
  required
} from '@angular/forms/signals';
import type { AngularState } from '@design-factory/angular/internals';
import type { RatingWidget } from '@design-factory/core/components/rating';
import { describe, expect, it, vi } from 'vitest';
import { DfRating } from './rating';
import { injectDfRatingConfig, provideDfRatingConfig } from './rating.config';

@Component({
  imports: [DfRating],
  template: `
    <df-rating
      [value]="value()"
      (valueChange)="onValueChange($event)"
      (hover)="hovered($event)"
      (leave)="left($event)"
    />
  `
})
class RatingHost {
  readonly rating = viewChild.required(DfRating);
  readonly value = signal<number | null>(2);
  readonly valueChanged = vi.fn();
  readonly hovered = vi.fn();
  readonly left = vi.fn();

  onValueChange(value: number | null): void {
    this.value.set(value);
    this.valueChanged(value);
  }
}

@Component({
  imports: [DfRating],
  template: `<df-rating [(value)]="value" />`
})
class TwoWayBindingRatingHost {
  readonly rating = viewChild.required(DfRating);
  readonly value = signal<number | null>(2);
}

@Component({
  imports: [DfRating, ReactiveFormsModule],
  template: `<df-rating [formControl]="control" />`
})
class ReactiveRatingHost {
  readonly control = new FormControl<number | null>(null);
  readonly rating = viewChild.required(DfRating);
}

@Component({
  imports: [DfRating, FormsModule],
  template: `<df-rating [(ngModel)]="value" />`
})
class TemplateDrivenRatingHost {
  readonly value = signal<number | null>(null);
  readonly rating = viewChild.required(DfRating);
}

@Component({
  imports: [DfRating, FormField],
  template: `<df-rating [formField]="ratingForm.rating" />`
})
class SignalRatingHost {
  readonly model = signal<{ rating: number | null }>({ rating: null });
  readonly disableRating = signal(false);
  readonly makeRatingReadonly = signal(false);
  readonly maximum = signal<number | undefined>(5);
  readonly ratingForm = form(this.model, (path) => {
    required(path.rating);
    minValue(path.rating, 1);
    maxValue(path.rating, () => this.maximum());
    disabled(path.rating, { when: () => this.disableRating() });
    readonlyField(path.rating, { when: () => this.makeRatingReadonly() });
  });
  readonly rating = viewChild.required(DfRating);
}

describe('DfRating', () => {
  it('should identify injectDfRatingConfig when called outside an injection context', () => {
    expect(() => injectDfRatingConfig()).toThrow(
      /NG0203: injectDfRatingConfig\(\) can only be used within an injection context/
    );
  });

  it('should identify injectDfRatingConfig when called within a reactive context', () => {
    const config = computed(() => injectDfRatingConfig());

    expect(() => config()).toThrow(/NG0602: injectDfRatingConfig\(\) cannot be called from within a reactive context/);
  });

  const getState = (component: DfRating): AngularState<RatingWidget> =>
    (component as unknown as { state: AngularState<RatingWidget> }).state;

  it('uses the public defaults', async () => {
    const fixture = TestBed.createComponent(DfRating);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe(null);
    expect(fixture.componentInstance.max()).toBe(5);
    expect(fixture.componentInstance.showValue()).toBe(false);
    expect(fixture.componentInstance.readonly()).toBe(false);
    expect(fixture.componentInstance.disabled()).toBe(false);
    expect(fixture.componentInstance.resettable()).toBe(false);
    expect(fixture.componentInstance.tabindex()).toBe(0);
  });

  it('forwards input changes to the core widget', async () => {
    const fixture = TestBed.createComponent(DfRating);
    await fixture.whenStable();

    const state = getState(fixture.componentInstance);
    fixture.componentRef.setInput('value', 3);
    fixture.componentRef.setInput('max', 4);
    fixture.componentRef.setInput('readonly', true);
    fixture.componentRef.setInput('resettable', true);
    fixture.componentRef.setInput('tabindex', 2);
    fixture.componentRef.setInput('aria-label', 'Product rating');
    fixture.componentRef.setInput('aria-labelledby', 'rating-label');
    fixture.componentRef.setInput('ariaValueText', (value: number, max: number) => `${value}/${max}`);
    await fixture.whenStable();

    expect(state.value()).toBe(3);
    expect(state.max()).toBe(4);
    expect(state.readonly()).toBe(true);
    expect(state.resettable()).toBe(true);
    expect(state.tabindex()).toBe(2);
    expect(state.ariaLabel()).toBe('Product rating');
    expect(state.ariaLabelledBy()).toBe('rating-label');
    expect(state.ariaValueText()).toBe('3/4');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    expect(state.readonly()).toBe(false);
    expect(state.disabled()).toBe(true);
  });

  it('emits valueChange when the value model changes', async () => {
    const fixture = TestBed.createComponent(RatingHost);
    await fixture.whenStable();

    fixture.componentInstance.rating().value.set(4);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBe(4);
    expect(fixture.componentInstance.valueChanged).toHaveBeenCalledOnce();
    expect(fixture.componentInstance.valueChanged).toHaveBeenCalledWith(4);
  });

  it('supports two-way binding through value', async () => {
    const fixture = TestBed.createComponent(TwoWayBindingRatingHost);
    await fixture.whenStable();

    const component = fixture.componentInstance.rating();
    expect(component.value()).toBe(2);

    component.value.set(4);
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe(4);

    fixture.componentInstance.value.set(1);
    await fixture.whenStable();
    expect(component.value()).toBe(1);
  });

  it('forwards null to the core as zero without changing the Angular model', async () => {
    const fixture = TestBed.createComponent(DfRating);
    fixture.componentRef.setInput('value', null);
    await fixture.whenStable();

    expect(fixture.componentInstance.value()).toBeNull();
    expect(getState(fixture.componentInstance).value()).toBe(0);
  });

  it('emits hover and leave outputs', async () => {
    const fixture = TestBed.createComponent(RatingHost);
    await fixture.whenStable();

    const component = fixture.componentInstance.rating();
    component.hover.emit(4);
    await fixture.whenStable();

    expect(fixture.componentInstance.hovered).toHaveBeenCalledWith(4);

    component.leave.emit(4);
    await fixture.whenStable();

    expect(fixture.componentInstance.left).toHaveBeenCalledWith(4);
  });

  describe('forms', () => {
    it('integrates with reactive forms', async () => {
      const fixture = TestBed.createComponent(ReactiveRatingHost);
      await fixture.whenStable();

      const component = fixture.componentInstance.rating();
      expect(fixture.componentInstance.control.value).toBeNull();

      fixture.componentInstance.control.setValue(3);
      await fixture.whenStable();
      expect(component.value()).toBe(3);

      component.value.set(4);
      await fixture.whenStable();
      expect(fixture.componentInstance.control.value).toBe(4);

      expect(fixture.componentInstance.control.touched).toBe(false);
      component.touch.emit();
      await fixture.whenStable();
      expect(fixture.componentInstance.control.touched).toBe(true);

      fixture.componentInstance.control.disable();
      await fixture.whenStable();
      expect(component.disabled()).toBe(true);
    });

    it('integrates with template-driven forms', async () => {
      const fixture = TestBed.createComponent(TemplateDrivenRatingHost);
      await fixture.whenStable();

      const component = fixture.componentInstance.rating();
      expect(component.value()).toBeNull();

      fixture.componentInstance.value.set(2);
      await fixture.whenStable();
      expect(component.value()).toBe(2);

      component.value.set(4);
      await fixture.whenStable();
      expect(fixture.componentInstance.value()).toBe(4);
    });

    it('integrates with signal forms', async () => {
      const fixture = TestBed.createComponent(SignalRatingHost);
      await fixture.whenStable();

      const component = fixture.componentInstance.rating();

      fixture.componentInstance.ratingForm.rating().value.set(2);
      await fixture.whenStable();
      expect(component.value()).toBe(2);

      component.value.set(4);
      await fixture.whenStable();
      expect(fixture.componentInstance.ratingForm.rating().value()).toBe(4);

      component.touch.emit();
      await fixture.whenStable();
      expect(fixture.componentInstance.ratingForm.rating().touched()).toBe(true);

      fixture.componentInstance.makeRatingReadonly.set(true);
      await fixture.whenStable();
      expect(component.readonly()).toBe(true);

      fixture.componentInstance.makeRatingReadonly.set(false);
      fixture.componentInstance.disableRating.set(true);
      await fixture.whenStable();
      expect(component.disabled()).toBe(true);
    });

    it('normalizes the form value when the signal-forms maximum changes', async () => {
      const fixture = TestBed.createComponent(SignalRatingHost);
      await fixture.whenStable();

      const component = fixture.componentInstance.rating();
      const field = fixture.componentInstance.ratingForm.rating;
      const state = getState(component);

      field().value.set(4);
      await fixture.whenStable();
      expect(component.max()).toBe(5);
      expect(state.value()).toBe(4);
      expect(field().valid()).toBe(true);

      fixture.componentInstance.maximum.set(3);
      await fixture.whenStable();
      expect(component.max()).toBe(3);
      expect(state.max()).toBe(3);
      expect(state.value()).toBe(3);
      expect(component.value()).toBe(3);
      expect(field().value()).toBe(3);
      expect(field().valid()).toBe(true);

      fixture.componentInstance.maximum.set(undefined);
      await fixture.whenStable();
      expect(component.max()).toBeUndefined();
      expect(state.max()).toBe(5);
      expect(state.value()).toBe(3);
      expect(field().value()).toBe(3);
      expect(field().valid()).toBe(true);
    });

    it('distinguishes an empty rating from a value below the signal-forms minimum', async () => {
      const fixture = TestBed.createComponent(SignalRatingHost);
      await fixture.whenStable();

      const component = fixture.componentInstance.rating();
      const field = fixture.componentInstance.ratingForm.rating;
      const state = getState(component);

      expect(component.value()).toBeNull();
      expect(state.value()).toBe(0);
      expect(field().errors()).toMatchObject([{ kind: 'required' }]);

      field().value.set(0);
      await fixture.whenStable();
      expect(component.value()).toBe(0);
      expect(state.value()).toBe(0);
      expect(field().errors()).toMatchObject([{ kind: 'min', min: 1 }]);

      field().value.set(1);
      await fixture.whenStable();
      expect(component.value()).toBe(1);
      expect(state.value()).toBe(1);
      expect(field().valid()).toBe(true);
    });
  });

  describe('i18n configuration', () => {
    it('applies configured aria labels', async () => {
      TestBed.configureTestingModule({
        providers: [
          provideDfRatingConfig({
            ariaLabel: 'Évaluation',
            ariaValueText: (value, max) => `${value} sur ${max}`
          })
        ]
      });

      const fixture = TestBed.createComponent(DfRating);
      fixture.componentRef.setInput('value', 3);
      await fixture.whenStable();

      const state = getState(fixture.componentInstance);
      expect(state.ariaLabel()).toBe('Évaluation');
      expect(state.ariaValueText()).toBe('3 sur 5');
    });

    it('lets component inputs override configured aria labels', async () => {
      TestBed.configureTestingModule({
        providers: [
          provideDfRatingConfig({
            ariaLabel: 'Évaluation',
            ariaValueText: (value, max) => `${value} sur ${max}`
          })
        ]
      });

      const fixture = TestBed.createComponent(DfRating);
      fixture.componentRef.setInput('value', 3);
      fixture.componentRef.setInput('aria-label', 'Bewertung');
      fixture.componentRef.setInput('ariaValueText', (value: number, max: number) => `${value} von ${max}`);
      await fixture.whenStable();

      const state = getState(fixture.componentInstance);
      expect(state.ariaLabel()).toBe('Bewertung');
      expect(state.ariaValueText()).toBe('3 von 5');
    });
  });
});
