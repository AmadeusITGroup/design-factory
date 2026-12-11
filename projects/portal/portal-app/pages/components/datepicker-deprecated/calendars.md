Datepicker relies on the `NgbCalendar` abstract class for calendar-related calculations. The default implementation is `NgbCalendarGregorian`, but you can use any calendar that has the notion of days, months, and years.

For instance, other calendar implementations available are:

- `NgbCalendarHebrew` + `NgbDatepickerI18nHebrew`
- `NgbCalendarPersian`
- `NgbCalendarIslamicCivil`
- `NgbCalendarIslamicUmalqura`

<df-md-alert type="warning">Please note that calendar support is experimental! We're not calendar experts and any community help is very much appreciated.</df-md-alert>

To use any of these, simply provide a different calendar implementation. Some calendars (like Hebrew) also come with i18n support to override the way day/week/year numerals and weekday/month names are displayed.

```typescript
providers: [
  { provide: NgbCalendar, useClass: NgbCalendarHebrew },
  { provide: NgbDatepickerI18n, useClass: NgbDatepickerI18nHebrew }
];
```

Here are some demos of the calendars you can use:

<df-demo-datepicker-deprecated-hebrew-wrapped></df-demo-datepicker-deprecated-hebrew-wrapped>
<df-demo-datepicker-deprecated-jalali-wrapped></df-demo-datepicker-deprecated-jalali-wrapped>
<df-demo-datepicker-deprecated-islamiccivil-wrapped></df-demo-datepicker-deprecated-islamiccivil-wrapped>
<df-demo-datepicker-deprecated-islamicumalqura-wrapped></df-demo-datepicker-deprecated-islamicumalqura-wrapped>
