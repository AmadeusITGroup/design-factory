import { Component } from '@angular/core';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-workflow-buttongroup',
  template: `
    <div class="btn-group" aria-label="Workflow actions">
      <button class="btn btn-primary">Save</button>
      <div class="btn-group" ngbDropdown>
        <button class="btn btn-primary dropdown-toggle" ngbDropdownToggle>More</button>
        <div ngbDropdownMenu>
          <button ngbDropdownItem>Save as draft</button>
        </div>
      </div>
    </div>
  `,
  imports: [NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle]
})
export class WorkflowButtongroupComponent {}
