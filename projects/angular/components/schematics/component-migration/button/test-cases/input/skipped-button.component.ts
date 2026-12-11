import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-button',
  template: `
    <button class="df-btn-primary-mirror" type="button">Not counted without btn base class</button>
    <button class="btn btn-success" type="button">Unsupported static button</button>
    <button class="btn btn-success" [class.btn-lg]="large" type="button">Unsupported dynamic button</button>
    <button class="card btn btn-outline-primary" dfManageCardSelectable type="button">Selectable card button</button>
    <button class="btn btn-link" type="button">Link style button</button>
    <span class="btn btn-outline-primary df-btn-icononly {{ icon }} mt-n2"></span>
    <span class="btn btn-outline-primary" role="button">Non-native button</span>
    <div class="btn btn-link" role="button">Non-native div button</div>
    <span class="btn btn-outline-primary align-baseline" role="button" dfTriggerClick>Upload</span>
    <button class="btn btn-primary" ngbDropdownToggle type="button">Dropdown toggle button</button>
    <button class="btn btn-outline-primary dropdown-toggle" type="button">Dropdown class button</button>
    <div ngbDropdown>
      <button class="btn btn-primary" type="button">Dropdown child button</button>
      <button class="btn btn-primary" ngbDropdownItem type="button">Dropdown item button</button>
    </div>
    <div class="btn-group">
      <button class="btn btn-primary" type="button">Grouped button</button>
      <button class="btn btn-outline-neutral" type="button">Grouped neutral button</button>
    </div>
    <input class="btn-check" id="choice-a" type="radio" />
    <label class="btn btn-outline-primary" for="choice-a">Radio button label</label>
    <button dfButton>Already migrated button</button>
    <button [class]="buttonClasses" type="button">Dynamic button</button>
    <button class="btn w-50" [class.btn-primary]="primary" [class.btn-outline-primary]="!primary" type="button">Dynamic legacy button</button>
  `
})
export class SkippedButtonComponent {
  large = true;
  primary = true;
}
