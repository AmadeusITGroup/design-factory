import { Service, ElementRef } from '@angular/core';

export enum RightToLeftDirectionEnum {
  LeftToRight = 'ltr',
  RightToLeft = 'rtl',
  Auto = 'auto'
}

@Service()
export class DfDirectionDetectionService {
  getPageDirection(element: ElementRef): string {
    let curElement = element.nativeElement;
    while (curElement !== null) {
      if (curElement.getAttribute('dir') === RightToLeftDirectionEnum.RightToLeft) {
        return RightToLeftDirectionEnum.RightToLeft;
      } else if (curElement.getAttribute('dir') === RightToLeftDirectionEnum.LeftToRight) {
        return RightToLeftDirectionEnum.LeftToRight;
      }
      curElement = curElement.parentElement;
    }
    return RightToLeftDirectionEnum.LeftToRight;
  }
}
