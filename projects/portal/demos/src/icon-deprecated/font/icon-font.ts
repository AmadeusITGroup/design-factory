import { Component, inject, signal } from '@angular/core';
import { DfSearchService } from './search.service';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';
import { DfPagination } from '@design-factory/angular/pagination';
import { SlicePipe, NgTemplateOutlet } from '@angular/common';
import { DF_ICON_LIST } from './icon-list';
import { FONT_AWESOME_ICON_LIST } from './font-awesome-icon-list';
import { FONT_AWESOME_ICON_LIST_BRANDS } from './font-awesome-icon-list-brands';
import { form, FormField } from '@angular/forms/signals';
import { DfInputGroup, DfInput, DfInputClear } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-icon-deprecated-font',
  templateUrl: './icon-font.html',
  styleUrls: ['./icon-font.scss'],
  imports: [
    DfTabSet,
    DfTab,
    DfTabLabel,
    DfTabContent,
    DfPagination,
    SlicePipe,
    FormField,
    NgTemplateOutlet,
    DfInputGroup,
    DfInput,
    DfInputClear
  ]
})
export class DfdIconDeprecatedFont {
  readonly iconSearchTerm = signal('');
  readonly iconSearchTermForm = form(this.iconSearchTerm);
  readonly pageSize = 200;
  readonly page = signal(1);
  readonly iconType = IconType;
  readonly selectedIconType = signal(IconType.LIGHT);

  private readonly searchService = inject(DfSearchService);

  getIconList(iconType: IconType): string[] {
    switch (iconType) {
      case IconType.BRAND:
        return this.searchService.search(FONT_AWESOME_ICON_LIST_BRANDS, this.iconSearchTerm());
      case IconType.DF_LIGHT:
      case IconType.DF_SOLID:
        return this.searchService.search(DF_ICON_LIST, this.iconSearchTerm());
      case IconType.LIGHT:
      case IconType.SOLID:
      default:
        return this.searchService.search(FONT_AWESOME_ICON_LIST, this.iconSearchTerm());
    }
  }

  selectTab(id: string | undefined) {
    const iconType = Object.values(IconType).find((type) => type === id);
    if (iconType !== undefined) {
      this.page.set(1);
      this.selectedIconType.set(iconType);
    }
  }
}

enum IconType {
  LIGHT = 'fa-light',
  SOLID = 'fa-solid',
  BRAND = 'fa-brands',
  DF_LIGHT = 'df-icon-light',
  DF_SOLID = 'df-icon-solid'
}
