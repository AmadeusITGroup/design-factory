import { Component } from '@angular/core';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';

@Component({
  selector: 'app-portal-dropdown',
  imports: [DfDropdown, DfDropdownItemButton, DfDropdownToggle],
  template: `
    <form class="row">
      <div class="input-group mb-5">
        <button [dfDropdownToggle]="prefixMenu">Dropdown</button>
        <df-dropdown #prefixMenu (openedChange)="record($event)" [container]="'body'">
          @for (label of options; track label) {
            <button dfDropdownItem (click)="select(label)">{{ label }}</button>
          }
        </df-dropdown>
        <input type="text" class="form-control" aria-label="Example text with dropdown button" />
      </div>
      <div class="input-group">
        <input type="text" class="form-control" aria-label="Example text with dropdown button" />
        <button [dfDropdownToggle]="suffixMenu" appearance="outline" type="button" [disabled]="disabled">Dropdown</button>
        <df-dropdown #suffixMenu>
          @for (label of options; track label) {
            <button dfDropdownItem>{{ label }}</button>
          }
        </df-dropdown>
      </div>
    </form>
  `
})
export class PortalDropdownComponent {
  options = ['Action 1', 'Another action', 'Something else is here'];
  disabled = false;
  select(_label: string) {}
  record(_opened: boolean) {}
}
