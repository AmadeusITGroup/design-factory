import { afterNextRender, DestroyRef, inject, signal } from '@angular/core';

export function matchesMediaQuery(query: string) {
  const matches = signal(false);
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    const media = window.matchMedia(query);
    const update = () => matches.set(media.matches);
    update();
    media.addEventListener('change', update);
    destroyRef.onDestroy(() => media.removeEventListener('change', update));
  });

  return matches.asReadonly();
}
