import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import 'vitest/browser';
import { DfProgressBar, DfProgressBarDescription } from './progress-bar';

@Component({
  imports: [DfProgressBar, DfProgressBarDescription],
  template: `
    <span id="external-title">External title</span>
    <span id="external-description">External description</span>
    <df-progress-bar
      [value]="value()"
      [max]="max()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-valuetext]="valueText()"
      [aria-labelledby]="labelledBy()"
      [aria-describedby]="describedBy()"
    >
      {{ label() }}
      @if (description()) {
        <df-progress-bar-description>Files uploaded</df-progress-bar-description>
      }
    </df-progress-bar>
  `
})
class ProgressHost {
  readonly value = signal<number | undefined>(25);
  readonly max = signal(50);
  readonly label = signal('Uploading');
  readonly description = signal(true);
  readonly ariaLabel = signal('Upload');
  readonly valueText = signal<string | undefined>(undefined);
  readonly labelledBy = signal<string | null | undefined>(undefined);
  readonly describedBy = signal<string | null | undefined>(undefined);
}

@Component({
  imports: [DfProgressBar, DfProgressBarDescription],
  template: `
    <df-progress-bar>
      Uploading
      <df-progress-bar-description id="my-desc">Files uploaded</df-progress-bar-description>
    </df-progress-bar>
  `
})
class DescriptionIdHost {}

@Component({
  imports: [DfProgressBar],
  template: `<df-progress-bar aria-label="Upload">{{ label() }}</df-progress-bar>`
})
class TitleOnlyHost {
  readonly label = signal('');
}

@Component({
  imports: [DfProgressBar],
  template: `
    <span id="external-title">External title</span>
    <df-progress-bar aria-labelledby="external-title" aria-describedby="external-description" />
  `
})
class NativeAriaHost {}

async function render(setup?: (host: ProgressHost) => void) {
  const fixture = TestBed.createComponent(ProgressHost);
  setup?.(fixture.componentInstance);
  await fixture.whenStable();
  const bar = fixture.nativeElement.querySelector('df-progress-bar') as HTMLElement;
  return {
    bar,
    label: bar.querySelector('.df-progress-bar-label') as HTMLElement,
    fill: bar.querySelector('.df-progress-bar-fill') as HTMLElement,
    description: () => bar.querySelector<HTMLElement>('df-progress-bar-description'),
    update: async (change: (host: ProgressHost) => void) => {
      change(fixture.componentInstance);
      await fixture.whenStable();
    }
  };
}

describe('DfProgressBar', () => {
  describe('value', () => {
    it.each([
      // value, max, aria-valuemax, aria-valuenow, width
      [25, 50, '50', '25', '50%'],
      [100, 50, '50', '50', '100%'],
      [-5, 50, '50', '0', '0%'],
      [25, 0, '0', '0', '0%'],
      [25, -10, '0', '0', '0%'],
      [NaN, 50, '50', '0', '0%'],
      [Infinity, 50, '50', '0', '0%'],
      [-Infinity, 50, '50', '0', '0%'],
      [25, NaN, '100', '25', '25%'],
      [25, Infinity, '100', '25', '25%'],
      [150, -Infinity, '100', '100', '100%']
    ])(
      'value %s with max %s gives aria-valuemax %s, aria-valuenow %s and width %s',
      async (value, max, valueMax, valueNow, width) => {
        const { bar, fill } = await render((host) => {
          host.value.set(value);
          host.max.set(max);
        });
        expect(bar.getAttribute('aria-valuemin')).toBe('0');
        expect(bar.getAttribute('aria-valuemax')).toBe(valueMax);
        expect(bar.getAttribute('aria-valuenow')).toBe(valueNow);
        expect(fill.style.inlineSize).toBe(width);
      }
    );

    it('updates when value and max change', async () => {
      const { bar, fill, update } = await render();
      await update((host) => host.value.set(NaN));
      expect(bar.getAttribute('aria-valuenow')).toBe('0');
      await update((host) => host.value.set(25));
      expect(fill.style.inlineSize).toBe('50%');
      await update((host) => host.max.set(100));
      expect(bar.getAttribute('aria-valuemax')).toBe('100');
      expect(fill.style.inlineSize).toBe('25%');
    });
  });

  describe('indeterminate', () => {
    it('is indeterminate without a value', async () => {
      const fixture = TestBed.createComponent(DfProgressBar);
      await fixture.whenStable();
      const bar = fixture.nativeElement as HTMLElement;
      expect(bar.getAttribute('role')).toBe('progressbar');
      expect(bar.getAttribute('aria-valuemin')).toBe('0');
      expect(bar.getAttribute('aria-valuemax')).toBe('100');
      expect(bar.hasAttribute('aria-valuenow')).toBe(false);
      expect((bar.querySelector('.df-progress-bar-fill') as HTMLElement).style.inlineSize).toBe('');
    });

    it('switches between determinate and indeterminate', async () => {
      const { bar, fill, update } = await render();
      expect(fill.getAnimations()).toHaveLength(0);
      await update((host) => host.value.set(undefined));
      expect(bar.hasAttribute('aria-valuenow')).toBe(false);
      expect(fill.style.inlineSize).toBe('');
      expect(fill.getAnimations()).toHaveLength(1);
      await update((host) => host.value.set(25));
      expect(bar.getAttribute('aria-valuenow')).toBe('25');
      expect(fill.style.inlineSize).toBe('50%');
      expect(fill.getAnimations()).toHaveLength(0);
    });
  });

  describe('accessible name', () => {
    it('is named by the projected title', async () => {
      const { bar, label } = await render();
      expect(bar.getAttribute('aria-labelledby')).toBe(label.id);
      await expect.element(bar).toHaveAccessibleName('Uploading');
    });

    it('falls back to aria-label while the title is empty', async () => {
      const fixture = TestBed.createComponent(TitleOnlyHost);
      await fixture.whenStable();
      const bar = fixture.nativeElement.querySelector('df-progress-bar') as HTMLElement;
      await expect.element(bar).toHaveAccessibleName('Upload');
      fixture.componentInstance.label.set('Uploading');
      await fixture.whenStable();
      await expect.element(bar).toHaveAccessibleName('Uploading');
      fixture.componentInstance.label.set('');
      await fixture.whenStable();
      await expect.element(bar).toHaveAccessibleName('Upload');
    });

    it('keeps native aria-label and aria-valuetext host attributes', async () => {
      const { bar, update } = await render((host) => host.valueText.set('25 of 50 files'));
      expect(bar.getAttribute('aria-valuetext')).toBe('25 of 50 files');
      await update((host) => {
        host.ariaLabel.set('Downloading');
        host.valueText.set(undefined);
      });
      expect(bar.getAttribute('aria-label')).toBe('Downloading');
      expect(bar.hasAttribute('aria-valuetext')).toBe(false);
    });

    it('uses a consumer aria-labelledby and restores the projected title when it is cleared', async () => {
      const { bar, label, update } = await render((host) => host.labelledBy.set('external-title'));
      await expect.element(bar).toHaveAccessibleName('External title');
      await update((host) => host.labelledBy.set(''));
      expect(bar.getAttribute('aria-labelledby')).toBe('');
      await expect.element(bar).toHaveAccessibleName('Upload');
      await update((host) => host.labelledBy.set(null));
      expect(bar.getAttribute('aria-labelledby')).toBe(label.id);
      await expect.element(bar).toHaveAccessibleName('Uploading');
    });

    it('accepts native aria-labelledby and aria-describedby attributes', async () => {
      const fixture = TestBed.createComponent(NativeAriaHost);
      await fixture.whenStable();
      const bar = fixture.nativeElement.querySelector('df-progress-bar') as HTMLElement;
      expect(bar.getAttribute('aria-labelledby')).toBe('external-title');
      expect(bar.getAttribute('aria-describedby')).toBe('external-description');
    });
  });

  describe('description', () => {
    it('is linked through a generated id', async () => {
      const { bar, description } = await render();
      expect(description()!.id).toBeTruthy();
      expect(bar.getAttribute('aria-describedby')).toBe(description()!.id);
    });

    it('keeps a consumer-provided id', async () => {
      const fixture = TestBed.createComponent(DescriptionIdHost);
      await fixture.whenStable();
      const bar = fixture.nativeElement.querySelector('df-progress-bar') as HTMLElement;
      expect(bar.querySelector('df-progress-bar-description')!.id).toBe('my-desc');
      expect(bar.getAttribute('aria-describedby')).toBe('my-desc');
    });

    it('removes aria-describedby when the description is removed', async () => {
      const { bar, update } = await render();
      await update((host) => host.description.set(false));
      expect(bar.hasAttribute('aria-describedby')).toBe(false);
    });

    it('uses a consumer aria-describedby and restores the description when it is cleared', async () => {
      const { bar, description, update } = await render((host) => host.describedBy.set('external-description'));
      expect(bar.getAttribute('aria-describedby')).toBe('external-description');
      await update((host) => host.describedBy.set(''));
      expect(bar.getAttribute('aria-describedby')).toBe('');
      await update((host) => host.describedBy.set(null));
      expect(bar.getAttribute('aria-describedby')).toBe(description()!.id);
    });
  });
});
