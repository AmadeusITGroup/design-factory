import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement, OnInit } from '@angular/core';
import { By } from '@angular/platform-browser';
import { DfSelectModule } from '../select.module';
import { FormsModule } from '@angular/forms';
import { describe, expect, it, beforeEach } from 'vitest';

const PEOPLE = [
  {
    id: '5a15b13c36e7a7f00cf0d7cb',
    index: 2,
    isActive: true,
    name: 'Karyn Wright'
  },
  {
    id: '5a15b13c2340978ec3d2c0ea',
    index: 3,
    isActive: true,
    name: 'Rochelle Estes'
  }
];

@Component({
  template: `
    <form class="design-factory-v2">
      <div class="form-group">
        <label for="exampleSelectNgSelect">Valid multiple select with badges</label>
        <ng-select
          labelForId="exampleSelectNgSelect"
          dfManageNavSelect
          [items]="people"
          [multiple]="true"
          placeholder="Multi select"
          bindLabel="name"
          bindValue="id"
          [clearable]="false"
          [(ngModel)]="selectedPeople"
          name="exampleSelectNgSelect"
          [closeOnSelect]="false"
        >
          <ng-template ng-label-tmp let-item="item" let-clear="clear">
            <div class="badge rounded-pill df-closable bg-neutral-soft mr-2">
              {{ item.name }}
              <button
                id="remove-button-{{ item.index }}"
                type="button"
                attr.aria-label="Remove {{ item.name }}"
                [dfManageBadgeEventsSelect]="[clear, item]"
              >
                <span aria-hidden="true" class="icon-close"></span>
              </button>
            </div>
          </ng-template>
          <ng-template ng-option-tmp let-item="item" let-item$="item$" let-index="index" let-search="searchTerm">
            <div class="form-check">
              <input
                id="exampleSelectNgSelect-item-{{ index }}"
                name="exampleSelectNgSelect-{{ index }}"
                type="checkbox"
                [ngModel]="item$.selected"
              />
              <label
                class="form-check-label"
                for="exampleSelectNgSelect-item-{{ index }}"
                [dfOptionHighlight]="search"
                >{{ item.name }}</label
              >
            </div>
          </ng-template>
        </ng-select>
      </div>
    </form>
  `,
  imports: [DfSelectModule, FormsModule]
})
class TestComponent implements OnInit {
  people: {
    id: string;
    index: number;
    isActive: boolean;
    name: string;
  }[] = [];
  selectedPeople: string[] = [];

  ngOnInit() {
    this.people = PEOPLE;
    this.selectedPeople = [this.people[0].id, this.people[1].id];
  }
}

describe('By using DfSelectModule selection with badges should', () => {
  let fixture: ComponentFixture<TestComponent>;
  let debugElement: DebugElement;
  let targetElement: HTMLElement;

  const triggeKeyboardEvent = async (eventName: string) => {
    debugElement.triggerEventHandler(eventName, {
      target: targetElement
    });

    await fixture.whenStable();
    targetElement = document.activeElement as HTMLElement;
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(TestComponent);
    debugElement = fixture.debugElement.query(By.css('ng-select'));
    targetElement = debugElement.query(By.css('input')).nativeElement;
    targetElement.focus();
    await fixture.whenStable();
  });

  it('select with left and right arrows', async () => {
    await triggeKeyboardEvent('keydown.arrowLeft');
    expect(document.activeElement!.id).toBe('remove-button-3');

    await triggeKeyboardEvent('keydown.arrowLeft');
    expect(document.activeElement!.id).toBe('remove-button-2');

    await triggeKeyboardEvent('keydown.arrowLeft');
    expect(document.activeElement!.id).toBe('remove-button-2');

    await triggeKeyboardEvent('keydown.arrowRight');
    expect(document.activeElement!.id).toBe('remove-button-3');

    await triggeKeyboardEvent('keydown.arrowRight');
    expect(document.activeElement!.id).toBe('exampleSelectNgSelect');
  });

  it('remove badge on deleting', async () => {
    await triggeKeyboardEvent('keydown.arrowLeft');
    const itemId = document.activeElement!.id;
    (document.activeElement as HTMLElement).click();
    await fixture.whenStable();
    expect(debugElement.query(By.css(`#${itemId}`))).toBeFalsy();
  });
});
