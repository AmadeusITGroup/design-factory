import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfOptionHighlightDirective } from '@design-factory/design-factory/select';
import { NgSelectModule } from '@ng-select/ng-select';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'df-demo-select-deprecated-multiple',
  templateUrl: './select-multiple.html',
  imports: [DfOptionHighlightDirective, NgSelectModule, FormsModule, DfLabel]
})
export class DfdSelectDeprecatedMultiple {
  private readonly http = inject(HttpClient);
  readonly githubUsers = toSignal(this.getGithubAccounts('anj'));
  readonly selectedUsers2 = signal<any[]>([]);
  readonly numberOfItem = 1;

  getGithubAccounts(term?: string) {
    if (term) {
      return this.http.get<any>(`https://api.github.com/search/users?q=${term}`).pipe(map((rsp) => rsp.items));
    } else {
      return of([]);
    }
  }
}
