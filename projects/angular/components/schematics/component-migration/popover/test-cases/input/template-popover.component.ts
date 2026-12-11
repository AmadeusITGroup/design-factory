import { CommonModule } from '@angular/common';
import { Component, Pipe, TemplateRef } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Pipe({ name: 'translate' })
export class TranslatePipe {
  transform(value: string): string {
    return value;
  }
}

@Component({
  selector: 'app-template-popover',
  imports: [CommonModule, NgbPopoverModule, TranslatePipe],
  template: `
    <ng-template #rulesTpl>
      <ul>
        <li>Use a unique password</li>
        <li>Include a number</li>
      </ul>
    </ng-template>
    <ng-template #titleTpl><strong>Password rules</strong></ng-template>
    <button [ngbPopover]="rulesTpl">Template content</button>
    <button ngbPopover="Rules" popoverTitle="Password rules" i18n-popoverTitle="@@passwordRules">
      Static translated title
    </button>
    <button ngbPopover="Rules" popoverTitle="{{ 'POPOVER.RULES' | translate }}">Interpolated translated title</button>
    <button ngbPopover="Rules" [popoverTitle]="titleText">Bound string title</button>
    <button [ngbPopover]="rulesTpl" [popoverTitle]="titleTpl">Template title</button>
    <ng-template #passwordRules>
      <ul>
        <li>Use at least twelve characters</li>
        <li>Include a number and a symbol</li>
      </ul>
    </ng-template>
    <button [ngbPopover]="includeRules ? passwordRules : false" triggers="mouseenter:mouseleave"
      popoverTitle="Rules">Conditional template</button>
    <button [ngbPopover]="includeRules ? passwordRules : false" popoverTitle="Rules">
      Conditional click template
    </button>
    <button [ngbPopover]="includeText ? 'Plain text' : rulesTpl">Conditional text or template</button>
    <button ngbPopover="Hello {{ titleText }}">Interpolated content with static text</button>
    <button ngbPopover="{{ titleText }}" triggers="hover">Single interpolation hover content</button>
    <button ngbPopover="{{ maybeText }}">Single interpolation click content</button>
    <button ngbPopover="{{ 0 }}">Interpolated zero click content</button>
    <button ngbPopover="Empty title tooltip" triggers="hover" popoverTitle="">Empty static title</button>
    <button ngbPopover="Whitespace title" popoverTitle="   ">Whitespace static title</button>
    <button ngbPopover="Bound empty title" [popoverTitle]="''">Bound empty title</button>
    <button ngbPopover="Bound empty title tooltip" triggers="hover" [popoverTitle]="''">
      Bound empty title tooltip
    </button>
    @if (show) {
      <ng-template #message>Other help</ng-template>
    }
    <button [ngbPopover]="message">Component property outside sibling block</button>
    <button ngbPopover="use {braces} @home">Escaped static content</button>
    <button ngbPopover="a &lt;b&gt; c">Preserved static entities</button>
    <button ngbPopover="Title body" popoverTitle="Title {x}">Escaped static title</button>
    <button ngbPopover="a < b">Escaped raw less-than</button>
    @if (show) {
      <ng-template #popContent><strong>First branch content</strong></ng-template>
      <button [ngbPopover]="popContent">First scoped reference</button>
    }
    @if (!show) {
      <ng-template #popContent><strong>Second branch content</strong></ng-template>
      <button [ngbPopover]="popContent">Second scoped reference</button>
    }
    <ng-template #ifContent><strong>Condition-safe content</strong></ng-template>
    <div *ngIf="cond"><button [ngbPopover]="ifContent">NgIf trigger</button></div>
    <ng-template #unusedLoopContent><strong>Static loop content</strong></ng-template>
    @for (item of items; track item) {
      <button [ngbPopover]="unusedLoopContent">Loop without local use</button>
    }
    <ng-template #loopItemContent><strong>{{ item }}</strong></ng-template>
    @for (item of items; track item) {
      <button [ngbPopover]="loopItemContent">Loop item use</button>
    }
    <ng-template #loopIndexContent><strong>{{ $index }}</strong></ng-template>
    @for (item of items; track item) {
      <button [ngbPopover]="loopIndexContent">Loop index use</button>
    }
  `
})
export class TemplatePopoverComponent {
  titleText = 'Password rules';
  message = 'Actual help';
  cond = true;
  items = ['one', 'two'];
  item = 'Component item';
  $index = 0;
  maybeText?: string;
  show = true;
  includeRules = true;
  includeText = true;
  rulesTpl!: TemplateRef<unknown>;
  titleTpl!: TemplateRef<unknown>;
  passwordRules!: TemplateRef<unknown>;
}

@Component({
  selector: 'app-popover-name-collisions',
  imports: [CommonModule, NgbPopoverModule],
  template: `
    @for (popover of items; track $index) {
      <button [ngbPopover]="popover.text">At-for name collision</button>
    }
    <div *ngFor="let popover of items">
      <button [ngbPopover]="popover.text">NgFor name collision</button>
    </div>
    <span>{{ popover.title }}</span><button ngbPopover="Hi">Component member collision</button>
    <button [ngbPopover]="mixedContent">Generated local name collision</button>
  `
})
export class PopoverNameCollisionComponent {
  items: Array<{ text: string }> = [];
  popover = { title: 'Component title' };
  popoverContent = 'Component content';
  mixedContent!: string | TemplateRef<unknown>;
}
