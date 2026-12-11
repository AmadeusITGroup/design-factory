import { DfPopover } from '@design-factory/angular/popover';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';

export async function configurePopoverTestingModule() {
  await TestBed.configureTestingModule({
    imports: [FormsModule, NgbCollapse, DfPopover],
    providers: []
  }).compileComponents();
}
