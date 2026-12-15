import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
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
  selector: 'df-demo-drawer-inline-basic',
  templateUrl: './drawer-inline-basic.html',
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
  styles: `
    .demo-inline-drawer {
      padding: 1rem;
    }

    .main-content {
      background: var(--df-color-primary-main-active-background);
    }
  `
})
export class DfDemoDrawerInlineBasic {
  readonly drawerPositions: readonly DfDrawerPosition[] = ['inline-start', 'inline-end', 'block-start', 'block-end'];
  readonly drawerPosition = signal<DfDrawerPosition>('inline-start');
  readonly drawerPositionForm = form(this.drawerPosition);
  readonly drawerVisible = signal(false);

  toggleDrawer() {
    this.drawerVisible.update((v) => !v);
  }
}
