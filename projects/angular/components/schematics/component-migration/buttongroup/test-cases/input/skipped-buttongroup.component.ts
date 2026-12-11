import { DfButton } from '@design-factory/angular/button';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-buttongroup',
  template: `
    <div class="btn-group" aria-label="Legacy buttons">
      <button type="button" class="btn btn-outline-primary">One</button>
      <button type="button" class="btn btn-outline-primary">Two</button>
    </div>

    <div [class.btn-group]="grouped" aria-label="Dynamic group">
      <button dfButton appearance="outline">Dynamic</button>
    </div>

    <div class="btn-group" ngbDropdown aria-label="Legacy dropdown">
      <button class="btn btn-outline-primary dropdown-toggle" ngbDropdownToggle>More</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem>More action</button>
      </div>
    </div>

    <div class="btn-group" aria-label="Metadata wrapper">
      <button dfButton appearance="outline">Action</button>
      <div class="btn-group" data-testid="dropdown-wrapper">
        <button [dfDropdownToggle]="metadataMenu" appearance="outline">More</button>
        <df-dropdown #metadataMenu>
          <button dfDropdownItem>Metadata action</button>
        </df-dropdown>
      </div>
    </div>

    <div class="btn-group" aria-label="Conditional dropdown">
      <button dfButton appearance="outline">Always</button>
      @if (showConditionalMenu) {
        <button [dfDropdownToggle]="conditionalMenu" appearance="outline">More</button>
        <df-dropdown #conditionalMenu>
          <button dfDropdownItem>Conditional action</button>
        </df-dropdown>
      }
    </div>

    <div class="btn-group" aria-label="Unsupported button inputs">
      <button dfButton variant="neutral" appearance="outline">Neutral</button>
    </div>

    <div class="btn-toolbar" role="toolbar" aria-label="Toolbar">
      <div class="btn-group" role="group" aria-label="Nested group">
        <button dfButton appearance="outline">Nested</button>
      </div>
    </div>

    <div class="btn-group" role="group" aria-label="Choices">
      <input class="btn-check" id="choice-a" type="checkbox" />
      <label class="btn btn-outline-primary" for="choice-a">Choice A</label>
    </div>
  `,
  imports: [DfButton, DfDropdown, DfDropdownItemButton, DfDropdownToggle]
})
export class SkippedButtongroupComponent {
  grouped = false;
  showConditionalMenu = false;
}
