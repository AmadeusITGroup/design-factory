import { NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { Component, computed, effect, ElementRef, inject, input, TemplateRef, viewChild } from '@angular/core';
import { DfIcon, ɵchevronDown, ɵchevronUp } from '@design-factory/angular/icon';
import { DfThemeService } from '@design-factory/angular/theme';
import { DF_TOPNAV_QUICK_ACTION_ELEMENT } from './topnav-quick-action-element';
import { DfTopNavQuickAction } from './topnav-quick-action';
import { DfDropdown, DfDropdownItemButton, DfDropdownToggle } from '@design-factory/angular/dropdown';

/**
 * The dropdown toggle does not use dfButton styles and requires to be recoded...
 *
 * @internal
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[dfTopNavQuickActionThemePickerDrawerToggle]',
  imports: [DfIcon],
  template: `
    <ng-content />
    <df-icon
      class="df-topnav-drawer-button-icon df-topnav-drawer-button-icon-end"
      [icon]="dropdown().isOpen() ? chevronUpIcon : chevronDownIcon"
    />
  `,
  host: {
    '[class.df-show]': 'dropdown().isOpen()'
  }
})
export class DfTopNavQuickActionThemePickerDrawerToggle {
  private readonly chevronDownIcon = ɵchevronDown;
  private readonly chevronUpIcon = ɵchevronUp;

  /**
   * The dropdown instance controlled by this toggle element.
   *
   * Pass the referenced {@link DfDropdown} instance to connect the host button to its menu.
   */
  readonly dropdown = input.required<DfDropdown>({ alias: 'dfTopNavQuickActionThemePickerDrawerToggle' });

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    effect(() => {
      this.dropdown()['toggleElement'].set(element);
    });
  }
}

/**
 * DfTopNavQuickActionThemePicker is a topnav quick action dropdown component that allows users to select a theme mode for the application.
 *
 * It uses the {@link DfThemeService} to manage theme state and apply the selected theme. The component displays an icon and label corresponding to the current theme selection and provides options for users to change the theme.
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-quick-action-theme-picker',
  template: `
    <ng-template #themePickerContent>
      <button
        [dfDropdownToggle]="menu"
        appearance="text"
        [variant]="appearance()"
        transparent
        [mirror]="mainNavAppliedStyle() === 'mirror'"
        [attr.aria-label]="drawerLabel(themeService.selected())"
        i18n-aria-label="@@df.themePicker.dropdownToggle.ariaLabel"
        class="df-topnav-quick-action-theme-picker-toggle"
      >
        <df-icon class="fas {{ mapThemeToIcon().get(themeService.selected()) }}" />
      </button>
      <df-dropdown #menu placement="bottom-end" role="listbox" class="df-topnav-quick-action-theme-picker-dropdown">
        @for (themeOption of themeOptions(); track themeOption; let id = $index) {
          <button
            dfDropdownItem
            class="df-topnav-quick-action-dropdown-item"
            [active]="themeOption.themeMode === themeService.selected()"
            [attr.aria-selected]="themeOption.themeMode === themeService.selected()"
            (click)="menu.close(); themeService.setTheme(themeOption.themeMode)"
          >
            <df-icon class="fas {{ mapThemeToIcon().get(themeOption.themeMode) }}" />
            {{ themeOption.themeMode | titlecase }}
          </button>
        }
      </df-dropdown>
    </ng-template>
    <ng-container *ngTemplateOutlet="themePickerContent" />
    <ng-template #themePickerDrawerContent>
      <button
        [dfTopNavQuickActionThemePickerDrawerToggle]="menu"
        class="df-topnav-drawer-button df-topnav-quick-action-theme-picker-toggle"
        [attr.aria-label]="drawerLabel(themeService.selected())"
      >
        <df-icon class="fas {{ mapThemeToIcon().get(themeService.selected()) }}" />
        <span class="me-auto">{{ themeService.selected() | titlecase }}</span>
      </button>
      <df-dropdown
        #menu
        placement="bottom-end"
        role="listbox"
        class="df-topnav-quick-action-dropdown-drawer df-topnav-quick-action-theme-picker-dropdown"
      >
        @for (themeOption of themeOptions(); track themeOption; let id = $index) {
          <button
            dfDropdownItem
            class="df-topnav-quick-action-dropdown-item"
            [active]="themeOption.themeMode === themeService.selected()"
            [attr.aria-selected]="themeOption.themeMode === themeService.selected()"
            (click)="menu.close(); themeService.setTheme(themeOption.themeMode)"
          >
            <df-icon class="fas {{ mapThemeToIcon().get(themeOption.themeMode) }}" />
            {{ themeOption.themeMode | titlecase }}
          </button>
        }
      </df-dropdown>
    </ng-template>
  `,
  imports: [
    DfDropdown,
    DfDropdownItemButton,
    DfDropdownToggle,
    TitleCasePipe,
    NgTemplateOutlet,
    DfIcon,
    DfTopNavQuickActionThemePickerDrawerToggle
  ],
  providers: [{ provide: DF_TOPNAV_QUICK_ACTION_ELEMENT, useExisting: DfTopNavQuickActionThemePicker }]
})
export class DfTopNavQuickActionThemePicker extends DfTopNavQuickAction {
  private readonly themeService = inject(DfThemeService);

  private drawerLabel(currentTheme: string): string {
    return $localize`:@@df.themePicker.drawerToggle.ariaLabel:Choose theme. Current theme is ${currentTheme}:currentTheme:`;
  }

  /**
   * An array of theme options to display in the dropdown
   *
   * Each option includes a `themeMode` which corresponds to a theme mode in the DfThemeService, and an `icon` which is a FontAwesome class name for the icon to display next to the option.
   */
  readonly themeOptions = input.required<{ themeMode: string; icon: string }[]>();
  /**
   * The appearance of the TopNav button, which will determine its color. It can be either 'primary' or 'neutral'.
   */
  readonly appearance = input<'primary' | 'neutral'>('neutral');

  private readonly mapThemeToIcon = computed(() => {
    const map = new Map<string, string>();
    for (const option of this.themeOptions()) {
      map.set(option.themeMode, option.icon);
    }
    return map;
  });

  protected override readonly content = viewChild.required<TemplateRef<unknown>>('themePickerContent');
  protected override readonly drawerContent = viewChild<TemplateRef<unknown>>('themePickerDrawerContent');
}
