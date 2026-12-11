import {
  Component,
  computed,
  effect,
  inject,
  InjectionToken,
  input,
  output,
  signal,
  viewChildren,
  WritableSignal
} from '@angular/core';
import { DfdTokenExampleComponent } from '../shared/token-example.component';
import { Token } from '@design-factory/df-portal-common/services/tokens';
import { TitleCasePipe } from '@angular/common';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

// Injection token for filtering signal
export const FILTER_VALUE = new InjectionToken<WritableSignal<string>>('filterValue', {
  providedIn: 'root',
  factory: () => signal('')
});

/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */

@Component({
  selector: 'df-demo-accordions-token',
  template: `
    @if (filteredTokenList().length) {
      <div class="d-flex flex-column gap-4 my-4">
        @for (tokenEntry of filteredTokenList(); track tokenEntry[0]) {
          <df-accordion itemHeadingLevel="4" addon="icon">
            <df-accordion-item [iconClass]="'fa-light ' + tokenIcon()">
              <ng-template dfAccordionItemTitle>
                {{ tokenEntry[0] | titlecase }}
              </ng-template>

              <ng-template dfAccordionItemBody>
                <div class="row">
                  @let entry = tokenEntry[1];
                  @if (isToken(entry)) {
                    @for (token of entry; track token.path) {
                      @if (token.value !== '/') {
                        <df-demo-token-example
                          class="col-xxl-6 col-12 my-3"
                          [path]="token.path"
                          [value]="token.value"
                          [type]="token.type"
                        />
                      }
                    }
                  } @else {
                    @for (entryLevel2 of entry; track entryLevel2[0]) {
                      <div class="col-12">{{ entryLevel2[0] | titlecase }}</div>
                      @for (token of entryLevel2[1]; track token.path) {
                        @if (token.value !== '/') {
                          <df-demo-token-example
                            class="col-xxl-6 col-12 my-3"
                            [path]="token.path"
                            [value]="token.value"
                            [type]="token.type"
                          />
                        }
                      }
                    }
                  }
                </div>
              </ng-template>
            </df-accordion-item>
          </df-accordion>
        }
      </div>
    }
  `,
  imports: [
    DfdTokenExampleComponent,
    TitleCasePipe,
    DfAccordion,
    DfAccordionItem,
    DfAccordionItemTitle,
    DfAccordionItemBody
  ]
})
export class DfdAccordionsToken {
  readonly tokenList = input.required<[string, Token[] | [string, Token[]][]][]>();
  readonly tokenIcon = input.required<string>();
  // for filtering
  readonly searchValue = inject(FILTER_VALUE);
  readonly filteredTokenList = computed(() => {
    const searchValue = this.searchValue().toLowerCase();
    // First check if there is a search value
    if (searchValue === '') {
      return this.tokenList();
    } else {
      // If there is a search value, we need to see what structure of accordion we are using.
      // This is the same logic as in the template, so with this second `if` we can check in which of the two cases we are.
      if (this.isToken(this.tokenList()[0]?.[1])) {
        return (
          this.tokenList().map(([key, value]) => [
            key,
            (value as Token[]).filter((token) => token.searchPath.includes(searchValue))
          ]) as [string, Token[]][]
        ).filter(([, value]) => value.length > 0);
      } else {
        return (
          this.tokenList().map(([key, value]) => [
            key,
            (value as [string, Token[]][]).map(([key2, value2]) => [
              key2,
              value2.filter((token) => token.searchPath.includes(searchValue))
            ])
          ]) as [string, [string, Token[]][]][]
        ).filter(([, value]) => value.some(([, value2]) => value2.length > 0));
      }
    }
  });
  readonly accordions = viewChildren(DfAccordion);
  readonly accordionCount = output<number>();

  constructor() {
    effect(() => {
      this.accordionCount.emit(this.filteredTokenList().length);
    });
  }

  public collapseAccordion(): void {
    this.accordions().forEach((accordion) => void accordion.collapseAll());
  }

  isToken(obj: Token[] | [string, Token[]][]): obj is Token[] {
    return obj && obj.length > 0 && (obj[0] as Token).path !== undefined;
  }
}
