import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import {
  DfCard,
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-basic',
  templateUrl: './card-basic.html',
  styles: `
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  `,
  imports: [NgOptimizedImage, DfCard, DfCardBody, DfCardCaption, DfCardHeader, DfCardMedia, DfCardSubtitle]
})
export class DfDemoCardBasic {}
