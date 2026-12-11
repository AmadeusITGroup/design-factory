import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DfModal, DfModalBody, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-media-deprecated-sizes',
  templateUrl: './media-sizes.html',
  imports: [DfModal, DfModalBody, DfModalHeader, NgOptimizedImage]
})
export class DfdMediaDeprecatedSizes {}
