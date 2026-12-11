import { createContext, useContext, useMemo, type ReactNode } from 'react';

/** Alert options that the application sets with `DfAlertConfigProvider`. Alert properties override them. */
export interface DfAlertConfig {
  /**
   * Animate the close transition and the details expansion.
   * @defaultValue `true`
   */
  animated?: boolean;
  /**
   * Accessible name of the close button.
   * @defaultValue `'Close'`
   */
  ariaCloseButtonLabel?: string;
  /**
   * Label of the button that shows the details.
   * @defaultValue `'See more'`
   */
  expandLabel?: string;
  /**
   * Label of the button that hides the details.
   * @defaultValue `'See less'`
   */
  collapseLabel?: string;
}

export interface DfAlertConfigProviderProps {
  /** Values for the alerts inside this provider. A nested provider merges its values with the parent values. */
  config: DfAlertConfig;
  children?: ReactNode;
}

const DEFAULT_CONFIG: Required<DfAlertConfig> = {
  animated: true,
  ariaCloseButtonLabel: 'Close',
  expandLabel: 'See more',
  collapseLabel: 'See less'
};

const DfAlertConfigContext = createContext<DfAlertConfig>({});

/** Provides application-level alert options, for example translated labels. */
export function DfAlertConfigProvider({ config, children }: DfAlertConfigProviderProps) {
  const parentConfig = useContext(DfAlertConfigContext);
  const mergedConfig = useMemo(
    () => ({
      animated: config.animated ?? parentConfig.animated,
      ariaCloseButtonLabel: config.ariaCloseButtonLabel ?? parentConfig.ariaCloseButtonLabel,
      expandLabel: config.expandLabel ?? parentConfig.expandLabel,
      collapseLabel: config.collapseLabel ?? parentConfig.collapseLabel
    }),
    [parentConfig, config]
  );
  return <DfAlertConfigContext.Provider value={mergedConfig}>{children}</DfAlertConfigContext.Provider>;
}

export function useDfAlertConfig(overrides: DfAlertConfig): Required<DfAlertConfig> {
  const providerConfig = useContext(DfAlertConfigContext);
  return {
    animated: overrides.animated ?? providerConfig.animated ?? DEFAULT_CONFIG.animated,
    ariaCloseButtonLabel:
      overrides.ariaCloseButtonLabel ?? providerConfig.ariaCloseButtonLabel ?? DEFAULT_CONFIG.ariaCloseButtonLabel,
    expandLabel: overrides.expandLabel ?? providerConfig.expandLabel ?? DEFAULT_CONFIG.expandLabel,
    collapseLabel: overrides.collapseLabel ?? providerConfig.collapseLabel ?? DEFAULT_CONFIG.collapseLabel
  };
}
