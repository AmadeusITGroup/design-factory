---
order: -1
---

# Informational Alert

## 1. Guidelines

If your site or application uses only the **essential cookies** to ensure a good user experience, you can
opt for an **informational alert**. Displayed at the top of the page, this alert should deliver a brief
and clear message about the use of cookies, including a link to the full cookie policy for detailed information. Being
purely informative, this alert does not give users the option to accept or reject the necessary cookies. The "I
Understand" button allows users to close the alert and acknowledges that they have read the message.

![Example of cookie banner](assets/img/patterns/cookies/informational_alert_example.webp)

<df-md-col-2>
<df-md-dos>

- Use the informational alert exclusively for **essential cookies**.
- Provide a clear, concise, and transparent message informing users about **cookies collection**.
- Provide easy access to your website’s cookie policy.
- Use the [page alert](/components/alert) component.
- Use the exact label ‘I understand’, as this is not a choice made by the user.

</df-md-dos>
<df-md-donts>

- Don’t use the informational alert when your website uses other types of cookies in addition to the essential cookies.
- Don’t include an option for users to personalize their cookie preferences.
- Don’t provide more than one action button.
- Don’t add a background layer that partially hides the website to focus attention on the alert, as its role is informational only.
- Don’t include an additional option to close the alert ‘I understand’ button already behaves in this way.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="warning" title="Informational cookies alert limitations">

Be cautious when using this solution, as it does not comply with <strong>GDPR standards</strong> since users do not have the option to reject cookies. Therefore, ensure that your product context adheres to this use case.

</df-md-alert>

## 2. Responsiveness

The responsiveness of the alert ensures that users on all devices, whether desktop, tablet, or mobile, have a seamless and consistent experience. This means that **the alert should adapt to different screen sizes and orientations** without disrupting the user experience.

<df-md-col-item>

![Example of cookie banner mobile](assets/img/patterns/cookies/informational_alert_mobile.webp)

</df-md-col-item>

---

# Cookies Modal

## 1. We use cookies

If you use several types of cookies for your website or application, you can implement a **cookies modal** that appears on the user's first visit, displayed in the centre of the page. Unlike the informational alert, **the cookies modal provides the option to accept all cookies or reject all non-essential cookies**. If users wish to **customize their preferences**, they can access 'Cookie Preferences' (see guidelines below).

As transparency builds trust and users' willingness to opt-in varies greatly, you can clearly describe the impact of the action buttons provided. And if users wish to consult the policies, always give them easy access to the company's privacy policy and cookie policy.

![Example of cookie modal](assets/img/patterns/cookies/modal_cookies_modal.webp)

1. Provide a clear and informative **title** for the modal.
2. Include **descriptive text** explaining why cookies are used, how they function, and how users can interact with the banner.
3. Add a **link to the privacy and cookies policy**, directing users to detailed information about data management.
4. Provide **action buttons** allowing users to accept or decline cookies.
5. Include a **cookie preferences option** for users to customize their preferences for different types of cookies.

## 2. Cookie preferences layer

The use of different types of cookies means that you need to **provide users with the ability to manage their preferences**. The cookie settings layer opens when users click on the ‘Cookie preferences’ button in the Cookies modal.

The Cookie preferences layer allows users to explore detailed descriptions of various types of cookies and **choose to activate or deactivate them**. To increase readability, you can classify the cookies related to each type in a table. Since the content is dense, to **ensure that the action buttons always remain available**, use the scrolling in a modal body solution.

![Example of cookie modal preferences](assets/img/patterns/cookies/modal_cookie_preferences.webp)

1. The **icon button** allows users to navigate backwards and quit cookies preferences view.
2. **Cookie types** are organized in [accordions](/components/accordion).
3. **“Always active” mention** is usually specific to essential cookies, which users cannot activate or deactivate.
4. **Cookies used are listed in a table** where users can read the name and description.
5. **Toggles** are linked to each type of cookies to enable users to activate or deactivate them.
6. The **save preferences** button saves the user's choices and closes the modal.

<df-md-alert type="tip" title="Explain each cookie type">

The names of the cookie types may seem confusing. As demonstrated in the example above, you can offer a brief definition that explains the purpose of each cookie type within the accordion.

</df-md-alert>

## 3. Ease access to cookie preferences

As users may wish to adjust their cookie preferences, it’s essential to offer them **convenient access to the cookie modal throughout their navigation**. One common approach is to include a link in the footer that opens the modal labeled ‘Cookie preferences’.

![Example of cookie link preferences](assets/img/patterns/cookies/modal_cookies_preferences_link.webp)

## 4. Responsiveness

On mobile or small devices, ensure the action buttons remain displayed to facilitate the decision taken and avoid scroll. When there is a long content, the scroll must be in modal body.

<df-md-col-2>
<df-md-col-item align="end">

![Responsive option 1](assets/img/patterns/cookies/modal_responsiveness_1.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Responsive option 2](assets/img/patterns/cookies/modal_responsiveness_2.webp)

</df-md-col-item>
</df-md-col-2>

<df-md-alert type="info">

To improve readability and visibility, we recommend closing the accordions by default.

</df-md-alert>

---

# Guidelines

## 1. No deceptive design

Considered as a deceptive design, making the "Accept all" button stand out from the rest will encourage users to select it, which go against ethics and law.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/cookies/guidelines_no_deceptive_design_do.webp" image-alt="Buttons design do's">

- Use exactly the same button configuration for the "Reject all" and "Accept all" actions.

</df-md-dos>
<df-md-donts image="assets/img/patterns/cookies/guidelines_no_deceptive_design_dont.webp" image-alt="Buttons design don'ts">

- Don’t differentiate the button configuration of the “Decline all” and “Accept all” actions.

</df-md-donts>
</df-md-col-2>

## 2. Buttons configuration

We suggest to use **primary button configuration** for ‘Accept all’ and ‘Decline all’ options and to keep the **secondary button configuration** for other related actions. For the “cookies settings”, use the **tertiary button configuration**.

<df-md-col-2>
<df-md-dos image="assets/img/patterns/cookies/guidelines_no_deceptive_design_do.webp" image-alt="Buttons config example">

</df-md-dos>
<df-md-dos image="assets/img/patterns/cookies/guidelines_button_config_2.webp" image-alt="Buttons config example 2">

</df-md-dos>
</df-md-col-2>

## 3. Buttons wording

The list of button labels below is not exhaustive. We strongly advise you to follow the suggestions and choose the wording that best suits your context.

| Label               | Description                                                       | Buttons configuration                                                          |
| ------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Accept all          | Allows users to accept all cookies                                | <df-md-badge class="me-3" type="info" size="sm">Primary button</df-md-badge>   |
| Decline all         | Enables users to reject all cookies                               | <df-md-badge class="me-3" type="info" size="sm">Primary button</df-md-badge>   |
| Cookies preferences | Emphasizes user control and allows customization of preferences   | <df-md-badge class="me-3" type="info" size="sm">Tertiary button</df-md-badge>  |
| Save preferences    | Allows users to save their choices regarding cookie preferences   | <df-md-badge class="me-3" type="info" size="sm">Secondary button</df-md-badge> |
| I understand        | Used for informational alert use case only, allows users to close | <df-md-badge class="me-3" type="info" size="sm">Secondary button</df-md-badge> |

## 4. Background usage

The usage of a background that overlays the site content helps a lot in focusing user attention on the cookies panel and the tasks that he needs to do. It implicitly implies that user won’t get access to the site if he don’t interact with the modal, and it visually hide partially the site.

<df-md-col-2>
<df-md-col-item>

![Background usage example 1](assets/img/patterns/cookies/guidelines_background_1.webp)

</df-md-col-item>
<df-md-col-item>

![Background usage example 2](assets/img/patterns/cookies/guidelines_background_2.webp)

</df-md-col-item>
</df-md-col-2>

---

# Accessibility

## [1.3 Adaptable](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#content-structure-separation)

Design the cookies banner to be usable and understandable across different formats, ensuring compatibility with various devices and assistive technologies.

## [2.1 Keyboard accessible](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation)

Make sure the cookies banner works fully with a keyboard so users can navigate, choose options, and give consent without needing a mouse.

## [3.3.2 Labels or instructions](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#minimize-error-cues)

Use clear and descriptive labels for all interactive elements within the cookies banner.

---

# Related components

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/accordion"></df-md-card>
<df-md-card link="/components/alert"></df-md-card>
<df-md-card link="/components/button"></df-md-card>
<df-md-card link="/components/link"></df-md-card>
<df-md-card link="/components/modal"></df-md-card>
<df-md-card link="/components/toggle"></df-md-card>
</div>
