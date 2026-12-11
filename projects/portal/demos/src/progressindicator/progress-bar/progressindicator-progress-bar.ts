import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfProgressBar, DfProgressBarDescription } from '@design-factory/angular/progressindicator/progressbar';

@Component({
  selector: 'df-demo-progressindicator-progress-bar',
  templateUrl: './progressindicator-progress-bar.html',
  imports: [DfButton, DfProgressBar, DfProgressBarDescription]
})
export class DfDemoProgressindicatorProgressBar {
  protected readonly value = signal(0);
  protected readonly running = signal(false);
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  protected start() {
    if (this.running()) {
      return;
    }
    if (this.value() === 100) {
      this.value.set(0);
    }
    this.running.set(true);
    this.timer = setInterval(() => {
      this.value.update((value) => value + 1);
      if (this.value() === 100) {
        this.stop();
      }
    }, 200);
  }

  protected stop() {
    clearInterval(this.timer);
    this.timer = undefined;
    this.running.set(false);
  }
}
