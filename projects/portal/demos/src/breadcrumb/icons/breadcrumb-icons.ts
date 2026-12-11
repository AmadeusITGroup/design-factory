import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-breadcrumb-icons',
  templateUrl: './breadcrumb-icons.html',
  imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink, RouterLink, DfIcon]
})
export class DfDemoBreadcrumbIcons {}
