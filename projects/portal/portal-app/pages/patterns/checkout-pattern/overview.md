---
order: -1
---

# Order summary

## 1. Overview

**The order summary lists the items the user intends to purchase**. It is a crucial part of the checkout page, providing the user with a final opportunity to review their selection before making a payment. The level of detail required in the order summary can affect its layout. There are two layout options: the vertical panel and the horizontal panel.

<df-md-col-2>
<df-md-col-item align="end">

![Vertical layout](assets/img/patterns/checkout/order_summary_vertical.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Horizontal layout](assets/img/patterns/checkout/order_summary_horizontal.webp)

</df-md-col-item>
</df-md-col-2>

## 2. Vertical panel

Displayed on the right side of the screen, the **vertical panel is ideal for order summaries that don’t require much horizontal space**.

<df-md-col-item align="center">

![Vertical panel](assets/img/patterns/checkout/order_summary_basic_eg.webp)

</df-md-col-item>

1. The **title** is essential and provides information and context about the page element.
2. Depending on your product context, you may need to add a **visual summary** to the order summary; here we use a flight ticket placeholder.
3. The **item list** is provided with price details.
4. The **total amount** should always stand out from the item list.
5. The **discount code field** allows users to enter a code to benefit from a discount.
6. The **action button** allows users to pay.

<df-md-col-2>
<df-md-dos>

**Usage**

- Use the vertical panel if the order summary content does not need extensive horizontal space.
- Display the order summary with the vertical configuration on the right-hand side of the screen.
- Follow a logical and user-friendly order for presenting information (title > visual element > item list > total amount > discount code field > action button).
- Check the vertical order summary example

**Components**

<!-- TODO put back the link to table once the next-gen table is done -->

- Use a table for the item list.
- Always use the primary button configuration for the payment button.
- If the discount code field is not an option you want to highlight, you can insert it in a collapse component.

</df-md-dos>
<df-md-donts>

**Usage**

- Don't use the vertical panel for order summaries with extensive information. Opt for the horizontal panel instead.

</df-md-donts>
</df-md-col-2>

### 2.1. Simple version

The simple version presents the items and their corresponding prices in a concise way.

<df-md-col-2>
<df-md-col-item align="end">

![Summary payment method 1](assets/img/patterns/checkout/order_summary_payment_methods_used_1.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Summary payment method 2](assets/img/patterns/checkout/order_summary_payment_methods_used_2.webp)

</df-md-col-item>
</df-md-col-2>

### 2.2. Collapsible version

The collapsible version of the vertical panel is **ideal for order summaries that include detailed price information**. This design allows users to click on each item to reveal its price details, providing a streamlined and organized interface. By using this approach, users can easily access the information they need without overwhelming the screen with too much data at once.

<df-md-col-2>
<df-md-col-item align="end">

![Summary payment - Collapsible version](assets/img/patterns/checkout/order_summary_payment_methods_used_3.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Summary payment - Collapsible version expanded](assets/img/patterns/checkout/order_summary_payment_methods_used_4.webp)

</df-md-col-item>
</df-md-col-2>

<df-md-col-2>
<df-md-dos>

**Usage**

- Use this solution when you need to give a large number of detailed price information.
- Use this solution on small breakpoints if you are using the horizontal summary in a table.
- You can provide a delete option on the right part.

**Components**

- Use the accordion with action in header component.

</df-md-dos>

<df-md-donts>

**Usage**

- Don’t display the discount code field below the payment button.

</df-md-donts>
</df-md-col-2>

### 2.3. Discount code

The content of the order summary can be customized by adding specific fields. For instance, **you can include a discount code field, which should always be displayed between the total amount and the action button**. This ensures that users have a clear and logical flow when reviewing their order and applying any discounts before finalizing their purchase.

<df-md-col-3>
<df-md-col-item>

![Summary payment method 5](assets/img/patterns/checkout/order_summary_payment_methods_used_5.webp)

</df-md-col-item>
<df-md-col-item>

![Summary payment method 6](assets/img/patterns/checkout/order_summary_payment_methods_used_6.webp)

</df-md-col-item>
<df-md-col-item>

![Summary payment method 7](assets/img/patterns/checkout/order_summary_payment_methods_used_7.webp)

</df-md-col-item>
</df-md-col-3>

<df-md-col-2>
<df-md-dos>

**Usage**

- Reflect the discount in the total.
- Inform the user when the code entered is wrong via inline validation solution.
- Inform the user when the code entered has been applied via a success alert.

**Components**

- Use the input and the secondary button components.

</df-md-dos>
<df-md-donts>

**Usage**

- Don't display the discount code field below the payment button.

</df-md-donts>
</df-md-col-2>

### 2.4. Scroll position

Depending on your product context, the checkout page might be quite dense, significantly impacting vertical scrolling. It’s crucial to ensure users have easy access to the order summary, which contains the main call to action. **To maintain visibility and usability, keep the order summary’s scroll position fixed.**

<df-md-col-2>
<df-md-col-item align="end">

![Scroll example 1](assets/img/patterns/checkout/order_summary_scroll_1.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Scroll example 2](assets/img/patterns/checkout/order_summary_scroll_2.webp)

</df-md-col-item>
</df-md-col-2>

## 3. Horizontal panel

The horizontal panel, **positioned at the top of the screen**, is ideal for displaying **detailed order summaries that require additional horizontal space**. This layout ensures that all information is presented clearly and comprehensively, making it easier for users to review their orders without missing any important details.

<df-md-col-item>

![Horizontal panel](assets/img/patterns/checkout/order_summary_horizontal_panel.webp)

</df-md-col-item>

1. The **title** is essential and provides information and context about the page element.
2. The **table** lists the order items along with their price details in an inline format.
3. The **total amount** should always stand out from the item list.
4. The **delete button** will remove the selected item from the list, ensuring that users can easily manage and update their order.

<df-md-col-2>
<df-md-dos>

**Usage**

- Use the horizontal panel if the order summary content needs extensive horizontal space.
- Keep the item name as the first information displayed in the table line.
- Check the horizontal order summary example

**Components**

<!-- TODO put back the link to table once the next-gen table is done -->

- Use a table to list the order items.
- Use the tertiary icon button for the delete option.

</df-md-dos>
<df-md-donts>

**Usage**

- Don't add payment button in the horizontal panel.

</df-md-donts>
</df-md-col-2>

# Payment Methods

## Overview

The payment methods section provides users a list of available payment options.

<df-md-alert type="warning">

Please note that users may need to select their currency before reaching the payment methods section, especially if you offer miles redemption

</df-md-alert>

<df-md-col-item>

![Payment pattern overview](assets/img/patterns/checkout/methods_payment_methods_overview.webp)

</df-md-col-item>

1. The **title** is essential and provides information and context about the page element.
2. Users can choose their preferred **currency** for transactions.
3. The **accordion header** contains the name, description, and logo of the payment methods.
4. A **form** (or specific section) expands when the user clicks on the related payment method.
5. The **payment method logo** allows the user to quickly scan the payment methods available.

<df-md-col-2>
<df-md-dos>

**Usage**

- List the payment methods from the most used to the least used.
- Provide the right amount of information to users and reassure them about the use of their banking data. Don't hesitate to evaluate the right way to provide information: icon and tooltip, description, etc.

**Components**

- Use the custom selectable variant of the [accordion](/components/accordion).

</df-md-dos>
<df-md-donts>

**Usage**

- Don't add payment button in the payment methods section.
- Don't overload the accordion header with large amount of information. Use only essential information.

</df-md-donts>
</df-md-col-2>

## 2. Progressive disclosure

Progressive disclosure enhances user experience by reducing cognitive load and improving focus by revealing relevant information only when needed. When the user selects a specific payment method (e.g., Mastercard), the credit card form is revealed.

<df-md-col-2>
<df-md-col-item align="end">

![Accordion group](assets/img/patterns/checkout/methods_accordion_group.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Accordion group expanded](assets/img/patterns/checkout/methods_accordion_group_expanded.webp)

</df-md-col-item>
</df-md-col-2>

<df-md-alert type="info" title="Form pattern">

You can refer to the [form pattern](/patterns/form-pattern/overview) for more details.  
This pattern gives you general guidelines and good practices for creating a user-friendly form, ensuring a good way to collect user data

</df-md-alert>

# Customization

## 1. Miles, gift card and voucher

In addition to standard payment methods, users can also use miles or vouchers. For miles, they can select the number of miles to redeem using a [slider](/components/slider). For vouchers, users can enter the code in a field. Ensure clear instructions and information are provided for both options to guide users effectively.

<df-md-col-item>

![Redeem miles](assets/img/patterns/checkout/customization_miles.webp)

</df-md-col-item>

## 2. Specific forms in checkout pages

Depending on your product, you may need different checkout forms. Whether simple, multi-column, or complex, refer to the [form pattern](/patterns/form-pattern/overview) guidelines for details.

<df-md-col-item>

![Personal information](assets/img/patterns/checkout/customization_personal.webp)

</df-md-col-item>
<df-md-col-item>

![Billing address](assets/img/patterns/checkout/customization_billing.webp)

</df-md-col-item>

# Guidelines

## 1. Buttons placement

The payment button is the most important button of the checkout page; **it triggers the payment**. Its placement will definitely depend on the layout of your checkout page. If your checkout page is dense and implies a lot of content, especially with an horizontal order summary, it is advisable to display the button at the end of the page. If you are using a vertical order summary, then you can display the CTA within.

<df-md-col-2>
<df-md-col-item align="end">

![Where to place the button alternative 1](assets/img/patterns/checkout/guidelines_button_placement_1.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Where to place the button alternative 1](assets/img/patterns/checkout/guidelines_button_placement_1.webp)

</df-md-col-item>
</df-md-col-2>

## 2. Button labels and configuration

As for the importance of the CTA, you should provide a clear and effective button label.

<df-md-col-2>
<df-md-col-item>

<div class="bg-secondary-subtle mb-6 p-9 mx-auto w-xxl-75 d-flex justify-content-center"><df-md-button>Pay 1041.70 EUR</df-md-button></div>

</df-md-col-item>
<df-md-col-item>

<div class="bg-secondary-subtle mb-6 p-9 mx-auto w-xxl-75 d-flex justify-content-center"><df-md-button appearance="outline" class="me-3">Pay</df-md-button><df-md-button appearance="outline">Checkout</df-md-button></div>

</df-md-col-item>
</df-md-col-2>

<df-md-col-2>
<df-md-dos>

- Use the primary button configuration for the payment.
- Remind the user of the amount to be paid in the button label.

</df-md-dos>
<df-md-donts>

- Don't use the secondary button configuration for the payment.

</df-md-donts>
</df-md-col-2>

## 3. Responsiveness

As your checkout page will include various sections (e.g., Payment Methods, Order Summary, Billing Form), ensure you design with a mobile-first strategy to enhance responsiveness. On small breakpoints, stay consistent and follow the order of display applied on large screens.

<df-md-col-2>
<df-md-col-item align="end">

![Mobile view Pt 1](assets/img/patterns/checkout/guidelines_mobile_1.webp)

</df-md-col-item>
<df-md-col-item align="start">

![Mobile view Pt 2](assets/img/patterns/checkout/guidelines_mobile_2.webp)

</df-md-col-item>
</df-md-col-2>

# Accessibility

## [1.3 Adaptable](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#content-structure-separation)

Ensure the checkout page layout adapts seamlessly to different screen sizes and orientations, preserving the structure and clarity of all content and form fields.

## [2.1 Keyboard accessible](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#keyboard-operation)

All elements of the Checkout process must be navigable by keyboard without requiring specific timings for individual keystrokes.

## [2.4 Navigable](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#navigation-mechanisms)

Provide ways to help users navigate, find content, and determine where they are. This includes using clear headings, labels, and providing a consistent navigation structure.

## [3.3.1 Error identification](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#minimize-error-identified)

If an error is detected, the item that is in error should be identified and the error described to the user in text. It is strongly recommended to keep error messages next to the area where the error occurred.

## [3.3.2 Labels or instructions](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#minimize-error-cues)

Ensure that all input fields have clear and descriptive labels or instructions, including any specific requirements.

# Related components

<div class="mt-0 row row-cols-1 row-cols-md-2 row-cols-xl-3 g-6">
<df-md-card link="/components/accordion"></df-md-card>
<df-md-card link="/components/alert"></df-md-card>
<df-md-card link="/components/badge"></df-md-card>
<df-md-card link="/components/button"></df-md-card>
<df-md-card link="/components/checkbox"></df-md-card>
<df-md-card link="/components/datepicker"></df-md-card>
<df-md-card link="/components/dropdown"></df-md-card>
<df-md-card link="/components/input"></df-md-card>
<df-md-card link="/components/link"></df-md-card>
<df-md-card link="/components/select"></df-md-card>
<df-md-card link="/components/slider"></df-md-card>
<!-- TODO uncomment once the next-gen table is done -->
<!-- <df-md-card link="/components/table"></df-md-card> -->
</div>
