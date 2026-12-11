import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-toast',
  templateUrl: './non-standalone-toast.component.html',
  standalone: false
})
export class NonStandaloneToastComponent {
  warningMessage = 'Warning';
}
