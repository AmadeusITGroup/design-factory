import { Directive, output } from '@angular/core';

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * Desc
   */
  myEvent = output();

  _myMappedEvent = output({ alias: 'myMappedEvent' });
}
