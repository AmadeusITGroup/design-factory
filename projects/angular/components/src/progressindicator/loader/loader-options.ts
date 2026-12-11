import { ɵamadeusLogo } from '@design-factory/angular/icon';
import { injectWidgetConfig, toAngularSignal } from '@design-factory/angular/internals';
import { DF_LOADER_DEFAULT_ARIA_LABEL, type DfLoaderConfig, LOADER_CONFIG_KEY } from './loader.config';

export const injectLoaderOptions = () => {
  const config = toAngularSignal(injectWidgetConfig<DfLoaderConfig>(LOADER_CONFIG_KEY));
  return (options?: DfLoaderConfig): Required<DfLoaderConfig> => {
    const defaults = config();
    return {
      ariaLabel: options?.ariaLabel ?? defaults?.ariaLabel ?? DF_LOADER_DEFAULT_ARIA_LABEL,
      icon: options?.icon ?? defaults?.icon ?? ɵamadeusLogo
    };
  };
};
