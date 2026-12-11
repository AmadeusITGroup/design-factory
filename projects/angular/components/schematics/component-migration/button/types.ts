import { TmplAstElement } from '@angular/compiler';
import { ClassAttribute } from '../shared/template-edits';

export interface ButtonCandidate {
  element: TmplAstElement;
  classes: string[];
  staticClassAttribute: ClassAttribute;
}
