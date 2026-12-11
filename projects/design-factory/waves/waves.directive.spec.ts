import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DfWavesOfProgressDirective } from './waves.directive';
import { Component, DebugElement, signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { beforeEach, describe, expect, it, vi } from 'vitest';

@Component({
  template: ` <div [dfWavesOfProgress]="waveType()" [color]="color()"></div>`,
  imports: [DfWavesOfProgressDirective]
})
class TestComponent {
  readonly waveType = signal<'circleDiagonal' | 'circleUp' | 'arrowRight' | 'arrowUp'>('circleDiagonal');
  readonly color = signal<'vivid-sky' | 'dark-sky'>('dark-sky');
}

describe('DfWavesOfProgressDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let directive: DfWavesOfProgressDirective;
  let divElement: DebugElement;

  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [DfWavesOfProgressDirective, TestComponent]
    }).createComponent(TestComponent);

    divElement = fixture.debugElement.query(By.directive(DfWavesOfProgressDirective));
    directive = divElement.injector.get(DfWavesOfProgressDirective);
    directive['getWavesAsString'] = vi.fn((svgType) => `svg-${svgType}`);
    await fixture.whenStable();
  });

  it('should create an instance', () => {
    expect(directive).toBeTruthy();
  });

  it('should update the css var for the mask img', async () => {
    expect((divElement.nativeElement as HTMLElement).style.getPropertyValue('--df-waves-mask-img')).toBe(
      `url('data:image/svg+xml;utf8,svg-circleDiagonal')`
    );

    fixture.componentInstance.waveType.set('circleUp');
    await fixture.whenStable();
    expect((divElement.nativeElement as HTMLElement).style.getPropertyValue('--df-waves-mask-img')).toBe(
      `url('data:image/svg+xml;utf8,svg-circleUp')`
    );
  });

  it('should update the css vars for the colors', async () => {
    expect((divElement.nativeElement as HTMLElement).style.getPropertyValue('--df-waves-bg-color')).toBe(
      `var(--df-color-wavesProgress-sky-dark-background)`
    );
    expect((divElement.nativeElement as HTMLElement).style.getPropertyValue('--df-waves-line-color')).toBe(
      `var(--df-color-wavesProgress-sky-dark-border)`
    );

    fixture.componentInstance.color.set('vivid-sky');
    await fixture.whenStable();
    expect((divElement.nativeElement as HTMLElement).style.getPropertyValue('--df-waves-bg-color')).toBe(
      `var(--df-color-wavesProgress-sky-vivid-background)`
    );
    expect((divElement.nativeElement as HTMLElement).style.getPropertyValue('--df-waves-line-color')).toBe(
      `var(--df-color-wavesProgress-sky-vivid-border)`
    );
  });
});
