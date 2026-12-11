import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DfModal, DfModalBody, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-media-deprecated-vertical',
  templateUrl: './media-vertical.html',
  imports: [DfModal, DfModalBody, DfModalHeader, NgOptimizedImage]
})
export class DfdMediaDeprecatedVertical {}
