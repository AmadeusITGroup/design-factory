import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { RootComponent } from './app/root.component';

// Restore the URL passed by the Pages 404 before Angular's initial navigation.
const current = new URL(location.href);
const base = new URL(document.baseURI);
const deepLink = current.searchParams.get('__df_preview_path');
if (current.pathname === base.pathname && deepLink) {
  const target = URL.parse(deepLink, base);
  if (target?.origin === current.origin && target.pathname.startsWith(base.pathname)) {
    history.replaceState(history.state, '', target.href);
  }
}

bootstrapApplication(RootComponent, appConfig(true, { hydrate: false })).catch((err) => console.log(err));
