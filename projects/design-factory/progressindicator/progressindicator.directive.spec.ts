import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, DebugElement, signal } from '@angular/core';
import { DfProgressIndicatorDirective } from './progressindicator.directive';
import { DfProgressIndicatorContent, DfProgressIndicatorService } from './progressindicator.service';
import { By } from '@angular/platform-browser';
import { DfProgressIndicatorContentSpinner, DfProgressIndicatorOptions } from './progressindicator-config';
import { DfProgressIndicatorRef } from './progressindicator-ref';
import { beforeEach, describe, expect, it, vi } from 'vitest';

@Component({
  template: `
    <div [dfProgressIndicator]="isProgressing()" [dfProgressIndicatorConfig]="config()" class="card">
      <div class="card-body">
        <p class="card-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc in imperdiet nunc. Vivamus lacinia lectus
          feugiat cursus placerat. Integer ac nisl a dolor pharetra suscipit. Sed viverra a sem non dictum. Nullam
          tempor dolor sed elit placerat sollicitudin. Proin porta posuere enim in sodales. Phasellus consequat nisl
          turpis, non sagittis orci pharetra sed. Suspendisse sit amet consequat leo, in dignissim augue. Pellentesque
          tristique magna nec luctus vulputate. Nunc volutpat turpis ac semper lobortis. Fusce quis augue in mauris
          porta gravida vitae rhoncus nisl. Aenean efficitur, purus id mattis ultrices, arcu dolor lacinia magna, sit
          amet tincidunt eros justo commodo felis. Suspendisse leo nisi, cursus non risus et, maximus lobortis augue.
          Sed arcu arcu, sagittis eu fringilla eleifend, ultrices et enim. Nulla accumsan dolor quis turpis blandit, non
          gravida urna vestibulum.
        </p>
      </div>
    </div>
  `,

  imports: [DfProgressIndicatorDirective]
})
class TestComponent {
  isProgressing = signal(false);
  config = signal<
    | {
        content?: DfProgressIndicatorContent<unknown>;
        options: DfProgressIndicatorOptions;
      }
    | undefined
  >(undefined);
}

describe('Progress indicator directive', () => {
  let fixture: ComponentFixture<TestComponent>;
  let service: DfProgressIndicatorService;
  let directive: DebugElement;

  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      providers: [DfProgressIndicatorService]
    }).createComponent(TestComponent);
    await fixture.whenStable();

    service = TestBed.inject(DfProgressIndicatorService);
    directive = fixture.debugElement.query(By.directive(DfProgressIndicatorDirective));
  });

  it('should the directive defined', () => {
    expect(directive).toBeDefined();
  });

  it('should not call the close of the progress indicator when the isProgressing is false and no previous indicator has been opened', async () => {
    vi.spyOn(service, 'close').mockImplementation(() => {});
    fixture.componentInstance.isProgressing.set(false);
    await fixture.whenStable();
    expect(service.close).not.toHaveBeenCalled();
  });

  it('should close the progress indicator if isProgressing is false and there was already an opened indicator', async () => {
    vi.spyOn(service, 'close').mockImplementation(() => {});
    const mockRef = new DfProgressIndicatorRef(undefined as any, undefined as any, undefined);
    vi.spyOn(service, 'open').mockReturnValue(mockRef);
    fixture.componentInstance.isProgressing.set(true);
    await fixture.whenStable();
    fixture.componentInstance.isProgressing.set(false);
    await fixture.whenStable();
    expect(service.close).toHaveBeenCalledWith(mockRef);
  });

  it('should open the progress indicator when the component specify that it is progress', async () => {
    vi.spyOn(service, 'open').mockReturnValue({} as DfProgressIndicatorRef);
    fixture.componentInstance.isProgressing.set(true);
    await fixture.whenStable();
    expect(service.open).toHaveBeenCalledWith(undefined, {
      container: fixture.debugElement.query(By.css('.card')).nativeElement
    });
  });

  it('should use the defined config to open the progress indicator', async () => {
    vi.spyOn(service, 'open').mockReturnValue({} as DfProgressIndicatorRef);
    const spinnerContent = new DfProgressIndicatorContentSpinner();
    fixture.componentInstance.config.set({ options: { backdrop: false }, content: spinnerContent });
    fixture.componentInstance.isProgressing.set(true);
    await fixture.whenStable();
    expect(service.open).toHaveBeenCalledWith(spinnerContent, {
      container: fixture.debugElement.query(By.css('.card')).nativeElement,
      backdrop: false
    });
  });
});
