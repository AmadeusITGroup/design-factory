import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal, ViewEncapsulation } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import {
  DfDrawer,
  DfDrawerFooterTemplate,
  DfDrawerHeaderTemplate,
  DfDrawerPosition,
  DfDrawerTitle
} from '@design-factory/angular/drawer';
import { DfSelect } from '@design-factory/angular/select';
import { FormField, form } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-drawer-overlay-basic',
  templateUrl: './drawer-overlay-basic.html',
  imports: [
    DfDrawer,
    DfDrawerHeaderTemplate,
    DfDrawerFooterTemplate,
    DfDrawerTitle,
    FormField,
    DfButton,
    DfIconButton,
    DfLabel,
    DfSelect
  ],
  encapsulation: ViewEncapsulation.None,
  styles: `
    .df-drawer.df-inline-start {
      --df-drawer-min-size: 250px;
    }
  `
})
export class DfDemoDrawerOverlayBasic {
  readonly drawerPositions: readonly DfDrawerPosition[] = ['inline-start', 'inline-end', 'block-start', 'block-end'];
  readonly drawerPosition = signal<DfDrawerPosition>('inline-start');
  readonly drawerPositionForm = form(this.drawerPosition);
}
