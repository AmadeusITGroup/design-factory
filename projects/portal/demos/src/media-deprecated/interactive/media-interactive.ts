import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DfModal, DfModalBody, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-media-deprecated-interactive',
  templateUrl: './media-interactive.html',
  imports: [DfModal, DfModalBody, DfModalHeader, NgOptimizedImage]
})
export class DfdMediaDeprecatedInteractive {}
