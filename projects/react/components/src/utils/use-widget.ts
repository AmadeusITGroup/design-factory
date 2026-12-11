import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore, type Ref } from 'react';
import type { Directive, SSRHTMLElement } from '@design-factory/core/types';

export function useWidget<P extends object, S>(
  create: () => { patch(props: Partial<P>): void; state$: { subscribe(fn: () => void): () => void; get(): S } },
  props: Partial<P>
) {
  const [widget] = useState(create);
  useLayoutEffect(() => widget.patch(props));
  return useSyncExternalStore(widget.state$.subscribe, widget.state$.get, widget.state$.get);
}

export function useDirective<T, E extends SSRHTMLElement>(directive: Directive<T, E>, args: T) {
  const instance = useRef<ReturnType<Directive<T, E>>>(undefined);
  const latestArgs = useRef(args);
  latestArgs.current = args;
  useLayoutEffect(() => {
    instance.current?.update?.(args);
  }, [args]);
  return useCallback(
    (node: E | null) => {
      if (!node) return;
      const applied = directive(node, latestArgs.current);
      instance.current = applied;
      return () => {
        applied?.destroy?.();
        instance.current = undefined;
      };
    },
    [directive]
  );
}

export function useMergedRefs<T>(first: Ref<T> | undefined, second: Ref<T> | undefined) {
  return useCallback(
    (node: T | null) => {
      const cleanups = [first, second].map((ref) => {
        if (typeof ref === 'function') {
          const cleanup = ref(node);
          return cleanup ?? (() => ref(null));
        }
        if (ref) {
          ref.current = node;
          return () => {
            ref.current = null;
          };
        }
        return undefined;
      });
      return () => {
        for (const cleanup of cleanups) cleanup?.();
      };
    },
    [first, second]
  );
}
