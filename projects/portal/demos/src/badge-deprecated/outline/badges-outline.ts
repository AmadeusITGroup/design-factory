import { Component, signal } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-badge-deprecated-outline',
  templateUrl: './badges-outline.html',
  imports: [DfSeparator]
})
export class DfdBadgesOutline {
  readonly badgeActionText = signal('');

  onClickClosableBadge(textToDisplay: string, onClose: boolean) {
    if (onClose) {
      this.badgeActionText.set(`The close action of the ${textToDisplay} badge has been triggered with the mouse`);
    } else {
      this.badgeActionText.set(`The interactive action of the ${textToDisplay} badge has been triggered`);
    }
  }

  public onKey(textToDisplay: string, evt: KeyboardEvent): void {
    if (evt.code === 'Enter') {
      this.badgeActionText.set(`The interactive action of the ${textToDisplay} badge has been triggered`);
    } else if (evt.code === 'Delete' || evt.code === 'Backspace') {
      this.badgeActionText.set(`The close action of the ${textToDisplay} badge has been triggered`);
    }
  }
}
