import { DF_SELECT_CLASS } from '../select.model';
import { Directive, ElementRef, Renderer2, AfterViewInit, input, inject } from '@angular/core';

// Put to avoid opening of the select after removal. See why in file:
// https://github.com/ng-select/ng-select/blob/57c6671a972d23beddcca2b6acc9418544c17a2e/src/ng-select/ng-select.component.ts#L307
const NG_SELECT_CLASS_IDENTIFIER = 'ng-value-icon';

@Directive({
  selector: '[dfManageBadgeEventsSelect]',
  host: {
    tabindex: '-1',
    '(keydown.Backspace)': 'handleKeyDownBackspace($event)',
    '(click)': 'handleClick($event)',
    '(keydown.Enter)': 'handleKeyDownEnter($event)',
    '(keydown.Delete)': 'handleKeyDownDelete($event)'
  }
})
export class DfManageBadgeEventsDirective implements AfterViewInit {
  readonly dfManageBadgeEventsSelect = input.required<[(arg: any) => void, any]>();

  private readonly renderer = inject(Renderer2);
  private readonly element = inject(ElementRef);

  constructor() {
    this.renderer.addClass(this.element.nativeElement, DF_SELECT_CLASS);
    this.renderer.addClass(this.element.nativeElement, NG_SELECT_CLASS_IDENTIFIER);
  }

  ngAfterViewInit() {
    const childs = this.element.nativeElement.children;
    const map = Array.from(childs);
    map.forEach((element) => {
      this.renderer.addClass(element, NG_SELECT_CLASS_IDENTIFIER);
    });
  }

  handleKeyDownBackspace(event: any) {
    this.dfManageBadgeEventsSelect()[0](this.dfManageBadgeEventsSelect()[1]);
    event.stopPropagation();
  }

  handleClick(event: any) {
    this.dfManageBadgeEventsSelect()[0](this.dfManageBadgeEventsSelect()[1]);
    event.stopPropagation();
  }

  handleKeyDownEnter(event: any) {
    this.dfManageBadgeEventsSelect()[0](this.dfManageBadgeEventsSelect()[1]);
    event.stopPropagation();
  }

  handleKeyDownDelete(event: any) {
    this.dfManageBadgeEventsSelect()[0](this.dfManageBadgeEventsSelect()[1]);
    event.stopPropagation();
  }
}
