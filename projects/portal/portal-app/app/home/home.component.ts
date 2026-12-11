import { Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DfWavesOfProgressDirective } from '@design-factory/design-factory/waves';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';
import { DfIconButton, DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { GITHUB_ICON } from '../shared/icons';

@Component({
  selector: 'df-demo-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [
    RouterLink,
    NgOptimizedImage,
    RouterLink,
    DfWavesOfProgressDirective,
    DfAmadeusLogoComponent,
    DfIconButton,
    DfButton,
    DfIcon
  ]
})
export default class HomeComponent {
  readonly numberOfSquares = 14;
  readonly squares = Array.from(Array(this.numberOfSquares), (_, i) => i + 1);
  readonly animationPlaying = signal(true);

  private readonly githubSvg = inject(DomSanitizer).bypassSecurityTrustHtml(GITHUB_ICON);

  toggleAnimation() {
    this.animationPlaying.update((v) => !v);
  }
}
