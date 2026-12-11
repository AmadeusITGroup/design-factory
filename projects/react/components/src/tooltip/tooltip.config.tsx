import { createContext, useContext, useMemo, type ReactNode } from 'react';

/** Tooltip options that the application sets with `DfTooltipConfigProvider`. Component properties override them. */
export interface DfTooltipConfig {
  /**
   * Animate the show and hide transitions of the tooltip.
   * @defaultValue `true`
   */
  animated?: boolean;
  /**
   * Accessible name of the `DfOverflowTooltip` icon.
   * @defaultValue `'Show full text'`
   */
  iconAriaLabel?: string;
}

export interface DfTooltipConfigProviderProps {
  /** Values for the tooltips inside this provider. A nested provider merges its values with the parent values. */
  config: DfTooltipConfig;
  children?: ReactNode;
}

const TooltipConfigContext = createContext<DfTooltipConfig>({});

/** Provides application-level tooltip options, for example a translated icon label. */
export function DfTooltipConfigProvider({ config, children }: DfTooltipConfigProviderProps): ReactNode {
  const parent = useContext(TooltipConfigContext);
  const merged = useMemo(
    () => ({
      animated: config.animated ?? parent.animated,
      iconAriaLabel: config.iconAriaLabel ?? parent.iconAriaLabel
    }),
    [config, parent]
  );
  return <TooltipConfigContext.Provider value={merged}>{children}</TooltipConfigContext.Provider>;
}

export function useDfTooltipConfig(overrides: DfTooltipConfig): Required<DfTooltipConfig> {
  const config = useContext(TooltipConfigContext);
  return {
    animated: overrides.animated ?? config.animated ?? true,
    iconAriaLabel: overrides.iconAriaLabel ?? config.iconAriaLabel ?? 'Show full text'
  };
}
