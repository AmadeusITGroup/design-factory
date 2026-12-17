import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-home-ai',
  templateUrl: './home-ai.component.html',
  styleUrl: './home-ai.component.scss',
  imports: [DfIconButton],
  host: { class: 'd-block' }
})
export class HomeAiComponent {
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  readonly playing = signal(false);
  // Set when the user pauses with the button, so scrolling back does not restart the video
  private pausedByUser = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
      const onMotionChange = () => {
        if (reducedMotion.matches) {
          this.pause();
        }
      };
      reducedMotion.addEventListener('change', onMotionChange);

      // The video is only downloaded and played while the section is on screen
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) {
          this.pause();
        } else if (!this.pausedByUser && !reducedMotion.matches) {
          this.play();
        }
      });
      observer.observe(this.video().nativeElement);

      destroyRef.onDestroy(() => {
        observer.disconnect();
        reducedMotion.removeEventListener('change', onMotionChange);
      });
    });
  }

  toggle() {
    if (this.playing()) {
      this.pausedByUser = true;
      this.pause();
    } else {
      this.pausedByUser = false;
      this.play();
    }
  }

  private pause() {
    this.video().nativeElement.pause();
    this.playing.set(false);
  }

  private play() {
    const video = this.video().nativeElement;
    // Muted autoplay can still be refused by the browser, the button then stays on play
    video.muted = true;
    video.play().then(
      () => this.playing.set(true),
      () => this.playing.set(false)
    );
  }
}
