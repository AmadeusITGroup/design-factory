import { cloneElement, type ReactElement, type SVGProps } from 'react';

export function normalizeIconSvg(icon: ReactElement<SVGProps<SVGSVGElement>, 'svg'>) {
  return cloneElement(icon, {
    height: '100%',
    width: '100%',
    preserveAspectRatio: 'xMidYMid meet',
    focusable: 'false',
    'aria-hidden': true
  });
}
