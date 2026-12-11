import { Component, OnInit, ViewChild, viewChild } from '@angular/core';
import { DfToastModule } from '@design-factory/design-factory';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap';
import { delay } from 'rxjs';

@Component({
  selector: 'app-programmatic-toast',
  template: `
    <ngb-toast #copiedToast dfInsertToastIcon class="df-toast-subtle toast-info">Copied</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-success">Saved</ngb-toast>
  `,
  imports: [DfToastModule]
})
export class ProgrammaticToastComponent implements OnInit {
  readonly copiedToast = viewChild<any>('copiedToast');
  @ViewChild(NgbToast) savedToast!: NgbToast;

  ngOnInit() {
    this.copiedToast().hide();
    this.copiedToast()
      .shown.pipe(delay(3000))
      .subscribe(() => this.copiedToast().hide());
    this.copiedToast().shown.subscribe(() => {});
  }

  showCopied() {
    this.copiedToast().show();
  }

  hideSaved() {
    this.savedToast.hide();
    this.savedToast.hide().subscribe(() => this.onHidden());
  }

  onHidden() {}
}
