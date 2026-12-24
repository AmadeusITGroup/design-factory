---
order: 4
---

# Field feedback

## Help, validation and announcements

<df-md-img containmode url="/assets/img/components/autocomplete/accessibility/help_validation_light.webp" darkurl="/assets/img/components/autocomplete/accessibility/help_validation_dark.webp" alt="Autocomplete error explained in text" widthpx="428" heightpx="352" widthpct="100"></df-md-img>

Associate **help and error text** with the input and set aria-invalid when the value is invalid. Announce **meaningful result updates**, including when there are no matches, without interrupting every keystroke. Do not rely on colour alone.

## Unavailable and read-only

<df-md-img containmode url="/assets/img/components/autocomplete/accessibility/unavailable_readonly_light.webp" darkurl="/assets/img/components/autocomplete/accessibility/unavailable_readonly_dark.webp" alt="Disabled and read-only autocomplete" widthpx="992" heightpx="200" widthpct="100"></df-md-img>

Expose the **disabled or read-only state**. Keep read-only values readable. Explain any dependency users can complete to make the field available.

# Keyboard navigation

## Tab and Shift+Tab

<df-md-img url="/assets/img/components/autocomplete/accessibility/keys/tab_shift_tab_light.webp" darkurl="/assets/img/components/autocomplete/accessibility/keys/tab_shift_tab_dark.webp" alt="tab and shift + tab keys" widthpx="528" heightpx="200"></df-md-img>

Move to or away from the input in the **normal page tab order**. **Keep suggestions out of the tab order** and keep clear and remove controls keyboard accessible.

## Up and Down arrows

<df-md-img url="/assets/img/components/autocomplete/accessibility/keys/up_down_light.webp" darkurl="/assets/img/components/autocomplete/accessibility/keys/up_down_dark.webp" alt="arrow up and arrow down keys" widthpx="528" heightpx="428"></df-md-img>

Move the **active suggestion** through the open list with the Up and Down arrows. Scroll it into view and make it visually distinct.

## Enter

<df-md-img url="/assets/img/components/autocomplete/accessibility/keys/enter_light.webp" darkurl="/assets/img/components/autocomplete/accessibility/keys/enter_dark.webp" alt="enter key" widthpx="528" heightpx="200"></df-md-img>

Press Enter to **accept the active suggestion**. In single selection, close the list. In multiple selection, keep existing tags and add the newly accepted value. For custom handling of multiple typed values, see **What you need to do** below.

## Escape and text editing

<df-md-img url="/assets/img/components/autocomplete/accessibility/keys/escape_light.webp" darkurl="/assets/img/components/autocomplete/accessibility/keys/escape_dark.webp" alt="escape key" widthpx="528" heightpx="200"></df-md-img>

**Close the suggestion menu** without unexpectedly discarding the selected value. Preserve **standard text editing keys**, including Space, Left Arrow, Right Arrow, Home and End.

# What you need to do

## Create tags from multiple typed values

If the workflow accepts several values at once, **implement how the input is split and turned into tags**. For example, accept “Nice, Biot, Cannes” on **Enter** and create three tags: **Nice**, **Biot** and **Cannes**. Keep each tag individually removable by keyboard and announce the result to screen reader users.

## Browser autofill support for form fields

Use the right HTML **autocomplete attribute** for personal information, such as **name**, **email**, **tel**, **street-address** or **postal-code**. The browser suggests saved information in its own **native pop-up**, which you cannot style. Designers should specify the expected value for each field, and developers should apply the corresponding attribute.

Autofill reduces repeated typing and errors. Using the correct input-purpose tokens helps meet **WCAG 1.3.5: Identify Input Purpose**.

**Browser autofill** suggests the user’s saved data. The **Autocomplete component** suggests product data, such as airports. For product-data fields, developers should usually use **autocomplete="off"** to avoid competing pop-ups. Keep the correct input-purpose token on fields that ask for personal information.
