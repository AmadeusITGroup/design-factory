import { Component, signal } from '@angular/core';
import { DfManageNavSelectDirective, DfOptionHighlightDirective } from '@design-factory/design-factory/select';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { AIRPORT_CITY_DATA, AIRPORT_DATA, AirportData } from './inputs-input-group-data';

@Component({
  selector: 'df-demo-inputs-deprecated-input-group',
  templateUrl: './inputs-input-group.html',
  imports: [
    NgSelectModule,
    DfManageNavSelectDirective,
    DfOptionHighlightDirective,
    FormsModule,
    DfDropdown,
    DfDropdownToggle,
    DfDropdownItemButton
  ]
})
export class NgbdInputsInputGroup {
  readonly selectedAirport = signal('');
  readonly selectedAirport2 = signal('');
  // Dropdown
  readonly options = ['Action 1', 'Another action', 'Something else is here'];
  // With badges grouping
  readonly airportsData: AirportData[] = AIRPORT_DATA;
  readonly airportsCityData: AirportData[] = AIRPORT_CITY_DATA;

  // With badges grouping
  readonly groupValueFn = (groupName: string) => this.airportsCityData.find((item) => item.cityName === groupName);
}
