import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, Service, signal } from '@angular/core';
import {
  NgbDatepicker,
  NgbDatepickerI18n,
  NgbDateStruct,
  NgbDatepickerKeyboardService
} from '@ng-bootstrap/ng-bootstrap/datepicker';
import { DfDatepickerKeyboardService } from '@design-factory/design-factory/datepicker';
import { DfAlert } from '@design-factory/angular/alert';

const I18N_VALUES: { [language: string]: { weekdays: string[]; months: string[] } } = {
  en: {
    weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  },
  fr: {
    weekdays: ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'],
    months: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aou', 'Sep', 'Oct', 'Nov', 'Déc']
  },
  el: {
    weekdays: ['Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα', 'Κυ'],
    months: ['Ιαν', 'Φεβ', 'Μάρ', 'Απρ', 'Μάι', 'Ιούν', 'Ιούλ', 'Αύγ', 'Σεπ', 'Οκτ', 'Νοέ', 'Δεκ']
  }
  // other languages you would support
};

// Define a service holding the language. You probably already have one if your app is i18ned. Or you could also
// use the Angular LOCALE_ID value
@Service({ autoProvided: false })
export class I18n {
  private readonly lang = signal('en');

  setLocale(locale: string) {
    this.lang.set(locale);
  }

  get locale() {
    return this.lang.asReadonly();
  }
}

// Define custom service providing the months and weekdays translations
@Service({ autoProvided: false })
export class CustomDatepickerI18n extends NgbDatepickerI18n {
  private readonly _i18n = inject(I18n);

  getWeekdayLabel(weekday: number): string {
    return I18N_VALUES[this._i18n.locale()].weekdays[weekday - 1];
  }
  override getWeekLabel(): string {
    return '';
  }
  getMonthShortName(month: number): string {
    return I18N_VALUES[this._i18n.locale()].months[month - 1];
  }
  getMonthFullName(month: number): string {
    return this.getMonthShortName(month);
  }

  getDayAriaLabel(date: NgbDateStruct): string {
    return `${date.day}-${date.month}-${date.year}`;
  }
}

@Component({
  selector: 'df-demo-datepicker-deprecated-i18n',
  templateUrl: './datepicker-i18n.html',
  providers: [
    I18n,
    { provide: NgbDatepickerI18n, useClass: CustomDatepickerI18n },
    { provide: NgbDatepickerKeyboardService, useClass: DfDatepickerKeyboardService }
  ],
  imports: [NgbDatepicker, DfAlert, DfLabel]
})
export class NgbdDatepickerI18n {
  private readonly i18n = inject(I18n);

  locale = this.i18n.locale;
  readonly show = signal(true);

  select(locale: string) {
    this.show.set(false);
    this.i18n.setLocale(locale);
    setTimeout(() => {
      this.show.set(true);
    });
  }
}
