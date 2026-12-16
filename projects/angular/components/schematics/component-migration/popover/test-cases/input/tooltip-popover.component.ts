import { Component, Pipe, signal } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Pipe({ name: 'translate' })
export class TranslatePipe {
  transform(value: string): string {
    return value;
  }
}

@Component({
  selector: 'app-tooltip-popover',
  imports: [NgbPopoverModule, TranslatePipe],
  template: `
    <button ngbPopover="Help text" triggers="mouseenter:mouseleave">Help</button>
    <button ngbPopover="Alias help" triggers="hover">Alias</button>
    <button ngbPopover="Keyboard help" triggers="mouseenter:mouseleave hover focus focusin:focusout">Keyboard</button>
    <button [ngbPopover]="'Translated help' | translate" triggers="hover focus">Translated</button>
    <button [ngbPopover]="message" triggers="hover">Member</button>
    <button [ngbPopover]="messageSignal()" triggers="hover">Signal</button>
    <button [ngbPopover]="getterMessage" triggers="hover">Getter</button>
    <button [ngbPopover]="count" triggers="hover">Number member</button>
    <button [ngbPopover]="countSignal()" triggers="hover">Number signal</button>
    <button [ngbPopover]="enabled" triggers="hover">Boolean member</button>
    <button [ngbPopover]="label" triggers="hover">String or number member</button>
    <button [ngbPopover]="42" triggers="hover">Number literal</button>
    <button [ngbPopover]="0" triggers="hover">Falsy number literal</button>
    <button [ngbPopover]="false" triggers="hover">Falsy boolean literal</button>
    <button ngbPopover="{{ 0 }}" triggers="hover">Falsy interpolated number</button>
    <button ngbPopover="{{ false }}" triggers="hover">Falsy interpolated boolean</button>
    <button ngbPopover="{{ count }}" triggers="hover">Interpolated number member</button>
    <button [ngbPopover]="enabled ? count : 'none'" triggers="hover">Conditional number</button>
    <button ngbPopover="Container tooltip" triggers="hover" container="body">Body container</button>
    <button ngbPopover="Auto-close tooltip" triggers="hover" autoClose="outside">Outside auto-close</button>
    <button [ngbPopover]="message" [triggers]="'mouseenter:mouseleave'">Bound hover trigger</button>
    <button ngbPopover="Custom positioning tooltip" triggers="hover" [popperOptions]="positionOptions"
      [positionTarget]="target">Custom positioning tooltip</button>
    <button ngbPopover="Dynamic tooltip placement" triggers="hover" [placement]="placement">
      Dynamic tooltip placement
    </button>
    <button ngbPopover="Positioned" triggers="hover" placement="top" popoverClass="popover-lg"
      [disablePopover]="disabled" animation="false">Options</button>
    <button ngbPopover="Custom tooltip class" triggers="hover" popoverClass="popover-sm my-class">
      Custom tooltip class
    </button>
    <button ngbPopover="Bare disable tooltip" triggers="hover" disablePopover> Bare disable tooltip</button>
    <button ngbPopover="Text disable tooltip" triggers="hover" disablePopover="true">Text disable tooltip</button>
    <button ngbPopover="Text false disable tooltip" triggers="hover" disablePopover="false">
      Text false disable tooltip
    </button>
    <button ngbPopover="Bound false disable tooltip" triggers="hover" [disablePopover]="false">
      Bound false disable tooltip
    </button>
    <button ngbPopover="Bound true disable tooltip" triggers="hover" [disablePopover]="true">
      Bound true disable tooltip
    </button>
    <button ngbPopover="Localized help" triggers="hover" i18n-ngbPopover="@@localizedHelp">Localized</button>
    <button ngbPopover="Delayed help" triggers="hover" openDelay="100" [closeDelay]="disabled ? 0 : 50">Delayed</button>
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
