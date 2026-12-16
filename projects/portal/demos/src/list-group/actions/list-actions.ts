import { Component } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';
import {
  DfListGroup,
  DfListGroupItem,
  DfListGroupItemContent,
  DfListGroupItemDescription,
  DfListGroupItemTitle,
  DfListGroupItemTrailing
} from '@design-factory/angular/list-group';

@Component({
  selector: 'df-demo-list-actions',
  templateUrl: './list-actions.html',
  imports: [
    DfIconButton,
    DfListGroup,
    DfListGroupItem,
    DfListGroupItemContent,
    DfListGroupItemDescription,
    DfListGroupItemTitle,
    DfListGroupItemTrailing
  ]
})
export class DfDemoListActions {
  protected readonly auditors = [
    { id: 'jane', name: 'Jane Cooper', role: 'Lead auditor', updated: '12 Nov' },
    { id: 'wade', name: 'Wade Warren', role: 'Reviewer', updated: '3 Oct' },
    { id: 'esther', name: 'Esther Howard', role: 'Observer', updated: '28 Sep' }
  ] as const;
}
