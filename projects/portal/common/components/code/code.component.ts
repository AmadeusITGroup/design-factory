import {
  Component,
  computed,
  inject,
  input,
  makeStateKey,
  PLATFORM_ID,
  resource,
  TransferState,
  ViewEncapsulation
} from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { DfIconButton } from '@design-factory/angular/button';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { ToastService } from '@design-factory/df-portal-common/services/toast';
import { DfdCodeService } from './code-highlight.service';

function getShikiLanguage(extension: string): string {
  switch (extension) {
    case 'html':
      return 'angular-html';
    case 'ts':
      return 'angular-ts';
    default:
      return extension;
  }
}

@Component({
  selector: 'df-portal-common-code',
  imports: [DfIconButton, DfTooltip],
  template: `
    <section class="code-section rounded-3 overflow-hidden position-relative">
      <button
        dfIconButton
        transparent
        dfTooltip="Copy code"
        appearance="text"
        aria-label="Copy code"
        class="copy-button fa-l fa-clipboard position-absolute"
        (click)="copyCode()"
      ></button>
      <div [innerHTML]="codeHtml()"></div>
    </section>
  `,
  styles: `
    .copy-button {
      top: 1rem;
      inset-inline-end: 1rem;
      z-index: 1;
      opacity: 0;
      pointer-events: none;
      touch-action: none;
    }

    .code-section:hover .copy-button,
    .code-section:focus-within .copy-button {
      opacity: 1;
      pointer-events: auto;
      touch-action: auto;
    }

    .shiki {
      margin: 0;
      padding: 1.5rem;
      overflow-wrap: anywhere;
      border-radius: var(--df-border-radius-lg);

      code {
        white-space: pre-wrap;
      }
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class CodeComponent {
  readonly code = input('');
  readonly language = input('');

  readonly shikiLanguage = computed(() => getShikiLanguage(this.language().split('.').pop() ?? ''));
  readonly #codeService = inject(DfdCodeService);
  readonly #sanitizer = inject(DomSanitizer);
  readonly #toastService = inject(ToastService);
  readonly #transferState = inject(TransferState);
  readonly #isServer = isPlatformServer(inject(PLATFORM_ID));
  readonly #stateKey = computed(() =>
    makeStateKey<string>(JSON.stringify(['df-code', this.code(), this.shikiLanguage()]))
  );
  readonly #highlightResult = computed(() => {
    const key = this.#stateKey();
    if (this.#transferState.hasKey(key)) {
      return this.#transferState.get(key, '');
    }
    const result = this.#codeService.codeToHtml(this.code(), this.shikiLanguage());
    const transfer = (html: string) => {
      if (this.#isServer) {
        this.#transferState.set(key, html);
      }
      return html;
    };
    return typeof result === 'string' ? transfer(result) : result.then(transfer);
  });
  readonly #highlightedCode = resource({
    defaultValue: '',
    params: () => {
      const result = this.#highlightResult();
      return typeof result === 'string' ? undefined : result;
    },
    loader: ({ params }) => params
  });
  // Warm highlighting and transferred HTML must render without an intermediate empty resource value.
  readonly codeHtml = computed(() => {
    const result = this.#highlightResult();
    return this.#sanitizer.bypassSecurityTrustHtml(typeof result === 'string' ? result : this.#highlightedCode.value());
  });

  async copyCode() {
    await navigator.clipboard.writeText(this.code());
    this.#toastService.addToast('Code copied to clipboard', 'success');
  }
}
