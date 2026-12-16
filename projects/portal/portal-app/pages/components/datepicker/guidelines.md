---
order: 1
---

# Anatomy

A Datepicker brings **date entry and calendar selection** together. Its input can stand alone when closed; the calendar adds context when people need it.

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/anatomy_light.webp" darkurl="/assets/img/components/datepicker/guidelines/anatomy_dark.webp" alt="Datepicker anatomy" widthpx="938" heightpx="908" widthpct="100"></df-md-img>

- **Label (1):** Names the date people are choosing. Keep it visible rather than relying on a placeholder.
- **Input and calendar icon (2):** The input shows a value or the YYYY-MM-DD format placeholder. The icon identifies the calendar entry point.
- **Navigation (3):** Previous and next controls move through the active period. In the double-selector layout, separate month and year buttons open the corresponding chooser; selecting a year leads to months, then back to dates.
- **Calendar (4):** Weekday headings give dates their context. Day cells can show selection, a range, today and unavailable dates.

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/anatomy2_light.webp" darkurl="/assets/img/components/datepicker/guidelines/anatomy2_dark.webp" alt="Datepicker calendar anatomy" widthpx="1060" heightpx="974" widthpct="100"></df-md-img>

- **Month and year selector entry (5):** Opens the month or year selector.
- **Week day (6):** Displays the days of the week. The week can start on Monday or Sunday, depending on the configuration.
- **Week number (7):** is optional. It displays the corresponding week number.
- **Special day (8):** Highlights a specific date, such as a public holiday or another important day.
- **Today (9):** Indicates the current day.
- **Footer (10):** is optional and provides a slot for actions related to the date selection task.

# When to use

Use a Datepicker when **seeing the week or comparing nearby dates** helps people make a choice, for example, choosing a departure date, a stay, or a reporting period.

<df-md-col-2>
<df-md-dos>

- Use a calendar for dates close to today or for a period that benefits from **visual context**.
- Choose a **range configuration** when the start and end belong to the same task.

</df-md-dos>
<df-md-donts>

- Don’t make people step through many months to enter a **date they already know**, such as a date of birth.
- Consider **direct date entry** or separate date fields instead.

</df-md-donts>
</df-md-col-2>

# Input configurations

## Single input

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/single_input_light.webp" darkurl="/assets/img/components/datepicker/guidelines/single_input_dark.webp" alt="Datepicker single input" widthpx="1204" heightpx="864" widthpct="100"></df-md-img>

For **one date**, such as a departure or an appointment. The Date field remains compact when closed; an opened calendar gives the day a place in the month.

## Range input

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/range_input_light.webp" darkurl="/assets/img/components/datepicker/guidelines/range_input_dark.webp" alt="Datepicker range input" widthpx="1232" heightpx="856" widthpct="100"></df-md-img>

For a **start and end date** that people may need to read or edit separately. Use the **From and To** variant to make the order clear.

<df-md-alert type="warning">

**Keep the labels “From” and “To” unchanged**. They clearly identify the start and end dates of the range and ensure a consistent order.

</df-md-alert>

## Single range input

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/single_range_input_light.webp" darkurl="/assets/img/components/datepicker/guidelines/single_range_input_dark.webp" alt="Datepicker single range input" widthpx="1232" heightpx="856" widthpct="100"></df-md-img>

For a period shown in **one compact control**. Keep both endpoints easy to distinguish and preserve the **From → To** reading order.

<df-md-alert type="warning">

**Keep the labels “From” and “To” unchanged**. They clearly identify the start and end dates of the range and ensure a consistent order.

</df-md-alert>

<df-md-col-2>
<df-md-dos>

- Keep **related start and end dates together**.
- Use the **same date format** for both endpoints and make their labels visible.

</df-md-dos>
<df-md-donts>

- Don’t use **two unrelated single-date controls** when people are choosing one period.
- Avoid **mixing formats** or leaving the order of the dates unexplained.

</df-md-donts>
</df-md-col-2>

# Calendar composition

The calendar is built from **navigation, weekday headings and a grid of dates**. Use the **supplied composition** rather than arranging individual days by hand.

## Small, Medium and Large

Choose Size on Datepicker, rather than scaling the illustration. Inputs, date cells, calendar labels, navigation and footer actions follow the selected size. Behavior and available configurations stay consistent.

### Small

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/size_small_light.webp" darkurl="/assets/img/components/datepicker/guidelines/size_small_dark.webp" alt="Datepicker small size" widthpx="612" heightpx="762" widthpct="100"></df-md-img>

Compact forms and dense layouts.

### Medium

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/size_medium_light.webp" darkurl="/assets/img/components/datepicker/guidelines/size_medium_dark.webp" alt="Datepicker medium size" widthpx="696" heightpx="864" widthpct="100"></df-md-img>

Standard form density and everyday date entry.

### Large

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/size_large_light.webp" darkurl="/assets/img/components/datepicker/guidelines/size_large_dark.webp" alt="Datepicker large size" widthpx="864" heightpx="1056" widthpct="100"></df-md-img>

More spacious fields and calendar controls.

## Date, month and year: how the views connect

### Selecting a date

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/select_date_light.webp" darkurl="/assets/img/components/datepicker/guidelines/select_date_dark.webp" alt="Datepicker selecting a date" widthpx="1664" heightpx="768" widthpct="100"></df-md-img>

Select a date in the calendar to set the value. The selected date is highlighted briefly while closing the datepicker menu selection. The input is automatically updated with the corresponding date.

### Change month

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/change_month_light.webp" darkurl="/assets/img/components/datepicker/guidelines/change_month_dark.webp" alt="Datepicker change month" widthpx="1928" heightpx="808" widthpct="100"></df-md-img>

Select the month in the Date view to open the month selector. Choose a month to display its dates while keeping the currently selected year. Selecting a month only changes the calendar view, it does not select a date.

### Change year

Select the year in the Date view to open the year selector. Choose a year to continue to the month selector, then select a month to return to the Date view. Selecting a year or month only changes the calendar view. A date is selected only when the user chooses a day.

<df-md-alert type="info" title="For use cases such as date of birth, the year panel should open on a relevant range of years rather than starting from the current year.">

As future dates are not valid, they should not be displayed as the starting point of the year selection. For example, opening the panel with 2026 as the first visible year creates unnecessary navigation because this range is unlikely to contain the value the user needs.

</df-md-alert>

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/change_year_light.webp" darkurl="/assets/img/components/datepicker/guidelines/change_year_dark.webp" alt="Datepicker change year" widthpx="1312" heightpx="1552" widthpct="100"></df-md-img>

## One, two or three visible months

Desktop compositions can show **one, two or three months** while **One month** suits a focused date choice.

**Two months** help people compare nearby dates. Only use **three months** when the task needs the extra context.

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/visible_months_light.webp" darkurl="/assets/img/components/datepicker/guidelines/visible_months_dark.webp" alt="Datepicker one and two visible months" widthpx="1232" heightpx="712" widthpct="100"></df-md-img>

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/visible_months_three_light.webp" darkurl="/assets/img/components/datepicker/guidelines/visible_months_three_dark.webp" alt="Datepicker three visible months" widthpx="1637" heightpx="666" widthpct="100"></df-md-img>

# Day states

Use the day-cell states to distinguish available dates, selection and context.

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/day_states_light.webp" darkurl="/assets/img/components/datepicker/guidelines/day_states_dark.webp" alt="Datepicker day states" widthpx="1576" heightpx="328" widthpct="100"></df-md-img>

- **Default and hovered** shows an available date and its pointer-over treatment.
- **Selected and range date** identifies a chosen date; range date provides the visual treatment for dates within a period.
- **Week number** provides a week reference; it is not a date to select.
- Not current month keeps adjacent-month dates visible without implying that they are disabled.
- **Disabled and blank cannot be selected.** Disabled marks an unavailable day. Blank is an empty cell used to complete the grid, not a date value.

<df-md-alert type="warning">

A **selected date is not the same as today**, and a date outside the current month is **not necessarily unavailable**.

</df-md-alert>

# Disabled and invalid fields

**Disabled,** the form field component that datepicker uses have a **disabled variant**. When it’s disabled, the datepicker is close by default and can not be opened.

**Error is more a design recommendation** as datepicker has **no error root state**. Use the **Form Field error** for an invalid value, with a specific message and a way to correct it. Define the actual validation rules in your product.

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/field_states_light.webp" darkurl="/assets/img/components/datepicker/guidelines/field_states_dark.webp" alt="Datepicker disabled and invalid fields" widthpx="1050" heightpx="316" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Keep an **invalid date editable**.
- Explain what went wrong and **how to fix it.**

</df-md-dos>
<df-md-donts>

- **Don’t disable a field to indicate an error**.

</df-md-donts>
</df-md-col-2>

# Responsive behaviour

Adapt the calendar to the space without losing context. On small screens, prefer **one clearly readable month** over a compressed multi-month view.

**Show one readable month at a time.** The current mobile calendar composition uses separate month and year selectors, a selected-date summary and footer actions. Small, Medium and Large are available; choose a size that fits without compressing the calendar.

<df-md-img containmode url="/assets/img/components/datepicker/guidelines/mobile_light.webp" darkurl="/assets/img/components/datepicker/guidelines/mobile_dark.webp" alt="Datepicker responsive behaviour" widthpx="950" heightpx="1800" widthpct="100"></df-md-img>

# Content/UX writing guidelines

<df-demo-alert-ux-guidelines />
