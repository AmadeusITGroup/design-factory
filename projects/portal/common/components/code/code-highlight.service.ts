import { Service, OnDestroy } from '@angular/core';
import type { HighlighterCore } from 'shiki/core';
import { createAccessibleOneLightTheme } from './accessible-one-light.theme';

@Service()
export class DfdCodeService implements OnDestroy {
  #highlighter?: HighlighterCore;
  #highlighterPromise?: Promise<void>;

  // Shiki currently expects process.env to be defined when process exists.
  // ref: https://github.com/shikijs/vscode-textmate/pull/4
  private ensureProcessEnv() {
    const globalScope = globalThis as { process?: { env?: Record<string, string | undefined> } };
    if (!globalScope.process) {
      return;
    }
    globalScope.process.env ??= {};
  }

  private async createHighlighter() {
    // Shiki checks process.env debug flags while loading dependencies.
    this.ensureProcessEnv();

    // Keep the highlighter, grammars and themes out of the initial bundle.
    const [
      { createHighlighterCore },
      { createJavaScriptRegexEngine },
      { default: shikiAngularTS },
      { default: shikiAngularHTML },
      { default: shikiBash },
      { default: shikiHtml },
      { default: shikiCss },
      { default: shikiJson },
      { default: shikiScss },
      { default: shikiTypescript },
      { default: shikiThemeOneLight },
      { default: shikiThemeCatpuccinMocha }
    ] = await Promise.all([
      import('shiki/core'),
      import('shiki/engine/javascript'),
      import('@shikijs/langs/angular-ts'),
      import('@shikijs/langs/angular-html'),
      import('@shikijs/langs/bash'),
      import('@shikijs/langs/html'),
      import('@shikijs/langs/css'),
      import('@shikijs/langs/json'),
      import('@shikijs/langs/scss'),
      import('@shikijs/langs/typescript'),
      import('@shikijs/themes/one-light'),
      import('@shikijs/themes/catppuccin-mocha')
    ]);

    this.#highlighter = await createHighlighterCore({
      langs: [shikiAngularTS, shikiAngularHTML, shikiBash, shikiHtml, shikiCss, shikiJson, shikiScss, shikiTypescript],
      themes: [createAccessibleOneLightTheme(shikiThemeOneLight), shikiThemeCatpuccinMocha],
      engine: createJavaScriptRegexEngine()
    });
  }

  codeToHtml(code: string, lang: string): string | Promise<string> {
    if (!this.#highlighter) {
      if (!this.#highlighterPromise) {
        this.#highlighterPromise = this.createHighlighter();
      }
      return this.#highlighterPromise.then(() => this.codeToHtml(code, lang));
    }
    return this.#highlighter.codeToHtml(code, {
      lang,
      themes: { light: 'one-light', dark: 'catppuccin-mocha' }
    });
  }

  ngOnDestroy() {
    this.#highlighter?.dispose();
  }
}
