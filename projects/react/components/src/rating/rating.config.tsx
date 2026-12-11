import { createContext, useContext, useMemo, type ReactNode } from 'react';

/** Rating options that the application sets with `DfRatingConfigProvider`. Component properties override them. */
export interface DfRatingConfig {
  /**
   * Accessible name of the rating.
   * @defaultValue `'Rating'`
   */
  ariaLabel?: string;
  /**
   * Formats the exposed value and maximum for `aria-valuetext`.
   * @defaultValue `(value, max) => `${value} out of ${max}``
   */
  ariaValueText?: (value: number, max: number) => string;
}

export interface DfRatingConfigProviderProps {
  /** Values for the ratings inside this provider. A nested provider merges its values with the parent values. */
  config: DfRatingConfig;
  children?: ReactNode;
}

const RatingConfigContext = createContext<DfRatingConfig>({});

/** Provides application-level rating options, for example translated accessible labels. */
export function DfRatingConfigProvider({ config, children }: DfRatingConfigProviderProps): ReactNode {
  const parent = useContext(RatingConfigContext);
  const merged = useMemo(
    () => ({
      ariaLabel: config.ariaLabel ?? parent.ariaLabel,
      ariaValueText: config.ariaValueText ?? parent.ariaValueText
    }),
    [config, parent]
  );
  return <RatingConfigContext.Provider value={merged}>{children}</RatingConfigContext.Provider>;
}

const defaultAriaValueText = (value: number, max: number) => `${value} out of ${max}`;

export function useDfRatingConfig(overrides: DfRatingConfig): Required<DfRatingConfig> {
  const config = useContext(RatingConfigContext);
  return {
    ariaLabel: overrides.ariaLabel ?? config.ariaLabel ?? 'Rating',
    ariaValueText: overrides.ariaValueText ?? config.ariaValueText ?? defaultAriaValueText
  };
}
