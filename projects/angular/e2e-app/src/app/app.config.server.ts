import { mergeApplicationConfig, ApplicationConfig, ErrorHandler, inject, RESPONSE_INIT } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

class E2eServerErrorHandler extends ErrorHandler {
  private readonly response = inject(RESPONSE_INIT);

  override handleError(error: unknown): void {
    if (!this.response) {
      throw error;
    }

    super.handleError(error);
    // Angular can still return HTTP 200 after logging a render error.
    this.response.status = 500;
  }
}

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    { provide: ErrorHandler, useClass: E2eServerErrorHandler }
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
