import { ErrorHandler, mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { config } from './app/app.config.server';
import { RootComponent } from './app/root.component';

class E2eServerErrorHandler extends ErrorHandler {
  override handleError(error: unknown): void {
    super.handleError(error);
    // Wireit fails the suite if its SSR service exits. Flush the error before stopping it.
    process.stderr.write('', () => process.exit(1));
  }
}

const e2eConfig = mergeApplicationConfig(config, {
  providers: [{ provide: ErrorHandler, useClass: E2eServerErrorHandler }]
});

export default (context: BootstrapContext) => bootstrapApplication(RootComponent, e2eConfig, context);
