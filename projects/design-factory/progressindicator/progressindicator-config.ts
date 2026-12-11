/** @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead. */
export interface DfProgressIndicatorOptions {
  /**
   * If `true`, the backdrop element will be created for a given progress indicator.
   * Default value is `true`.
   */
  backdrop?: boolean;

  /**
   * A selector specifying the progress indicator elements should be appended to.
   * If not specified, will be `body`.
   */
  container?: string | HTMLElement;

  /**
   * A custom class to append to the progress indicator container.
   */
  containerClass?: string;

  /**
   * Specify the position of the content in the container.
   */
  position?: DfProgressIndicatorContentPosition;

  /**
   * A custom class to append to the progress indicator backdrop.
   */
  backdropClass?: string;
}

/** @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead. */
export enum DfProgressIndicatorContentType {
  SPINNER = 'spinner',
  PROGRESSBAR = 'progressbar'
}

/** @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead. */
export class DfProgressIndicatorContentSpinner {
  readonly type = DfProgressIndicatorContentType.SPINNER;
  spinnerInput?: {
    contentClass?: string;
    ariaLabel?: string;
  };

  constructor(spinnerInput?: { contentClass?: string; ariaLabel?: string }) {
    this.spinnerInput = spinnerInput;
  }
}

/** @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead. */
export class DfProgressIndicatorContentProgressBar {
  readonly type = DfProgressIndicatorContentType.PROGRESSBAR;
  progressBarInput?: {
    ariaLabel: string;
  };
  position: DfProgressIndicatorContentPosition;

  constructor(progressBarInput?: { ariaLabel: string }, position?: DfProgressIndicatorContentPosition) {
    this.progressBarInput = progressBarInput;
    this.position = position || DfProgressIndicatorContentPosition.TOP;
  }
}

/** @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead. */
export enum DfProgressIndicatorContentPosition {
  TOP = 'top',
  BOTTOM = 'bottom',
  CENTERED = 'centered'
}
