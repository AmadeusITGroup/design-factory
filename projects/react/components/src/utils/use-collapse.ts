import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { whenTransitionsEnd } from './transitions';

export type DfCollapsePhase = 'show' | 'hide' | 'collapsing';

export function useCollapse<T extends HTMLElement = HTMLDivElement>(
  expanded: boolean,
  animated = true
): { ref: RefObject<T | null>; className: `df-collapse-${DfCollapsePhase}`; hidden: boolean } {
  const ref = useRef<T | null>(null);
  const [phase, setPhase] = useState<DfCollapsePhase>(expanded ? 'show' : 'hide');
  const previousExpanded = useRef(expanded);

  useLayoutEffect(() => {
    const node = ref.current;
    const changed = previousExpanded.current !== expanded;
    previousExpanded.current = expanded;

    const finish = () => {
      if (node) {
        node.style.height = '';
      }
      setPhase(expanded ? 'show' : 'hide');
    };

    if (!node || !changed || !animated) {
      finish();
      return;
    }

    const start = node.getBoundingClientRect().height;
    node.classList.remove('df-collapse-hide', 'df-collapse-collapsing');
    node.classList.add('df-collapse-show');
    node.style.height = '';
    const end = expanded ? node.getBoundingClientRect().height : 0;
    node.classList.replace('df-collapse-show', 'df-collapse-collapsing');
    node.style.height = `${start}px`;
    void node.offsetHeight;
    node.style.height = `${end}px`;
    setPhase('collapsing');

    return whenTransitionsEnd(node, 'height', finish);
  }, [expanded, animated]);

  return {
    ref,
    className: `df-collapse-${phase}`,
    hidden: phase === 'hide'
  };
}
