import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-home-get-started',
  templateUrl: './home-get-started.component.html',
  styleUrl: './home-get-started.component.scss',
  imports: [RouterLink, NgOptimizedImage, DfButton, DfIcon],
  host: { class: 'd-block' }
})
export class HomeGetStartedComponent {}
