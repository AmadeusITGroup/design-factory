import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { Component, Pipe, TemplateRef } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Pipe({ name: 'translate' })
export class TranslatePipe {
  transform(value: string): string {
    return value;
  }
}

@Component({
  selector: 'app-template-popover',
  imports: [CommonModule, NgbPopoverModule, TranslatePipe, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader, DfTooltip, NgTemplateOutlet],
  template: `
    <ng-template #rulesTpl>
      <ul>
        <li>Use a unique password</li>
        <li>Include a number</li>
      </ul>
    </ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover">Template content</button>
    <df-popover #popover>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="rulesTpl" /></df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover1">
      Static translated title
    </button>
    <df-popover #popover1>
      <ng-template>
        <df-popover-header i18n="@@passwordRules">Password rules</df-popover-header>
        <df-popover-body>Rules</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover2">Interpolated translated title</button>
    <df-popover #popover2>
      <ng-template>
        <df-popover-header>{{ 'POPOVER.RULES' | translate }}</df-popover-header>
        <df-popover-body>Rules</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover3">Bound string title</button>
    <df-popover #popover3>
      <ng-template>
        @if (titleText) {
          <df-popover-header>{{ titleText }}</df-popover-header>
        }
        <df-popover-body>Rules</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover4">Template title</button>
    <df-popover #popover4>
      <ng-template>
        <df-popover-header><strong>Password rules</strong></df-popover-header>
        <df-popover-body><ng-container [ngTemplateOutlet]="rulesTpl" /></df-popover-body>
      </ng-template>
    </df-popover>
    <ng-template #passwordRules>
      <ul>
        <li>Use at least twelve characters</li>
        <li>Include a number and a symbol</li>
      </ul>
    </ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.hover-trigger): [human] This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually. -->
    <button [dfPopover]="popover5">Conditional template</button>
    <df-popover #popover5>
      <ng-template>
        <df-popover-header>Rules</df-popover-header>
        <df-popover-body>
          <ng-container [ngTemplateOutlet]="(includeRules ? passwordRules : false) || null" />
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover6">
      Conditional click template
    </button>
    <df-popover #popover6>
      <ng-template>
        <df-popover-header>Rules</df-popover-header>
        <df-popover-body>
          <ng-container [ngTemplateOutlet]="(includeRules ? passwordRules : false) || null" />
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    @let popoverContent = includeText ? 'Plain text' : rulesTpl;
    <button [dfPopover]="popover7" [dfPopoverDisabled]="!(popoverContent)">Conditional text or template</button>
    <df-popover #popover7>
      <ng-template>
        <df-popover-body>
          @if (typeof popoverContent === 'object') {
            <ng-container [ngTemplateOutlet]="popoverContent" />
          } @else {
            {{ popoverContent }}
          }
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover8">Interpolated content with static text</button>
    <df-popover #popover8>
      <ng-template>
        <df-popover-body>Hello {{ titleText }}</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="{{ titleText }}">Single interpolation hover content</button>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover9" [dfPopoverDisabled]="!(maybeText)">Single interpolation click content</button>
    <df-popover #popover9>
      <ng-template>
        <df-popover-body>{{ maybeText }}</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover10">Interpolated zero click content</button>
    <df-popover #popover10>
      <ng-template>
        <df-popover-body>{{ 0 }}</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Empty title tooltip">Empty static title</button>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover11">Whitespace static title</button>
    <df-popover #popover11>
      <ng-template>
        <df-popover-body>Whitespace title</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover12">Bound empty title</button>
    <df-popover #popover12>
      <ng-template>
        <df-popover-body>Bound empty title</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Bound empty title tooltip">
      Bound empty title tooltip
    </button>
    @if (show) {
      <ng-template #message>Other help</ng-template>
    }
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover13" [dfPopoverDisabled]="!(message)">Component property outside sibling block</button>
    <df-popover #popover13>
      <ng-template>
        <df-popover-body>{{ message }}</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover14">Escaped static content</button>
    <df-popover #popover14>
      <ng-template>
        <df-popover-body>use &#123;braces&#125; &#64;home</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover15">Preserved static entities</button>
    <df-popover #popover15>
      <ng-template>
        <df-popover-body>a &lt;b&gt; c</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover16">Escaped static title</button>
    <df-popover #popover16>
      <ng-template>
        <df-popover-header>Title &#123;x&#125;</df-popover-header>
        <df-popover-body>Title body</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover17">Escaped raw less-than</button>
    <df-popover #popover17>
      <ng-template>
        <df-popover-body>a &lt; b</df-popover-body>
      </ng-template>
    </df-popover>
    @if (show) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover18">First scoped reference</button>
      <df-popover #popover18>
        <ng-template>
          <df-popover-body><strong>First branch content</strong></df-popover-body>
        </ng-template>
      </df-popover>
    }
    @if (!show) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover19">Second scoped reference</button>
      <df-popover #popover19>
        <ng-template>
          <df-popover-body><strong>Second branch content</strong></df-popover-body>
        </ng-template>
      </df-popover>
    }
    <div *ngIf="cond">
<!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
<button [dfPopover]="popover20">NgIf trigger</button>
<df-popover #popover20>
  <ng-template>
    <df-popover-body><strong>Condition-safe content</strong></df-popover-body>
  </ng-template>
</df-popover></div>
    @for (item of items; track item) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover21">Loop without local use</button>
      <df-popover #popover21>
        <ng-template>
          <df-popover-body><strong>Static loop content</strong></df-popover-body>
        </ng-template>
      </df-popover>
    }
    <ng-template #loopItemContent><strong>{{ item }}</strong></ng-template>
    @for (item of items; track item) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
      <button [dfPopover]="popover22">Loop item use</button>
      <df-popover #popover22>
        <ng-template>
          <df-popover-body><ng-container [ngTemplateOutlet]="loopItemContent" /></df-popover-body>
        </ng-template>
      </df-popover>
    }
    <ng-template #loopIndexContent><strong>{{ $index }}</strong></ng-template>
    @for (item of items; track item) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
      <button [dfPopover]="popover23">Loop index use</button>
      <df-popover #popover23>
        <ng-template>
          <df-popover-body><ng-container [ngTemplateOutlet]="loopIndexContent" /></df-popover-body>
        </ng-template>
      </df-popover>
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
  imports: [CommonModule, NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody, NgTemplateOutlet],
  template: `
    @for (popover of items; track $index) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
      @let popoverContent1 = popover.text;
      <button [dfPopover]="popover1" [dfPopoverDisabled]="!(popoverContent1)">At-for name collision</button>
      <df-popover #popover1>
        <ng-template>
          <df-popover-body>
            @if (typeof popoverContent1 === 'object') {
              <ng-container [ngTemplateOutlet]="popoverContent1" />
            } @else {
              {{ popoverContent1 }}
            }
          </df-popover-body>
        </ng-template>
      </df-popover>
    }
    <div *ngFor="let popover of items">
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
      @let popoverContent2 = popover.text;
      <button [dfPopover]="popover2" [dfPopoverDisabled]="!(popoverContent2)">NgFor name collision</button>
      <df-popover #popover2>
        <ng-template>
          <df-popover-body>
            @if (typeof popoverContent2 === 'object') {
              <ng-container [ngTemplateOutlet]="popoverContent2" />
            } @else {
              {{ popoverContent2 }}
            }
          </df-popover-body>
        </ng-template>
      </df-popover>
    </div>
    <span>{{ popover.title }}</span>
<!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
<button [dfPopover]="popover3">Component member collision</button>
<df-popover #popover3>
  <ng-template>
    <df-popover-body>Hi</df-popover-body>
  </ng-template>
</df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    @let popoverContent3 = mixedContent;
    <button [dfPopover]="popover4" [dfPopoverDisabled]="!(popoverContent3)">Generated local name collision</button>
    <df-popover #popover4>
      <ng-template>
        <df-popover-body>
          @if (typeof popoverContent3 === 'object') {
            <ng-container [ngTemplateOutlet]="popoverContent3" />
          } @else {
            {{ popoverContent3 }}
          }
        </df-popover-body>
      </ng-template>
    </df-popover>
  `
})
export class PopoverNameCollisionComponent {
  items: Array<{ text: string }> = [];
  popover = { title: 'Component title' };
  popoverContent = 'Component content';
  mixedContent!: string | TemplateRef<unknown>;
}
