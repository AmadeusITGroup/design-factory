import { CommonModule } from '@angular/common';
import { Component, Directive, TemplateRef, ViewChild, viewChild } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Directive()
abstract class InlineTemplatePopoverBase {
  @ViewChild('inheritedTpl') inheritedTemplate!: TemplateRef<unknown>;
}

@Component({
  selector: 'app-inline-template-popover',
  imports: [CommonModule, NgbPopoverModule],
  template: `
    <ng-template #safeTpl><strong>Safe details</strong></ng-template>
    <button [ngbPopover]="safeTpl">Safe inline template</button>

    <button [ngbPopover]="laterSafeTpl">Trigger before later template</button>
    <ng-template #laterSafeTpl>
      <div>
        <section>
          <strong>Nested later template</strong>
        </section>
      </div>
    </ng-template>

    <button [ngbPopover]="siblingForTpl">Safe across sibling for block</button>
    @for (item of items; track item) {
      <span>{{ item }}</span>
    }
    <ng-template #siblingForTpl><strong>Safe after sibling for block</strong></ng-template>

    <button [ngbPopover]="siblingNgForTpl">Safe across sibling ngFor</button>
    <div *ngFor="let item of items">{{ item }}</div>
    <ng-template #siblingNgForTpl><strong>Safe after sibling ngFor</strong></ng-template>

    <button [ngbPopover]="sameLineTpl">Inline first line</button>
    <ng-template #sameLineTpl><div>
      <span>Nested inline content</span>
    </div></ng-template>

    @for (item of items; track item) {
      <button [ngbPopover]="outsideForTpl">Later template outside for scope</button>
    }
    <ng-template #outsideForTpl><span>Outside for scope</span></ng-template>

    @if (visible; as isVisible) {
      <button [ngbPopover]="outsideIfAliasTpl">Later template outside if alias scope</button>
    }
    <ng-template #outsideIfAliasTpl><span>Outside if alias scope</span></ng-template>

    <div *ngFor="let item of items">
      <button [ngbPopover]="outsideNgForTpl">Later template outside ngFor scope</button>
    </div>
    <ng-template #outsideNgForTpl><span>Outside ngFor scope</span></ng-template>

    <button [ngbPopover]="laterTwiceTpl">Later template first use</button>
    <button [ngbPopover]="laterTwiceTpl">Later template second use</button>
    <ng-template #laterTwiceTpl><em>Used twice later</em></ng-template>

    <ng-template #safeAcrossNgIf><em>Safe across an if</em></ng-template>
    <div *ngIf="visible">Between the declaration and trigger</div>
    <button [ngbPopover]="safeAcrossNgIf">Safe across structural scope without alias</button>

    <ng-template #twiceUsed><span>Used twice</span></ng-template>
    <button [ngbPopover]="twiceUsed">First use</button>
    <button [ngbPopover]="twiceUsed">Second use</button>

    <ng-template #viewChildTpl><span>Queried by ViewChild</span></ng-template>
    <button [ngbPopover]="viewChildTpl">ViewChild by name</button>
    <ng-template #signalTpl><span>Queried by viewChild</span></ng-template>
    <button [ngbPopover]="signalTpl">viewChild by name</button>

    <ng-template #letTpl let-value><span>{{ value }}</span></ng-template>
    <button [ngbPopover]="letTpl">Template with let variable</button>

    <ng-template #ngForTpl><span>NgFor scope</span></ng-template>
    <div *ngFor="let item of items">{{ item }}</div>
    <button [ngbPopover]="ngForTpl">Between NgFor scope</button>

    <ng-template #forBlockTpl><span>For block scope</span></ng-template>
    @for (item of items; track item) {
      <span>{{ item }}</span>
    }
    <button [ngbPopover]="forBlockTpl">Between for block</button>

    <ng-template #ifAliasTpl><span>If alias scope</span></ng-template>
    @if (visible; as isVisible) {
      <span>{{ isVisible }}</span>
    }
    <button [ngbPopover]="ifAliasTpl">Between if alias scope</button>

    <ng-template #templateWithTrigger>
      <button ngbPopover="Trigger content">Trigger inside template</button>
    </ng-template>
    <button [ngbPopover]="templateWithTrigger">Template containing a trigger</button>

    @if (visible) {
      <button [ngbPopover]="rootTpl">Root template in if block</button>
    }
    <ng-template #rootTpl><strong>Root template visible inside a block</strong></ng-template>

    <ng-template #requiredSignalTpl><span>Queried by required viewChild</span></ng-template>
    <button [ngbPopover]="requiredSignalTpl">required viewChild by name</button>

    @if (visible; as label) {
      <button [ngbPopover]="ifAliasNameTpl">Trigger inside if alias with same name</button>
    }
    <ng-template #ifAliasNameTpl><span>{{ label }}</span></ng-template>

    <ng-template #backtickTpl><span>Queried with a backtick literal</span></ng-template>
    <button [ngbPopover]="backtickTpl">Backtick ViewChild by name</button>

    <ng-template #inheritedTpl><span>Queried in a base class</span></ng-template>
    <button [ngbPopover]="inheritedTpl">Inherited ViewChild by name</button>

    <ng-template #markup><span>Markup details</span></ng-template>
    <button [ngbPopover]="markup" class="markup-indicator" title="markup" i18n-title="@@markup.title">
      Template name in other text
    </button>

    <ng-template #classNameTpl><span class="p-4">Class name like a scope variable</span></ng-template>
    @if (visible; as p) {
      <button [ngbPopover]="classNameTpl">Class name is not a variable use</button>
    }
  `
})
export class InlineTemplatePopoverComponent extends InlineTemplatePopoverBase {
  visible = true;
  items = ['one', 'two'];
  label = 'component';

  @ViewChild('viewChildTpl') queriedTemplate!: TemplateRef<unknown>;
  @ViewChild(`backtickTpl`) backtickTemplate!: TemplateRef<unknown>;
  signalTemplate = viewChild<TemplateRef<unknown>>('signalTpl');
  requiredSignalTemplate = viewChild.required<TemplateRef<unknown>>('requiredSignalTpl');
}
