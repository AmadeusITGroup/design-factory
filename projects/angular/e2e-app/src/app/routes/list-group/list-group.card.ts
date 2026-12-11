import { Component } from '@angular/core';
import { DfCard, DfCardHeader } from '@design-factory/angular/card';
import { DfListGroup, DfListGroupItem } from '@design-factory/angular/list-group';

@Component({
  imports: [DfCard, DfCardHeader, DfListGroup, DfListGroupItem],
  styleUrls: ['./list-group.demo.scss'],
  template: `
    <div id="container" class="list-group-stage">
      <df-card id="list-group-card">
        <df-card-header><h3>Passengers</h3></df-card-header>
        <ul dfListGroup borderless>
          <li dfListGroupItem>Jane Doe</li>
          <li dfListGroupItem>John Doe</li>
          <li dfListGroupItem>Alex Smith</li>
        </ul>
      </df-card>
    </div>
  `
})
export class ListGroupCard {}
