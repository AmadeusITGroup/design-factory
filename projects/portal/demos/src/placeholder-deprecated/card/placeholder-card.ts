import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardActions, DfCardBody, DfCardHeader, DfCardMedia } from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-placeholder-deprecated-card',
  templateUrl: './placeholder-card.html',
  styles: `
    .placeholders-card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  `,
  imports: [NgOptimizedImage, DfButton, DfCard, DfCardActions, DfCardBody, DfCardHeader, DfCardMedia]
})
export class DfdPlaceholderDeprecatedCard {}
