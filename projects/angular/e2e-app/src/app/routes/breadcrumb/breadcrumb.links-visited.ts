import { Component } from '@angular/core';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-breadcrumb-link-visited',
  imports: [DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink, RouterLink],
  styles: `
    a:visited {
      color: lime;
      border-color: lime;
    }

    #default {
      padding: 1rem;
    }
  `,
  template: `
    <div id="default">
      <df-breadcrumb aria-label="Breadcrumb">
        <df-breadcrumb-item><a dfBreadcrumbLink routerLink="/level1">Level 1</a></df-breadcrumb-item>
        <df-breadcrumb-item><a dfBreadcrumbLink routerLink="/level2">Level 2</a></df-breadcrumb-item>
        <df-breadcrumb-item>Current page</df-breadcrumb-item>
      </df-breadcrumb>
    </div>
  `
})
export class BreadcrumbLinkVisited {}
