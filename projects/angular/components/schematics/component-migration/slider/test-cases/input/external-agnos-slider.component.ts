import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'app-external-agnos-slider',
  imports: [SliderComponent, ReactiveFormsModule],
  templateUrl: './external-agnos-slider.component.html'
})
export class ExternalAgnosSliderComponent {
  readonly priceControl = new FormControl([10, 90]);
  readonly priceLabelledBy = () => 'price-label';
}
