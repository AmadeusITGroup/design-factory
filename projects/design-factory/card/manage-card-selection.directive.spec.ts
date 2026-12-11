import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { DfManageCardSelectionDirective } from './manage-card-selection.directive';
import { FormsModule } from '@angular/forms';
import { describe, expect, it, beforeEach } from 'vitest';

@Component({
  template: `
    <form #f="ngForm" class="design-factory-v2">
      <div class="card btn btn-outline-primary p-0" [dfManageCardSelected]="selected" id="multiselectablecard0">
        <div class="card-body">
          <div class="form-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="defaultControlCheck0"
              name="cardselectable"
              [(ngModel)]="selected"
            />
            <label class="form-check-label card-title h3" for="defaultControlCheck0">Put your title here</label>
          </div>
          <p class="card-text">
            This is a longer card with supporting text below as a natural lead-in to additional content. This content is
            a little bit longer.
          </p>
          <p class="card-text"><small class="text-muted">Last updated 3 mins ago</small></p>
        </div>
      </div>
    </form>
  `,

  imports: [DfManageCardSelectionDirective, FormsModule]
})
class TestComponent {
  // Default here is selected.
  selected = true;
}

describe('By using DfSelectedCardModule and dfManageCardSelected with card ', () => {
  let fixture: ComponentFixture<TestComponent>;
  let debugElement: DebugElement;
  let targetElement: HTMLElement;

  const CARD_SELECTED_CLASS = 'df-card-selected';

  beforeEach(async () => {
    fixture = TestBed.createComponent(TestComponent);
    await fixture.whenStable();
    debugElement = fixture.debugElement.query(By.css('.card')); // Card
    debugElement.nativeElement.focus();
    targetElement = debugElement.query(By.css('.form-check-input')).nativeElement; // Checkbox
    await fixture.whenStable();
  });

  it('should be selected at load', () => {
    expect(debugElement.nativeElement.classList.contains(CARD_SELECTED_CLASS)).toBeTruthy();
  });

  it('should (un)select card when click on the card', async () => {
    debugElement.nativeElement.click();
    await fixture.whenStable();
    expect(debugElement.nativeElement.classList.contains(CARD_SELECTED_CLASS)).toBeFalsy();
    expect(document.activeElement!.id).toBe('multiselectablecard0');
    debugElement.nativeElement.click();
    await fixture.whenStable();
    expect(debugElement.nativeElement.classList.contains(CARD_SELECTED_CLASS)).toBeTruthy();
    expect(document.activeElement!.id).toBe('multiselectablecard0');
  });

  it('should (un)select card when click on the checkbox', async () => {
    targetElement.click();
    await fixture.whenStable();
    expect(debugElement.nativeElement.classList.contains(CARD_SELECTED_CLASS)).toBeFalsy();
    expect(document.activeElement!.id).toBe('multiselectablecard0');
    targetElement.click();
    await fixture.whenStable();
    expect(debugElement.nativeElement.classList.contains(CARD_SELECTED_CLASS)).toBeTruthy();
    expect(document.activeElement!.id).toBe('multiselectablecard0');
  });

  it('should (un)select card on keyboard interaction on the checkbox', async () => {
    debugElement.nativeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await fixture.whenStable();
    expect(debugElement.nativeElement.classList.contains(CARD_SELECTED_CLASS)).toBeFalsy();
    expect(document.activeElement!.id).toBe('multiselectablecard0');
    debugElement.nativeElement.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    await fixture.whenStable();
    expect(debugElement.nativeElement.classList.contains(CARD_SELECTED_CLASS)).toBeTruthy();
    expect(document.activeElement!.id).toBe('multiselectablecard0');
  });

  it('should the checkbox have tabindex -1', () => {
    expect(targetElement.getAttribute('tabIndex')).toBe('-1');
  });
});
