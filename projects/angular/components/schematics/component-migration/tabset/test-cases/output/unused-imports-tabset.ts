import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'app-unused-nav-import',
  template: `<p>No tabs</p>`,
  imports: []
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
  imports: []
})
export class UnusedNavImportModule {}
