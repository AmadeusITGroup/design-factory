import { createContext, useContext, useMemo, type ReactNode } from 'react';

/** Accordion options that the application sets with `DfAccordionConfigProvider`. Accordion properties override them. */
export interface DfAccordionConfig {
  /**
   * Animate the expand and collapse transitions.
   * @defaultValue `true`
   */
  animated?: boolean;
  /**
   * Accessible name of the toggle button of `DfAccordionItemInteractive`.
   * @defaultValue `'Toggle item'`
   */
  ariaToggleButtonLabel?: string;
}

export interface DfAccordionConfigProviderProps {
  /** Values for the accordions inside this provider. A nested provider merges its values with the parent values. */
  config: DfAccordionConfig;
  children?: ReactNode;
}

/** Provides application-level accordion options, for example translated labels. */
export function DfAccordionConfigProvider({ config, children }: DfAccordionConfigProviderProps) {
  const parent = useContext(AccordionConfigContext);
  const merged = useMemo(
    () => ({
      animated: config.animated ?? parent.animated,
      ariaToggleButtonLabel: config.ariaToggleButtonLabel ?? parent.ariaToggleButtonLabel
    }),
    [config, parent]
  );
  return <AccordionConfigContext.Provider value={merged}>{children}</AccordionConfigContext.Provider>;
}

const AccordionConfigContext = createContext<DfAccordionConfig>({});

export function useDfAccordionConfig(overrides: DfAccordionConfig): Required<DfAccordionConfig> {
  const config = useContext(AccordionConfigContext);
  return {
    animated: overrides.animated ?? config.animated ?? true,
    ariaToggleButtonLabel: overrides.ariaToggleButtonLabel ?? config.ariaToggleButtonLabel ?? 'Toggle item'
  };
}
