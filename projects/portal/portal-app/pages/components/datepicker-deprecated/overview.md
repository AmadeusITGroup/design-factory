---
order: -2
---

Datepicker will help you with date selection. It can be used either inline with `NgbDatepicker` component or as a popup on any input element with `NgbInputDatepicker` directive. It also comes with the list of services to do date formatting, i18n and [alternative calendars support](../calendars).

We try to keep API of our components simple, but introduce extension points, so you could enrich and reuse them. Here is a short example of the vacation range picker that displays holidays with tooltips and disables weekends.

<df-demo-datepicker-deprecated-demo-overview class="d-block my-4"></df-demo-datepicker-deprecated-demo-overview>

# Basic usage

Datepicker can be used either inline or inside of the popup.

```html
<!-- Inline datepicker -->
<ngb-datepicker #d></ngb-datepicker>

<!-- Popup datepicker -->
<input type="text" ngbDatepicker #d="ngbDatepicker" />
<button (click)="d.toggle()">Toggle</button>
```

In the example above the template variable `#d` will point to the instance of the `NgbDatepicker` component in the first case. In the second it will point to the instance of the `NgbInputDatepicker` directive that handles the popup with inline datepicker component.

See the [NgbDatepicker API](https://ng-bootstrap.github.io/#/components/datepicker/api#NgbDatepicker) and the [NgbInputDatepicker API](https://ng-bootstrap.github.io/#/components/datepicker/api#NgbInputDatepicker) for details on available inputs, outputs and methods. You can customize the number of displayed months, the way navigation between months and years looks like, week numbers, etc.

If you have a very specific use case for the datepicker popup, you could always create you own one and use the inline datepicker inside.

## Handling the popup

It's up to you do decide when the datepicker popup should be opened and closed. The API contains `.open()`, `.close()` and `.toggle()` methods.

By default the popup element is attached after the input in the DOM. You have also the option of attaching it to the document body by setting the `[container]` input to `'body'`.

```html
<input type="text" ngbDatepicker [container]="'body'" #d="ngbDatepicker" />
```

The popup will be closed with `Escape` key and when a date is selected via keyboard or mouse. It can stay open after date selection if you set `[autoClose]` input to `false`.

# Getting / Setting a date

You have several ways of knowing when user selects a date. The date is selected either by clicking on it, pressing `Space` or `Enter`, typing text in the input or programmatically.

Datepicker is integrated with Angular forms and works with both reactive and template-driven forms. So you could use `[(ngModel)]`, `[formControl]`, `formControlName`, etc. Using `ngModel` will allow you both to get and set selected value.

The model, however, is NOT a native javascript date, see the following [Date Model](#date-model) section for more info.

```html
<input type="text" ngbDatepicker [(ngModel)]="date" />
```

Alternatively you could use the `(dateSelect)` outputs. The difference from `ngModel` is that outputs will continue emitting the same value, if user clicks on the same date. `NgModel` will do it only once.

```html
<!-- inline -->
<ngb-datepicker (dateSelect)="onDateSelect($event)"></ngb-datepicker>

<!-- in the popup -->
<input type="text" ngbDatepicker (dateSelect)="onDateSelect($event)" />
```

# Date model and format

Datepicker uses [`NgbDateStruct`](https://ng-bootstrap.github.io/#/components/datepicker/api#NgbDateStruct) interface as a model and not the native `Date` object. It's a simple data structure with 3 fields, but note that months start with 1 (as in ISO 8601).

```typescript
export interface NgbDateStruct {
  year: number;
  month: number;
  day: number;
}

const date: NgbDateStruct = { year: 1789, month: 7, day: 14 }; // July, 14 1789
```

All datepicker APIs will consume `NgbDateStruct`, but will produce its implementation class [`NgbDate`](https://ng-bootstrap.github.io/#/components/datepicker/api#NgbDate) when returning dates to you. It offers additional methods for easy date comparison, and using it together with [`NgbCalendar`](https://ng-bootstrap.github.io/#/components/datepicker/api#NgbCalendar) will cover most of the date-related calculations.

```typescript
const today = calendar.getToday();
const next = NgbDate.from({ year: today.year, month: today.month, day: today.day + 1 });

const date: NgbDate = new NgbDate(1789, 7, 14); // July, 14 1789

date.before({ year: 1789, month: 7, day: 14 }); // compare to a structure
date.equals(NgbDate.from({ year: 1789, month: 7, day: 14 })); // or to another date object
```

## Adapters

You can also tell datepicker to use the native javascript date adapter (bundled with ng-bootstrap) as in the [custom date adapter example](../examples#adapter). For now the adapter works only for the form integration, so for instance `(ngModelChange)` will return a native date object. All other APIs continue to use `NgbDateStruct`.

```typescript
// native adapter is bundled with library
providers: [{ provide: NgbDateAdapter, useClass: NgbDateNativeAdapter }];

// or another native adapter that works with UTC dates
providers: [{ provide: NgbDateAdapter, useClass: NgbDateNativeUTCAdapter }];
```

You can also create your own adapters if necessary by extending and implementing the `NgbDateAdapter` methods.

```typescript
@Service({ autoProvided: false })
export abstract class NgbDateAdapter<D> {
  abstract fromModel(value: D): NgbDateStruct; // from your model -> internal model
  abstract toModel(date: NgbDateStruct): D; // from internal model -> your mode
}

// create your own if necessary
providers: [{ provide: NgbDateAdapter, useClass: YourOwnDateAdapter }];
```

### Input date parsing and formatting

In the case of the `NgbInputDatepicker` you should be able to parse and format the text entered in the input. This is not as easy task as it seems, because you have to account for various formats and locales. For now internally there is a service that does default formatting using ISO 8601 format.

```typescript
@Service({ autoProvided: false })
export abstract class NgbDateParserFormatter {
  abstract parse(value: string): NgbDateStruct; // from input -> internal model
  abstract format(date: NgbDateStruct): string; // from internal model -> string
}

// create your own if necessary
providers: [{ provide: NgbDateParserFormatter, useClass: YourOwnParserFormatter }];
```

If the entered input value is invalid, the form model will contain the entered text.

# Navigation

Date selection and navigation are two different things. You might have a date selected in January, but August currently displayed.

Datepicker fully supports keyboard navigation and screen readers. You can navigate between controls using `Tab` (focus will be trapped in the popup), move date focus with arrow keys, home, page up/down and use `Shift` modifier for faster navigation.

With the API you can tell datepicker to initially open a specific month via the `[startDate]` input or go to any month via the `.navigateTo()` method.

```html
<ngb-datepicker #d [startDate]="{year: 1789, month: 7}"></ngb-datepicker>
<button (click)="d.navigateTo({year: 2048, month: 1})">Goto JAN 2048</button>
```

# Disabling / Limiting dates

You can limit the dates available for navigation and selection using `[minDate]` and `[maxDate]` inputs. If you don't specify any of them, you'll have infinite navigation and the year select box will display [-10, +10] years from currently visible month.

If you want to disable some dates for selection (ex. weekends), you have to provide the `[markDisabled]` function that will mark certain dates not selectable. It will be called for each newly visible day when you navigate between months.

```typescript
// disable the 13th of each month
const isDisabled = (date: NgbDate, current?: {month: number}) => date.day === 13;
<ngb-datepicker [minDate]="{year: 2010, month: 1, day: 1}"
                [maxDate]="{year: 2048, month: 12, day: 31}"
                [markDisabled]="isDisabled">
</ngb-datepicker>
```

# Day display customization

You can completely replace how each date is rendered by providing a custom template and rendering anything you want inside. You'll get a date context available inside the template with info on whether current date is disabled, selected, focused, etc.

For more info on what is provided in the template context, see the [DayTemplateContext API](https://ng-bootstrap.github.io/#/components/datepicker/api#DayTemplateContext).

```html
<ng-template #t let-date> {{ date.day }} </ng-template>

<ngbDatepicker [dayTemplate]="“t”" />
```

<df-md-alert type="warning" title="Date templates before v3.3.0">

Note that before v3.3.0 there is no `$implicit` template property and you have to specify `let-date="date"` in the template. See [$implicit example](https://angular.io/api/common/NgTemplateOutlet#example) in Angular documentation.

</df-md-alert>

# Today's date

It is often useful to highlight a today's date in the calendar view or add a certain logic to it. Today's date is the date returned by the [`NgbCalendar`](https://ng-bootstrap.github.io/#/components/datepicker/api#NgbCalendar)'s `getToday()` method.

We add a custom CSS class `.ngb-dp-today` on a cell that corresponds to the today's date. We do not add any rules to it at the moment, but you can add your own if necessary. You would see something like this in the resulting markup:

```html
<div class="ngb-dp-day ngb-dp-today">
  <!-- day cell content omitted -->
</div>
```

You can also access this information from the [DayTemplateContext API](https://ng-bootstrap.github.io/#/components/datepicker/api#DayTemplateContext) if you're using a custom day template. It contains a `today: boolean` flag since v4.1.0.

```html
<ng-template #t let-today="today">
  <span *ngIf="today">...</span>
</ng-template>
<ngbDatepicker [dayTemplate]="“t”" />
```

# Custom Footer

You can insert anything you want in a datepicker footer by providing a template.

```html
<ng-template #t>
  <button (click)="model = today">Today</button>
</ng-template>

<ngbDatepicker [footerTemplate]="“t”" />
```

# Range selection

The datepicker model is a single date, however you still can implement range selection functionality. With `(dateSelect)` outputs you'll know which dates are being selected and with the `[dayTemplate]` input you can customize the way any particular date looks. If you want to use the `NgbDatepickerInput`, you can also tell the popup to stay open by tuning the `[autoClose]` input. Check the [range selection example](../examples#range) and the initial demo on this page for more details.

If you can't use the `NgbDatepickerInput` directive, you should create your own popup and use `NgbDatepicker` inside of it. In this case we'll handle everything related to date selection and navigation for you and you can create a completely customized popup with any data model you want.

# Internationalization (i18n)

Since the 2.0.0 release datepicker will use the [application locale](https://angular.io/guide/i18n#setting-up-the-locale-of-your-app) if it is present to get translations of weekdays and month names. The internal service that does translation is called `NgbDatepickerI18n` and you could provide your own implementation if necessary.

```typescript
@Service({ autoProvided: false })
export abstract class NgbDatepickerI18n {
  abstract getWeekdayShortName(weekday: number): string;
  abstract getMonthShortName(month: number): string;
  abstract getMonthFullName(month: number): string;
  abstract getDayAriaLabel(date: NgbDateStruct): string;
}

// provide your own if necessary
providers: [{ provide: NgbDatepickerI18n, useClass: YourOwnDatepickerI18n }];
```

The next/previous button labels can be translated using the standard Angular i18n mechanism. For example, previous month label is extracted under the `ngb.datepicker.previous-month` name.

# Keyboard shortcuts

| Key                                  | Action                                                       |
| ------------------------------------ | ------------------------------------------------------------ |
| Space / Enter                        | Selects currently focused date if it is not disabled         |
| Escape                               | Closes the datepicker popup (unless `[autoClose]` is false)  |
| Arrow(Up\|Down\|Left\|Right)         | Moves day focus inside the months view                       |
| Shift + Arrow(Up\|Down\|Left\|Right) | Selects currently focused date (if it is not disabled)       |
| Home                                 | Moves focus to the first day of currently opened first month |
| End                                  | Moves focus to the last day of currently opened last month   |
| Shift + Home                         | Moves focus to the `minDate` (if set)                        |
| Shift + End                          | Moves focus to the `maxDate` (if set)                        |
| PageDown                             | Moves focus to the previous month                            |
| PageUp                               | Moves focus to the next month                                |
| Shift + PageDown                     | Moves focus to the previous year                             |
| Shift + PageUp                       | Moves focus to the next year                                 |
