import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';

@Component({
  selector: 'df-demo-breadcrumb-two-items',
  templateUrl: './breadcrumb-two-items.html',
  imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink, RouterLink]
})
export class DfDemoBreadcrumbTwoItems {}
