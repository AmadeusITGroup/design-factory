import { Component, signal } from '@angular/core';

@Component({
  selector: 'df-demo-badge-deprecated-interactive',
  templateUrl: './badges-interactive.html'
})
export class DfdBadgesInteractive {
  readonly badgeActionText = signal('');

  public onClick(textToDisplay: string): void {
    this.badgeActionText.set(`The interactive action of the ${textToDisplay} badge has been triggered`);
  }

  public onKey(textToDisplay: string, evt: KeyboardEvent): void {
    if (evt.key === 'Enter') {
      this.badgeActionText.set(`The interactive action of the ${textToDisplay} badge has been triggered`);
    }
  }
}
