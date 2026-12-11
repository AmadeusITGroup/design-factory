import { ChangeDetectorRef, Component, HostListener, inject, input, output, DOCUMENT } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-design-tokens-full-screen-component',
  template: `
    @if (isFullSupported()) {
      @if (!document.fullscreenElement) {
        <button
          dfIconButton
          class="position-absolute bottom-0 end-0 fal fa-expand"
          (click)="toggleFullScreen()"
          aria-label="Exit full screen"
        ></button>
      } @else {
        <button
          dfIconButton
          class="position-absolute top-0 end-0 fa-xmark"
          (click)="toggleFullScreen()"
          aria-label="Set component full screen "
        ></button>
      }
    }
  `,
  imports: [DfIconButton]
})
export class DfdDesignTokensFullScreenComponent {
  readonly elementToFullScreen = input.required<HTMLElement>();
  readonly isFullScreen = output<boolean>();
  protected readonly document = inject(DOCUMENT);
  private readonly cd = inject(ChangeDetectorRef);

  markForCheck() {
    this.cd.markForCheck();
  }

  // eslint-disable-next-line @angular-eslint/prefer-host-metadata-property
  @HostListener('document:fullscreenchange')
  screenChange() {
    this.isFullScreen.emit(!!this.document.fullscreenElement);
    // needed for updating the toggle button
    this.markForCheck();
  }

  async toggleFullScreen() {
    if (this.document.fullscreenElement) {
      await this.document.exitFullscreen();
    } else {
      await this.elementToFullScreen().requestFullscreen();
    }
    this.markForCheck();
  }

  isFullSupported() {
    return (
      'exitFullscreen' in this.document &&
      'requestFullscreen' in this.document.documentElement &&
      'fullscreenElement' in this.document
    );
  }
}
