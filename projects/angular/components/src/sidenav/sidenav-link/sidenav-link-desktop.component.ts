import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DfIcon } from '@design-factory/angular/icon';
import { ɵDfOverflowTooltipTrigger } from '@design-factory/angular/tooltip/overflow';
import { DfSidenavLinkBaseComponent } from './sidenav-link-base.component';

/**
 * Component representing a leaf in the sidenav for desktop devices
 * @internal
 */
@Component({
  selector: 'df-sidenav-link-desktop',
  template: `
    @switch (resolvedLinkMode()) {
      @case ('router') {
        <a
          class="df-sidenav-button"
          routerLinkActive
          [class.df-sidenav-active-level]="isActiveLink()"
          [attr.aria-current]="isActiveLink() ? 'page' : null"
          (isActiveChange)="routerIsActive.set($event)"
          [routerLink]="linkPath()"
          [routerLinkActiveOptions]="routerLinkActiveOptions()"
          [attr.aria-label]="label()"
          [dfOverflowTooltipTrigger]="labelEl()?.nativeElement"
          [dfTooltip]="label()"
          dfTooltipPlacement="end"
          (click)="toggleSidenavOnSmallScreen()"
          #anchor
        >
          <ng-container [ngTemplateOutlet]="content" />
        </a>
      }
      @case ('href') {
        <a
          class="df-sidenav-button"
          [class.df-sidenav-active-level]="isActiveLink()"
          [href]="linkPath()"
          [attr.aria-label]="label()"
          [dfOverflowTooltipTrigger]="labelEl()?.nativeElement"
          [dfTooltip]="label()"
          dfTooltipPlacement="end"
          [attr.aria-current]="isActiveLink() ? 'page' : null"
          (click)="toggleSidenavOnSmallScreen()"
          #anchor
        >
          <ng-container [ngTemplateOutlet]="content" />
        </a>
      }
      @case ('external') {
        <a
          class="df-sidenav-button df-link-external"
          [class.df-sidenav-active-level]="isActiveLink()"
          [href]="linkPath()"
          target="_blank"
          [attr.aria-label]="label()"
          [dfOverflowTooltipTrigger]="labelEl()?.nativeElement"
          [dfTooltip]="label()"
          dfTooltipPlacement="end"
          [attr.aria-current]="isActiveLink() ? 'page' : null"
          (click)="toggleSidenavOnSmallScreen()"
          #anchor
        >
          <ng-container [ngTemplateOutlet]="content" />
        </a>
      }
    }
    <ng-template #content>
      <ng-content select="[dfSidenavIcon]" />
      @if (icon()) {
        <df-icon class="{{ icon() }}" />
      }
      @if (!sidenav.isMinimized()) {
        <span #labelEl class="df-sidenav-label" [attr.data-label]="label()">{{ label() }}</span>
      }
    </ng-template>
  `,
  host: {
    '[class.df-hidden]': '!isVisible() || (sidenav.isMinimized() && (!isFirstLevel || !wrapperHasIconContent()))'
  },
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet, DfIcon, ɵDfOverflowTooltipTrigger]
})
export class DfSidenavLinkDesktopComponent extends DfSidenavLinkBaseComponent {
  private readonly anchor = viewChild.required<ElementRef<HTMLAnchorElement>>('anchor');
  private readonly labelEl = viewChild<ElementRef<HTMLElement>>('labelEl');
}
