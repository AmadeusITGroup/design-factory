import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NgbCollapse, NgbPopover } from '@ng-bootstrap/ng-bootstrap';

export async function configurePopoverTestingModule() {
  await TestBed.configureTestingModule({
    imports: [FormsModule, NgbCollapse, NgbPopover],
    providers: []
  }).compileComponents();
}
