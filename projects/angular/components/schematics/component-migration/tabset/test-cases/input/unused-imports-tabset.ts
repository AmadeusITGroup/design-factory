import { Component, NgModule } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-unused-nav-import',
  template: `<p>No tabs</p>`,
  imports: [NgbNavModule]
})
export class UnusedNavImportComponent {}

@Component({
  selector: 'app-declared-without-nav',
  template: `<p>Declared without tabs</p>`,
  standalone: false
})
export class DeclaredWithoutNavComponent {}

@NgModule({
  declarations: [DeclaredWithoutNavComponent],
  imports: [NgbNavModule]
})
export class UnusedNavImportModule {}
