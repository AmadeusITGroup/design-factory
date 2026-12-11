import { Injectable, Service } from '@angular/core';

/**
 * Documented with the legacy `@Injectable()` decorator.
 */
@Injectable({ providedIn: 'root' })
export class LegacyService {
  /**
   * A method on the legacy service.
   */
  doLegacy(): void {}
}

/**
 * Documented with the modern `@Service()` decorator.
 */
@Service()
export class ModernService {
  /**
   * A method on the modern service.
   */
  doModern(): void {}
}
