---
order: -1
---

# Top Navigation

The top navigation is a [topnav](/components/topnav/overview) positioned horizontally at the top of the page. It doesn't take up much space and occupies a dominant position on the page. It works well, especially when there are not too many navigation elements. Top navigation typically presents primary navigation options and may use dropdown menus for sub-level navigation items.

## 1. Header with navigation

**One level of navigation.** The first and simplest solution to consider that users are used to is the header with navigation. You can opt for this option if you have no more than five navigation items.

<df-md-col-item>

![Example of simple topnav](assets/img/patterns/navigation/top_navigation_header_1.webp)

</df-md-col-item>

If you have more than five navigation items, consider using the [superheader](/components/topnav/developer#navigation) solution.

<df-md-col-item>

![Example of topnav with superheader](assets/img/patterns/navigation/top_navigation_header_2.webp)

</df-md-col-item>

**Two levels of navigation.** In the case you want to add a sub-level to a navigation category, you can opt for the header with dropdowns. If you choose this solution, ensure the sublinks are well-named and have a clear relation with the related category. Since we are using dropdowns, users must click on them to open the panel.

<df-md-col-item>

![Example of topnav with submenu](assets/img/patterns/navigation/top_navigation_submenu.webp)

</df-md-col-item>

<df-md-alert type="info">

Please note that the user settings in the topnav are usually displayed as a dropdown menu or a button on the far right-hand side.

</df-md-alert>

## 2. Dropdown megamenu

The megamenu is a navigation solution made up of a **large number of categories and sub-categories within a panel** displayed just below the [topnav](/components/topnav/overview). So we recommend using some sort of megamenu if you have a large number of items and you want to give users the chance to see them at a glance. Please note that this component is not yet available in the Design Factory.

<df-md-col-item>

![Example of topnav with megamenu](assets/img/patterns/navigation/top_navigation_megamenu.webp)

</df-md-col-item>

<df-md-col-2>
<df-md-dos>

- Attach the megamenu to a dropdown within the header.
- The megamenu navigation items must be left justified.
- Use megamenu only for top navigation.
- Provide location information and implement additional features (e.g., [breadcrumbs](/components/breadcrumb/examples)) to inform users of their current location within the site.

</df-md-dos>
<df-md-donts>

- Don’t use the megamenu solution on small devices.
- Don’t use the megamenu solution in vertical navigation.

</df-md-donts>
</df-md-col-2>

---

# Side Navigation

## 1. As a global navigation

The [SideNav](/components/sidenav/overview) is always placed on the left side of the screen, and allows users to read and access the site content easily. It can contain several levels of **disclosure**. This solution is a good way of saving vertical space. If your global navigation consists of many categories and you don't need to have a landing page for your category, then **consider the SideNav as your main global navigation**.

<df-md-col-item>

![Example of SideNav](assets/img/patterns/navigation/side_navigation_side_menu.webp)

</df-md-col-item>

## 2. As a sub-level of navigation

This case illustrates **two levels of navigation**, the header as the primary level and the SideNav as the secondary level. In this case, SideNav allows a large number of navigation items to be included. Design Factory portal demonstrates this solution.

<df-md-col-item>

![Example of SideNav with sub level of navigation](assets/img/patterns/navigation/side_navigation_side_menu_2.webp)

</df-md-col-item>

---

# Responsiveness

[TopNav](/components/topnav/overview) and [SideNav](/components/sidenav/overview) are both responsive: **the navigation elements are hidden** under a hamburger menu displayed in the top left-hand corner of the screen.

<df-md-col-item>

![Example of topnav on smaller screens](assets/img/patterns/navigation/responsiveness_navbar.webp)

</df-md-col-item>

<df-md-alert type="warning" title="Hamburger navigation on mobile and tablet">

Note that we only use the hamburger solution **on mobile devices and tablets**. If one of your pages has an additional page tab navigation, hide the global navigation into SideNav.

</df-md-alert>

---

# Navigation Elements

## 1. Search feature

The search bar plays a crucial role in navigation: it helps users to refine and search for relevant results easily. But it's also a good way of avoiding other navigation options. To help users navigate, the search could be global or contextual. The [search pattern](/patterns/search-pattern/overview) provides you with a set of practices used to organize and optimize the way users search for information on a website or application.

<df-md-col-item>

![Example of search](assets/img/patterns/navigation/navigation_elements_search_feature.webp)

</df-md-col-item>

## 2. Back navigation

Back navigation allows users to move back to previously visited pages or screens. It's vital for correcting errors, exploring content, and maintaining a sense of location. It's important to think of the most suitable solution for your product, and not count only on the browser's back button. Among the different solutions, you can use a 'back button' or the [breadcrumb](/components/breadcrumb/examples). It is advisable to avoid using these two elements at the same time, as this could confuse users.

<df-md-col-2>
<df-md-col-item>

![Breadcrumb](assets/img/patterns/navigation/navigation_elements_contextual_search.webp)

</df-md-col-item>
<df-md-col-item>

![Back Navigation](assets/img/patterns/navigation/navigation_elements_contextual_search_2.webp)

</df-md-col-item>
</df-md-col-2>

The 'back button' is a single [button](/components/button) that redirects users to the last page they were on. Usually, we use a link button or a secondary button for this action. Breadcrumb is a visual navigation, a trail of links displaying all the pages users have visited. **The 'back button' provides quick access, while breadcrumbs give users additional choices to revisit different places.**

<df-md-alert type="info">

<!-- TODO put back the stepper link once next-gen stepper is done -->

There are other ways of back navigation, such as a clickable stepper, which you can consider depending on the navigation context.

</df-md-alert>

## 3. Skip to content

The skip to content gives screen reader users quick access to the main content, **bypassing all the different sections**. It allows users to skip irrelevant or redundant content. Users just have to trigger it by using the tab key. It's essential to consider this solution, especially when your navigation architecture is complex. Because without it, you're forcing your users to go through a large number of elements before arriving at the relevant one, which takes a lot of time.

<df-md-col-item>

![Example skip to content](assets/img/patterns/navigation/navigation_elements_skip_to_content.webp)

</df-md-col-item>

- Ensure the skip to content differs from the basic tab navigation and is placed **before other navigation elements**.
- The skip to content panel visually appears on the **top left side** of the screen.
- Move focus to the main content when the user activates the skip link.

---

# Good Practices

## 1. Sticky menu

The sticky menu is the header that **remains visible** when users scroll down the page. It allows users to navigate consistently regardless of their position on the site. This solution is particularly useful if you want to keep the key pages accessible. In Amadeus products, the topnav always remains fixed.

<df-md-col-item>

![Example sticky menu](assets/img/patterns/navigation/good_practices_sticky_menu.webp)

</df-md-col-item>

## 2. Provide several ways of navigation

An interface is a combination of several navigation methods. Offering multiple solutions allows users to navigate from any location. **All the elements must be built considering a certain synergy and not in silos**. Here is an example of how navigation elements can be combined:

<df-md-col-item>

![Ways of navigation](assets/img/patterns/navigation/good_practices_ways.webp)

</df-md-col-item>

1. **Header**: contains global navigation.
2. **Side navigation**: adds navigation on a side of a full screen UI.
3. **Footer**: provides secondary information and extended navigation options.
4. **Search bar within the header**: allows users to search the entire site.
5. **Breadcrumb**: shows the user's location within a site or app structure with a navigational hierarchy.
6. **Page navigation**: the [scrollspy](/components/scrollspy/examples) allows easy navigation to different sections on the page.

<!-- TODO put back the footer link once next-gen footer is done -->

One of the most common patterns is the combination of [topnav](/components/topnav/overview) and footer: the main navigation is usually found in the header, serving as the **primary option** for users. The footer acts as a **secondary option**, particularly useful for users who have scrolled down and wish to access important links without having to return to the top of the page. This approach guarantees that users can navigate conveniently, regardless of their current position on the site.

To see top navigation, side navigation and a side panel working together in an application, see the [UI Shell pattern](/patterns/ui-shell-pattern/examples).

## 3. Provide a site map

A site map is an additional tool made available to users to facilitate navigation: it gives an overview of the site or part of it, helps users to understand the content and organization, and is an alternative to complex navigation. To make the site map accessible, **at least each page listed in the sitemap contains a link to the site map**. The provision of a site map meets success criterion 2.4.5 of the [ W3C Rules](https://www.w3.org/WAI/WCAG20/Understanding/multiple-ways#:~:text=The%20intent%20of%20this%20Success,users%20some%20means%20of%20orientation).

### 3.1 Site map page

A site map page is a page on your site that **lists all the links that are present on your site**. It gives a great overview of the structure of your site.

### 3.2 Site map footer

The site map footer is often used as a solution to outline the navigation of the site. **If all your navigation elements fit in the footer** while following the component guidelines, then replicate the navigation scheme while being consistent with the structure of the navigation you're providing. **If your entire navigation doesn't fit the footer**, please select the most relevant and pertinent links for the user following the context of your site.

<!-- TODO put back the footer guidelines link once next-gen footer is done -->

![Example footer](assets/img/patterns/navigation/good_practices_footer.webp)

<df-md-alert type="info">

If the entire navigation doesn't fit the footer, you can think about providing a site map page in addition to the site map footer.

</df-md-alert>

---

# Accessibility

### [1.3.1 Info and Relationships](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#content-structure-separation-programmatic)

Organize the navigation consistently using a logical hierarchy, such as appropriate headings tags (h1, h2, h3 and so on), to help users understand the content.

### [2.1.1 Keyboard accessible](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation-keyboard-operable)

Ensure that all navigation elements are easily accessible and usable through keyboard navigation, without relying solely on mouse interactions.

### [2.4.1 Bypass blocks](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#navigation-mechanisms-skip)

Provide a 'skip to content' feature, that allows users to skip navigation elements or other repeated content and jump directly to the main content of the page.

### [2.4.7 Visual focus](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#navigation-mechanisms-focus-visible)

Provide a distinct visual focus on navigation elements when users navigate using the keyboard, enabling those with visual impairments to identify the selected item.

### [3.2.3 Consistent navigation](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#consistent-behavior-consistent-locations)

Maintain consistent layout and behavior of navigation across all pages.

---

# Related components

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/breadcrumb"></df-md-card>
<!-- TODO uncomment once next-gen footer is done -->
<!-- <df-md-card link="/components/footer"></df-md-card> -->
<df-md-card link="/components/link"></df-md-card>
<df-md-card link="/components/topnav"></df-md-card>
<df-md-card link="/components/scrollspy"></df-md-card>
<df-md-card link="/components/sidenav"></df-md-card>
</div>

# Related patterns

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/patterns/ui-shell-pattern/examples"></df-md-card>
</div>
