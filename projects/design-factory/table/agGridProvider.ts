import { provideAppInitializer } from '@angular/core';
import { AllCommunityModule, ModuleRegistry, provideGlobalGridOptions } from 'ag-grid-community';

/**
 * Provides AG Grid configuration with all community modules and legacy theme support
 * @returns Environment providers for AG Grid setup
 */
export const provideAgGrid = () =>
  provideAppInitializer(() => {
    // Register all community features
    ModuleRegistry.registerModules([AllCommunityModule]);

    // Mark all grids as using legacy themes
    provideGlobalGridOptions({ theme: 'legacy' });
  });
