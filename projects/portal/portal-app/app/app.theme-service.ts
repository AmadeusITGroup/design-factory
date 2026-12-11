import { Service } from '@angular/core';
import { DfThemeService, DfThemeDefaultMode, DF_THEME_DEFAULT_STORAGE_KEY } from '@design-factory/angular/theme';

const computeWaveMask = (
  scalingProperty: string,
  center: { x: string; y: string },
  numWaves: number,
  waveThickness: number,
  waveDistance: number
) => {
  const scaling = `var(${scalingProperty})`;
  const offset = (value: number) => (value === 0 ? scaling : `calc(${scaling} + ${value}px)`);
  const stops = [`#000 0 ${scaling}`];
  let previousOuterOffset = 0;

  for (let i = 1; i <= numWaves; i++) {
    const innerOffset = i * waveDistance + (i - 1) * waveThickness;
    const outerOffset = i * (waveDistance + waveThickness);
    stops.push(`transparent ${offset(previousOuterOffset)} ${offset(innerOffset)}`);
    stops.push(`#000 ${offset(innerOffset)} ${offset(outerOffset)}`);
    previousOuterOffset = outerOffset;
  }

  stops.push(`transparent ${offset(previousOuterOffset)}`);
  return `radial-gradient(circle at var(${center.x}) var(${center.y}), ${stops.join(', ')})`;
};

@Service({ autoProvided: false })
export class DfDemoThemeService extends DfThemeService<DfThemeDefaultMode> {
  override readonly allOptions = ['auto', 'light', 'dark'] satisfies DfThemeDefaultMode[];
  override readonly storageKey = DF_THEME_DEFAULT_STORAGE_KEY;
  override readonly syncLocalStorage = true;

  private styleElement?: HTMLStyleElement;

  private readonly customPropertyInterpolationSupport = this.isBrowser && 'registerProperty' in CSS;

  override readonly viewTransitionAnimation = {
    setup: () => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const animationName = `df-theme-reveal`;
      let animationProperties = '';
      let propertyDefinitions = '';
      let keyframes: string;

      if (this.customPropertyInterpolationSupport) {
        const numberWaves = 3;
        const waveThickness = windowWidth / 50;
        const waveDistance = windowWidth / 5;
        const centerAdjustment = (numberWaves * (waveThickness + waveDistance)) / Math.sqrt(2);
        const scalingProperty = `--df-theme-wave-scaling`;
        const centerXProperty = `--df-theme-wave-x`;
        const centerYProperty = `--df-theme-wave-y`;
        const waveMask = computeWaveMask(
          scalingProperty,
          { x: centerXProperty, y: centerYProperty },
          numberWaves,
          waveThickness,
          waveDistance
        );

        propertyDefinitions = `
          @property ${scalingProperty} {
            syntax: '<length>';
            inherits: false;
            initial-value: 0px;
          }
          @property ${centerXProperty} {
            syntax: '<length>';
            inherits: false;
            initial-value: 0px;
          }
          @property ${centerYProperty} {
            syntax: '<length>';
            inherits: false;
            initial-value: 0px;
          }
        `;
        animationProperties = `
          -webkit-mask-image: ${waveMask};
          mask-image: ${waveMask};
        `;
        keyframes = `
          @keyframes ${animationName} {
            from {
              ${scalingProperty}: 0px;
              ${centerXProperty}: ${windowWidth + centerAdjustment}px;
              ${centerYProperty}: ${-centerAdjustment}px;
            }
            to {
              ${scalingProperty}: ${Math.hypot(windowWidth, windowHeight / 2)}px;
              ${centerXProperty}: ${windowWidth}px;
              ${centerYProperty}: ${windowHeight / 2}px;
            }
          }
        `;
      } else {
        const maxRadius = Math.hypot(windowWidth, windowHeight);

        keyframes = `
          @keyframes ${animationName} {
            from {
              -webkit-clip-path: circle(0px at ${windowWidth}px 0px);
              clip-path: circle(0px at ${windowWidth}px 0px);
            }
            to {
              -webkit-clip-path: circle(${maxRadius}px at ${windowWidth}px 0px);
              clip-path: circle(${maxRadius}px at ${windowWidth}px 0px);
            }
          }
        `;
      }

      this.styleElement = document.createElement('style');
      this.styleElement.textContent = `
        ${propertyDefinitions}
        :root::view-transition-old(root) {
          animation: none !important;
          mix-blend-mode: normal !important;
        }
        :root::view-transition-new(root) {
          animation: ${animationName} 1.5s ease-in forwards !important;
          mix-blend-mode: normal !important;
          ${animationProperties}
        }
        ${keyframes}
        .df-topnav-header {
          view-transition-name: unset !important;
        }
      `;
      document.head.appendChild(this.styleElement);
    },
    animation: () => {},
    cleanup: () => {
      this.styleElement?.remove();
    }
  };

  constructor() {
    super('light', 'dark');
    this.init();
  }
}
