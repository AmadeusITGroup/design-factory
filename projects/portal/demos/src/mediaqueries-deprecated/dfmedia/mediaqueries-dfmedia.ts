import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { DfMedia } from '@design-factory/design-factory/media';

@Component({
  selector: 'df-demo-mediaqueries-deprecated-dfmedia',
  templateUrl: './mediaqueries-dfmedia.html',
  imports: [AsyncPipe]
})
export class NgbdMedia {
  readonly mediaService = inject(DfMedia);
}
