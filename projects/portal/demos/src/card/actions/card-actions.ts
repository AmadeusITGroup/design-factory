import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfCard,
  DfCardActions,
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-actions',
  templateUrl: './card-actions.html',
  styles: `
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  `,
  imports: [
    NgOptimizedImage,
    DfButton,
    DfCard,
    DfCardActions,
    DfCardBody,
    DfCardCaption,
    DfCardHeader,
    DfCardMedia,
    DfCardSubtitle
  ]
})
export class DfDemoCardActions {}
