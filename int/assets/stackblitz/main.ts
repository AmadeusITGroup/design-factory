import { bootstrapApplication } from '@angular/platform-browser';
import { provideBrowserGlobalErrorListeners } from '@angular/core';
/* BOOTSTRAP-IMPORT */

bootstrapApplication(DemoComponent, {
  providers: [provideBrowserGlobalErrorListeners() /* ENV-PROVIDERS */]
}).catch((err) => console.error(err));
