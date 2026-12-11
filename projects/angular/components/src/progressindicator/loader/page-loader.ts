import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ApplicationRef,
  Component,
  computed,
  createComponent,
  DestroyRef,
  EnvironmentInjector,
  inject,
  Injectable,
  input,
  PLATFORM_ID,
  signal,
  untracked,
  viewChild,
  ElementRef
} from '@angular/core';
import type { SafeHtml } from '@angular/platform-browser';
import { createEscapeStackEntry } from '@design-factory/core/services/escapeStack';
import { lockBodyScroll } from '@design-factory/core/utils/scrollbars';
import { DfLoader } from './loader';
import { injectLoaderOptions } from './loader-options';
import type { DfLoaderConfig } from './loader.config';

/**
 * A handle for one page loading operation.
 *
 * Note that this type is in the `@design-factory/angular/progressindicator/loader` entry point.
 */
export interface DfPageLoaderRef {
  /** Release this operation. Calling close again has no effect. */
  close(): void;
}

@Component({
  selector: 'df-page-loader-overlay',
  imports: [DfLoader],
  template: `
    <dialog #dialog class="df-page-loader" [attr.aria-label]="label()" (cancel)="$event.preventDefault()">
      <df-loader class="df-loader-page" [icon]="icon()" aria-hidden="true" />
    </dialog>
  `
})
class DfPageLoaderOverlay {
  readonly label = input.required<string>();
  readonly icon = input<SafeHtml>();
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
}

/**
 * Ref-counted activity indicator that blocks the page in the browser.
 *
 * Note that this service is in the `@design-factory/angular/progressindicator/loader` entry point.
 */
@Injectable({ providedIn: 'root' })
export class DfPageLoader {
  private readonly document = inject(DOCUMENT);
  private readonly application = inject(ApplicationRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly count = signal(0);
  private readonly resolveOptions = injectLoaderOptions();
  private cleanup?: () => void;

  /** Whether at least one loading operation is active, even on the server where no loader is rendered. */
  readonly isOpen = computed(() => this.count() > 0);

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.count.set(0);
      this.hide();
    });
  }

  /**
   * Show the loader until all returned refs have been closed.
   * On the server, no DOM is rendered, but the returned ref still tracks an operation until it is closed.
   *
   * @param options - Label and icon overrides for the first opening. Ignored if the loader is already open or on the server.
   */
  open(options?: DfLoaderConfig): DfPageLoaderRef {
    if (!untracked(this.count) && this.browser) {
      const { ariaLabel, icon } = this.resolveOptions(options);
      this.cleanup = this.show(ariaLabel, icon);
    }
    this.count.update((count) => count + 1);
    let closed = false;
    return {
      close: () => {
        if (closed || !untracked(this.count)) {
          return;
        }
        closed = true;
        this.count.update((count) => count - 1);
        if (!untracked(this.count)) {
          this.hide();
        }
      }
    };
  }

  private hide(): void {
    const cleanup = this.cleanup;
    this.cleanup = undefined;
    cleanup?.();
  }

  private show(label: string, icon: SafeHtml): () => void {
    const component = createComponent(DfPageLoaderOverlay, { environmentInjector: this.environmentInjector });
    const host = component.location.nativeElement as HTMLElement;
    const body = this.document.body;
    this.application.attachView(component.hostView);
    component.setInput('label', label);
    component.setInput('icon', icon);
    component.changeDetectorRef.detectChanges();
    body.append(host);
    const dialog = component.instance.dialog().nativeElement;
    const escapeStackEntry = createEscapeStackEntry(
      () => undefined,
      () => [dialog]
    );
    const destroy = () => {
      this.application.detachView(component.hostView);
      component.destroy();
      host.remove();
    };
    let releaseScrollLock: (() => void) | undefined;
    try {
      releaseScrollLock = lockBodyScroll();
      dialog.showModal();
      escapeStackEntry.enter();
      body.setAttribute('aria-busy', 'true');
    } catch (error) {
      escapeStackEntry.leave();
      releaseScrollLock?.();
      destroy();
      throw error;
    }
    return () => {
      escapeStackEntry.leave();
      dialog.close();
      releaseScrollLock();
      body.removeAttribute('aria-busy');
      const animations = dialog
        .getAnimations()
        .filter((animation) => animation.effect?.getTiming().iterations !== Infinity);
      if (animations.length) {
        void Promise.allSettled(animations.map((animation) => animation.finished)).then(destroy);
      } else {
        destroy();
      }
    };
  }
}
