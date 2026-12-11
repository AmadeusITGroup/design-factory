import { Component, signal } from '@angular/core';
import { DfProgressbarComponent } from '@design-factory/design-factory/progressbar';
import { DfSeparator } from '@design-factory/angular/separator';
import { Subject } from 'rxjs';

@Component({
  selector: 'df-demo-progressindicator-deprecated-indeterminate',
  templateUrl: './progressbar-indeterminate.html',
  imports: [DfProgressbarComponent, DfSeparator]
})
export class NgbdProgressbarIndeterminate {
  readonly start$: Subject<any> = new Subject();
  readonly end$: Subject<any> = new Subject();
  readonly customProgressText = signal('');

  triggerStart() {
    this.customProgressText.set('');
    this.start$.next({});
  }

  triggerEnd() {
    this.end$.next({});
  }

  onPercentageValueUpdate(newPercentageValue: number) {
    if (newPercentageValue < 20) {
      this.customProgressText.set('Upload started...');
      return;
    }
    if (newPercentageValue < 70) {
      this.customProgressText.set('Upload ongoing...');
      return;
    }
    if (newPercentageValue < 100) {
      this.customProgressText.set('Upload almost done...');
      return;
    }
    if (newPercentageValue === 100) {
      this.customProgressText.set('Upload finished !');
      return;
    }
    this.customProgressText.set('');
  }
}
