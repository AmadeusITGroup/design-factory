import { Component, Service } from '@angular/core';

/**
 * Component doc
 */
@Component({})
export class NoParameterComponent {}

/**
 * Component doc
 */
@Component({})
export class ParameterComponent<C> {}

/**
 * Interface doc
 */
export interface NoParameterInterface {}

/**
 * Interface doc
 */
export interface ParameterInterface<I = NoParameterInterface> {}

/**
 * Service doc
 */
@Service()
export class NoParameterService {}

/**
 * Service doc
 */
@Service()
export class ParameterService<S = number> {}
