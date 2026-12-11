import { createContext } from 'react';
import type { DfButtonAppearance, DfButtonSize } from './button';

export const ButtonGroupContext = createContext<{
  size: DfButtonSize;
  appearance: Exclude<DfButtonAppearance, 'text'>;
  mirror: boolean;
} | null>(null);
