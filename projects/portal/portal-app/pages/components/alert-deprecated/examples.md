<df-demo-alert-deprecated-basic-wrapped></df-demo-alert-deprecated-basic-wrapped>

<df-md-col-2>
<df-md-dos>

- Text must be **aligned to the left**
- Basic alert appears **without any animation**
- For tip alert, use a maximum of **1 tip per module/session**
- **Success:** used to confirm that a user's action has successfully been taken into account
- **Information:** used to provide users with neutral information, or a change that has occurred in their current context
- **Warning:** used to warn users that something requires their attention or action within their current context
- **Error:** used to warn users that something went wrong. A potential negative action
- **Tip:** used to help users and teach them how to use the system

</df-md-dos>
<df-md-donts>

- Avoid using **multiple alert messages** on a page, as they will overwhelm or annoy the user and are likely to be ignored
- Avoid using alert messages if the users'**action will result in destroying a user’s work**(for example: deleting an application). Use a [modal](/components/modal) instead
- Avoid including **alert messages that aren’t related to the user’s current goal**

</df-md-donts>
</df-md-col-2>

<df-demo-alert-deprecated-closeable-wrapped></df-demo-alert-deprecated-closeable-wrapped>

<df-md-col-2>
<df-md-dos>

- Use it when a task isn’t blocked if no action is taken
- Include a **closing "X" button**. It provides users with contextual feedback, that may not necessarily be relevant once they have seen it. The **clearance icon** is added to give users the ability to free up some space on their interface
- Closing button is always **on the right**-

</df-md-dos>
<df-md-donts>

- Avoid using it when the user is prevented from completing a task until a system condition is met. Use the basic alert instead

</df-md-donts>
</df-md-col-2>

<df-demo-alert-deprecated-collapsible-wrapped></df-demo-alert-deprecated-collapsible-wrapped>

<df-md-col-2>
<df-md-dos>

- Use when you want to inform the user with a short message, and give more information in the collapse.
- Use when you have multiple alerts of the same category on the same page you can all include them in the same collapsed alert.

</df-md-dos>
<df-md-donts>

- Avoid inserting anything else but text (1 or 2 links accepted)
- Avoid more than 3 lines of text in the collapsed alert, the user will probably not read it all.
- Cannot be a timed alert.

</df-md-donts>
</df-md-col-2>

<df-demo-alert-deprecated-page-wrapped url="/demos/alert-page" height="400"></df-demo-alert-deprecated-page-wrapped>

<df-md-col-2>
<df-md-dos>

- Use it when it is in a global context, and impacts the whole screen
- Page alert spans the **entire width** of the screen, and is placed **on the top of the page** beneath the [topnav](/components/topnav)
- Page alert **sticks to the top** of the page even when scrolling

</df-md-dos>
<df-md-donts>

- Don't use it when alert is specific to a certain part of the screen. Use basic alert instead

</df-md-donts>
</df-md-col-2>

<df-demo-alert-deprecated-config-wrapped></df-demo-alert-deprecated-config-wrapped>

<df-demo-alert-deprecated-card-wrapped></df-demo-alert-deprecated-card-wrapped>

<df-md-col-2>
<df-md-dos>

- Use the card alert that is adapted to the format by taking **full width**, and can be positioned **under the header** (either dismissible or fixed)
- The card alert is **attached to its header**

</df-md-dos>
<df-md-donts>

- Don't use card alert if it is related to a specific content inside the card. Use basic alert in the card instead

</df-md-donts>
</df-md-col-2>

<df-demo-alert-deprecated-sizing-wrapped></df-demo-alert-deprecated-sizing-wrapped>
