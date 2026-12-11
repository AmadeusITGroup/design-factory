---
order: -1
---

# Anatomy

## 1. Global View

<df-md-col-item>

![Anatomy of search](assets/img/patterns/search/anatomy_search.webp)

</df-md-col-item>

The search pattern is composed of several elements:

1. **User query**: text or keywords entered by a user to search for specific information.
2. **Search bar**: [input](/components/input) field with a button, where users can enter their queries.
3. **Suggestions**: recommended options presented to users when they enter their search queries.
4. **Result display**: outcome or information that users see displayed when they receive responses to their search queries.
5. **Close button**: allows users to quickly and easily delete their entries.
6. **Submit button**: trigger that users click to send their queries.

## 2. Containers

The position of the search bar depends on user needs, the importance of the search bar, and the type of data to be searched. Place the search bar where users expect to find it, so that it is easily visible and accessible.

### 2.1. In the header

The search bar in the header allows users to quickly search the entire website.

<df-md-dos image="assets/img/patterns/search/anatomy_in_the_header.webp" image-alt="Search in header option 1">

**Usage**

- Ensure consistent placement of the search bar across all pages: it should be easily accessible and remain in the **same location** when users navigate between pages.
- If the search is a **secondary** or **help** option, the ideal placement of the search bar is the right-hand corner, where users generally find it.

**Components**

- Use the [quick action search](/components/topnav/developer#quick-actions) of the topnav component.

</df-md-dos>

### 2.2. Contextual search

Contextual search functionality enables users to search for precise content within a specific context or webpage. Rather than performing a general search across an entire website or application, it is tailored to refine and narrow down search results within the particular page or section the user is engaged with.

<df-md-col-item>

![Contextual search](assets/img/patterns/search/anatomy_contextual.webp)

</df-md-col-item>

<df-md-col-2>
<df-md-dos>

**Usage**

- Ensure that the search bar is positioned **directly above the relevant content** on which it has an impact.
- Don't display autocomplete to refine information already visible on the screen.
- **Use a clear placeholder** for the search bar that explains what users can search for.

**Components**

- Use the [sidenav](/components/sidenav/overview) component with search input.

</df-md-dos>
<df-md-donts>

**Usage**

- Don't hide the search bar.

</df-md-donts>
</df-md-col-2>

### 2.3. In the entire page

This case applies when the search is a primary task. It usually represents a starting point in the navigation, and is commonly found on the home page.

<df-md-dos image="assets/img/patterns/search/anatomy_entire_page.webp" image-alt="Search entire page">

**Usage**

- As search is considered the main task, the Submit button is a **primary** one.
- The search bar must always be visible and accessible, so users can easily modify their entries.

**Components**

- Use the large [input](/components/input) size and the large [button](/components/button) size.

</df-md-dos>

---

# Search bar

## 1. Width

The width of the search bar should be large enough.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/search/search_bar_width_do.webp" image-alt="Width DOs">

- Ensure that the search bar can **contains at least 30 characters**.
- Keep the search bar size the same on all relevant pages.

</df-md-dos>
<df-md-donts image="assets/img/patterns/search/search_bar_width_dont.webp" image-alt="Width DON'Ts">

N/A

</df-md-donts>
</df-md-col-2>

## 2. Visibility

Make sure the search bar is easily recognizable among the other elements. Hiding the search field may result in a feature that is never used, as users may not see it.

<df-md-dos image="assets/img/patterns/search/anatomy_in_the_header.webp" image-alt="Visibility">

**Usage**

- Make sure there is enough contrast between the search bar and the element behind it.

</df-md-dos>

<df-md-alert type="info" title="Mobile and small devices">

Use the icon only on mobile and small devices, **except if the search is a main task**. When users click on the search icon, the search field that appears should be responsive and expand across the entire width of the mobile screen.

</df-md-alert>

## 3. Buttons

It's **highly recommended** to include a clearly visible button, as some users are unaware that they need to press Enter to submit their request.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/search/search_bar_buttons_do.webp" image-alt="Search bar buttons DO">

- Remember that the left-aligned search icon is not a button, but a guide.
- Use the default input size.

</df-md-dos>
<df-md-warning image="assets/img/patterns/search/search_bar_buttons_warn.webp" image-alt="Search bar buttons Warning">

- Only use a search bar without a button if the result panel is displayed just below it, such as an [autocomplete](/components/autocomplete) feature. In this case, user selection will conduce to the result.

</df-md-warning>
</df-md-col-2>

<df-md-alert type="info" title="Primary and secondary submit button">

Choose the right button according to the importance of the search task.

- Use a **primary button** if the search task is a main task.
- Use a **secondary button** if the search task is a secondary function.

</df-md-alert>

## 4. Good practices

Provide erase option to users.

<df-md-col-item>

![Good practice DO](assets/img/patterns/search/search_bar_good_practices_do.webp)

</df-md-col-item>

<df-md-col-2>
<df-md-dos>

**Usage**

- Give control to users and allow them to easily erase their entry by clicking on the cross icon.
- The cross button is supposed to clear the field content, so if you're using an auto-activated search, clearing the query will naturally clear the search and display a default status page.

</df-md-dos>
<df-md-donts>

**Usage**

- Don't show the icon if the search field is empty, otherwise it will increase user confusion.

</df-md-donts>
</df-md-col-2>

The search bar does not have a label; the **placeholder is mandatory**.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/search/search_bar_good_practices_do_2.webp" image-alt="Good practice DOs">

- The most common practice is to start the placeholder with the term "Search". Then you can specify the types of information that users can search for (example: “Search for a booking file”).

</df-md-dos>
<df-md-donts image="assets/img/patterns/search/search_bar_good_practices_dont.webp" image-alt="Good practice DON'Ts">

- Never provide a search bar without a placeholder.

</df-md-donts>
</df-md-col-2>

## 5. Scope filter

Including a scope filter option within the search bar enables users to refine their search results using specific criteria, enhancing the efficiency of finding desired content. It can be used in precise use cases since it limits the search to a specific category.

<df-md-dos image="assets/img/patterns/search/search_bar_scope_filter.webp" image-alt="Scope filter">

**Usage**

- As the scope filter is applied as part of a contextual search and not global search, it’s not placed in the header. However, you can opt for the scope filter solution if your global search involves several databases.
- Avoid using a scope filter for small database or if filter options don’t include a large number of results: the [autocomplete](/components/autocomplete) solution will be sufficient.
- Be transparent with users and tell them how many items there are.
- The "All" option should be selected by default, as the use of the scope filter is optional. So, if users don't select a filter option, it won't affect the rest of the search process.

**Component**

- Use the [input](/components/input) component.

</df-md-dos>

---

# Behavior

## 1. Triggered search

The search process requires a user action to be launched.

<df-md-col-2>
<df-md-col-item>

![Triggered search option 1](assets/img/patterns/search/behavior_triggered_search_1.webp)

</df-md-col-item>
<df-md-col-item>

![Triggered search option 2](assets/img/patterns/search/behavior_triggered_search_2.webp)

</df-md-col-item>
</df-md-col-2>

<df-md-dos>

**Usage**

- The search is triggered either by an **action button** or by the **user's selection** from the results list. Make sure you provide at least one of these elements.
- It's recommended to use triggered search for search forms and complex searches, especially if the task has a consequent impact or if the fields' completion is long.

</df-md-dos>

## 2. Auto-activated search

Auto-activated search provides users with results while they are entering a query. In this way, **results are updated in real-time** and the system takes all modifications into account.

<df-md-col-item>

![Auto activated search](assets/img/patterns/search/behavior_auto_activated_search.webp)

</df-md-col-item>

<df-md-col-2>
<df-md-dos>

**Usage**

- Take into account the characteristics, needs, and preferences of your users. Evaluate if the instant display of search results improves their overall search experience.
- Design the user interface to provide **clear visual feedback during the auto-activated search process**. Use the [progress indicator](/components/progressindicator) or the [skeleton](/components/skeleton) component depending on the type of results.
- Use visual cues to clearly **distinguish between search suggestions and actual search results**, minimizing any potential confusion for users.

</df-md-dos>
<df-md-warning>

**Usage**

- Keep in mind that auto-activated search may not be the best option for certain user groups or complex search situations.

</df-md-warning>
</df-md-col-2>

## 3. Suggestions display

Suggestions play an essential role in a search system, enhancing the user experience, saving time, improving search accuracy and facilitating exploration.

<df-md-col-item>

![Suggestions display desktop](assets/img/patterns/search/behavior_suggestions_display.webp)

</df-md-col-item>

<df-md-col-2>
<df-md-dos>

**Usage**

- The suggestion list may hide part of the content page. Make sure it disappears when users leave the search field.
- Limit the display to 10 results.
- If you're offering different types of suggestions, it's recommended to categorize them: you can include a title category.

**Component**

- Follow the [autocomplete](/components/autocomplete) component guidelines.

</df-md-dos>
<df-md-warning>

**Usage**

- Suggestions must lead to existing results. The aim is to avoid interrupting users' task and the frustration that could lead to failure.

</df-md-warning>
</df-md-col-2>

---

# Complex search

## 1. Search panel

The search panel is composed of several fields organized in a form that extracts precise results from a large database. By structuring the search interface with multiple fields, users can input their search queries with more specificity, tailoring the results to their specific needs.

<df-md-col-item>

![Search panel](assets/img/patterns/search/complex_search_panel.webp)

</df-md-col-item>
<df-md-col-2>
<df-md-dos>

**Usage**

- The search form must be efficient, perfectly ordered, and involve the right search fields: follow the [form pattern](/patterns/form-pattern/overview) guidelines.

</df-md-dos>
<df-md-donts>

**Usage**

- Avoid using auto-activated search for complex searches.

</df-md-donts>
</df-md-col-2>

## 2. Advanced search

Advanced parameters in search have a clear purpose: **they give users more control and flexibility when refining their search queries**. By using these parameters, users can specify additional criteria and constraints to narrow down their search results and obtain more precise and relevant information.

<df-md-col-item>

![Advanced Search option 1](assets/img/patterns/search/complex_advanced_search_1.webp)

</df-md-col-item>

<df-md-col-2>
<df-md-dos>

**Usage**

- Ensure that users can easily **close** advanced parameters, whatever the display type (collapse, modal, side panel).
- Make sure that the submit button remains easily accessible when the collapse is open.
- Make sure the ‘Clear all” button is far away from the submit button.

</df-md-dos>
<df-md-donts>

**Usage**

- Avoid including **mandatory fields** in advanced parameters.

</df-md-donts>
</df-md-col-2>

---

# Results display

## 1. Global view

<df-md-col-item>

![Global View](assets/img/patterns/search/results_global_view.webp)

</df-md-col-item>

1. **User query**: it must remain readable and accessible even if the results are displayed.
2. **Total results**:it highlights the number of results. It must be adapted if the filters are activated. This information must be close to the results list.
3. **Results**: they must be displayed in a way that allows the best readability.
4. **Filtering and sorting**: they allow users to refine results. Follow the [filtering and sorting pattern](/patterns/filtering-and-sorting-pattern/overview) for more guidelines.
5. **Pagination**: usually placed at the bottom of the page, it allows users to navigate between the different result pages. You can also allow users to select the number of results they want to see per page.

## 2. Default state

The default state of the results area shouldn't be empty. Depending on users' needs and the search purpose, define the relevant default state:

<df-md-col-2>
<df-md-col-item>

![Default state option 1](assets/img/patterns/search/results_default_state_1.webp)

</df-md-col-item>
<df-md-col-item>

![Default state option 2](assets/img/patterns/search/results_default_state_2.webp)

</df-md-col-item>
</df-md-col-2>
<df-md-dos>

**Usage**

- You can choose to display the entire database or part of it while remaining clear about what is in it (recent updates, last viewed, or suggestions).
- If your database is too long to display and it doesn't make sense to display it all, you can provide **a default message** that will serve as a guide to direct users in their search.

</df-md-dos>

## 3. Results not found

Due to a lack of precision or an input error, the search may be unsuccessful and no results found. It's important to provide an informative message where users expect to find results.

<df-md-dos>

**Usage**

- Remind them what their entry was: thanks to this re-reading, they may be able to identify the error themselves.
- Provide at least one solution, which could be a list of similar results, a correction, etc.

</df-md-dos>

## 4. Layout

The display types matters and impacts how users read and understand the results. Choose the layout that suits the type of content you’re displaying.

<df-md-col-2>
<df-md-dos title="List" image="assets/img/patterns/search/results_layout_list.webp" image-alt="Layout list">

**Usage**

- The space is adapted for **detailed** and **textual** elements such as title and description.
- For left-to-right reading users, the list view is scanned from left to right. **Place the most important element on the left for quick visibility**. The opposite applies to right-to-left reading users.
- Preferred by users who want to **search**.

</df-md-dos>
<df-md-dos title="Grid" image="assets/img/patterns/search/results_layout_grid.webp" image-alt="Layout grid">

**Usage**

- Grid view displays the content in two or more columns.
- It is limited in terms of textual elements but perfect for **images**.
- Preferred by users who want to **explore**.

</df-md-dos>
</df-md-col-2>

<df-md-alert type="tip">

If it's relevant, give users control and allow them to switch between both views by clicking on a button.

</df-md-alert>

### Table

Displaying results in a table format offers distinct benefits. It presents information in a structured and organized manner, facilitating effortless scanning and comparison. Tables also offer **customization options**, allowing users to sort, filter, and manipulate data according to their needs.

<df-md-dos image="assets/img/patterns/search/results_default_state_1.webp" image-alt="Layout table">

**Usage**

- Make sure every variable has a label.
- Principal columns are displayed to the left of the table.

<!-- TODO uncomment once the next-gen table is done -->
<!-- - Follow the [table](/components/table) component guidelines. -->

</df-md-dos>

<df-md-alert type="info" title="Filtering and sorting">

To refine results, users need [filtering and sorting](/patterns/filtering-and-sorting/) options. See the associated pattern for more details.

</df-md-alert>

## 5. Search progress

Results can take a long time to appear, so users are confronted with this variable waiting time. It is therefore important to provide them with feedback on the progress of their search.

<df-md-dos>

**Usage**

- If it's about loading **results**, then place it where they're supposed to be displayed.
- If it's loading search **suggestions**, then it should appear inside the suggestion panel.
- Finally, if it's loading the **user's query**, then it should appear inside the search bar, centered to the right.
- Provide the percentage of progression when it makes sense.

**Component**

- Use the [progress indicator](/components/progressindicator/overview) component.

</df-md-dos>

# Search on mobile

To ensure that the search feature is effectively incorporated into your app, it is essential to design the search bar in a manner that is easily noticeable and identifiable by users.

- It's recommended to display a full search bar rather than using a purely icon-based approach that increases the cost of interaction.
- Include a search **submit button** to the search bar even if the majority of users press the 'Enter' key on their keyboard.
- Include an easy **delete option** that allows users to quickly delete their entry. Use the cross icon in the search field.
- **Display results in a mobile-friendly format: optimize the layout and the typography**.
- If you are using a **search form**, ensure that the fields will fit all devices. Follow the [form pattern](/patterns/form-pattern/overview) guidelines.

---

# Accessibility

### [1.1.1 Non-text content](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#text-equiv-all)

This guideline requires providing **alternative text for images or other non-text content** within search results. It ensures that individuals using screen readers or other assistive technologies can understand the content and context of search results.

### [1.3 Adaptable](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#content-structure-separation)

This guideline emphasizes the need for **search functionality to be usable and understandable when presented in different formats**, such as on different devices or using different assistive technologies.

### [2.1 Keyboard accessible](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation)

This guideline requires that search functionality be **operable using a keyboard alone**, without relying on mouse or touch interactions. Users should be able to navigate to the search input field, activate it, and submit the search query using only the keyboard.

### [3.1 Readable](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#meaning)

This guideline highlights the importance of using markup and coding techniques that facilitate proper parsing and presentation of search results. **It ensures that assistive technologies can access and convey the search results accurately to users**.

---

# Related components

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/autocomplete"></df-md-card>
<df-md-card link="/components/button"></df-md-card>
<df-md-card link="/components/dropdown"></df-md-card>
<df-md-card link="/components/input"></df-md-card>
<df-md-card link="/components/topnav"></df-md-card>
<df-md-card link="/components/progressindicator"></df-md-card>
<df-md-card link="/components/sidenav"></df-md-card>
</div>
