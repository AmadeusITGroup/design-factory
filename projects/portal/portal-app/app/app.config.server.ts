import { provideServerRendering } from '@angular/ssr';
import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { appConfig } from './app.config';
import { HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { of } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

// Interceptor to keep pre-rendering from hanging on stalled/blocked HTTP calls.
// Allows up to 1 second for a real response before falling back to 204 (No Content).
const createFallbackResponse$ = () => of(new HttpResponse({ status: 204, body: [] }));

const serverInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    timeout({ each: 1000, with: () => createFallbackResponse$() }),
    catchError(() => createFallbackResponse$())
  );

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(), provideHttpClient(withInterceptors([serverInterceptor]))]
};

export const config = mergeApplicationConfig(appConfig(), serverConfig);
