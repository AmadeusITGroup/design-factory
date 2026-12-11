import {
  booleanAttribute,
  Component,
  computed,
  effect,
  input,
  numberAttribute,
  OnDestroy,
  OnInit,
  output,
  signal
} from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'df-progressbar',
  templateUrl: 'progressbar.component.html',
  host: {
    class: 'd-block'
  }
})
export class DfProgressbarComponent implements OnInit, OnDestroy {
  readonly PERCENTAGE_PLACEHOLDER = '%PERCENTAGE%';
  readonly FADING_DELAY_MS = 1500; // if triggered by observables, number of milliseconds after progress bar disappears once stopped

  readonly infiniteAnimation = input(false, { transform: booleanAttribute });

  /**
   * Current value of the progressBar. If 'maxValue' is not defined, value represents a percentage. Otherwise, progress
   * bar percentage value will be computed based on the ratio of 'value/maxValue'
   */
  readonly value = input(0, { transform: numberAttribute });
  readonly maxValue = input(100, { transform: numberAttribute });
  readonly innerValue = signal(0);

  readonly percentageValue = computed(() => {
    const val = this.innerValue();
    const maxVal = this.maxValue();
    if (val > maxVal) {
      return 100;
    } else {
      return Math.floor((val / maxVal) * 100);
    }
  });

  readonly percentageValueChange = output<number>();

  /**
   * Observable used to trigger the start of the loading.
   * When emitting, progressbar will start to randomly increment toward 100%.
   */
  readonly start$ = input<Observable<any>>();

  /**
   * Observable used to trigger the end of the loading.
   * When emitting, it forces the progressbar to reach 100%.
   */
  readonly end$ = input<Observable<any>>();

  /**
   * Id of the label used to describe the progress bar.
   * It is used in priority compared to the ariaLabel.
   */
  readonly ariaLabelledBy = input<string>();

  /**
   * Aria label used to describe the progress bar if no ariaLabelledBy is specified.
   */
  readonly ariaLabel = input<string>();

  readonly text = input('');

  readonly computedText = computed(() => {
    const text = this.text();
    if (text.includes(this.PERCENTAGE_PLACEHOLDER)) {
      const advancementInPercents = `${Math.floor(this.percentageValue())}%`;
      return text.replace(this.PERCENTAGE_PLACEHOLDER, advancementInPercents);
    }
    return text;
  });

  readonly displayProgressBar = signal(false);
  private startSubscription?: Subscription;
  private endSubscription?: Subscription;
  private intervalId: any; // store the result of 'setInterval' function so that we can clear it onDestroy
  private animationOngoing = false;

  constructor() {
    effect(() => {
      this.innerValue.set(this.value());
    });
    effect(() => {
      this.percentageValueChange.emit(this.percentageValue());
    });
  }

  ngOnInit() {
    const start$ = this.start$();
    const end$ = this.end$();
    const isTriggeredByObservables = start$ && end$;
    if (isTriggeredByObservables) {
      this.startSubscription = start$.subscribe(() => {
        this.animationOngoing = true;
        this.stopAutomaticIncrement();
        this.resetProgressBarValues();
        this.displayProgressBar.set(true);
        this.startAutomaticIncrement();
      });
      this.endSubscription = end$.subscribe(() => {
        if (this.animationOngoing) {
          this.animationOngoing = false;
          this.stopAutomaticIncrement();
          this.innerValue.set(100);
          setTimeout(() => {
            this.displayProgressBar.set(false);
          }, this.FADING_DELAY_MS);
        }
      });
    } else {
      this.displayProgressBar.set(true);
    }
  }

  ngOnDestroy() {
    if (this.startSubscription) {
      this.startSubscription.unsubscribe();
    }
    if (this.endSubscription) {
      this.endSubscription.unsubscribe();
    }
    this.stopAutomaticIncrement();
  }

  /**
   * Randomly increase the percentage but making sure that it can never reach 100%
   */
  private increasePercentage() {
    const maximumReachableValue = 0.9 * this.maxValue();
    const remainingPercentage = maximumReachableValue - this.value();
    const averageIncreaseRatio = 0.015;
    const randomIncreaseRatio = Math.random() * 2 * averageIncreaseRatio;
    this.innerValue.update((val) => val + randomIncreaseRatio * remainingPercentage);
  }

  /**
   * Clears the 'setInterval' function so that the automatic increase of the progressbar stops
   */
  private stopAutomaticIncrement() {
    clearInterval(this.intervalId);
  }

  /**
   * Periodically calls a function which increments the value of the progressbar
   */
  private startAutomaticIncrement() {
    this.intervalId = setInterval(this.increasePercentage.bind(this), 50);
  }

  private resetProgressBarValues() {
    this.innerValue.set(0);
  }
}
