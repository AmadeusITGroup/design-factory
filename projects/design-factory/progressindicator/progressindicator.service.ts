import {
  Service,
  RendererFactory2,
  ApplicationRef,
  EmbeddedViewRef,
  ComponentRef,
  Type,
  TemplateRef,
  DOCUMENT,
  inject,
  createComponent,
  EnvironmentInjector
} from '@angular/core';

import { DfProgressIndicatorContainerComponent } from './progressindicator-container.component';
import { DfProgressIndicatorBackdropComponent } from './progressindicator-backdrop.component';
import {
  DfProgressIndicatorOptions,
  DfProgressIndicatorContentSpinner,
  DfProgressIndicatorContentProgressBar
} from './progressindicator-config';
import { DfDefaultSpinnerComponent } from './default/default-spinner.component';
import { DfProgressIndicatorRef } from './progressindicator-ref';
import { DfProgressbarComponent } from '@design-factory/design-factory/progressbar';
import { ScrollBar } from './scrollbar.service';

/** @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead. */
export type DfProgressIndicatorContent<T> =
  undefined | TemplateRef<T> | Type<T> | DfProgressIndicatorContentSpinner | DfProgressIndicatorContentProgressBar;

/**
 * @deprecated The progress indicator API was deprecated in DF v23.0. Use the {@link https://design-factory.amadeus.net/components/progressindicator|new progress indicator} from `@design-factory/angular/progressindicator` instead.
 */
@Service()
export class DfProgressIndicatorService {
  private readonly renderer = inject(RendererFactory2).createRenderer(null, null);
  private readonly BODY_CLASS = 'overflow-hidden';
  // TODO - Remove it when https://github.com/angular/angular/issues/22567
  private readonly containerAttributes = ['containerClass', 'position'];
  private readonly backdropAttributes = ['backdropClass', 'isGlobalBackdrop'];
  private readonly defaultSpinnerAttributes = ['contentClass', 'ariaLabel', 'isGlobalSpinner'];
  private readonly defaultProgressBarAttributes = ['infiniteAnimation', 'ariaLabel'];

  private readonly activeInstances: DfProgressIndicatorRef[] = [];
  private readonly document = inject(DOCUMENT);
  private readonly appRef = inject(ApplicationRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly scrollbar = inject(ScrollBar);

  open<T>(content: DfProgressIndicatorContent<T>, options?: DfProgressIndicatorOptions): DfProgressIndicatorRef {
    const containerElt = this.getContainer(this.document, options);
    if (!containerElt) {
      throw new Error(
        `[Design Factory] The specified progress indicator container "${
          // eslint-disable-next-line @typescript-eslint/no-base-to-string, @typescript-eslint/restrict-template-expressions
          options?.container || 'body'
        }" was not found in the DOM.`
      );
    }

    // Create needed components
    const backdropRef: ComponentRef<DfProgressIndicatorBackdropComponent> | undefined =
      options?.backdrop !== false
        ? this.createComponent(DfProgressIndicatorBackdropComponent, undefined, containerElt)
        : undefined;

    const contentRef = this.getContent(content, containerElt);
    const containerCmpRef: ComponentRef<DfProgressIndicatorContainerComponent> = this.createComponent(
      DfProgressIndicatorContainerComponent,
      contentRef,
      containerElt
    );

    const onDestroyOperations: (() => void)[] = [];

    // Add aria attributes on the container
    this.renderer.setAttribute(containerElt, 'aria-busy', 'true');
    onDestroyOperations.push(() => {
      this.renderer.removeAttribute(containerElt, 'aria-busy');
    });

    // Override some styles if body is the container
    if (containerElt === this.document.body) {
      const scrollCompensation = this.scrollbar.compensate();
      this.renderer.addClass(this.document.body, this.BODY_CLASS);
      this.renderer.setAttribute(this.document.body, 'aria-busy', 'true');

      onDestroyOperations.push(() => {
        scrollCompensation();
        this.renderer.removeClass(this.document.body, this.BODY_CLASS);
      });
    }

    if (onDestroyOperations.length > 0) {
      containerCmpRef.onDestroy(() => {
        onDestroyOperations.forEach((operation) => {
          operation();
        });
      });
    }

    // Force override of position in case of the use of a progress bar component
    if (content instanceof DfProgressIndicatorContentProgressBar) {
      options = {
        ...options,
        position: content.position
      };
    }

    // Apply options to the created components
    if (backdropRef) {
      this.applyOptions(backdropRef, this.backdropAttributes, {
        ...options,
        isGlobalBackdrop: containerElt === this.document.body
      });
    }
    this.applyOptions(containerCmpRef, this.containerAttributes, options);

    const progressIndicatorRef = new DfProgressIndicatorRef(containerCmpRef, contentRef, backdropRef);
    this.activeInstances.push(progressIndicatorRef);
    return progressIndicatorRef;
  }

  close(progressIndicatorRef: DfProgressIndicatorRef): void {
    const instanceIndex = this.activeInstances.indexOf(progressIndicatorRef);
    if (instanceIndex > -1) {
      Object.keys(progressIndicatorRef).forEach((key) => {
        const propertyValue = (progressIndicatorRef as unknown as { [key: string]: unknown })[key];
        if (propertyValue && propertyValue instanceof ComponentRef) {
          propertyValue.destroy();
          (progressIndicatorRef as unknown as { [key: string]: unknown })[key] = undefined;
        }
      });
      this.activeInstances.splice(instanceIndex, 1);
    } else {
      throw new Error(
        '[Design Factory] The specified progress indicator reference is no longer active and cannot be closed.'
      );
    }
  }

  /**
   * Retrieve container according to the desired options.
   */
  private getContainer(document: Document, options?: DfProgressIndicatorOptions): HTMLElement | null {
    if (options?.container instanceof HTMLElement) {
      return options.container;
    }
    return options?.container ? document.querySelector(options.container) : document.body;
  }

  private getContent<T>(
    content: DfProgressIndicatorContent<T>,
    container: HTMLElement
  ): ComponentRef<any> | EmbeddedViewRef<any> {
    if (!content) {
      return this.createComponent(DfDefaultSpinnerComponent);
    } else if (content instanceof DfProgressIndicatorContentSpinner) {
      const cmpRef = this.createComponent(DfDefaultSpinnerComponent);
      this.applyOptions(cmpRef, this.defaultSpinnerAttributes, {
        ...content.spinnerInput,
        isGlobalSpinner: container === this.document.body
      });
      return cmpRef;
    } else if (content instanceof DfProgressIndicatorContentProgressBar) {
      const cmpRef = this.createComponent(DfProgressbarComponent);
      this.applyOptions(cmpRef, this.defaultProgressBarAttributes, {
        ...content.progressBarInput,
        infiniteAnimation: true
      });
      return cmpRef;
    } else if (content instanceof TemplateRef) {
      const viewRef = content.createEmbeddedView({} as T);
      this.appRef.attachView(viewRef);
      return viewRef;
    } else {
      return this.createComponent(content);
    }
  }

  private createComponent<T>(
    cmpType: Type<T>,
    childrenProjectables?: ComponentRef<unknown> | EmbeddedViewRef<unknown>,
    container?: HTMLElement
  ): ComponentRef<T> {
    let cmpRef: ComponentRef<T>;
    if (childrenProjectables) {
      if (childrenProjectables instanceof ComponentRef) {
        cmpRef = createComponent(cmpType, {
          environmentInjector: this.environmentInjector,
          projectableNodes: [[childrenProjectables.location.nativeElement]]
        });
      } else {
        cmpRef = createComponent(cmpType, {
          environmentInjector: this.environmentInjector,
          projectableNodes: [childrenProjectables.rootNodes]
        });
      }
    } else {
      cmpRef = createComponent(cmpType, {
        environmentInjector: this.environmentInjector
      });
    }
    this.appRef.attachView(cmpRef.hostView);
    if (container) {
      container.appendChild(cmpRef.location.nativeElement);
    }
    return cmpRef;
  }

  private applyOptions<T>(
    cmpRef: ComponentRef<T>,
    availableOptions: string[],
    options?: DfProgressIndicatorOptions | { [key: string]: unknown }
  ): void {
    if (options) {
      availableOptions.forEach((option: string) => {
        const optionValue = (options as { [key: string]: unknown })[option];
        if (optionValue !== null && optionValue !== undefined) {
          cmpRef.setInput(option, optionValue);
        }
      });
    }
  }
}
