import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NonStandaloneBreadcrumbComponent } from './non-standalone-breadcrumb.component';

@NgModule({
  declarations: [NonStandaloneBreadcrumbComponent],
  imports: [CommonModule, DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink]
})
export class NonStandaloneBreadcrumbModule {}
