import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-styled-tabset',
  templateUrl: './styled-tabset.component.html',
  styleUrl: './styled-tabset.component.scss',
  imports: [NgbNavModule]
})
export class StyledTabsetComponent {}
