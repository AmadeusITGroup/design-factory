import { Component } from '@angular/core';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';
import { DfIcon } from '@design-factory/angular/icon';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink, DfIcon, RouterLink],
  template: `
    <div id="container" style="padding: 10px; display: inline-block;">
      <df-breadcrumb aria-label="Breadcrumb">
        <df-breadcrumb-item
          ><a dfBreadcrumbLink routerLink="/level1"><df-icon class="fa-light fa-home" />Level 1</a></df-breadcrumb-item
        >
        <df-breadcrumb-item
          ><a dfBreadcrumbLink routerLink="/level2"><df-icon class="fa-light fa-home" />Level 2</a></df-breadcrumb-item
        >
        <df-breadcrumb-item><df-icon class="fa-light fa-home" />Current page</df-breadcrumb-item>
      </df-breadcrumb>
    </div>
  `
})
export class BreadcrumbIcons {}
