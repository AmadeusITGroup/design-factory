import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-external-input',
  standalone: false,
  templateUrl: './external-input.component.html',
  styleUrls: ['./external-input.component.scss']
})
export class ExternalInputComponent {
  control = new FormControl('', { nonNullable: true });
}
