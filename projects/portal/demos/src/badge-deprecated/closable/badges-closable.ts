import { Component, signal } from '@angular/core';

@Component({
  selector: 'df-demo-badge-deprecated-closable',
  templateUrl: './badges-closable.html'
})
export class DfdBadgesClosable {
  readonly textStatus = signal('');

  public onClickClosableBadge(textToDisplay: string, onClose: boolean): void {
    if (onClose) {
      this.textStatus.set(`The close action of the ${textToDisplay} badge has been triggered`);
    } else {
      this.textStatus.set(`The interactive action of the ${textToDisplay} badge has been triggered`);
    }
  }

  public onKeyClosableBadge(textToDisplay: string, evt: KeyboardEvent): void {
    if (evt.code === 'Enter') {
      this.textStatus.set(`The interactive action of the ${textToDisplay} badge has been triggered`);
    } else if (evt.code === 'Delete' || evt.code === 'Backspace') {
      this.textStatus.set(`The close action of the ${textToDisplay} badge has been triggered`);
    }
  }
}
