import { Component, Directive, Service, input, output } from '@angular/core';

/**
 * Description
 *
 * @deprecated 2.0.0 description
 */
@Directive({
  selector: '[ngbDirective]'
})
export class NgbDirective {
  /**
   * Description
   *
   * @deprecated input was deprecated in 2.0.0, use blah instead
   */
  input = input();

  /**
   * Description
   *
   * @deprecated output was deprecated in 2.0.0, use blah instead
   */
  output = output();

  /**
   * Description
   *
   * @deprecated 2.0.0 description
   */
  property: any;

  /**
   * Description
   *
   * @deprecated 2.0.0 description
   */
  method() {}
}

/**
 * Description
 *
 * @deprecated 2.0.0 description
 */
@Component({
  selector: 'ngb-component'
})
export class NgbComponent {}

/**
 * Description
 *
 * @deprecated 2.0.0 description
 */
@Service()
export class NgbService {}

/**
 * Description
 *
 * @deprecated 2.0.0 description
 */
export class NgbClass {}

/**
 * Description
 *
 * @deprecated 2.0.0 description
 */
export interface NgbInterface {}
