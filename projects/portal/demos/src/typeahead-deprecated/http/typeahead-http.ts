import { Component, inject, Service, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, merge } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, map, tap, switchMap } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfFormField, DfLabel, DfHint, DfError } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const WIKI_URL = 'https://en.wikipedia.org/w/api.php';
const PARAMS = new HttpParams({
  fromObject: {
    action: 'opensearch',
    format: 'json',
    origin: '*'
  }
});

@Service()
export class WikipediaService {
  private readonly http = inject(HttpClient);

  search(term: string) {
    if (term === '') {
      return of([]);
    }

    return this.http.get(WIKI_URL, { params: PARAMS.set('search', term) }).pipe(map((response: any) => response[1]));
  }
}

@Component({
  selector: 'df-demo-typeahead-deprecated-http',
  templateUrl: './typeahead-http.html',
  styles: [
    `
      .df-input {
        width: 300px;
      }
    `
  ],
  imports: [NgbTypeahead, FormsModule, DfSeparator, DfFormField, DfLabel, DfInput, DfHint, DfError]
})
export class DfdTypeaheadDeprecatedHttp {
  readonly model = signal('');
  readonly searching = signal(false);
  readonly searchFailed = signal(false);
  readonly hideSearchingWhenUnsubscribed = new Observable(() => () => this.searching.set(false));

  private readonly service = inject(WikipediaService);

  readonly search = (text$: Observable<string>) => {
    const p = text$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => this.searching.set(true)),
      switchMap((term) =>
        this.service.search(term).pipe(
          tap(() => this.searchFailed.set(false)),
          catchError(() => {
            this.searchFailed.set(true);
            return of([]);
          })
        )
      ),
      tap(() => this.searching.set(false))
    );
    return merge(p, this.hideSearchingWhenUnsubscribed);
  };
}
