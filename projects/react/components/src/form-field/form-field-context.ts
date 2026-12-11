import { createContext, use } from 'react';
import type { DfFormFieldSize } from './form-field';

export interface DfFormFieldControlRegistration {
  id: string;
  labelAssociation: 'for' | 'aria-labelledby';
  required: boolean;
  size: DfFormFieldSize;
}

export interface DfFormFieldContextValue {
  controlId: string;
  labelId: string | undefined;
  generatedLabelId: string;
  size: DfFormFieldSize | undefined;
  required: boolean | undefined;
  invalid: boolean | undefined;
  describedBy: string | undefined;
  control: DfFormFieldControlRegistration | undefined;
  setControl: (control: DfFormFieldControlRegistration | undefined) => void;
}

export const DfFormFieldContext = createContext<DfFormFieldContextValue | null>(null);

export function useDfFormFieldSize(): DfFormFieldSize | undefined {
  return use(DfFormFieldContext)?.size;
}
