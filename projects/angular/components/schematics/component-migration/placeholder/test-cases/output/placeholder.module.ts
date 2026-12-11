import { DfSkeleton } from '@design-factory/angular/skeleton';
import { NgModule } from '@angular/core';
import { ModulePlaceholderComponent } from './module-placeholder.component';

@NgModule({
  declarations: [ModulePlaceholderComponent],
  imports: [DfSkeleton]
})
export class PlaceholderModule {}
