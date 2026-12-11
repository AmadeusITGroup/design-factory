import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { NgbNav, NgbNavContent, NgbNavItem, NgbNavLink, NgbNavOutlet } from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'app-structural-tabset',
  template: `
    <div class="secondary">
      <ul ngbNav #nav="ngbNav" class="nav-tabs nav-justified mb-2" [destroyOnHide]="false" [animation]="false">
        @for (tab of tabs; track tab.id) {
          <li [ngbNavItem]="tab.id" [hidden]="!tab.visible">
            <a ngbNavLink>{{ tab.title }}</a>
            <ng-template ngbNavContent>{{ tab.content }}</ng-template>
          </li>
        }
        @if (showExtra) {
          <li ngbNavItem="extra">
            <a ngbNavLink>Extra</a>
            <ng-template ngbNavContent>Extra content</ng-template>
          </li>
        }
      </ul>
      <div class="card">
        <div [ngbNavOutlet]="nav" class="card-body p-2"></div>
      </div>
    </div>

    <ul ngbNav #filled="ngbNav" class="nav-tabs nav-fill nav-sm custom-tabs" [destroyOnHide]="destroyPanels">
      <li *ngFor="let item of items; let i = index" [ngbNavItem]="i" [hidden]="item.hidden">
        <a ngbNavLink>{{ item.label }}</a>
        <ng-template ngbNavContent>{{ item.body }}</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="filled"></div>

    <ul ngbNav #outer="ngbNav" class="nav-tabs" aria-label="Outer">
      <li ngbNavItem="outer-one">
        <a ngbNavLink>Outer one</a>
        <ng-template ngbNavContent>
          <ul ngbNav #outer="ngbNav" class="nav-tabs" aria-label="Inner">
            <li ngbNavItem="inner-one">
              <a ngbNavLink>Inner one</a>
              <ng-template ngbNavContent>Inner content</ng-template>
            </li>
          </ul>
          <div [ngbNavOutlet]="outer"></div>
        </ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="outer"></div>
  `,
  imports: [NgFor, NgbNav, NgbNavItem, NgbNavLink, NgbNavContent, NgbNavOutlet]
})
export class StructuralTabsetComponent {
  tabs = [{ id: 'a', title: 'A', content: 'A content', visible: true }];
  items = [{ label: 'Item', body: 'Item body', hidden: false }];
  showExtra = true;
  destroyPanels = true;
}
