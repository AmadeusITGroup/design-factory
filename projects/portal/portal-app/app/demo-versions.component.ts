import { NgTemplateOutlet } from '@angular/common';
import { Component, effect, ElementRef, inject, input, TemplateRef, viewChild, ViewEncapsulation } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfThemeService } from '@design-factory/angular/theme';
import { DfDropdown, DfDropdownItemLink, DfDropdownToggle } from '@design-factory/angular/dropdown';
import { DfVersion } from './services/version.service';
import { VERSION } from '../version';
import { DF_TOPNAV_QUICK_ACTION_ELEMENT, DfTopNavQuickAction } from '@design-factory/angular/topnav';

/**
 * Just like the theme picker, we need a custom dropdown toggle that does not inherit dfButton style when shown on the drawer...
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[dfAppVersionsDrawerToggle]',
  imports: [DfIcon],
  template: `
    <ng-content />
    <df-icon
      class="df-topnav-drawer-button-icon df-topnav-drawer-button-icon-end fal"
      [class.fa-chevron-down]="!dropdown().isOpen()"
      [class.fa-chevron-up]="dropdown().isOpen()"
    />
  `,
  host: {
    '[class.df-show]': 'dropdown().isOpen()'
  }
})
export class DfAppVersionsDrawerToggle {
  /**
   * The dropdown instance controlled by this toggle element.
   *
   * Pass the referenced {@link DfDropdown} instance to connect the host button to its menu.
   */
  readonly dropdown = input.required<DfDropdown>({ alias: 'dfAppVersionsDrawerToggle' });

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    effect(() => {
      this.dropdown()['toggleElement'].set(element);
    });
  }
}

@Component({
  selector: 'df-demo-versions',
  imports: [DfDropdown, DfDropdownItemLink, DfDropdownToggle, NgTemplateOutlet, DfAppVersionsDrawerToggle],
  template: `
    <ng-template #versionPickerContent>
      <button
        [dfDropdownToggle]="menu"
        appearance="text"
        variant="neutral"
        transparent
        [mirror]="mainNavAppliedStyle() === 'mirror'"
        [attr.aria-label]="'Choose DF version. Current version is v' + current"
      >
        v{{ current }}
      </button>
      <df-dropdown #menu placement="bottom-end">
        <div role="list">
          @for (version of versions(); track version.text) {
            <div role="listitem">
              <a
                dfDropdownItem
                [href]="version.href"
                rel="external"
                [active]="version.active"
                [attr.aria-current]="version.active ? 'page' : null"
                >v{{ version.text }}{{ version.latest ? ' (Latest)' : '' }}</a
              >
            </div>
          }
        </div>
      </df-dropdown>
    </ng-template>
    <ng-container *ngTemplateOutlet="versionPickerContent" />
    <ng-template #versionPickerDrawerContent>
      <button [dfAppVersionsDrawerToggle]="menu" class="df-topnav-drawer-button" aria-label="Choose version">
        v{{ current }}
      </button>
      <df-dropdown #menu placement="bottom-end" class="df-topnav-quick-action-dropdown-drawer">
        <div role="list">
          @for (version of versions(); track version.text) {
            <div role="listitem">
              <a
                dfDropdownItem
                [href]="version.href"
                rel="external"
                [active]="version.active"
                [attr.aria-current]="version.active ? 'page' : null"
                >v{{ version.text }}{{ version.latest ? ' (Latest)' : '' }}</a
              >
            </div>
          }
        </div>
      </df-dropdown>
    </ng-template>
  `,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: DF_TOPNAV_QUICK_ACTION_ELEMENT, useExisting: DfDemoVersionsComponent }],
  styles: `
    df-demo-versions {
      margin-inline-end: calc(-1 * var(--df-spacing-5));
    }
  `
})
export class DfDemoVersionsComponent extends DfTopNavQuickAction {
  readonly current = VERSION;
  readonly versions = input<DfVersion[]>([]);

  protected readonly themeService = inject(DfThemeService);

  protected override readonly content = viewChild.required<TemplateRef<unknown>>('versionPickerContent');
  protected override readonly drawerContent = viewChild<TemplateRef<unknown>>('versionPickerDrawerContent');
}
