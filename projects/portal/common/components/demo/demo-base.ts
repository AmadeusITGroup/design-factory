import { Directive, inject, input, signal } from '@angular/core';
import { DemoStackblitzService } from './demo-stackblitz.service';

@Directive()
export abstract class DemoBase {
  readonly collapsed = signal(true);
  readonly files = input<{ name: string; code: string }[]>([]);
  readonly url = input('');
  readonly mainImport = input<{ name?: string; path: string; tag: string }>();
  readonly componentName = input('');

  readonly stackblitzService = inject(DemoStackblitzService);

  protected abstract get stackblitzTitle(): string;

  toggle() {
    this.collapsed.update((v) => !v);
  }

  async openStackblitz() {
    await this.stackblitzService.openStackblitz(
      this.componentName(),
      this.stackblitzTitle,
      this.mainImport()!,
      this.files(),
      !this.url()
    );
  }
}
