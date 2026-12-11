import { Component, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { DfManageCardSelectionDirective } from '@design-factory/design-factory/card';

@Component({
  selector: 'app-accordion-and-card-radio',
  template: `
    <div (show)="onShow($event)" [closeOthers]="true" class="df-accordion-radio form-check ps-0" ngbAccordion role="radiogroup">
      <div #item1="ngbAccordionItem" [ngbAccordionItem]="items[0].id">
        <h3 class="d-flex" ngbAccordionHeader>
          <div (click)="clickPanel(item1, input1)" [id]="item1.toggleId" class="flex-grow-1 d-flex accordion-button align-center">
            <input #input1 [value]="items[0].value" class="form-check-input me-2 mt-0 ms-0" formControlName="accordionOption" id="accordion-option1-id" type="radio" name="accordionOption" />
            <label class="flex-grow-1 d-flex justify-content-between" for="accordion-option1-id"><span>First</span></label>
          </div>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody><ng-template>Panel one content.</ng-template></div>
        </div>
      </div>
      <div #item2="ngbAccordionItem" [ngbAccordionItem]="items[1].id">
        <h3 class="d-flex" ngbAccordionHeader>
          <div (click)="clickPanel(item2, input2)" [id]="item2.toggleId" class="flex-grow-1 d-flex accordion-button align-center">
            <input #input2 [value]="items[1].value" class="form-check-input me-2 mt-0 ms-0" formControlName="accordionOption" id="accordion-option2-id" type="radio" name="accordionOption" />
            <label class="flex-grow-1 d-flex justify-content-between" for="accordion-option2-id"><span>Second</span></label>
          </div>
        </h3>
        <div ngbAccordionCollapse>
          <div ngbAccordionBody><ng-template>Panel two content.</ng-template></div>
        </div>
      </div>
    </div>

    <div role="radiogroup">
      <div class="card d-inline-block btn btn-outline-primary p-0 m-3" [dfManageCardSelected]="cardField().value() === 'optioncard1'">
        <div class="card-body">
          <div class="form-check d-flex align-items-center card-title ps-0 gap-3">
            <input class="form-check-input m-0" type="radio" id="cards-selectable-radio1" [formField]="cardField" value="optioncard1" />
            <label class="form-check-label h3 mb-0" for="cards-selectable-radio1">My card 1</label>
          </div>
          <p class="card-text">This is a card that can be selected as a radio button.</p>
        </div>
      </div>
      <div class="card d-inline-block btn btn-outline-primary p-0 m-3" [dfManageCardSelected]="cardField().value() === 'optioncard2'">
        <div class="card-body">
          <div class="form-check d-flex align-items-center card-title ps-0 gap-3">
            <input class="form-check-input m-0" type="radio" id="cards-selectable-radio2" [formField]="cardField" value="optioncard2" />
            <label class="form-check-label h3 mb-0" for="cards-selectable-radio2">My card 2</label>
          </div>
          <p class="card-text">This is a card that can be selected as a radio button.</p>
        </div>
      </div>
    </div>
  `,
  imports: [NgbAccordionModule, DfManageCardSelectionDirective, ReactiveFormsModule, FormField]
})
export class AccordionAndCardRadioComponent {
  items = [{ id: 'panel1', value: 'first' }, { id: 'panel2', value: 'second' }];
  cardField = form(signal('optioncard1'));

  onShow(_event: unknown) {}

  clickPanel(_item: unknown, input: HTMLInputElement) {
    input.click();
  }
}
