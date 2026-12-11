import { Directive, input, OnInit } from '@angular/core';

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]',
  exportAs: 'foo'
})
export class Foo implements OnInit {
  notMethod = input();

  constructor() {}

  /**
   * Use this one to produce foo!
   */
  fooMethod(arg1: string, arg2: any, arg3 = 1) {}

  /**
   * Async method with no explicit return type — should infer `Promise<void>`.
   */
  async openAsync() {}

  /**
   * Method with no explicit return type returning a value — should infer `number`.
   */
  computeValue() {
    return 42;
  }

  ngOnInit() {}

  private _dontSerialize() {}

  noCommentDontExtract() {}
}
