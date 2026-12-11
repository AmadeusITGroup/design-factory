import { Component } from '@angular/core';
import { DfProgressbarComponent } from '@design-factory/design-factory/progressbar';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-progressindicator-deprecated-determinate',
  templateUrl: './progressbar-determinate.html',
  styleUrls: ['./progressbar-determinate.scss'],
  imports: [DfProgressbarComponent, DfSeparator]
})
export class NgbdProgressbarDeterminate {}
