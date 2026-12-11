import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DfButton, DfIconButton } from './button';
import { DfButtonGroup } from '../buttongroup';
import type { DfButtonAppearance, DfButtonSize, DfButtonVariant } from './button.types';

@Component({
  template: `<button dfButton>Label</button>`,
  imports: [DfButton]
})
class ButtonHostComponent {}

@Component({
  template: `<button dfButton [variant]="variant" [appearance]="appearance" [size]="size" disabled>Label</button>`,
  imports: [DfButton]
})
class BoundButtonHostComponent {
  variant = 'danger' as const;
  appearance = 'text' as const;
  size = 'lg' as const;
}

@Component({
  template: `<button dfButton type="submit">Submit</button>`,
  imports: [DfButton]
})
class ButtonTypeOverrideHostComponent {}

@Component({
  template: `<button dfButton variant="primary" appearance="outline" [mirror]="true">Mirror</button>`,
  imports: [DfButton]
})
class MirrorButtonHostComponent {}

@Component({
  template: `<button dfButton appearance="text" [transparent]="true">Transparent</button>`,
  imports: [DfButton]
})
class TransparentButtonHostComponent {}

@Component({
  template: `<button dfButton appearance="solid" [transparent]="true">Transparent solid</button>`,
  imports: [DfButton]
})
class TransparentSolidButtonHostComponent {}

@Component({
  template: `<button dfIconButton aria-label="Icon" class="fa-light fa-xmark">Ignored</button>`,
  imports: [DfIconButton]
})
class IconButtonHostComponent {}

@Component({
  template: `<a dfButton href="/target">Label</a>`,
  imports: [DfButton]
})
class ButtonLinkHostComponent {}

@Component({
  template: `<a dfButton href="/target" disabled>Label</a>`,
  imports: [DfButton]
})
class DisabledButtonLinkHostComponent {}

@Component({
  template: `<a dfIconButton href="/target" aria-label="Icon" class="fa-light fa-xmark">Ignored</a>`,
  imports: [DfIconButton]
})
class IconButtonLinkHostComponent {}

@Component({
  template: `
    <button dfButton [disabled]="isDisabled()" [tabindex]="tabindex()">Tab indexed</button>
    <a dfButton href="/target" [disabled]="isDisabled()" [tabindex]="tabindex()">Tab indexed</a>
  `,
  imports: [DfButton]
})
class ButtonTabindexHostComponent {
  readonly isDisabled = signal(false);
  readonly tabindex = signal<number | null>(null);
}

describe('DfButton', () => {
  it('applies the base button API to a native button', async () => {
    const fixture = TestBed.createComponent(ButtonHostComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn')).toBe(true);
    expect(button.classList.contains('df-btn-solid')).toBe(true);
    expect(button.classList.contains('df-btn-primary')).toBe(true);
    expect(button.classList.contains('df-btn-sm')).toBe(false);
    expect(button.classList.contains('df-btn-lg')).toBe(false);
    expect(button.classList.contains('df-btn-text')).toBe(false);
    expect(button.classList.contains('df-btn-transparent')).toBe(false);
    expect(button.disabled).toBe(false);
    expect(button.getAttribute('type')).toBe('button');
  });

  it('reflects the configured button inputs on the host', async () => {
    const fixture = TestBed.createComponent(BoundButtonHostComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn')).toBe(true);
    expect(button.classList.contains('df-btn-outline')).toBe(false);
    expect(button.classList.contains('df-btn-danger')).toBe(true);
    expect(button.classList.contains('df-btn-text')).toBe(true);
    expect(button.classList.contains('df-btn-lg')).toBe(true);
    expect(button.disabled).toBe(true);
  });

  it('preserves an explicit button type', async () => {
    const fixture = TestBed.createComponent(ButtonTypeOverrideHostComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.type).toBe('submit');
  });

  it('restores the configured tabindex after disabled state changes', async () => {
    const fixture = TestBed.createComponent(ButtonTabindexHostComponent);
    const component = fixture.componentInstance;
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;

    expect(button.getAttribute('tabindex')).toBeNull();
    expect(link.getAttribute('tabindex')).toBeNull();

    component.isDisabled.set(true);
    await fixture.whenStable();

    expect(button.disabled).toBe(true);
    expect(button.getAttribute('tabindex')).toBeNull();
    expect(link.getAttribute('tabindex')).toBe('-1');

    component.isDisabled.set(false);
    await fixture.whenStable();

    expect(button.getAttribute('tabindex')).toBeNull();
    expect(link.getAttribute('tabindex')).toBeNull();

    component.tabindex.set(3);
    await fixture.whenStable();

    expect(button.getAttribute('tabindex')).toBe('3');
    expect(link.getAttribute('tabindex')).toBe('3');

    component.isDisabled.set(true);
    await fixture.whenStable();

    expect(button.getAttribute('tabindex')).toBe('3');
    expect(link.getAttribute('tabindex')).toBe('-1');

    component.isDisabled.set(false);
    await fixture.whenStable();

    expect(button.getAttribute('tabindex')).toBe('3');
    expect(link.getAttribute('tabindex')).toBe('3');
  });

  it('applies mirror button classes', async () => {
    const fixture = TestBed.createComponent(MirrorButtonHostComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn')).toBe(true);
    expect(button.classList.contains('df-btn-outline')).toBe(true);
    expect(button.classList.contains('df-btn-primary')).toBe(true);
    expect(button.classList.contains('df-btn-mirror')).toBe(true);
  });

  it('applies the transparent button class when enabled', async () => {
    const fixture = TestBed.createComponent(TransparentButtonHostComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn')).toBe(true);
    expect(button.classList.contains('df-btn-text')).toBe(true);
    expect(button.classList.contains('df-btn-transparent')).toBe(true);
  });

  it('does not apply the transparent button class for solid buttons', async () => {
    const fixture = TestBed.createComponent(TransparentSolidButtonHostComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn')).toBe(true);
    expect(button.classList.contains('df-btn-solid')).toBe(true);
    expect(button.classList.contains('df-btn-transparent')).toBe(false);
  });
});

describe('DfIconButton', () => {
  it('adds icon-only button styling on top of the base button API without projecting content', async () => {
    const fixture = TestBed.createComponent(IconButtonHostComponent);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn')).toBe(true);
    expect(button.classList.contains('df-btn-icononly')).toBe(true);
    expect(button.classList.contains('fa-xmark')).toBe(true);
    expect(button.textContent).toBe('');
  });
});

describe('DfButton', () => {
  it('applies the base button API to a native anchor', async () => {
    const fixture = TestBed.createComponent(ButtonLinkHostComponent);
    await fixture.whenStable();

    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(link.classList.contains('df-btn')).toBe(true);
    expect(link.getAttribute('aria-disabled')).toBeNull();
    expect(link.getAttribute('tabindex')).toBeNull();
  });

  it('applies disabled anchor semantics when configured', async () => {
    const fixture = TestBed.createComponent(DisabledButtonLinkHostComponent);
    await fixture.whenStable();

    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.getAttribute('tabindex')).toBe('-1');

    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    expect(link.dispatchEvent(clickEvent)).toBe(false);

    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
    expect(link.dispatchEvent(enterEvent)).toBe(false);
  });
});

describe('DfIconButton on anchors', () => {
  it('adds icon-only button styling on top of the base anchor button API', async () => {
    const fixture = TestBed.createComponent(IconButtonLinkHostComponent);
    await fixture.whenStable();

    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(link.classList.contains('df-btn')).toBe(true);
    expect(link.classList.contains('df-btn-icononly')).toBe(true);
    expect(link.classList.contains('fa-xmark')).toBe(true);
    expect(link.textContent).toBe('');
  });
});

@Component({
  template: `
    <df-button-group
      [size]="groupSize()"
      [appearance]="groupAppearance()"
      [mirror]="groupMirror()"
      [orientation]="groupOrientation()"
    >
      <button
        dfButton
        [variant]="buttonVariant()"
        [appearance]="buttonAppearance()"
        [size]="buttonSize()"
        [transparent]="buttonTransparent()"
        [mirror]="buttonMirror()"
      >
        Label
      </button>
    </df-button-group>
  `,
  imports: [DfButton, DfButtonGroup]
})
class ButtonGroupHostComponent {
  readonly groupSize = signal<DfButtonSize>('md');
  readonly groupAppearance = signal<'solid' | 'outline'>('solid');
  readonly groupMirror = signal(false);
  readonly groupOrientation = signal<'horizontal' | 'vertical'>('horizontal');

  readonly buttonVariant = signal<DfButtonVariant>('primary');
  readonly buttonAppearance = signal<DfButtonAppearance | undefined>(undefined);
  readonly buttonSize = signal<DfButtonSize>('md');
  readonly buttonTransparent = signal(false);
  readonly buttonMirror = signal(false);
}

describe('DfButton in a df-button-group', () => {
  it('forces the primary variant regardless of the button variant input', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.buttonVariant.set('danger');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-primary')).toBe(true);
    expect(button.classList.contains('df-btn-danger')).toBe(false);
    expect(button.classList.contains('df-btn-neutral')).toBe(false);
  });

  it('uses the group appearance when the button has no appearance', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.groupAppearance.set('outline');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-outline')).toBe(true);
    expect(button.classList.contains('df-btn-solid')).toBe(false);
  });

  it('uses the group appearance when the button requests the text appearance', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.groupAppearance.set('outline');
    fixture.componentInstance.buttonAppearance.set('text');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-outline')).toBe(true);
    expect(button.classList.contains('df-btn-text')).toBe(false);
    expect(button.classList.contains('df-btn-solid')).toBe(false);
  });

  it('honors an explicit solid appearance over the group appearance', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.groupAppearance.set('outline');
    fixture.componentInstance.buttonAppearance.set('solid');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-solid')).toBe(true);
    expect(button.classList.contains('df-btn-outline')).toBe(false);
  });

  it('honors an explicit outline appearance over a solid group appearance', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.groupAppearance.set('solid');
    fixture.componentInstance.buttonAppearance.set('outline');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-outline')).toBe(true);
    expect(button.classList.contains('df-btn-solid')).toBe(false);
  });

  it('uses the group size and ignores the button size input', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.groupSize.set('lg');
    fixture.componentInstance.buttonSize.set('sm');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-lg')).toBe(true);
    expect(button.classList.contains('df-btn-sm')).toBe(false);
  });

  it('never applies the transparent class even when the button requests it', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.groupAppearance.set('outline');
    fixture.componentInstance.buttonTransparent.set(true);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-transparent')).toBe(false);
  });

  it('uses the group mirror value and ignores the button mirror input', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.groupMirror.set(true);
    fixture.componentInstance.buttonMirror.set(false);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-mirror')).toBe(true);
  });

  it('does not apply the mirror class when the group mirror is disabled but the button requests it', async () => {
    const fixture = TestBed.createComponent(ButtonGroupHostComponent);
    fixture.componentInstance.groupMirror.set(false);
    fixture.componentInstance.buttonMirror.set(true);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList.contains('df-btn-mirror')).toBe(false);
  });
});
