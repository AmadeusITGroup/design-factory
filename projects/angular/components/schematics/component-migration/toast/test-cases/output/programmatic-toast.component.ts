import { DfToast } from '@design-factory/angular/toast';
import { Component, OnInit, ViewChild, viewChild } from '@angular/core';
import { delay } from 'rxjs';

@Component({
  selector: 'app-programmatic-toast',
  template: `
    <df-toast #copiedToast type="info" autoHide>Copied</df-toast>
    <df-toast type="success" autoHide>Saved</df-toast>
  `,
  imports: [DfToast]
})
export class ProgrammaticToastComponent implements OnInit {
  readonly copiedToast = viewChild<any>('copiedToast');
  @ViewChild(DfToast) savedToast!: DfToast;

  ngOnInit() {
    this.copiedToast().close();
    // TODO(df-migration toast.programmatic-api): Legacy NgbToast member use was not migrated. DfToast exposes open()/close() promises and shown/closed outputs without RxJS operators.
    this.copiedToast()
      .shown.pipe(delay(3000))
      .subscribe(() => this.copiedToast().close());
    this.copiedToast().shown.subscribe(() => {});
  }

  showCopied() {
    this.copiedToast().open();
  }

  hideSaved() {
    this.savedToast.close();
    // TODO(df-migration toast.programmatic-api): Legacy NgbToast member use was not migrated. DfToast exposes open()/close() promises and shown/closed outputs without RxJS operators.
    this.savedToast.hide().subscribe(() => this.onHidden());
  }

  onHidden() {}
}
