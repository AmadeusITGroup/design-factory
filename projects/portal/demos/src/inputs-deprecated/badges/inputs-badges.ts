import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfManageNavSelectDirective, DfManageBadgeEventsDirective } from '@design-factory/design-factory/select';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'df-demo-inputs-deprecated-badges',
  templateUrl: './inputs-badges.html',
  imports: [DfManageNavSelectDirective, DfManageBadgeEventsDirective, NgSelectModule, FormsModule, DfSeparator]
})
export class NgbdInputsBadges implements OnInit {
  itemsMock = [
    { value: 1, label: 'Item #1' },
    { value: 2, label: 'Item #2' }
  ];
  selectedItem!: { value: number; label: string };
  selectedItems1: { value: number; label: string }[] = [];
  selectedItems2: { value: number; label: string }[] = [];
  selectedItems3: { value: number; label: string }[] = [];
  selectedItems4: { value: number; label: string }[] = [];
  selectedItems5: { value: number; label: string }[] = [];

  ngOnInit(): void {
    this.selectedItem = this.itemsMock[0];
    this.selectedItems1.push(this.itemsMock[0], this.itemsMock[1]);
    this.selectedItems2.push(this.itemsMock[0], this.itemsMock[1]);
    this.selectedItems3.push(this.itemsMock[0], this.itemsMock[1]);
    this.selectedItems4.push(this.itemsMock[0], this.itemsMock[1]);
    this.selectedItems5.push(this.itemsMock[0], this.itemsMock[1]);
  }
}
