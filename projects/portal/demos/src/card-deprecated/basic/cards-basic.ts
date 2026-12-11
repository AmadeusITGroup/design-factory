import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-card-deprecated-basic',
  templateUrl: './cards-basic.html',
  imports: [NgOptimizedImage, DfButton]
})
export class NgbdCardsBasic {}
