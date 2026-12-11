import { Component } from '@angular/core';
import { DfSliderModule } from '@design-factory/design-factory/slider';

@Component({
  selector: 'app-external-ngx-slider',
  imports: [DfSliderModule],
  templateUrl: './external-ngx-slider.component.html',
  styleUrl: './external-ngx-slider.component.scss'
})
export class ExternalNgxSliderComponent {
  value = 50;
}
