import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component, Pipe, signal } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Pipe({ name: 'translate' })
export class TranslatePipe {
  transform(value: string): string {
    return value;
  }
}

@Component({
  selector: 'app-tooltip-popover',
  imports: [NgbPopoverModule, TranslatePipe, DfTooltip],
  template: `
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Help text">Help</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Alias help">Alias</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Keyboard help">Keyboard</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="'Translated help' | translate">Translated</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="message">Member</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="messageSignal()">Signal</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="getterMessage">Getter</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="count ? \`\${count}\` : null">Number member</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="countSignal() ? \`\${countSignal()}\` : null">Number signal</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="enabled ? \`\${enabled}\` : null">Boolean member</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="label ? \`\${label}\` : null">String or number member</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="42">Number literal</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="">Falsy number literal</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="">Falsy boolean literal</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="{{ 0 }}">Falsy interpolated number</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="{{ false }}">Falsy interpolated boolean</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="{{ count }}">Interpolated number member</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="(enabled ? count : 'none') ? \`\${(enabled ? count : 'none')}\` : null">Conditional number</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Container tooltip">Body container</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Auto-close tooltip">Outside auto-close</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button [dfTooltip]="message">Bound hover trigger</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <!-- TODO(df-migration popover.positioning): Legacy popperOptions was removed. Review custom positioning. -->
    <!-- TODO(df-migration popover.position-target): [human] Legacy positionTarget was removed. DfPopover requires an HTMLElement reference and DfTooltip does not support a separate target. -->
    <button dfTooltip="Custom positioning tooltip">Custom positioning tooltip</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <!-- TODO(df-migration popover.dynamic-placement): Dynamic placement was migrated. Verify that it returns a supported placement. -->
    <button dfTooltip="Dynamic tooltip placement" [dfTooltipPlacement]="placement">
      Dynamic tooltip placement
    </button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button
      dfTooltip="Positioned"
      dfTooltipPlacement="top"
      dfTooltipSize="lg"
      [dfTooltipDisabled]="disabled"
      dfTooltipAnimated="false"
    >Options</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <!-- TODO(df-migration popover.custom-class): [human] Unsupported popoverClass values were removed. Review the removed classes listed here. Removed: my-class. -->
    <button dfTooltip="Custom tooltip class" dfTooltipSize="sm">
      Custom tooltip class
    </button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Bare disable tooltip"> Bare disable tooltip</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Text disable tooltip" dfTooltipDisabled="true">Text disable tooltip</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Text false disable tooltip" dfTooltipDisabled="true">
      Text false disable tooltip
    </button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Bound false disable tooltip">
      Bound false disable tooltip
    </button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Bound true disable tooltip" dfTooltipDisabled="true">
      Bound true disable tooltip
    </button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Localized help" i18n-dfTooltip="@@localizedHelp">Localized</button>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <!-- TODO(df-migration popover.open-close-delay): [human] openDelay / closeDelay are not supported by DfPopover or DfTooltip and were removed. -->
    <button dfTooltip="Delayed help">Delayed</button>
  `
})
export class TooltipPopoverComponent {
  message = 'Member help';
  messageSignal = signal('Signal help');
  count: number = 3;
  countSignal = signal(3);
  enabled: boolean = true;
  label: string | number = 'x';
  disabled = false;
  positionOptions = {};
  target = document.body;
  placement = 'top';

  get getterMessage(): string {
    return 'Getter help';
  }
}
