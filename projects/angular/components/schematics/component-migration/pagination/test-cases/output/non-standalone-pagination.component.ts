import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-pagination',
  standalone: false,
  templateUrl: './non-standalone-pagination.component.html'
})
export class NonStandalonePaginationComponent {
  page = 1;
}
