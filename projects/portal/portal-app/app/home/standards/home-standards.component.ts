import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'df-demo-home-standards',
  templateUrl: './home-standards.component.html',
  styleUrl: './home-standards.component.scss',
  imports: [NgOptimizedImage],
  host: { class: 'd-block' }
})
export class HomeStandardsComponent {
  readonly standards = [
    {
      title: 'Reusable assets',
      illustration: 'assets/img/home/svg/standard-box.svg',
      description: 'Fully responsive, accessible, and user-centric tokens, components and patterns.'
    },
    {
      title: 'Guidelines',
      illustration: 'assets/img/home/svg/standard-book.svg',
      description: 'Ensure consistent, cohesive experiences at global scale.'
    },
    {
      title: 'Building for all',
      illustration: 'assets/img/home/svg/standard-puzzle.svg',
      description: 'Ready-to-use material for designers, developers and AI agents.'
    }
  ];
}
