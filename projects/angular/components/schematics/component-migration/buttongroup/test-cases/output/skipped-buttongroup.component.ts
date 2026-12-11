import { DfButton } from '@design-factory/angular/button';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-buttongroup',
  template: `
    <!-- TODO(df-migration buttongroup.requires-button-migration): Legacy or unsupported button-like children remain. Migrate those children before converting this group. -->
    <div class="btn-group" aria-label="Legacy buttons">
      <button type="button" class="btn btn-outline-primary">One</button>
      <button type="button" class="btn btn-outline-primary">Two</button>
    </div>

    <!-- TODO(df-migration buttongroup.dynamic-class): Dynamic legacy button group classes were not migrated. Check whether they still target legacy classes. -->
    <div [class.btn-group]="grouped" aria-label="Dynamic group">
      <button dfButton appearance="outline">Dynamic</button>
    </div>

    <!-- TODO(df-migration buttongroup.requires-dropdown-migration): Legacy dropdown children remain. Run the dropdown migration before converting this group. -->
    <div class="btn-group" ngbDropdown aria-label="Legacy dropdown">
      <button class="btn btn-outline-primary dropdown-toggle" ngbDropdownToggle>More</button>
      <div ngbDropdownMenu>
        <button ngbDropdownItem>More action</button>
      </div>
    </div>

    <!-- TODO(df-migration buttongroup.mixed-children): [human] Button group contains non-button child structure. Verify the structure before converting the container. -->
    <div class="btn-group" aria-label="Metadata wrapper">
      <button dfButton appearance="outline">Action</button>
      <div class="btn-group" data-testid="dropdown-wrapper">
        <button [dfDropdownToggle]="metadataMenu" appearance="outline">More</button>
        <df-dropdown #metadataMenu>
          <button dfDropdownItem>Metadata action</button>
        </df-dropdown>
      </div>
    </div>

    <!-- TODO(df-migration buttongroup.unsupported-structure): [human] This legacy button group structure was not migrated by the initial deterministic pass. -->
    <div class="btn-group" aria-label="Conditional dropdown">
      <button dfButton appearance="outline">Always</button>
      @if (showConditionalMenu) {
        <button [dfDropdownToggle]="conditionalMenu" appearance="outline">More</button>
        <df-dropdown #conditionalMenu>
          <button dfDropdownItem>Conditional action</button>
        </df-dropdown>
      }
    </div>

    <!-- TODO(df-migration buttongroup.unsupported-button-inputs): [human] Migrated button children use inputs that the button group overrides or does not support. Review those inputs before converting the group. -->
    <div class="btn-group" aria-label="Unsupported button inputs">
      <button dfButton variant="neutral" appearance="outline">Neutral</button>
    </div>

    <!-- TODO(df-migration buttongroup.toolbar): [human] Button toolbars coordinate multiple groups and were not migrated automatically. -->
    <div class="btn-toolbar" role="toolbar" aria-label="Toolbar">
      <div class="btn-group" role="group" aria-label="Nested group">
        <button dfButton appearance="outline">Nested</button>
      </div>
    </div>

    <!-- TODO(df-migration buttongroup.selection-pattern): [human] Checkbox button groups and unrecognized radio button group structures are not migrated by the current button group schematic. -->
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
