---
order: -1
---

# Behavior

## 1. Dynamic filtering

Whenever users select a filter option, **the system automatically updates the results without requiring additional interactions**, such as clicking an 'Apply' button. However, it is essential to be cautious when implementing dynamic filtering, as the real-time updates can potentially **divert users' attention**. This method allows users to make several calls to the server, which can become problematic.

![Dynamic filtering](assets/img/patterns/filtering-and-sorting/behavior_dynamic_filtering.webp)

<df-md-col-2>
<df-md-dos>

- Use this solution when the **number of filters is low** and the filtering task is **not complex**.
- Use the dynamic filtering solution for **single-selection filters**.
- **Provide feedback** to users that the system has taken their action into account: use a progress indicator in the results area. This can be [skeletons](/components/skeleton) or a [spinner](/components/progressindicator), depending on the type of information displayed.
- Consider this solution if your users have an **explanatory approach** to searching.

</df-md-dos>
<df-md-donts>

- Don’t add an action button (‘Apply filters’) when using dynamic filtering.
- Don’t use the dynamic filtering solution if you are providing more than 5 filters.

</df-md-donts>
</df-md-col-2>

## 2. Batch filtering

Batch filtering consists of **adding a validation action** for users once they have selected the filters to be applied. It is often used when the filtering and sorting task **is complex** and requires a lot of effort from users. By making a single call to the system per validation, this approach avoids frustrating users if they tend to select several filters.

![Batch filtering](assets/img/patterns/filtering-and-sorting/behavior_batch_filtering.webp)

<df-md-col-2>
<df-md-dos>

- **Provide a clear action button displayed close to the filters list**. Make sure the wording is easy to understand. We generally use 'Apply' or 'Apply filters'.
- **For vertical filters**, the action button must be displayed **below** the list of filters.
- **For horizontal filters**, the action button should be to the **right** of the filter bar.
- The use of batch filtering is **highly recommended for multi-selection filters**.
- Use batch filtering if your users have **specific refining criteria**.

</df-md-dos>
<df-md-donts>

- Don't consider having a large number of filter categories, as this involves a lot of scrolling in the filter panel.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="info" title="Sorting control placement">

In the examples shown, the sorting option appears on the right-hand side and is not grouped with the filtering fields. It currently behaves dynamically, meaning changes take effect immediately. If you intend to use a batch behavior instead, you should reconsider its placement in the UI to make it clear that the action button applies to it.

</df-md-alert>

# Vertical filters

## 1. Overview

Generally aligned with the left-hand side of the page, the vertical filter panel offers users **optimal filter management**. This model is used when filters have an impact on the entire page, and filtering and sorting are **essential** for an ideal search and results reading experience.

![Vertical filtering overview](assets/img/patterns/filtering-and-sorting/vertical_overview.webp)

1. **Total results**: the number is updated according to the selection.
2. **Filter categories**: it groups several filters.
3. **'Clear all' button**: it deletes the selected filters at once and updates the results area.
4. **Number of filters activated**: close to the category label, it is adapted in real-time.
5. **Number of related results**: highlighted in grey in brackets.
6. **'Apply filters' button**: activates the filters and starts updating the results.

<df-md-col-2>
<df-md-dos>

- Use the vertical layout if you have a **large number of filters**.
- The vertical panel can be fixed or collapsible. If it is collapsible, make sure that the button that triggers it is **close**.
- The side panel needs space, so make sure it fits in with the rest of the elements on the page.

</df-md-dos>
<df-md-donts>

- Don't hide access to the filter panel under progressive disclosure and ensure that it is easily accessible.

</df-md-donts>
</df-md-col-2>

## 2. Structure

### 2.1. Show more/show less

Be careful when you decide to hide filters under a 'Show more'. **Consider it if you really need to hide a large number of filters**. Generally, when this solution is used, only 5 filters are shown. You should give priority to the filters displayed by default, so that your users don't have to make extra clicks. If the filters can't be classified by priority, it is advisable to avoid the 'show more' solution.

![Vertical filtering Show more/show less](assets/img/patterns/filtering-and-sorting/vertical_structure_1.webp)

### 2.2. Accordions

It's important to organize your filters correctly in the panel to make them easier to use and read. Display the **most relevant** filter categories according to the context of your product and, above all, the needs of your users. It is recommended to use [accordions](/components/accordion/overview) as containers which can be closed when there are a lot of filter categories. If the panel is not overloaded and the number of filters is low, you can display just the category title.

![Vertical filtering Show more/show less accordion](assets/img/patterns/filtering-and-sorting/vertical_structure_2.webp)

<df-md-alert type="warning">

Both 'show more' and accordions are two ways to manage filter display. **Please choose only one option to avoid users confusion.**

</df-md-alert>

# Horizontal filters

## 1. Overview

The filter bar appears **above** the results area. It consists mainly of dropdowns or other filter fields. Note that users do not have access to the list of available filters, as dropdowns are closed by default.

![Overview](assets/img/patterns/filtering-and-sorting/horizontal_overview.webp)

1. **Field** where users can make their selection.
2. **'Apply' button**: activates the filters and starts updating the results. It can be a primary or secondary button, depending on the importance of the task.
3. **Sort option**: always placed at the far right of the filter bar.
4. **Tags**: they summarize the applied filters.
5. **'Clear all' button**: deletes the selected filters at once.

<df-md-col-2>
<df-md-dos>

- Keep the action buttons ('Apply filters' and 'Clear all') next to the filters selection area.
- Position the sort field on the right-hand side of the filter panel.

</df-md-dos>
<df-md-donts>

- We strongly advise against overloading the filter bar with several selects. If you are using a large number of filters, consider the vertical solution.
- It's not advisable to apply a filter by default, but if you do, **make sure that the interface provides the right feedback** to users, showing them which filter is active.

</df-md-donts>
</df-md-col-2>

## 2. Single-select

The single selection solution can be used when only one option can be selected from each filter dropdown list.

<df-md-dos image="assets/img/patterns/filtering-and-sorting/horizontal_single_select.webp" image-alt="Single select">

- Provide a 'Clear filters' option to delete the selected filters at once and **restore the default display of results**.
- If you only offer single-select filters, then there's no need to use the tag solution, as the dropdowns already display the selected option.

</df-md-dos>

<df-md-dos image="assets/img/patterns/filtering-and-sorting/horizontal_single_select_b.webp" image-alt="Single select alternative">

- When users click on the select, a panel opens where they can make their selection.
- If you are using batch filtering, then after the user selects an option, the panel closes and shows the selected option. To activate the filter, the user must press the validation button.
- If you are using dynamic filtering, then after the user selects an option, the panel closes, and updates directly the results.
- Always find a way to display the selected option when the panel is closed.

</df-md-dos>

## 3. Multi-select

The multi-selection solution can be used when several options can be selected from each filter dropdown list.

<df-md-dos image="assets/img/patterns/filtering-and-sorting/horizontal_multi_select.webp" image-alt="Multi select">

- When using multi-select, we recommend using the tag solution to summarize the filters selected: you can choose to display them in the dropdown or below the filter bar. If you opt for the second solution, highlight the number of options selected in the drop-down list.
- Allow users to delete their selection all at once from the dropdown: use the cross icon.
- It is preferable to use batch filtering for multi-select: provide an 'Apply filters' button.

</df-md-dos>

## 4. With search bar

Adding a search bar allows users to find data more quickly and accurately.

<df-md-dos image="assets/img/patterns/filtering-and-sorting/horizontal_with_search_bar.webp" image-alt="With search bar">

- If there isn't enough space for the filters and the search bar on the same line, then place the search bar **above** the filters.
- In a dynamic filtering context, it is not necessary to add a button to the search bar, as users can make their selection directly in the search bar panel.

</df-md-dos>
<df-md-alert type="info">

You can refer to the [search pattern](/patterns/search-pattern/overview#search-bar) for more details.

</df-md-alert>

# Guidelines

## 1. Tags

The tag solution is a good way of **displaying active filters or active categories**. Generally, tags are used for **multi-select filtering**, but if you’re offering other selection modes in the same filtering system, then make sure you provide tags for single select as well to be consistent and not disrupt the user experience.

<df-md-col-item>

![Tags](assets/img/patterns/filtering-and-sorting/guidelines_tags.webp)

</df-md-col-item>

At the same time, **they allow users to control their selection and deselection**: that’s why you need to use removable tags. In the context of vertical filters, you also have the option of displaying the tags aligned just above the result area.

## 2. Clear filters

The 'Clear all' button is always near the filtering area. It allows the removal of all the selected filters at once. Having a dynamic behavior, the 'Clear all' button will update the results, displaying all of them. The 'Clear all' button placement will depend on your filtering elements disposition and the solution you are providing. Here are some use case examples:

<df-md-dos>

- If you are using **batch filtering** and you are providing an 'Apply filters' button, it is advisable to display the 'Clear all' button next to it in order to keep the actions in the same area.
- If you are using **dynamic filtering** and have decided to opt for the tag solution, you can consider displaying the 'Clear all' button next to the tags.

</df-md-dos>

## 3. Give users feedback

The filter panel can quickly become complex to use, so it's important to provide relevant information that can help users better understand the impact of their actions.

<df-md-col-item>

![Hide information](assets/img/patterns/filtering-and-sorting/guidelines_show_less.webp)

</df-md-col-item>

<df-md-col-2>
<df-md-dos>

- **Display the number of results that match with each filter** next to their label. This will give users an initial idea of the number of results available.
- **Highlight the number of filters activated** using badges inside the accordions. If it's single selection or range selection, then display '1'. If no filter is selected, then do not display a badge.
- You can decide to **display the number of total results** within your panel itself, but there are other solutions, such as displaying this information just above the results area.

</df-md-dos>
<df-md-donts>

- If no filter is selected, then do not display a badge.

</df-md-donts>
</df-md-col-2>

# Accessibility

### [1.1.1 Non-text content](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#text-equiv)

This guideline requires providing **alternative text for images or other non-text content** within results. It ensures that individuals using screen readers or other assistive technologies can understand the content and context of search results.

### [1.3 Adaptable](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#content-structure-separation)

This guideline emphasizes the need for **filtering functionality to be usable and understandable when presented in different formats**, such as on different devices or using different assistive technologies.

### [2.1 Keyboard accessible](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation)

This guideline requires that filtering functionality be **operable using a keyboard alone**, without relying on mouse or touch interactions. Users should be able to navigate to the filters and activate them using only the keyboard. Provide clear focus indicators and ensure they are visible and distinguishable.

### [3.1 Readable](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#meaning)

This guideline highlights the importance of using markup and coding techniques that facilitate proper parsing and presentation of results. **It ensures that assistive technologies can access and convey the results accurately to users.**

# Related components

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/accordion"></df-md-card>
<df-md-card link="/components/tag"></df-md-card>
<df-md-card link="/components/button"></df-md-card>
<df-md-card link="/components/checkbox"></df-md-card>
<df-md-card link="/components/datepicker"></df-md-card>
<df-md-card link="/components/progressindicator"></df-md-card>
<df-md-card link="/components/radio"></df-md-card>
<df-md-card link="/components/select"></df-md-card>
<df-md-card link="/components/slider"></df-md-card>
<df-md-card link="/components/toggle"></df-md-card>
</div>
