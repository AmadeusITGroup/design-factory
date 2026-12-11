import { DfPopover, DfPopoverAnchor, DfPopoverBody } from '@design-factory/angular/popover';
import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { Component, Directive, TemplateRef, ViewChild, viewChild } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Directive()
abstract class InlineTemplatePopoverBase {
  @ViewChild('inheritedTpl') inheritedTemplate!: TemplateRef<unknown>;
}

@Component({
  selector: 'app-inline-template-popover',
  imports: [CommonModule, NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody, NgTemplateOutlet],
  template: `
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover">Safe inline template</button>
    <df-popover #popover>
      <ng-template>
        <df-popover-body><strong>Safe details</strong></df-popover-body>
      </ng-template>
    </df-popover>

    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover1">Trigger before later template</button>
    <df-popover #popover1>
      <ng-template>
        <df-popover-body>
          <div>
            <section>
              <strong>Nested later template</strong>
            </section>
          </div>
        </df-popover-body>
      </ng-template>
    </df-popover>

    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover2">Safe across sibling for block</button>
    <df-popover #popover2>
      <ng-template>
        <df-popover-body><strong>Safe after sibling for block</strong></df-popover-body>
      </ng-template>
    </df-popover>
    @for (item of items; track item) {
      <span>{{ item }}</span>
    }

    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover3">Safe across sibling ngFor</button>
    <df-popover #popover3>
      <ng-template>
        <df-popover-body><strong>Safe after sibling ngFor</strong></df-popover-body>
      </ng-template>
    </df-popover>
    <div *ngFor="let item of items">{{ item }}</div>

    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover4">Inline first line</button>
    <df-popover #popover4>
      <ng-template>
        <df-popover-body>
          <div>
            <span>Nested inline content</span>
          </div>
        </df-popover-body>
      </ng-template>
    </df-popover>

    @for (item of items; track item) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover5">Later template outside for scope</button>
      <df-popover #popover5>
        <ng-template>
          <df-popover-body><span>Outside for scope</span></df-popover-body>
        </ng-template>
      </df-popover>
    }

    @if (visible; as isVisible) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover6">Later template outside if alias scope</button>
      <df-popover #popover6>
        <ng-template>
          <df-popover-body><span>Outside if alias scope</span></df-popover-body>
        </ng-template>
      </df-popover>
    }

    <div *ngFor="let item of items">
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover7">Later template outside ngFor scope</button>
      <df-popover #popover7>
        <ng-template>
          <df-popover-body><span>Outside ngFor scope</span></df-popover-body>
        </ng-template>
      </df-popover>
    </div>

    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover8">Later template first use</button>
    <df-popover #popover8>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="laterTwiceTpl" /></df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover9">Later template second use</button>
    <df-popover #popover9>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="laterTwiceTpl" /></df-popover-body>
      </ng-template>
    </df-popover>
    <ng-template #laterTwiceTpl><em>Used twice later</em></ng-template>

    <div *ngIf="visible">Between the declaration and trigger</div>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover10">Safe across structural scope without alias</button>
    <df-popover #popover10>
      <ng-template>
        <df-popover-body><em>Safe across an if</em></df-popover-body>
      </ng-template>
    </df-popover>

    <ng-template #twiceUsed><span>Used twice</span></ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover11">First use</button>
    <df-popover #popover11>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="twiceUsed" /></df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover12">Second use</button>
    <df-popover #popover12>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="twiceUsed" /></df-popover-body>
      </ng-template>
    </df-popover>

    <ng-template #viewChildTpl><span>Queried by ViewChild</span></ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover13">ViewChild by name</button>
    <df-popover #popover13>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="viewChildTpl" /></df-popover-body>
      </ng-template>
    </df-popover>
    <ng-template #signalTpl><span>Queried by viewChild</span></ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover14">viewChild by name</button>
    <df-popover #popover14>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="signalTpl" /></df-popover-body>
      </ng-template>
    </df-popover>

    <ng-template #letTpl let-value><span>{{ value }}</span></ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover15">Template with let variable</button>
    <df-popover #popover15>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="letTpl" /></df-popover-body>
      </ng-template>
    </df-popover>

    <div *ngFor="let item of items">{{ item }}</div>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover16">Between NgFor scope</button>
    <df-popover #popover16>
      <ng-template>
        <df-popover-body><span>NgFor scope</span></df-popover-body>
      </ng-template>
    </df-popover>

    @for (item of items; track item) {
      <span>{{ item }}</span>
    }
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover17">Between for block</button>
    <df-popover #popover17>
      <ng-template>
        <df-popover-body><span>For block scope</span></df-popover-body>
      </ng-template>
    </df-popover>

    @if (visible; as isVisible) {
      <span>{{ isVisible }}</span>
    }
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover18">Between if alias scope</button>
    <df-popover #popover18>
      <ng-template>
        <df-popover-body><span>If alias scope</span></df-popover-body>
      </ng-template>
    </df-popover>

    <ng-template #templateWithTrigger>
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover19">Trigger inside template</button>
      <df-popover #popover19>
        <ng-template>
          <df-popover-body>Trigger content</df-popover-body>
        </ng-template>
      </df-popover>
    </ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover20">Template containing a trigger</button>
    <df-popover #popover20>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="templateWithTrigger" /></df-popover-body>
      </ng-template>
    </df-popover>

    @if (visible) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover21">Root template in if block</button>
      <df-popover #popover21>
        <ng-template>
          <df-popover-body><strong>Root template visible inside a block</strong></df-popover-body>
        </ng-template>
      </df-popover>
    }

    <ng-template #requiredSignalTpl><span>Queried by required viewChild</span></ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover22">required viewChild by name</button>
    <df-popover #popover22>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="requiredSignalTpl" /></df-popover-body>
      </ng-template>
    </df-popover>

    @if (visible; as label) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
      <button [dfPopover]="popover23">Trigger inside if alias with same name</button>
      <df-popover #popover23>
        <ng-template>
          <df-popover-body><ng-container [ngTemplateOutlet]="ifAliasNameTpl" /></df-popover-body>
        </ng-template>
      </df-popover>
    }
    <ng-template #ifAliasNameTpl><span>{{ label }}</span></ng-template>

    <ng-template #backtickTpl><span>Queried with a backtick literal</span></ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover24">Backtick ViewChild by name</button>
    <df-popover #popover24>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="backtickTpl" /></df-popover-body>
      </ng-template>
    </df-popover>

    <ng-template #inheritedTpl><span>Queried in a base class</span></ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.template-outlet): The template was preserved with ngTemplateOutlet because moving it could change its scope. -->
    <button [dfPopover]="popover25">Inherited ViewChild by name</button>
    <df-popover #popover25>
      <ng-template>
        <df-popover-body><ng-container [ngTemplateOutlet]="inheritedTpl" /></df-popover-body>
      </ng-template>
    </df-popover>

    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover26" class="markup-indicator" title="markup" i18n-title="@@markup.title">
      Template name in other text
    </button>
    <df-popover #popover26>
      <ng-template>
        <df-popover-body><span>Markup details</span></df-popover-body>
      </ng-template>
    </df-popover>

    @if (visible; as p) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover27">Class name is not a variable use</button>
      <df-popover #popover27>
        <ng-template>
          <df-popover-body><span class="p-4">Class name like a scope variable</span></df-popover-body>
        </ng-template>
      </df-popover>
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
