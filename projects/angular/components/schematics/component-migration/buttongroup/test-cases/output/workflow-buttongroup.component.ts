import { Component } from '@angular/core';
import { NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-workflow-buttongroup',
  template: `
    <!-- TODO(df-migration buttongroup.requires-button-migration): Legacy or unsupported button-like children remain. Migrate those children before converting this group. -->
    <!-- TODO(df-migration buttongroup.requires-dropdown-migration): Legacy dropdown children remain. Run the dropdown migration before converting this group. -->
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
