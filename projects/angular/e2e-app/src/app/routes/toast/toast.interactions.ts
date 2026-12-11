import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfToast, DfToastAction } from '@design-factory/angular/toast';

type ToastId = 'auto' | 'persistent';

@Component({
  selector: 'app-toast-interactions',
  imports: [DfButton, DfToast, DfToastAction],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--df-spacing-5);
      padding: var(--df-spacing-5);
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: var(--df-spacing-3);
    }
  `,
  template: `
    <button dfButton test-id="before">Before</button>

    <df-toast
      #autoToast
      test-id="auto-toast"
      type="info"
      closable
      [autoHide]="autoHide()"
      [delay]="delay()"
      [(visible)]="autoVisible"
      (visibleChange)="log('auto', 'visibleChange:' + $event)"
      (shown)="log('auto', 'shown')"
      (closed)="log('auto', 'closed')"
    >
      Auto-hide toast
      <button dfToastAction>Undo</button>
    </df-toast>

    <df-toast
      #persistentToast
      test-id="persistent-toast"
      type="success"
      closable
      (visibleChange)="log('persistent', 'visibleChange:' + $event)"
      (shown)="log('persistent', 'shown')"
      (closed)="log('persistent', 'closed')"
    >
      Persistent toast
      <button dfToastAction (click)="persistentActions.set(persistentActions() + 1)">Retry</button>
    </df-toast>

    <button dfButton test-id="after">After</button>

    <div class="controls">
      <button dfButton test-id="auto-open" (click)="autoToast.open()">Open auto</button>
      <button dfButton test-id="auto-visible" (click)="autoVisible.set(true)">Show auto via binding</button>
      <button dfButton test-id="auto-toggle-autohide" (click)="autoHide.set(!autoHide())">Toggle auto-hide</button>
      <button dfButton test-id="auto-delay-1000" (click)="delay.set(1000)">Set delay 1000</button>
      <button dfButton test-id="persistent-open" (click)="persistentToast.open()">Open persistent</button>
      <button dfButton test-id="persistent-close" (click)="persistentToast.close()">Close persistent</button>
    </div>

    <dl>
      <dt>Auto visible</dt>
      <dd test-id="auto-visible-flag">{{ autoVisible() }}</dd>
      <dt>Persistent actions</dt>
      <dd test-id="persistent-actions">{{ persistentActions() }}</dd>
    </dl>

    <ol test-id="auto-events">
      @for (event of events.auto(); track $index) {
        <li>{{ event }}</li>
      }
    </ol>
    <ol test-id="persistent-events">
      @for (event of events.persistent(); track $index) {
        <li>{{ event }}</li>
      }
    </ol>
  `
})
export class ToastInteractions {
  readonly autoHide = signal(false);
  readonly delay = signal(3000);
  readonly autoVisible = signal(true);
  readonly persistentActions = signal(0);
  readonly events = { auto: signal<string[]>([]), persistent: signal<string[]>([]) };

  log(toast: ToastId, event: string) {
    this.events[toast].update((events) => [...events, event]);
  }
}
