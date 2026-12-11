import { afterNextRender, Component, ElementRef, inject, viewChild } from '@angular/core';
import { DfScrollSpyItem, DfScrollSpyMenu, DfScrollSpyService } from '@design-factory/angular/scrollspy';

@Component({
  selector: 'df-demo-scrollspy-service',
  templateUrl: './scrollspy-service.html',
  styleUrls: ['./scrollspy-service.scss'],
  imports: [DfScrollSpyItem, DfScrollSpyMenu],
  providers: [DfScrollSpyService]
})
export class DfDemoScrollSpyService {
  readonly scrollSpy = inject(DfScrollSpyService);
  private readonly scrollContainer = viewChild.required<ElementRef<HTMLElement>>('scrollContainer');

  constructor() {
    afterNextRender(() => {
      this.scrollSpy.start({
        root: this.scrollContainer().nativeElement,
        fragments: ['service-overview', 'service-registration', 'service-navigation', 'service-cleanup']
      });
    });
  }
}
