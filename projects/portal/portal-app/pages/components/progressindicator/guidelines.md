---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/progressindicator/guidelines/anatomy_progress_bar_light.webp" darkurl="/assets/img/components/progressindicator/guidelines/anatomy_progress_bar_dark.webp" alt="Progress bar anatomy" widthpx="938" heightpx="370" widthpct="100"></df-md-img>

- **Title (1):** A brief title of the purpose of the progress bar.
- **Description (2):** Primarily used to provide additional information about the progress, such as data transferred, items processed, or time remaining. It can also display a short message that gives context about the ongoing operation.
  Examples: 2.4 MB of 48 MB, 24 of 36 files uploaded, 120 of 250 records processed, About 2 minutes remaining.
- **Bar (3):** The progress indicator bar serves as a visual cue to show users how much of a task has been completed. It helps in tracking progress, providing a sense of accomplishment as users move closer to their goal.

<df-md-img containmode url="/assets/img/components/progressindicator/guidelines/anatomy_loader_light.webp" darkurl="/assets/img/components/progressindicator/guidelines/anatomy_loader_dark.webp" alt="Loader anatomy" widthpx="534" heightpx="328" widthpct="100"></df-md-img>

- **Loader (1):** Circle completed by the Amadeus logo. The loader is animated, providing the information that something is happening, loading.
- **Title (2):** A brief title of the purpose of the loader.

<df-md-img containmode url="/assets/img/components/progressindicator/guidelines/anatomy_spinner_light.webp" darkurl="/assets/img/components/progressindicator/guidelines/anatomy_spinner_dark.webp" alt="Spinner anatomy" widthpx="386" heightpx="208" widthpct="100"></df-md-img>

- **Spinner (1):** Circle that is animated to show the user there is a loading state.

# Progress indicator configurations

## Progress bar

Use a progress bar when the system can communicate **meaningful progress toward completion**.

When progress reaches 100%, keep the completed state visible briefly when useful before removing the indicator or displaying the resulting content. Avoid leaving a progress indicator at 100% while additional processing is still happening.

<df-md-img containmode url="/assets/img/components/progressindicator/guidelines/progress_bar_light.webp" darkurl="/assets/img/components/progressindicator/guidelines/progress_bar_dark.webp" alt="Progress bar" widthpx="526" heightpx="250" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use progress to reflect the **actual advancement** of the operation when this information is available.
- **Keep the indicator visible** while the operation is ongoing.
- Add a short description when the surrounding context does not make the operation **clear**.
- Use it when the progress is longer than **4 seconds.**
- Place the progress indicator **close to the content or action it represents**. When a progress bar applies to a section or group of content, position it **above** the related content whenever possible.

</df-md-dos>
<df-md-donts>

- Don't show arbitrary progress that does not reflect the actual operation.
- Don't use a progress bar simply as decoration for an **indeterminate loading state,** use indeterminate configuration instead.

</df-md-donts>
</df-md-col-2>

## Indeterminate

When the system **cannot determine the amount of progress remaining**, communicate the operation as in progress rather than providing an artificial percentage.

You may combine the indicator with meaningful status information when necessary. **The information should describe the ongoing operation** without suggesting a level of completion the system does not know.

<df-md-img containmode url="/assets/img/components/progressindicator/guidelines/indeterminate_light.webp" darkurl="/assets/img/components/progressindicator/guidelines/indeterminate_dark.webp" alt="Indeterminate progress bar" widthpx="526" heightpx="194" widthpct="100"></df-md-img>

## Loader

Use the loader when an operation is in progress but a **meaningful amount of completion cannot be provided.**

It’s for short, indeterminate processes where the main information users need is that the system is still working.
We can use **it if the content behind is unsure unlike the skeleton component.**

<df-md-img containmode url="/assets/img/components/progressindicator/guidelines/loader_light.webp" darkurl="/assets/img/components/progressindicator/guidelines/loader_dark.webp" alt="Loader" widthpx="880" heightpx="328" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use loader if process takes between **1-4 seconds** (a research study found that most users' tolerable wait time is **4 seconds**)

</df-md-dos>
<df-md-donts>

- Don't use it to communicate measurable progress when a progress bar can **provide more useful information.**
- **Don't display multiple indicators** for the same operation.

</df-md-donts>
</df-md-col-2>

## In a button

Use the progress indicator dedicated for the button when processing is **directly related to the action triggered by that button**.

The progress state provides immediate feedback that the action has been received and is being processed.

<df-md-img containmode url="/assets/img/components/progressindicator/guidelines/in_a_button_light.webp" darkurl="/assets/img/components/progressindicator/guidelines/in_a_button_dark.webp" alt="Progress indicator in a button" widthpx="992" heightpx="224" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

</df-md-dos>
<df-md-donts>

- Don't add a separate Progress indicator when the processing **only concerns the button action**.
- **Don't remove the label** and leave users with an unexplained spinner when an icon can be replaced by it.

</df-md-donts>
</df-md-col-2>

## Loader at page level

Communicate that an application wide operation is in progress when the experience cannot yet be used safely. Use the loader at page level only when loading affects the whole experience, not a single button or section.

**If the content behind is expected, always use the skeleton, if it’s not use the loader.**

<df-md-img containmode url="/assets/img/components/progressindicator/guidelines/loader_page_light.webp" darkurl="/assets/img/components/progressindicator/guidelines/loader_page_dark.webp" alt="Loader at page level" widthpx="1828" heightpx="1024" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Communicate that an application-wide operation is in progress when the experience cannot yet be used safely.
- Use the loader at page level only when loading affects the whole experience, not a single button or section and **only if the content is not predictable.**

</df-md-dos>
<df-md-donts>

- Don't use the Loader at page level for a single button action or an independently loading panel.

</df-md-donts>
</df-md-col-2>

# Content/UX writing guidelines

<df-demo-alert-ux-guidelines />
