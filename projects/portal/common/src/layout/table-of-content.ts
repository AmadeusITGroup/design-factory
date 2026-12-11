import { ElementRef, inject, resource } from '@angular/core';
import { DfScrollSpyService } from '@design-factory/angular/scrollspy';

export const createTableOfContent = (contentSignal: () => any) => {
  const scrollSpyService = inject(DfScrollSpyService);
  const root = inject(ElementRef).nativeElement;
  return resource({
    defaultValue: [],
    params: contentSignal,
    loader: async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
      const fragments = [...root.querySelectorAll('h2[id]')] as HTMLHeadingElement[];
      scrollSpyService.start({ root, fragments });
      return fragments.map((el) => ({ fragment: el.id, title: el.textContent }));
    }
  });
};
