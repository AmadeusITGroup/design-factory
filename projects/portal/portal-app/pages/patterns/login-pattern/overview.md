---
order: -1
---

# Anatomy

## 1. Global View

The main purpose is to make the login page simple and easy to use. With good proportions, margin and consistency, the interface will allow good readability and reduce cognitive overload.

![Anatomy of login](assets/img/patterns/login/anatomy_global_view.webp)

1. **Header** is optional, you can add it with the logo of your choice taking into account [Brand logo guidelines](https://brandguides.dam.gettyimages.com/brand-guidelines/welcome).
2. **Login form.** For good consistency, use 1/3 of the window width.
3. **Footer.** You could include legal, support links, and a translation function.
4. **Free part** takes 2/3 of the window width. You could add image here. Check [Brand guidelines](https://brandguides.dam.gettyimages.com/brand-guidelines/welcome) for more information.

## 2. Login form

The login form is the most important part of the page where users will perform their actions. Users are used to a certain structure for the login form, so in order to not disrupt their habits, maintain the design standards and don't get creative.

![Login Form](assets/img/patterns/login/anatomy_form.webp)

1. **Form banner** with title. You can also add a subtitle.
2. **Text fields** for users to enter their credentials.
3. **Remember me** checkbox in case users want to avoid task repetition. Information filled will be saved for the next time.
4. **Primary button** should prompt users to validate their entries.
5. **Forgot password:** link conducing to reset password form.

## 3. Layout

You can arrange the login page by moving the login form part to the right or left as long as it still takes 1/3 of the window width. To be sure that the content of the free part is read and taken into consideration by the users, it is better to put the form on the right side.

<df-md-col-2>
<df-md-col-item>

![Anatomy layout alternative](assets/img/patterns/login/anatomy_layout_1.webp)

</df-md-col-item>
<df-md-col-item>

![Anatomy layout alternative](assets/img/patterns/login/anatomy_layout_2.webp)

</df-md-col-item>
</df-md-col-2>

---

# Guidelines

## 1. Guide users

Guidance is the watchword. You need to think as if users have never used a login page before and this will be their first time. In order to explain the expected tasks, guide them with **clear instructions** to ensure a successful login.

<df-md-col-item>

![Login form guidelines](assets/img/patterns/login/guidelines_give_0.webp)

</df-md-col-item>
<df-md-col-2>
<df-md-dos>

**Usage**

- **The form title is mandatory:** users must know or easily remember which form they are filling out.
- The title **must be short** and should refer to the task the user is performing.
- **Use subtitle to specify the expected task** or to give essential information about it. For example, the subtitle can explain the "how" or "why" of sign in.
- **Inform users of mandatory fields**.

**Display**

- The title must be displayed **at the top of the form, left justified**.

</df-md-dos>
<df-md-donts>

**Usage**

- Required fields can sometimes be complex and require additional information. In this case, **don’t load the form** with long field labels but use a [tooltip](/components/tooltip) icon next to the field to be explained.

</df-md-donts>
</df-md-col-2>

## 2. Mandatory fields

You need to give users a clear visibility of the mandatory fields to be filled in.

<df-md-alert type="warning" title="Sign in form is a particular form where the mandatory fields don't need to be specified">

In this situation, mentioning the mandatory field is not recommended since the task is **implicitly mandatory**. This avoids overloading the page unnecessarily.

</df-md-alert>

<df-md-col-2>
<df-md-col-item>

![Form with optional fields](assets/img/patterns/login/guidelines_guide_1.webp)

</df-md-col-item>
<df-md-col-item>

![Form with mandatory fields](assets/img/patterns/login/guidelines_guide_2.webp)

</df-md-col-item>
</df-md-col-2>

<df-md-dos>

**Usage**

- If there are less optional fields than mandatory fields, it is better to mention **"optional"** in brackets.
- Be relevant: if a field is **optional**, why include it in the form?
- If the **number of required fields is high**, use a red asterisk as an indicator. **Always give its caption**.
- Except for the Sign in form, **if all fields are required, use a red asterisk as indicator**: it will help to remind users that they need to fill out all of them.

</df-md-dos>

## 3. Give users control

Give control to your users. The features that will be offered for this purpose must be present but users are free to use them or not.

- Accidents can happen. Consider that users may make mistakes when entering their password. Allow them to **easily view it** by clicking on the "eye icon". This way, they can correct possible mistakes by themselves, avoiding a login failure.
- Users can personalize their experience by deciding to **save their credentials** for the next time they log in. This is a time saver and avoids redundant tasks. Offer them this possibility through the "remember me" [checkbox](/components/checkbox).

<df-md-col-2>
<df-md-dos image="assets/img/patterns/login/guidelines_give_1.webp" image-alt="Form guidelines example dos">

**Structure**

- All the form elements are in the **good and logical hierarchy** from top to bottom.
- Subtitle is used in a way to guide and inform users for their task accomplishment.
- Similar elements such as fields are **close to each other and aligned**.

**Components**

- There is a consistency between elements width. Sign in button is a [primary button](/components/button/developer#basic-usage) clearly visible and placed at the end of user main actions.
- Users can access to additional information regarding fields by clicking on the [info icon](/components/tooltip).

</df-md-dos>
<df-md-donts image="assets/img/patterns/login/guidelines_give_2.webp" image-alt="Form guidelines example don'ts">

**Usage**

- Don't use mandatory red asterisk in Sign in form.

**Display**

- Title and subtitles are not **justified on the left side**.
- The subtitle doesn't have any **added value**. You have to avoid unnecessary content.
- The width of the "Sign in" button is smaller than the width of the fields.
- "Remember me" checkbox is not in a natural order since it's positioned after the "Sign in" button. Doing it that way will lead to **a never used feature**.

</df-md-donts>
</df-md-col-2>

<df-md-alert type="tip" title="Consistency between forms">

Since your login page can propose several forms, ensure that these guidelines are applied to all of them.

</df-md-alert>

<df-md-dos image="assets/img/patterns/login/guidelines_give_3.webp" image-alt="Form with optional fields">

**Usage**

- Reset password form has a **different form banner** with other title and subtitle.
- If users fill out the login form first, the **password reset retains the credentials** already entered.
- Provide users with a **cancel button** that allows them to return to the login form.

</df-md-dos>

---

# Errors and feedback

## 1. Feedback types

Communication between the interface and the users is essential in order to facilitate them the login process. Errors such as incorrect entries, invalid formats and empty text fields are common. **Help users recognize their errors**: show where the error is, what it is and how to correct it. Interfaces should provide feedbacks as soon as possible. The sooner users are informed of an error, the sooner they can correct it.

<df-md-col-3>
<df-md-col-item>
<df-md-card title="Password strength" image="assets/img/patterns/login/errors_feedback_1.webp">

Display the strength of the password entered. Validate passwords as the user is typing.

</df-md-card>
</df-md-col-item>
<df-md-col-item>
<df-md-card title="Invalid input" image="assets/img/patterns/login/errors_feedback_2.webp" link="/components/input">

Use the inline validation to display the error messages related to each field.

</df-md-card>
</df-md-col-item>
<df-md-col-item>
<df-md-card title="Alert" image="assets/img/patterns/login/errors_feedback_3.webp" link="/components/alert">

The alert must clearly explain what the issue is, and provide guidance on how to solve it.

</df-md-card>
</df-md-col-item>
</df-md-col-3>

## 2. What message? When?

Send users the right message at the right time.

<df-md-col-2>
<df-md-dos title="Inline validation" image="assets/img/patterns/login/errors_what_1.webp" image-alt="Invalid input">

**Usage**

- Display a brief message that shows the format requirements.
- It is recommended to use eager validation.
- Validate after the user has left the field.
- Keep the error active while user is correcting but remove it as soon as the input is valid.
- Mark the field that failed validation in red.
- For interdependent fields, keep the message active until the fields match.

</df-md-dos>
<df-md-dos title="Alert message" image="assets/img/patterns/login/errors_what_2.webp" image-alt="Alert error">

**Usage**

- Error alert should appear after the user attempts to log in.
- Since the alert can cover the page, it must be closable.
- The error alert does not disappear until the user triggers the CTA again.
- Group all ongoing errors into a single alert, and make it brief. Use bullet points if needed.

**Components**

- Use [banner alert](/components/alert/developer#banner-version) to display error messages relating to a specific problem on the whole page.
- Display the [basic alert](/components/alert/developer#basic-usage) within the form container to offer contextual feedback whenever an error occurs during the completion of the sign-in form.

</df-md-dos>
</df-md-col-2>

## 3. Feedback suggestions

Communication between the interface and the users is essential in order to facilitate them the login process. Errors such as incorrect entries, invalid formats and empty text fields are common. **Help users recognize their errors**: show where the error is, what it is and how to correct it.

| Trigger                             | Message                                                                           | Component type                                            |
| ----------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Empty username field                | _Enter a username_                                                                | <df-md-badge class="me-2" type="info">Input</df-md-badge> |
| Empty password field                | _Enter a password_                                                                | <df-md-badge class="me-2" type="info">Input</df-md-badge> |
| Invalid characters                  | _Username has an invalid format_                                                  | <df-md-badge class="me-2" type="info">Input</df-md-badge> |
| Password confirmation doesn't match | _The passwords you entered don't match_                                           | <df-md-badge class="me-2" type="info">Input</df-md-badge> |
| Wrong username, password            | _Authentication failed. Please check your username, password before trying again_ | <df-md-badge class="me-2" type="info">Alert</df-md-badge> |

<df-md-alert type="tip" title="How to write an error message">

Always include the 'why' - the payoff - alongside the 'what', or the action that you want the user to take! For more tips, refer to [UX Writing guidelines](https://amadeus.atlassian.net/wiki/spaces/UWM/overview?homepageId=1536720898).

</df-md-alert>

---

# Specific cases

## 1. Login page with selection

If you need to filter your users, you can adapt the page by adding a **selection option**. Since the selected item can influence the rest of the form, make sure it is placed **as the first step for the users**. You must choose the right component depending on the number of proposals. Remember that the form should not be long: you can use radio buttons if there are only two possibilities, otherwise use the "Select" option.

<df-md-col-2>
<df-md-dos title="With select component" image="assets/img/patterns/login/specific_login_1.webp" image-alt="Select component">

**Usage**

- Sort the list of proposals in alphabetical order.
- If the list is too long add a scroll.
- Users can cancel their selection by clicking on the cross or by directly selecting another option.

**Components**

- Use the [select](components/select) component.

</df-md-dos>
<df-md-dos title="With Radio button component" image="assets/img/patterns/login/specific_login_2.webp" image-alt="Radio button component">

**Usage**

- Sort the list of proposals in alphabetical order.

**Components**

- Use the [radio button](components/radio) component.

</df-md-dos>
</df-md-col-2>

## 2. Single Sign-On (SSO)

Single Sign-On authentication allows users to access different sites and content by logging in only once. It prevents users from having to remember a large number of passwords or fill out multiple forms, and also guarantees security. As soon as users enter a site, the system recognizes them and allows them to access it automatically.

---

# Customization

## 1. Forms

In case you need to create a registration form, the guidelines remain the same. Remember that users may already have an account, so offer them a link at the bottom of the form that allows them to go directly to the sign in form. Do the same for the access request form.

<df-md-alert type="tip" title="For specific forms">

You can refer to the [form pattern](/patterns/form-pattern/overview) guidelines.

</df-md-alert>

<df-md-col-2>
<df-md-col-item align="end">

![Sign in form](assets/img/patterns/login/customization_forms_1.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Sign up form](assets/img/patterns/login/customization_forms_2.webp)

</df-md-col-item>
</df-md-col-2>

<df-md-dos>

**Usage**

- Distinguish sign in and registration. Users can switch from a form to another by clicking on the appropriate link.
- **Basic login form guidelines are also applicable here**.
- Allow users to easily log in with one-click login. Offer these options with secondary buttons.

**Structure**

- In order to maintain a good hierarchy, **links to other forms should be at the end of the form**.
- For sign up form, privacy policy and terms and conditions links s**hould be above the sign up button**.

</df-md-dos>

## 2. Request form example

<df-md-col-item>

![Request for access form](assets/img/patterns/login/customization_request.webp)

</df-md-col-item>

---

# Responsiveness

## 1. Anatomy

Keep in mind that your users will view your website content on different types of devices and with different screen sizes. The login page should be able to adapt to all types of screens.

![Anatomy](assets/img/patterns/login/responsiveness_anatomy.webp)

1. A **header** where you can add product name, slogan and logo. Refer to the
   [Brand logo guidelines](/header/examples)
2. **Login form part**, which has exactly the same guidelines as the desktop view.
3. **Footer.** You could include legal, support links, and translation function.

---

# Accessibility

### [1.1.1 Non-text content](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#text-equiv)

All non-text content that is presented to the user has a text alternative that serves the equivalent purpose.

### [1.4 Distinguishable](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#visual-audio-contrast)

For visually impaired users, please ensure that there is contrast between the image and the login form.

### [2.1.1 Keyboard accessible](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation)

All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes.

### [2.1.2 No keyboard trap](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation)

If keyboard focus can be moved to a component of the page using a keyboard interface, then focus can be moved away from that component using only a keyboard interface.

### [3.2.1 On focus](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#consistent-behavior)

When any user interface component receives focus, it does not initiate a change of context.

### [3.3.1 Error identification](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#minimize-error)

If an input error is automatically detected, the item that is in error is identified and the error is described to the user in text.

### [3.3.2 Labels or instructions](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#minimize-error)

When any user interface component receives focus, it does not initiate a change of context.

---

# Related components

## Login form

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/alert"></df-md-card>
<df-md-card link="/components/button"></df-md-card>
<df-md-card link="/components/checkbox"></df-md-card>
<df-md-card link="/components/input"></df-md-card>
<df-md-card link="/components/link"></df-md-card>
<df-md-card
  title="Password strength"
  image="assets/img/patterns/common/related_password_strength.webp">Available soon...</df-md-card>
<df-md-card link="/components/radio"></df-md-card>
<df-md-card link="/components/select"></df-md-card>
<df-md-card link="/components/tooltip"></df-md-card>
</div>

## Entire page

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/dropdown"></df-md-card>
<!-- TODO uncomment once next-gen footer is done -->
<!-- <df-md-card link="/components/footer"></df-md-card> -->
<df-md-card link="/components/topnav"></df-md-card>
</div>
