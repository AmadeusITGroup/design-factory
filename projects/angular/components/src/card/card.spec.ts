import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { apply, form, FormField } from '@angular/forms/signals';
import { atLeastOneChecked } from '@design-factory/angular/checkbox';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DF_INITIAL_TRANSITION_VARIABLE } from '@design-factory/angular/internals';
import { describe, expect, it, vi } from 'vitest';
import {
  DfCard,
  DfCardActions,
  DfCardBody,
  DfCardButton,
  DfCardCaption,
  DfCardGroup,
  DfCardHeader,
  DfCardLink,
  DfCardMedia,
  DfCardSubtitle,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardRadio,
  DfCardRadioGroup
} from './index';

@Component({
  imports: [DfCard, DfCardActions, DfCardBody, DfCardButton, DfCardCaption, DfCardGroup, DfCardHeader],
  template: `
    <df-card-group>
      <df-card [borderless]="borderless()">
        <df-card-caption>Updated today</df-card-caption>
        <span class="extra">After details</span>
        <df-card-header><h3>First card</h3></df-card-header>
        <df-card-body><p>Supporting text</p></df-card-body>
        <df-card-actions>
          <button type="button">More</button>
          <button type="button">Share</button>
        </df-card-actions>
      </df-card>
      <button dfCardButton [disabled]="disabled()" [borderless]="borderless()">
        <df-card-header>Second card</df-card-header>
        <df-card-body>Supporting text</df-card-body>
      </button>
    </df-card-group>
  `
})
class CardHost {
  readonly disabled = signal(false);
  readonly borderless = signal(false);
}

@Component({
  imports: [DfCard, DfCardBody, DfCardMedia],
  template: `
    <df-card>
      <img dfCardMedia src="data:," alt="" />
      <df-card-body>Flush media</df-card-body>
    </df-card>
    <df-card>
      <img dfCardMedia withPadding src="data:," alt="" />
      <df-card-body>Padded media</df-card-body>
    </df-card>
  `
})
class MediaHost {}

@Component({
  imports: [DfCardHeader, DfCardMedia, DfCardRadio, DfCardRadioGroup, DfCardCheckbox],
  template: `
    <df-card-radio-group>
      @for (inside of [false, true]; track inside) {
        <df-card-radio [value]="inside">
          <img dfCardMedia [withPadding]="inside" src="data:," alt="" />
          <df-card-header>Radio with image</df-card-header>
        </df-card-radio>
      }
    </df-card-radio-group>
    @for (inside of [false, true]; track inside) {
      <df-card-checkbox>
        <img dfCardMedia [withPadding]="inside" src="data:," alt="" />
        <df-card-header>Checkbox with image</df-card-header>
      </df-card-checkbox>
    }
  `
})
class ChoiceMediaHost {}

@Component({
  imports: [DfCard, DfCardButton, DfCardHeader, DfCardSubtitle, DfCardRadio, DfCardRadioGroup, DfCardCheckbox],
  template: `
    <df-card>
      <df-card-header>
        <h3>Static title</h3>
        <df-card-subtitle><span>Static subtitle</span></df-card-subtitle>
      </df-card-header>
    </df-card>
    <button dfCardButton>
      <df-card-header>
        Button title
        <df-card-subtitle>Button subtitle</df-card-subtitle>
      </df-card-header>
    </button>
    <df-card-radio-group>
      <df-card-radio value="first">
        <df-card-header>
          Radio title
          <df-card-subtitle>Radio subtitle</df-card-subtitle>
        </df-card-header>
      </df-card-radio>
    </df-card-radio-group>
    <df-card-checkbox>
      <df-card-header>
        Checkbox title
        <df-card-subtitle>Checkbox subtitle</df-card-subtitle>
      </df-card-header>
    </df-card-checkbox>
  `
})
class SubtitleHost {}

@Component({
  imports: [DfCardButton, DfCardHeader],
  template: `
    <span id="override">External name</span>
    <button dfCardButton aria-labelledby="override"><df-card-header>Fallback</df-card-header></button>
    <button dfCardButton aria-label="Explicit name"><df-card-header>Fallback</df-card-header></button>
    <button dfCardButton><span>Projected label</span></button>
  `
})
class CardButtonAriaHost {}

@Component({
  imports: [DfCardBody, DfCardHeader, DfCardLink],
  template: `
    <a dfCardLink id="link" href="#target" [disabled]="disabled()" [borderless]="borderless()">
      <df-card-header>Link card</df-card-header>
      <df-card-body>Supporting text</df-card-body>
    </a>
  `
})
class CardLinkHost {
  readonly disabled = signal(false);
  readonly borderless = signal(false);
}

@Component({
  imports: [DfCardBody, DfCardCaption, DfCardHeader, DfCardRadio, DfCardRadioGroup],
  template: `
    <df-card-radio-group [(value)]="selected" [hideRadioButton]="hideRadioButton()" [disabled]="disabled()">
      <df-card-radio value="first">
        <df-card-header>First option</df-card-header>
        <df-card-body>
          <df-card-caption>Description</df-card-caption>
        </df-card-body>
      </df-card-radio>
      <df-card-radio value="second" hideRadioButton borderless>
        <df-card-header>Second option</df-card-header>
      </df-card-radio>
    </df-card-radio-group>
  `
})
class RadioCardHost {
  readonly selected = signal('first');
  readonly hideRadioButton = signal(false);
  readonly disabled = signal(false);
  readonly group = viewChild.required(DfCardRadioGroup);
  readonly firstCard = viewChild.required(DfCardRadio);
}

@Component({
  imports: [DfCardBody, DfCardCaption, DfCardHeader, DfCardCheckbox, DfCardCheckboxGroup],
  template: `
    <df-card-checkbox-group [disabled]="disabled()" [hideCheckboxButton]="hideCheckboxButton()">
      <df-card-checkbox [(checked)]="first" borderless>
        <df-card-header>First extra</df-card-header>
        <df-card-body>
          <df-card-caption>Details of extra</df-card-caption>
        </df-card-body>
      </df-card-checkbox>
      <df-card-checkbox [(checked)]="second" hideCheckboxButton>
        <df-card-header>Second extra</df-card-header>
      </df-card-checkbox>
    </df-card-checkbox-group>
  `
})
class CheckboxCardHost {
  readonly first = signal(false);
  readonly second = signal(false);
  readonly disabled = signal(false);
  readonly hideCheckboxButton = signal(false);
}

@Component({
  imports: [DfCardRadio, DfCardRadioGroup, DfCardCheckbox, DfCardCheckboxGroup, DfCardHeader],
  template: `
    <df-card-radio-group [hideRadioButton]="groupHideIndicator()">
      <df-card-radio value="inherited"><df-card-header>Inherited</df-card-header></df-card-radio>
      <df-card-radio value="hidden" hideRadioButton><df-card-header>Hidden</df-card-header></df-card-radio>
      <df-card-radio value="override" [hideRadioButton]="cardHideIndicator()">
        <df-card-header>Override</df-card-header>
      </df-card-radio>
      <df-card-radio value="visible" hideRadioButton="false"><df-card-header>Visible</df-card-header></df-card-radio>
    </df-card-radio-group>
    <df-card-checkbox-group [hideCheckboxButton]="groupHideIndicator()">
      <df-card-checkbox><df-card-header>Inherited</df-card-header></df-card-checkbox>
      <df-card-checkbox hideCheckboxButton><df-card-header>Hidden</df-card-header></df-card-checkbox>
      <df-card-checkbox [hideCheckboxButton]="cardHideIndicator()">
        <df-card-header>Override</df-card-header>
      </df-card-checkbox>
      <df-card-checkbox hideCheckboxButton="false"><df-card-header>Visible</df-card-header></df-card-checkbox>
    </df-card-checkbox-group>
  `
})
class IndicatorDefaultsHost {
  readonly groupHideIndicator = signal(false);
  readonly cardHideIndicator = signal<boolean | undefined>(undefined);
}

@Component({
  imports: [DfCardBody, DfCardHeader, DfCardRadio, DfCardRadioGroup, DfCardCheckbox, DfCardCheckboxGroup],
  template: `
    <df-card-radio-group [(value)]="selected" [hideRadioButton]="groupHideIndicator()">
      <df-card-radio value="option" aria-label="Radio option" [hideRadioButton]="cardHideIndicator()">
        @if (showHeader()) {
          <df-card-header>Radio option</df-card-header>
        }
        <df-card-body>Supporting text</df-card-body>
      </df-card-radio>
    </df-card-radio-group>
    <df-card-checkbox-group [hideCheckboxButton]="groupHideIndicator()">
      <df-card-checkbox [(checked)]="checked" aria-label="Checkbox option" [hideCheckboxButton]="cardHideIndicator()">
        @if (showHeader()) {
          <df-card-header>Checkbox option</df-card-header>
        }
        <df-card-body>Supporting text</df-card-body>
      </df-card-checkbox>
    </df-card-checkbox-group>
  `
})
class ChoiceHeaderHost {
  readonly showHeader = signal(false);
  readonly groupHideIndicator = signal(false);
  readonly cardHideIndicator = signal<boolean | undefined>(undefined);
  readonly selected = signal('');
  readonly checked = signal(false);
  readonly radioCard = viewChild.required(DfCardRadio);
  readonly checkboxCard = viewChild.required(DfCardCheckbox);
}

@Component({
  imports: [DfCardRadio, DfCardRadioGroup, DfCardHeader, DfFormField, DfLabel, FormField],
  template: `
    <df-form-field>
      <df-label>Fare</df-label>
      <df-card-radio-group [formField]="field">
        <df-card-radio value="light"><df-card-header>Light fare</df-card-header></df-card-radio>
        <df-card-radio value="flex"><df-card-header>Flex fare</df-card-header></df-card-radio>
      </df-card-radio-group>
    </df-form-field>
  `
})
class RadioFormHost {
  readonly selected = signal('light');
  readonly field = form(this.selected);
}

@Component({
  imports: [DfCardRadio, DfCardRadioGroup, DfCardHeader, DfFormField, DfLabel, DfError, ReactiveFormsModule],
  template: `
    <df-form-field>
      <df-label>Fare</df-label>
      <df-card-radio-group [formControl]="control" [alwaysShowInvalid]="alwaysShowInvalid()">
        <df-card-radio value="light"><df-card-header>Light fare</df-card-header></df-card-radio>
      </df-card-radio-group>
      <df-error on="required" id="fare-error">Choose a fare.</df-error>
    </df-form-field>
  `
})
class InvalidRadioFormHost {
  readonly control = new FormControl('', Validators.required);
  readonly alwaysShowInvalid = signal(true);
}

@Component({
  imports: [DfCardCheckbox, DfCardHeader, DfFormField, DfLabel, DfError, ReactiveFormsModule],
  template: `
    <df-form-field>
      <df-label>Terms</df-label>
      <df-card-checkbox [formControl]="control" [alwaysShowInvalid]="alwaysShowInvalid()">
        <df-card-header>Accept terms</df-card-header>
      </df-card-checkbox>
      <df-error on="required" id="terms-error">Accept the terms.</df-error>
    </df-form-field>
  `
})
class InvalidCheckboxFormHost {
  readonly control = new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue });
  readonly alwaysShowInvalid = signal(true);
}

@Component({
  imports: [DfCardCheckbox, DfCardCheckboxGroup, DfCardHeader, DfFormField, DfLabel, DfError, FormField],
  template: `
    <df-form-field>
      <df-label>Extras</df-label>
      <df-card-checkbox-group [formField]="field" [alwaysShowInvalid]="alwaysShowInvalid()">
        <df-card-checkbox [formField]="field.insurance"><df-card-header>Insurance</df-card-header></df-card-checkbox>
        <df-card-checkbox [formField]="field.support" hideCheckboxButton>
          <df-card-header>Support</df-card-header>
        </df-card-checkbox>
      </df-card-checkbox-group>
      <df-error on="atLeastOneChecked" id="extras-error">Choose at least one extra.</df-error>
    </df-form-field>
  `
})
class InvalidCheckboxGroupFormHost {
  readonly values = signal({ insurance: false, support: false });
  readonly field = form(this.values, (schemaPath) => {
    apply(schemaPath, atLeastOneChecked);
  });
  readonly alwaysShowInvalid = signal(true);
}

@Component({
  imports: [DfCardCheckbox, DfCardCheckboxGroup, DfCardHeader, DfFormField, DfLabel, FormField],
  template: `
    <df-form-field>
      <df-label>Extras</df-label>
      <df-card-checkbox-group [formField]="field.extras">
        <df-card-checkbox [formField]="field.extras.insurance">
          <df-card-header>Insurance</df-card-header>
        </df-card-checkbox>
      </df-card-checkbox-group>
    </df-form-field>
  `
})
class CheckboxFormHost {
  readonly values = signal({ extras: { insurance: false } });
  readonly field = form(this.values);
}

@Component({
  imports: [DfCardCheckbox, DfCardHeader, DfFormField, DfLabel],
  template: `
    <df-form-field>
      <df-label>Extras</df-label>
      <df-card-checkbox><df-card-header>Insurance</df-card-header></df-card-checkbox>
    </df-form-field>
  `
})
class StandaloneCheckboxHost {}

@Component({
  imports: [DfCardCheckbox, DfCardHeader, DfLabel],
  template: `
    <df-label [for]="card">Extras</df-label>
    <df-card-checkbox #card [required]="required()">
      @if (showHeader()) {
        <df-card-header>Insurance</df-card-header>
      }
    </df-card-checkbox>
  `
})
class StandaloneCheckboxLabelHost {
  readonly showHeader = signal(true);
  readonly required = signal(false);
  readonly card = viewChild.required(DfCardCheckbox);
}

@Component({
  imports: [DfCardCheckbox, DfFormField, DfLabel],
  template: `
    <df-form-field>
      <df-label>Extras</df-label>
      <df-card-checkbox></df-card-checkbox>
    </df-form-field>
  `
})
class TitlelessCheckboxHost {}

@Component({
  imports: [DfCardBody, DfCardRadio, DfCardRadioGroup, DfCardCheckbox, DfCardHeader, DfCardCaption],
  template: `
    <df-card-radio-group>
      <df-card-radio
        value="named"
        [aria-label]="radioLabel()"
        [aria-labelledby]="radioLabelledby()"
        [aria-describedby]="radioDescribedBy()"
      >
        <df-card-header>Radio title</df-card-header>
        <df-card-body>
          <df-card-caption>Radio text and details</df-card-caption>
        </df-card-body>
      </df-card-radio>
      <df-card-radio value="labelled" aria-labelledby="radio-label">
        <df-card-header>Other radio title</df-card-header>
      </df-card-radio>
    </df-card-radio-group>
    <df-card-checkbox aria-label="Explicit checkbox" aria-labelledby="checkbox-label" aria-describedby="checkbox-help">
      <df-card-header>Checkbox title</df-card-header>
      <df-card-body>
        <df-card-caption>Checkbox text and details</df-card-caption>
      </df-card-body>
    </df-card-checkbox>
    <df-card-checkbox aria-labelledby="checkbox-label">
      <df-card-header>Other checkbox title</df-card-header>
    </df-card-checkbox>
    <span id="radio-label">Radio override</span>
    <span id="checkbox-label">Checkbox override</span>
    <p id="radio-help">Radio help</p>
    <p id="checkbox-help">Checkbox help</p>
  `
})
class ChoiceAriaHost {
  readonly radioLabel = signal<string | null>('Explicit radio');
  readonly radioLabelledby = signal<string | null>('radio-label');
  readonly radioDescribedBy = signal<string | undefined>('radio-help');
}

describe('card', () => {
  it('projects explicit subtitles in static, button, radio and checkbox card headers', async () => {
    const fixture = TestBed.createComponent(SubtitleHost);
    await fixture.whenStable();

    const subtitles = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('df-card-subtitle'));
    expect(subtitles.map((subtitle) => subtitle.textContent)).toEqual([
      'Static subtitle',
      'Button subtitle',
      'Radio subtitle',
      'Checkbox subtitle'
    ]);
    expect(subtitles.every((subtitle) => subtitle.classList.contains('df-card-subtitle'))).toBe(true);
    expect(subtitles[0].querySelector('span')?.textContent).toBe('Static subtitle');
    expect(fixture.nativeElement.querySelector('button[dfCardButton] df-card-subtitle')).toBe(subtitles[1]);
    for (const variant of ['radio', 'checkbox']) {
      const card = fixture.nativeElement.querySelector(`df-card-${variant}`) as HTMLElement;
      expect(card.querySelector('input')!.getAttribute('aria-labelledby')).toBe(
        card.querySelector('df-card-header')!.id
      );
    }
  });

  it('projects arbitrary content in author order and keeps multiple actions on static cards', async () => {
    const fixture = TestBed.createComponent(CardHost);
    await fixture.whenStable();

    const card = fixture.nativeElement.querySelector('df-card') as HTMLElement;
    expect(card.matches('button')).toBe(false);
    expect(card.tabIndex).toBe(-1);
    expect(card.querySelector('h3')?.textContent).toBe('First card');
    const actions = card.querySelector('df-card-actions') as HTMLElement;
    expect(actions.classList.contains('df-card-actions')).toBe(true);
    expect(Array.from(actions.querySelectorAll('button')).map((button) => button.textContent?.trim())).toEqual([
      'More',
      'Share'
    ]);
    expect(Array.from(card.children).map((element) => element.tagName)).toEqual([
      'DF-CARD-CAPTION',
      'SPAN',
      'DF-CARD-HEADER',
      'DF-CARD-BODY',
      'DF-CARD-ACTIONS'
    ]);
    expect(fixture.nativeElement.querySelectorAll('df-card-group > .df-card')).toHaveLength(2);
  });

  it('leaves media flush with the card edge unless withPadding is set', async () => {
    const fixture = TestBed.createComponent(MediaHost);
    await fixture.whenStable();

    const [flush, padded] = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('df-card'));
    expect(flush.firstElementChild?.tagName).toBe('IMG');
    expect(flush.firstElementChild?.classList.contains('df-card-media-padded')).toBe(false);
    expect(padded.firstElementChild?.tagName).toBe('IMG');
    expect(padded.firstElementChild?.classList.contains('df-card-media-padded')).toBe(true);
  });

  it('is one native button with the card classes that propagates disabled state', async () => {
    const fixture = TestBed.createComponent(CardHost);
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('button[dfCardButton]') as HTMLButtonElement;
    expect(button.type).toBe('button');
    expect(button.classList.contains('df-card')).toBe(true);
    expect(button.classList.contains('df-card-borderless')).toBe(false);
    expect(fixture.nativeElement.querySelector('df-card')!.classList.contains('df-card-borderless')).toBe(false);
    expect(Array.from(button.children, (child) => child.tagName)).toEqual(['DF-CARD-HEADER', 'DF-CARD-BODY']);
    expect(button.getAttribute('aria-labelledby')).toBeNull();
    expect(button.textContent).toContain('Second card');
    expect(button.textContent).toContain('Supporting text');
    expect(button.querySelector('h3, df-card-actions, button')).toBeNull();

    fixture.componentInstance.borderless.set(true);
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(button.classList.contains('df-card-borderless')).toBe(true);
    expect(fixture.nativeElement.querySelector('df-card')!.classList.contains('df-card-borderless')).toBe(true);
    expect(button.disabled).toBe(true);

    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    expect(button.disabled).toBe(false);
  });

  it('keeps native ARIA naming attributes on the card button', async () => {
    const fixture = TestBed.createComponent(CardButtonAriaHost);
    await fixture.whenStable();
    const [labelled, named, projected] = Array.from<HTMLButtonElement>(
      fixture.nativeElement.querySelectorAll('button[dfCardButton]')
    );
    expect(labelled.getAttribute('aria-labelledby')).toBe('override');
    expect(named.getAttribute('aria-label')).toBe('Explicit name');
    expect(named.getAttribute('aria-labelledby')).toBeNull();
    expect(projected.getAttribute('aria-label')).toBeNull();
    expect(projected.getAttribute('aria-labelledby')).toBeNull();
    expect(projected.textContent?.trim()).toBe('Projected label');
  });

  it('is one native anchor with the card and link classes that toggles disabled state via aria-disabled', async () => {
    const fixture = TestBed.createComponent(CardLinkHost);
    await fixture.whenStable();
    const link = fixture.nativeElement.querySelector('a[dfCardLink]') as HTMLAnchorElement;
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('#target');
    expect(link.classList.contains('df-card')).toBe(true);
    expect(link.classList.contains('df-card-button')).toBe(true);
    expect(link.classList.contains('df-card-link')).toBe(true);
    expect(link.classList.contains('df-card-borderless')).toBe(false);
    expect(Array.from(link.children, (child) => child.tagName)).toEqual(['DF-CARD-HEADER', 'DF-CARD-BODY']);
    expect(link.getAttribute('aria-disabled')).toBeNull();
    expect(link.getAttribute('tabindex')).toBeNull();
    expect(link.textContent).toContain('Link card');
    expect(link.textContent).toContain('Supporting text');

    fixture.componentInstance.borderless.set(true);
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(link.classList.contains('df-card-borderless')).toBe(true);
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.getAttribute('tabindex')).toBe('-1');

    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    expect(link.getAttribute('aria-disabled')).toBeNull();
    expect(link.getAttribute('tabindex')).toBeNull();
  });
});

describe('selectable cards', () => {
  it('suppresses initial button-card transitions until the first rendered animation frame', async () => {
    const frameCallbacks: FrameRequestCallback[] = [];
    const animationFrame = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      frameCallbacks.push(callback);
      return frameCallbacks.length;
    });

    try {
      const fixture = TestBed.createComponent(CardHost);
      const card = fixture.nativeElement.querySelector('button[dfCardButton]') as HTMLElement;
      expect(card.style.getPropertyValue(DF_INITIAL_TRANSITION_VARIABLE)).toBe('none');

      await fixture.whenStable();
      while (card.style.getPropertyValue(DF_INITIAL_TRANSITION_VARIABLE) === 'none') {
        expect(frameCallbacks.length).toBeGreaterThan(0);
        frameCallbacks.shift()!(performance.now());
      }
      expect(card.style.getPropertyValue(DF_INITIAL_TRANSITION_VARIABLE)).toBe('');
    } finally {
      animationFrame.mockRestore();
    }
  });

  it('suppresses initial radio-card transitions until the first rendered animation frame', async () => {
    const frameCallbacks: FrameRequestCallback[] = [];
    const animationFrame = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      frameCallbacks.push(callback);
      return frameCallbacks.length;
    });

    try {
      const fixture = TestBed.createComponent(RadioCardHost);
      const cards = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('df-card-radio'));
      expect(cards).toHaveLength(2);
      for (const card of cards) {
        expect(card.style.getPropertyValue(DF_INITIAL_TRANSITION_VARIABLE)).toBe('none');
      }

      await fixture.whenStable();
      while (cards.some((card) => card.style.getPropertyValue(DF_INITIAL_TRANSITION_VARIABLE) === 'none')) {
        expect(frameCallbacks.length).toBeGreaterThan(0);
        frameCallbacks.shift()!(performance.now());
      }
      for (const card of cards) {
        expect(card.style.getPropertyValue(DF_INITIAL_TRANSITION_VARIABLE)).toBe('');
      }
    } finally {
      animationFrame.mockRestore();
    }
  });

  it.each(['radio', 'checkbox'])(
    'renders one native %s beside the header after either image placement',
    async (variant) => {
      const fixture = TestBed.createComponent(ChoiceMediaHost);
      await fixture.whenStable();
      const cards = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll(`df-card-${variant}`));
      expect(cards).toHaveLength(2);
      for (const [index, card] of cards.entries()) {
        const header = card.querySelector('df-card-header')!;
        const input = card.querySelector<HTMLInputElement>('input')!;
        expect(card.querySelectorAll('input')).toHaveLength(1);
        expect(input.parentElement).toBe(header);
        expect(input.getAttribute('aria-labelledby')).toBe(header.id);
        expect(card.querySelector('img')!.classList.contains('df-card-media-padded')).toBe(index === 1);
        input.click();
        await fixture.whenStable();
        expect(input.checked).toBe(true);
      }
    }
  );

  it.each(['radio', 'checkbox'])(
    'uses the %s group indicator default unless the card overrides it',
    async (variant) => {
      const fixture = TestBed.createComponent(IndicatorDefaultsHost);
      await fixture.whenStable();
      const cards = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll(`df-card-${variant}`));
      const hiddenIndicators = () => cards.map((card) => card.classList.contains('df-card-hide-indicator'));
      expect(hiddenIndicators()).toEqual([false, true, false, false]);

      fixture.componentInstance.groupHideIndicator.set(true);
      await fixture.whenStable();
      expect(hiddenIndicators()).toEqual([true, true, true, false]);

      fixture.componentInstance.cardHideIndicator.set(false);
      await fixture.whenStable();
      expect(hiddenIndicators()).toEqual([true, true, false, false]);

      fixture.componentInstance.groupHideIndicator.set(false);
      await fixture.whenStable();
      expect(hiddenIndicators()).toEqual([false, true, false, false]);

      fixture.componentInstance.cardHideIndicator.set(true);
      await fixture.whenStable();
      expect(hiddenIndicators()).toEqual([false, true, true, false]);

      fixture.componentInstance.groupHideIndicator.set(true);
      await fixture.whenStable();
      expect(hiddenIndicators()).toEqual([true, true, true, false]);

      fixture.componentInstance.cardHideIndicator.set(undefined);
      await fixture.whenStable();
      expect(hiddenIndicators()).toEqual([true, true, true, false]);

      fixture.componentInstance.groupHideIndicator.set(false);
      await fixture.whenStable();
      expect(hiddenIndicators()).toEqual([false, true, false, false]);
    }
  );

  it.each(['radio', 'checkbox'])(
    'hides the %s indicator without a header and restores configured visibility when a header is added',
    async (variant) => {
      const fixture = TestBed.createComponent(ChoiceHeaderHost);
      await fixture.whenStable();
      const card = fixture.nativeElement.querySelector(`df-card-${variant}`) as HTMLElement;
      const input = () => card.querySelector<HTMLInputElement>('input')!;

      expect(card.classList.contains('df-card-hide-indicator')).toBe(true);
      expect(card.querySelectorAll('input')).toHaveLength(1);
      expect(getComputedStyle(input()).opacity).toBe('0');
      expect(input().getAttribute('aria-label')).toBe(variant === 'radio' ? 'Radio option' : 'Checkbox option');

      fixture.componentInstance.cardHideIndicator.set(false);
      await fixture.whenStable();
      expect(card.classList.contains('df-card-hide-indicator')).toBe(true);
      expect(getComputedStyle(input()).opacity).toBe('0');

      input().click();
      await fixture.whenStable();
      expect(input().checked).toBe(true);
      expect(variant === 'radio' ? fixture.componentInstance.selected() : fixture.componentInstance.checked()).toBe(
        variant === 'radio' ? 'option' : true
      );

      fixture.componentInstance.showHeader.set(true);
      await fixture.whenStable();
      expect(card.classList.contains('df-card-hide-indicator')).toBe(false);
      expect(getComputedStyle(input()).opacity).toBe('1');
      expect(card.querySelectorAll('input')).toHaveLength(1);
      expect(input().parentElement).toBe(card.querySelector('df-card-header'));
      expect(input().checked).toBe(true);

      fixture.componentInstance.groupHideIndicator.set(true);
      fixture.componentInstance.cardHideIndicator.set(undefined);
      await fixture.whenStable();
      expect(card.classList.contains('df-card-hide-indicator')).toBe(true);

      fixture.componentInstance.showHeader.set(false);
      fixture.componentInstance.groupHideIndicator.set(false);
      await fixture.whenStable();
      expect(card.classList.contains('df-card-hide-indicator')).toBe(true);
      expect(getComputedStyle(input()).opacity).toBe('0');
      expect(card.querySelectorAll('input')).toHaveLength(1);
      expect(input().parentElement).toBe(card);
      expect(input().checked).toBe(true);
      const reference =
        variant === 'radio' ? fixture.componentInstance.radioCard() : fixture.componentInstance.checkboxCard();
      reference.focus();
      expect(document.activeElement).toBe(input());

      fixture.componentInstance.showHeader.set(true);
      await fixture.whenStable();
      expect(card.classList.contains('df-card-hide-indicator')).toBe(false);
      expect(getComputedStyle(input()).opacity).toBe('1');
      expect(input().checked).toBe(true);
    }
  );

  it('prefers explicit names and composes projected descriptions with explicit IDs', async () => {
    const fixture = TestBed.createComponent(ChoiceAriaHost);
    await fixture.whenStable();

    const radio = fixture.nativeElement.querySelector('df-card-radio') as HTMLElement;
    const radioInput = radio.querySelector('input') as HTMLInputElement;
    expect(radioInput.getAttribute('aria-label')).toBe('Explicit radio');
    expect(radioInput.getAttribute('aria-labelledby')).toBeNull();
    expect(radioInput.getAttribute('aria-describedby')).toBe(`${radio.querySelector('df-card-body')!.id} radio-help`);
    expect(
      (fixture.nativeElement.querySelectorAll('df-card-radio input')[1] as HTMLInputElement).getAttribute(
        'aria-labelledby'
      )
    ).toBe('radio-label');

    const checkbox = fixture.nativeElement.querySelector('df-card-checkbox') as HTMLElement;
    const checkboxInput = checkbox.querySelector('input') as HTMLInputElement;
    expect(checkboxInput.getAttribute('aria-label')).toBe('Explicit checkbox');
    expect(checkboxInput.getAttribute('aria-labelledby')).toBeNull();
    expect(checkboxInput.getAttribute('aria-describedby')).toBe(
      `${checkbox.querySelector('df-card-body')!.id} checkbox-help`
    );
    expect(
      (fixture.nativeElement.querySelectorAll('df-card-checkbox input')[1] as HTMLInputElement).getAttribute(
        'aria-labelledby'
      )
    ).toBe('checkbox-label');
  });

  it('uses a native radio group with a shared name, header label, and card description', async () => {
    const fixture = TestBed.createComponent(RadioCardHost);
    await fixture.whenStable();

    const group: HTMLElement = fixture.nativeElement.querySelector('df-card-radio-group');
    const [first, second] = Array.from(group.querySelectorAll<HTMLInputElement>('input[type=radio]'));
    expect(group.getAttribute('role')).toBe('radiogroup');
    expect(first.name).toBe(second.name);
    expect(first.checked).toBe(true);
    expect(first.getAttribute('aria-labelledby')).toBe(group.querySelector('df-card-header')!.id);
    expect(first.getAttribute('aria-describedby')).toBe(group.querySelector('df-card-body')!.id);
    expect(
      (first.closest('df-card-radio') as HTMLElement).querySelector('df-card')!.classList.contains('df-card-borderless')
    ).toBe(false);
    expect((second.closest('df-card-radio') as HTMLElement).classList.contains('df-card-hide-indicator')).toBe(true);
    expect(
      (second.closest('df-card-radio') as HTMLElement)
        .querySelector('df-card')
        ?.classList.contains('df-card-borderless')
    ).toBe(true);
    second.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.selected()).toBe('second');
    expect(first.checked).toBe(false);
  });

  it('reactively resolves radio card names and descriptions through the specialized host', async () => {
    const fixture = TestBed.createComponent(ChoiceAriaHost);
    await fixture.whenStable();

    const card: HTMLElement = fixture.nativeElement.querySelector('df-card-radio');
    const input = card.querySelector<HTMLInputElement>('input')!;
    const header = card.querySelector('df-card-header')!;
    const body = card.querySelector('df-card-body')!;
    expect(input.getAttribute('aria-labelledby')).toBeNull();

    fixture.componentInstance.radioLabel.set(null);
    await fixture.whenStable();
    expect(input.getAttribute('aria-label')).toBeNull();
    expect(input.getAttribute('aria-labelledby')).toBe('radio-label');

    fixture.componentInstance.radioLabelledby.set(null);
    fixture.componentInstance.radioDescribedBy.set(undefined);
    await fixture.whenStable();
    expect(input.getAttribute('aria-labelledby')).toBe(header.id);
    expect(input.getAttribute('aria-describedby')).toBe(body.id);

    fixture.componentInstance.radioLabel.set('Updated radio name');
    fixture.componentInstance.radioLabelledby.set('radio-label');
    fixture.componentInstance.radioDescribedBy.set('radio-help');
    await fixture.whenStable();
    expect(input.getAttribute('aria-label')).toBe('Updated radio name');
    expect(input.getAttribute('aria-labelledby')).toBeNull();
    expect(input.getAttribute('aria-describedby')).toBe(`${body.id} radio-help`);
  });

  it('delegates radio card and group focus through the specialized host', async () => {
    const fixture = TestBed.createComponent(RadioCardHost);
    await fixture.whenStable();
    const group: HTMLElement = fixture.nativeElement.querySelector('df-card-radio-group');
    const inputs = Array.from(group.querySelectorAll<HTMLInputElement>('input[type=radio]'));

    fixture.componentInstance.group().focus();
    expect(document.activeElement).toBe(inputs[0]);

    fixture.componentInstance.selected.set('second');
    await fixture.whenStable();
    fixture.componentInstance.group().focus();
    expect(document.activeElement).toBe(inputs[1]);

    fixture.componentInstance.firstCard().focus();
    expect(document.activeElement).toBe(inputs[0]);
  });

  it('cascades disabled and hideRadioButton from the radio group', async () => {
    const fixture = TestBed.createComponent(RadioCardHost);
    await fixture.whenStable();
    const group = fixture.nativeElement.querySelector('df-card-radio-group') as HTMLElement;
    const cards = Array.from(group.querySelectorAll<HTMLElement>('df-card-radio'));
    expect(cards.map((card) => card.classList.contains('df-card-disabled'))).toEqual([false, false]);
    fixture.componentInstance.disabled.set(true);
    fixture.componentInstance.hideRadioButton.set(true);
    await fixture.whenStable();

    expect(cards.map((card) => card.classList.contains('df-card-disabled'))).toEqual([true, true]);
    expect(
      Array.from(group.querySelectorAll<HTMLInputElement>('input[type=radio]')).every((input) => input.disabled)
    ).toBe(true);
    expect(fixture.nativeElement.querySelector('df-card-radio')!.classList.contains('df-card-hide-indicator')).toBe(
      true
    );

    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    expect(cards.map((card) => card.classList.contains('df-card-disabled'))).toEqual([false, false]);
    expect(
      Array.from(group.querySelectorAll<HTMLInputElement>('input[type=radio]')).every((input) => !input.disabled)
    ).toBe(true);
  });

  it('toggles independent native checkboxes and cascades group disabled and hidden indicators', async () => {
    const fixture = TestBed.createComponent(CheckboxCardHost);
    await fixture.whenStable();

    const group: HTMLElement = fixture.nativeElement.querySelector('df-card-checkbox-group');
    const cards = Array.from(group.querySelectorAll<HTMLElement>('df-card-checkbox'));
    expect(cards.map((card) => card.classList.contains('df-card-disabled'))).toEqual([false, false]);
    const [first, second] = Array.from(group.querySelectorAll<HTMLInputElement>('input[type=checkbox]'));
    expect(group.getAttribute('role')).toBe('group');
    expect(first.getAttribute('aria-labelledby')).toBe(group.querySelector('df-card-header')!.id);
    expect(first.getAttribute('aria-describedby')).toBe(group.querySelector('df-card-body')!.id);
    expect(
      (first.closest('df-card-checkbox') as HTMLElement)
        .querySelector('df-card')!
        .classList.contains('df-card-borderless')
    ).toBe(true);
    expect(
      (second.closest('df-card-checkbox') as HTMLElement)
        .querySelector('df-card')!
        .classList.contains('df-card-borderless')
    ).toBe(false);
    expect((second.closest('df-card-checkbox') as HTMLElement).classList.contains('df-card-hide-indicator')).toBe(true);
    first.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.first()).toBe(true);
    expect(second.checked).toBe(false);

    fixture.componentInstance.disabled.set(true);
    fixture.componentInstance.hideCheckboxButton.set(true);
    await fixture.whenStable();
    expect(first.disabled).toBe(true);
    expect(second.disabled).toBe(true);
    expect(cards.map((card) => card.classList.contains('df-card-disabled'))).toEqual([true, true]);
    expect(group.querySelector('df-card-checkbox')!.classList.contains('df-card-hide-indicator')).toBe(true);

    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    expect(first.disabled).toBe(false);
    expect(second.disabled).toBe(false);
    expect(cards.map((card) => card.classList.contains('df-card-disabled'))).toEqual([false, false]);
  });

  it('names a standalone checkbox card with its form-field label and title, without an absent label reference', async () => {
    const fixture = TestBed.createComponent(StandaloneCheckboxHost);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input[type=checkbox]') as HTMLInputElement;
    const fieldLabel = fixture.nativeElement.querySelector('df-label label') as HTMLElement;
    const title = fixture.nativeElement.querySelector('df-card-header') as HTMLElement;
    expect(input.getAttribute('aria-labelledby')).toBe(`${fieldLabel.id} ${title.id}`);

    const titleless = TestBed.createComponent(TitlelessCheckboxHost);
    await titleless.whenStable();
    const fallback = titleless.nativeElement.querySelector('input[type=checkbox]') as HTMLInputElement;
    expect(fallback.getAttribute('aria-labelledby')).toBe(
      (titleless.nativeElement.querySelector('df-label label') as HTMLElement).id
    );
  });

  it.each([false, true])(
    'associates a standalone checkbox card template reference with a label (header: %s)',
    async (showHeader) => {
      const fixture = TestBed.createComponent(StandaloneCheckboxLabelHost);
      fixture.componentInstance.showHeader.set(showHeader);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input[type=checkbox]') as HTMLInputElement;
      const label = fixture.nativeElement.querySelector('df-label label') as HTMLLabelElement;
      const header = fixture.nativeElement.querySelector('df-card-header') as HTMLElement | null;
      expect(fixture.componentInstance.card().formFieldControl.id()).toBe(input.id);
      expect(input.getAttribute('aria-labelledby')).toBe([label.id, header?.id].filter(Boolean).join(' '));
      expect(fixture.nativeElement.querySelector('df-label .df-label-mandatory-indicator')).toBeNull();

      fixture.componentInstance.required.set(true);
      await fixture.whenStable();
      expect(input.required).toBe(true);
      expect(fixture.nativeElement.querySelector('df-label .df-label-mandatory-indicator')).not.toBeNull();

      fixture.componentInstance.required.set(false);
      await fixture.whenStable();
      expect(input.required).toBe(false);
      expect(fixture.nativeElement.querySelector('df-label .df-label-mandatory-indicator')).toBeNull();
    }
  );

  it('preserves radio group validation and associated error feedback without visual state classes', async () => {
    const fixture = TestBed.createComponent(InvalidRadioFormHost);
    await fixture.whenStable();

    const group: HTMLElement = fixture.nativeElement.querySelector('df-card-radio-group');
    expect(fixture.componentInstance.control.hasError('required')).toBe(true);
    expect(group.getAttribute('aria-invalid')).toBe('true');
    expect(group.getAttribute('aria-describedby')).toBe('fare-error');
    expect(group.classList.contains('df-card-radio-group-invalid')).toBe(false);
    expect(fixture.nativeElement.querySelector('#fare-error')?.textContent).toContain('Choose a fare.');

    fixture.componentInstance.alwaysShowInvalid.set(false);
    await fixture.whenStable();
    expect(group.getAttribute('aria-invalid')).toBeNull();
    expect(fixture.nativeElement.querySelector('#fare-error')).toBeNull();
    expect(fixture.componentInstance.control.invalid).toBe(true);

    fixture.componentInstance.control.markAsTouched();
    await fixture.whenStable();
    expect(group.getAttribute('aria-invalid')).toBe('true');
    expect(group.getAttribute('aria-describedby')).toBe('fare-error');

    fixture.componentInstance.control.setValue('light');
    await fixture.whenStable();
    expect(fixture.componentInstance.control.valid).toBe(true);
    expect(group.getAttribute('aria-invalid')).toBeNull();
    expect(group.getAttribute('aria-describedby')).toBeNull();
    expect(fixture.nativeElement.querySelector('#fare-error')).toBeNull();
  });

  it('preserves standalone checkbox validation and associated error feedback without a visual state class', async () => {
    const fixture = TestBed.createComponent(InvalidCheckboxFormHost);
    await fixture.whenStable();

    const card: HTMLElement = fixture.nativeElement.querySelector('df-card-checkbox');
    const input = card.querySelector<HTMLInputElement>('input')!;
    expect(fixture.componentInstance.control.hasError('required')).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('terms-error');
    expect(card.classList.contains('df-card-invalid')).toBe(false);
    expect(fixture.nativeElement.querySelector('#terms-error')?.textContent).toContain('Accept the terms.');

    fixture.componentInstance.alwaysShowInvalid.set(false);
    await fixture.whenStable();
    expect(input.getAttribute('aria-invalid')).toBeNull();
    expect(input.getAttribute('aria-describedby')).toBeNull();
    expect(fixture.nativeElement.querySelector('#terms-error')).toBeNull();
    expect(fixture.componentInstance.control.invalid).toBe(true);

    fixture.componentInstance.control.markAsTouched();
    await fixture.whenStable();
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('terms-error');

    input.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.valid).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBeNull();
    expect(input.getAttribute('aria-describedby')).toBeNull();
    expect(fixture.nativeElement.querySelector('#terms-error')).toBeNull();
  });

  it('preserves checkbox group validation and associated error feedback for visible and hidden indicators', async () => {
    const fixture = TestBed.createComponent(InvalidCheckboxGroupFormHost);
    await fixture.whenStable();

    const group: HTMLElement = fixture.nativeElement.querySelector('df-card-checkbox-group');
    const inputs = Array.from(group.querySelectorAll<HTMLInputElement>('input'));
    expect(fixture.componentInstance.field().invalid()).toBe(true);
    expect(group.getAttribute('aria-invalid')).toBe('true');
    expect(group.getAttribute('aria-describedby')).toBe('extras-error');
    expect(inputs.map((input) => input.getAttribute('aria-invalid'))).toEqual(['true', 'true']);
    expect(inputs.map((input) => input.getAttribute('aria-describedby'))).toEqual(['extras-error', 'extras-error']);
    expect(group.querySelector('.df-card-invalid')).toBeNull();
    expect(fixture.nativeElement.querySelector('#extras-error')?.textContent).toContain('Choose at least one extra.');

    fixture.componentInstance.alwaysShowInvalid.set(false);
    await fixture.whenStable();
    expect(group.getAttribute('aria-invalid')).toBeNull();
    expect(inputs.map((input) => input.getAttribute('aria-invalid'))).toEqual([null, null]);
    expect(fixture.nativeElement.querySelector('#extras-error')).toBeNull();
    expect(fixture.componentInstance.field().invalid()).toBe(true);

    fixture.componentInstance.field().markAsTouched();
    await fixture.whenStable();
    expect(group.getAttribute('aria-invalid')).toBe('true');
    expect(inputs.map((input) => input.getAttribute('aria-invalid'))).toEqual(['true', 'true']);

    inputs[1].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.values()).toEqual({ insurance: false, support: true });
    expect(fixture.componentInstance.field().valid()).toBe(true);
    expect(group.getAttribute('aria-invalid')).toBeNull();
    expect(inputs.map((input) => input.getAttribute('aria-invalid'))).toEqual([null, null]);
    expect(inputs.map((input) => input.getAttribute('aria-describedby'))).toEqual([null, null]);
    expect(fixture.nativeElement.querySelector('#extras-error')).toBeNull();
  });

  it('keeps radio and checkbox card forms connected to their existing form controls', async () => {
    const radio = TestBed.createComponent(RadioFormHost);
    await radio.whenStable();
    expect(
      (radio.nativeElement.querySelector('df-card-radio-group') as HTMLElement).getAttribute('aria-labelledby')
    ).toBe((radio.nativeElement.querySelector('df-label label') as HTMLElement).id);

    (radio.nativeElement.querySelectorAll('input[type=radio]')[1] as HTMLInputElement).click();
    await radio.whenStable();
    expect(radio.componentInstance.selected()).toBe('flex');

    const checkbox = TestBed.createComponent(CheckboxFormHost);
    await checkbox.whenStable();
    expect(
      (checkbox.nativeElement.querySelector('df-card-checkbox-group') as HTMLElement).getAttribute('aria-labelledby')
    ).toBe((checkbox.nativeElement.querySelector('df-label label') as HTMLElement).id);
    (checkbox.nativeElement.querySelector('input[type=checkbox]') as HTMLInputElement).click();
    await checkbox.whenStable();
    expect(checkbox.componentInstance.values().extras.insurance).toBe(true);
  });
});
