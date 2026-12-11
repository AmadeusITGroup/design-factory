import { Component } from '@angular/core';

@Component({
  selector: 'app-orphan-i18n-tooltip',
  template: `
    <label i18n-ngbTooltip="@@orphanTooltip">Orphan tooltip marker</label>
    <button ngbTooltip="Valid tooltip" i18n-ngbTooltip="@@validTooltip">Valid tooltip</button>
  `
})
export class OrphanI18nTooltipComponent {}
