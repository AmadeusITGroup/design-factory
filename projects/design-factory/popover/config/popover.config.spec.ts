import { TestBed } from '@angular/core/testing';
import { Component, viewChild } from '@angular/core';
import { NgbPopoverConfig, NgbPopover } from '@ng-bootstrap/ng-bootstrap/popover';
import { DfPopoverConfig } from './popover.config';
import { describe, expect, it, beforeEach } from 'vitest';

@Component({
  template: `
    <button type="button" [ngbPopover]="popover">Launch popover</button>
    <ng-template #popover>Popover Content</ng-template>
  `,

  imports: [NgbPopover]
})
class TestComponent {
  readonly popover = viewChild.required(NgbPopover);
}

describe('By using DfPopoverConfig a popover should', () => {
  let popover: NgbPopover;
  let dfPopoverConfig: DfPopoverConfig;
  let defaultPopoverConfig: NgbPopoverConfig;

  beforeEach(async () => {
    defaultPopoverConfig = TestBed.configureTestingModule({
      providers: [{ provide: NgbPopoverConfig, useClass: NgbPopoverConfig }]
    }).inject(NgbPopoverConfig);
    TestBed.resetTestingModule();
    const fixture = TestBed.configureTestingModule({
      providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }]
    }).createComponent(TestComponent);
    await fixture.whenStable();
    popover = fixture.componentInstance.popover();
    dfPopoverConfig = TestBed.inject(NgbPopoverConfig) as DfPopoverConfig;
  });

  it('have df configuration', () => {
    Object.keys(defaultPopoverConfig).forEach((key) => {
      if (key !== '_ngbConfig' && key !== 'popperOptions') {
        expect((popover as unknown as { [key: string]: string })[key]).toEqual(
          (dfPopoverConfig as unknown as { [key: string]: string })[key]
        );
      }
    });
  });
});
