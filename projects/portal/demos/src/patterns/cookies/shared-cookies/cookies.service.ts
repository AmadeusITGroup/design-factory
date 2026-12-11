import { inject, Service, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { DfModalService } from '@design-factory/angular/modal';
import { CookiesModalComponent } from './cookies-modal.component';
import { CookiesPreferences } from './cookies.preferences';

export type Page = 'default' | 'preferences';
export type CookiesModalResult = 'accept-all' | 'dismiss-all' | 'save-preferences';

@Service()
export class CookieService {
  readonly #modalService = inject(DfModalService);

  readonly page = signal<Page>('default');

  readonly #preferencesModel = signal<CookiesPreferences>({
    performance: false,
    functionality: false,
    targeting: false
  });

  readonly preferences = form(this.#preferencesModel);

  openModal(page: Page = 'preferences'): void {
    this.page.set(page);
    const modal = this.#modalService.open<CookiesModalResult>(CookiesModalComponent, {
      centered: true,
      disableUserDismissal: true,
      width: 'lg'
    });

    void modal.outcome.then((outcome) => {
      if (outcome.status === 'closed') {
        switch (outcome.result) {
          case 'accept-all':
            this.acceptAll();
            break;
          case 'dismiss-all':
            this.rejectAll();
            break;
          case 'save-preferences':
            this.save();
            break;
        }
      }
    });
  }

  rejectAll() {
    this.#preferencesModel.set({
      performance: false,
      functionality: false,
      targeting: false
    });
    //custom logic for cookies selection
  }

  acceptAll() {
    this.#preferencesModel.set({
      performance: true,
      functionality: true,
      targeting: true
    });
    //custom logic for cookies selection
  }

  save() {
    //custom logic for cookies selection
    // this.preferences().value() has the current value
  }
}
