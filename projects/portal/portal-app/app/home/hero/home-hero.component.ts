import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'df-demo-home-hero',
  templateUrl: './home-hero.component.html',
  styleUrl: './home-hero.component.scss',
  imports: [NgOptimizedImage],
  host: { class: 'd-block' }
})
export class HomeHeroComponent {
  readonly transformedIndustries = [
    'airlines.',
    'hotel properties.',
    'mobility providers.',
    'cruise & ferry lines.',
    'rail operations.'
  ];
}
