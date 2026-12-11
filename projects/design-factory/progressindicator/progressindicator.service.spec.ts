import { TestBed, ComponentFixture } from '@angular/core/testing';
import { DfProgressIndicatorService } from './progressindicator.service';
import { DfProgressIndicatorRef } from './progressindicator-ref';
import { Component, ComponentRef, TemplateRef, viewChild, inject } from '@angular/core';
import {
  DfProgressIndicatorContentProgressBar,
  DfProgressIndicatorContentPosition,
  DfProgressIndicatorContentSpinner
} from './progressindicator-config';
import { DfDefaultSpinnerComponent } from './default/default-spinner.component';
import { DfProgressbarComponent } from '../progressbar/progressbar.component';
import { DfProgressIndicatorBackdropComponent } from './progressindicator-backdrop.component';
import { describe, expect, it, afterEach, beforeEach, MockInstance, vi } from 'vitest';

@Component({
  selector: 'df-test-directcall-component',
  template: ` <div class="test-refdirect">TEST REF</div> `
})
class TestDirectCallComponent {}

describe('Progress indicator service', () => {
  let service: DfProgressIndicatorService;
  let activeRef: DfProgressIndicatorRef | undefined;
  let spyGetComputedStyle: MockInstance;

  beforeEach(() => {
    service = TestBed.inject(DfProgressIndicatorService);
    spyGetComputedStyle = vi.spyOn(window, 'getComputedStyle');
  });

  afterEach(() => {
    if (activeRef) {
      service.close(activeRef);
      activeRef = undefined;
    }
    spyGetComputedStyle.mockRestore();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should throw an error if the container specified is not available', () => {
    expect(() => {
      service.open(undefined, { container: 'NOVALIDSELECTOR' });
    }).toThrow(
      '[Design Factory] The specified progress indicator container "NOVALIDSELECTOR" was not found in the DOM.'
    );
  });

  it('should return a reference of the indicator', () => {
    activeRef = service.open(undefined);
    expect(activeRef).toBeDefined();
  });

  it('should by default use a backdrop, use body container and a default spinner', () => {
    activeRef = service.open(undefined);
    expect(activeRef.backdropRef).toBeDefined();
    expect(activeRef.containerRef).toBeDefined();
    expect(activeRef.containerRef.location.nativeElement.parentElement.tagName).toEqual('BODY');
    expect(activeRef.contentRef).toBeDefined();
    expect((activeRef.contentRef as ComponentRef<unknown>).componentType.name).toEqual('_DfDefaultSpinnerComponent');
  });

  it('should throw an error if you are trying to close a not active instance of indicator', () => {
    const fakeInstance = new DfProgressIndicatorRef(undefined as any, undefined as any, undefined);
    expect(() => {
      service.close(fakeInstance);
    }).toThrow('[Design Factory] The specified progress indicator reference is no longer active and cannot be closed.');
  });

  it('should properly destroy the generated components when closing', () => {
    const ref = service.open(undefined);
    const backdropRef = ref.backdropRef as ComponentRef<DfProgressIndicatorBackdropComponent>;
    const containerRef = ref.containerRef;
    const contentRef = ref.contentRef;
    vi.spyOn(backdropRef, 'destroy').mockImplementation(() => {});
    vi.spyOn(containerRef, 'destroy').mockImplementation(() => {});
    vi.spyOn(contentRef, 'destroy').mockImplementation(() => {});
    service.close(ref);
    expect(ref.backdropRef).toBeUndefined();
    expect(backdropRef.destroy).toHaveBeenCalled();
    expect(ref.containerRef).toBeUndefined();
    expect(containerRef.destroy).toHaveBeenCalled();
    expect(ref.contentRef).toBeUndefined();
    expect(contentRef.destroy).toHaveBeenCalled();
  });

  it('should not create the backdrop if not requested', () => {
    activeRef = service.open(undefined, { backdrop: false });
    expect(activeRef.backdropRef).toBeUndefined();
  });

  it('should apply properly the options on the container', () => {
    activeRef = service.open(undefined, { containerClass: 'testClass' });
    expect(activeRef.containerRef.instance.containerClass()).toBe('testClass');
  });

  it('should apply properly the options on the backdrop', () => {
    activeRef = service.open(undefined, { backdropClass: 'testClass' });
    expect(activeRef.backdropRef!.instance.backdropClass()).toBe('testClass');
  });

  it('should use the position of the progress bar content instead of the one specified as global configuration', () => {
    activeRef = service.open(
      new DfProgressIndicatorContentProgressBar(undefined, DfProgressIndicatorContentPosition.BOTTOM),
      { position: DfProgressIndicatorContentPosition.CENTERED }
    );
    expect(activeRef.containerRef.instance.position()).toEqual(DfProgressIndicatorContentPosition.BOTTOM);
  });

  it('should apply properly the options on the default spinner', () => {
    activeRef = service.open(new DfProgressIndicatorContentSpinner({ contentClass: 'testClasses' }));
    expect((activeRef.contentRef as ComponentRef<DfDefaultSpinnerComponent>).instance.contentClass()).toBe(
      'testClasses'
    );
  });

  it('should apply properly the options on the progress bar', () => {
    activeRef = service.open(new DfProgressIndicatorContentProgressBar({ ariaLabel: 'Test aria label' }));
    const progressBarInst = (activeRef.contentRef as ComponentRef<DfProgressbarComponent>).instance;
    expect(progressBarInst.ariaLabel()).toBe('Test aria label');
    expect(progressBarInst.infiniteAnimation()).toBe(true);
  });

  it('should create the indicator in the proper container', () => {
    const newElt = document.createElement('div');
    document.querySelector('body')!.appendChild(newElt);
    activeRef = service.open(undefined, { container: 'div' });
    expect(activeRef.containerRef.location.nativeElement.parentElement.tagName).toEqual('DIV');
  });

  it('should create the indicator directly from a component', () => {
    activeRef = service.open(TestDirectCallComponent);
    expect(activeRef).toBeDefined();
    expect(activeRef.contentRef).toBeDefined();
    expect(activeRef.containerRef).toBeDefined();
    const contentElement: HTMLElement = (activeRef.contentRef as ComponentRef<TestTemplateRefComponent>).location
      .nativeElement;
    expect(contentElement).toBeDefined();
    expect(contentElement.querySelector('.test-refdirect')).not.toBeNull();
  });

  it('should add proper class and style on body container', () => {
    spyGetComputedStyle.mockReturnValue({ ['padding-right']: 10 });
    activeRef = service.open(undefined, { container: 'body' });
    const elt = document.querySelector('body')!;
    expect(elt.classList).toContain('overflow-hidden');
    expect(elt.style.paddingRight).toBe('10px');
  });

  it('should add and remove aria attributes on the container', () => {
    const ref = service.open(undefined, { container: 'body' });
    const elt = document.querySelector('body')!;
    expect(elt.getAttribute('aria-busy')).toEqual('true');
    service.close(ref);
    expect(elt.getAttribute('aria-busy')).toBeNull();
  });

  it('should set the isGlobalSpinner attributes on the default spinner if the container is body', () => {
    activeRef = service.open(new DfProgressIndicatorContentSpinner(), { container: 'body' });
    expect((activeRef.contentRef as ComponentRef<DfDefaultSpinnerComponent>).instance.isGlobalSpinner()).toBe(true);
    service.close(activeRef);
    const newElt = document.createElement('div');
    document.querySelector('body')!.appendChild(newElt);
    activeRef = service.open(undefined, { container: 'div' });
    expect((activeRef.contentRef as ComponentRef<DfDefaultSpinnerComponent>).instance.isGlobalSpinner()).toBe(false);
  });
});

@Component({
  selector: 'df-test-templateref-component',
  template: `
    <ng-template #content>
      <div class="test-ref">TEST REF</div>
    </ng-template>
  `
})
class TestTemplateRefComponent {
  readonly tplContent = viewChild.required<TemplateRef<unknown>>('content');
  private readonly progressIndicatorService = inject(DfProgressIndicatorService);

  open(): DfProgressIndicatorRef {
    return this.progressIndicatorService.open(this.tplContent());
  }
}

describe('Progress indicator service with templateRef', () => {
  let service: DfProgressIndicatorService;
  let component: TestTemplateRefComponent;
  let fixture: ComponentFixture<TestTemplateRefComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [TestTemplateRefComponent]
    });

    service = TestBed.inject(DfProgressIndicatorService);
    fixture = TestBed.createComponent(TestTemplateRefComponent);
    await fixture.whenStable();
    component = fixture.componentInstance;
  });

  it('should open the indicator from a template ref', () => {
    const activeRef = component.open();
    expect(activeRef).toBeDefined();
    expect(activeRef.contentRef).toBeDefined();
    expect(activeRef.containerRef).toBeDefined();
    expect(activeRef.containerRef.location.nativeElement.querySelector('.test-ref')).not.toBeNull();
    service.close(activeRef);
  });
});
