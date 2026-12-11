import { Component, Directive, Service, input, output } from '@angular/core';

/**
 * Description
 *
 * @since 2.0.0
 */
@Directive({
  selector: '[ngbDirective]'
})
export class NgbDirective {
  /**
   * Description
   *
   * @since 2.0.0
   */
  input = input();

  /**
   * Description
   *
   * @since 2.0.0
   */
  output = output();

  /**
   * Description
   *
   * @since 2.0.0
   */
  property: any;

  /**
   * Description
   *
   * @since 2.0.0
   */
  method() {}
}

/**
 * Description
 *
 * @since 2.0.0
 */
@Component({
  selector: 'ngb-component'
})
export class NgbComponent {}

/**
 * Description
 *
 * @since 2.0.0
 */
@Service()
export class NgbService {}

/**
 * Description
 *
 * @since 2.0.0
 */
export class NgbClass {}

/**
 * Description
 *
 * @since 2.0.0
 */
export interface NgbInterface {}
