import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-non-standalone-modal',
  standalone: false,
  templateUrl: './non-standalone-modal.component.html'
})
export class NonStandaloneModalComponent {
  constructor(protected activeModal: NgbActiveModal) {}
}
