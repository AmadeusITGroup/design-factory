import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { Component, viewChild } from '@angular/core';

@Component({
  selector: 'df-demo-tooltip-deprecated-tplwithcontext',
  templateUrl: './tooltip-tplwithcontext.html',
  imports: [NgbTooltip]
})
export class DfdTooltipTplwithcontext {
  private greeting = '';
  readonly name = 'World';

  readonly tooltip = viewChild.required(NgbTooltip);

  public changeGreeting(greeting: string): void {
    if (this.greeting !== greeting) {
      this.greeting = greeting;
      this.tooltip().close(false);
      this.tooltip().open({ greeting });
    } else if (this.tooltip().isOpen()) {
      this.tooltip().close();
    } else {
      this.tooltip().open({ greeting });
    }
  }
}
