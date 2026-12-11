import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import {
  DfCard,
  DfCardBody,
  DfCardCaption,
  DfCardGroup,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-group',
  templateUrl: './card-group.html',
  imports: [NgOptimizedImage, DfCard, DfCardBody, DfCardCaption, DfCardGroup, DfCardHeader, DfCardMedia, DfCardSubtitle]
})
export class DfDemoCardGroup {}
