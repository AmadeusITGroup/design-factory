<df-demo-button-deprecated-basic-wrapped></df-demo-button-deprecated-basic-wrapped>

<df-md-col-2>
<df-md-dos>

- Use **primary button** when it produces actions that didn’t exist before. A primary button starts, continues or finalizes the user’s flow. It should be as visible as possible. Ensure the design puts emphasis on the primary or most important action.
- Use **secondary button** to remove or stop the creation of new flows.
- Use **secondary button** to perform secondary actions when a primary button is present.
- When more than one action is available, use **secondary buttons** and keep one primary button for the main action. Therefore, buttons that execute secondary options should be less visible, to prevent clicking mistakes.
- Use **tertiary button** to perform tertiary actions when a primary and secondary button is present.
- Position all buttons in **consistent locations** in your application.
- Use the **red danger button to warn users** they’re about to perform a dangerous or destructive action. This makes users more mindful of their actions and the situation, to prevent them from pressing the wrong button.
- Reserve the **danger button for destructive** or potentially irreversible **actions** only.
- Possible options for **danger button**:
  - You could have a **primary action** which is destructive.
  - You could have a **secondary action** which is destructive.
- Ensure that touch targets close to the minimum size are surrounded by a small amount of **inactive space**.
- Visual features that can set an **actionable element** apart include shape, color, style, positioning, text label for an action, and conventional iconography.
- When **multiple elements perform the same action** or go to the same destination (for example: link icon with link text), they should be contained within the same actionable element (for example: button+label).
- The **default point size** for mobile platforms should be larger than the default point size used on non-mobile devices.
- Place buttons where they are very **easy to access**.
- Add a **hidden label** if the icon doesn't have a label.
- For **danger button**, we recommend to reinforce accessibility by adding a danger icon (for color blindness).

</df-md-dos>
<df-md-donts>

- Do not use **generic labels** like "OK", especially in the case of an error (errors are never OK).
- Do not place the default **focus on a button that destroys data**. Instead, place it on a button that performs the "safe act" and retains the content (for example: "Save") or cancels the action (for example: "Cancel").
- Do not use a button to **navigate** to another place: use a [link](/components/link) instead.
- Do not put **too much text** in a button: try to keep the length of your text to a minimum.
- Don't put **anything other than text and/or Design Factory icons** in a button.
- Don't use **normal blue buttons for dangerous or destructive actions**.
- Do not use **danger** style for easily reversible actions like **Cancel**, **Go back** or **Reset**: otherwise you’ll alarm the users.

</df-md-donts>
</df-md-col-2>

<df-demo-button-deprecated-icon-wrapped></df-demo-button-deprecated-icon-wrapped>

<df-md-col-2>
<df-md-dos>

- Use **button with icon** to reinforce understanding and to reduce cognitive load.
- Use icon button for **action**.
- Choose [icon](/components/icon) symbols carefully to communicate the **type of action attached** (Trash, Menu, Home, Close, File, Folder, Play, Add, Refresh).
- Use **[icons](/components/icon) sparingly**, only if it helps understanding.
- Follow the [Design patterns recommendations](https://amadeus.atlassian.net/wiki/spaces/UFSCD/pages/1690993739/Design+patterns+how+to+apply+DF+styles).

</df-md-dos>
<df-md-donts>

- Don't mix "**grey**" and "**blue**" icon buttons in the same page.

</df-md-donts>
</df-md-col-2>

<df-demo-button-deprecated-disabled-wrapped></df-demo-button-deprecated-disabled-wrapped>

<!-- No specific do/don't guidelines for disabled demo. -->

<df-demo-button-deprecated-sizing-wrapped></df-demo-button-deprecated-sizing-wrapped>

<df-md-col-2>
<df-md-dos>

- **Default** size buttons should be the most commonly used throughout pages.
- **Small** size buttons can be used when space in the page is limited.

</df-md-dos>
<df-md-donts>

N/A

</df-md-donts>
</df-md-col-2>

<df-demo-button-deprecated-block-wrapped></df-demo-button-deprecated-block-wrapped>

<df-md-col-2>
<df-md-dos>

- Use it to **balance your screen design**.
- Use it sparingly to **avoid overloading** your design.
- You can put **multiple block buttons** on the same line (**up to 3**). **Note**: You can change the layout by placing one button above the other when reaching a break point.
- The **minimum width limit** for a block button is the same as for a "regular" one.

</df-md-dos>
<df-md-donts>

- Dont mix "full width" buttons from **different sizes on the same line** (for example: one default and one large).

</df-md-donts>
</df-md-col-2>

<df-demo-button-deprecated-icononly-wrapped></df-demo-button-deprecated-icononly-wrapped>

<df-md-col-2>
<df-md-dos>

- Use in **compact UI**.
- Use **sparingly**.

</df-md-dos>
<df-md-donts>

- Don't use icon only buttons for **primary actions**.
- Don't mix "**grey**" and "**blue**" icon only buttons in the same page.

</df-md-donts>
</df-md-col-2>

<df-demo-button-deprecated-mirror-wrapped></df-demo-button-deprecated-mirror-wrapped>

<df-md-col-2>
<df-md-dos>

- You can use these buttons on a dark neutral background (such as cloud-100, cloud-110).
- You can use a primary button on a dark sky background and also a gray button (sky-90).
- Use **primary button** when it produces actions that didn’t exist before. A primary button starts, continues or finalizes the user's flow. It should be as visible as possible. Ensure the design puts emphasis on the primary or most important action.
- Use **secondary button** to remove or stop the creation of new flows.
- Use **secondary button** to perform secondary actions when a primary button is present.
- When more than one action is available, use **secondary buttons** and keep one primary button for the main action. Therefore, buttons that execute secondary options should be less visible, to prevent clicking mistakes.
- Position all buttons in **consistent locations** in your application.
- Use the **red danger button to warn users** they are about to perform a dangerous or destructive action. This makes users more mindful of their actions and the situation, to prevent them from pressing the wrong button.
- Reserve the **danger button for destructive** or potentially irreversible **actions** only.
- Possible options for **danger button**:
  - You could have a **primary action** which is destructive.
  - You could have a **secondary action** which is destructive.
- Ensure that touch targets close to the minimum size are surrounded by a small amount of **inactive space**.
- Visual features that can set an **actionable element** apart include shape, color, style, positioning, text label for an action, and conventional iconography.
- When **multiple elements perform the same action** or go to the same destination (for example: link icon with link text), they should be contained within the same actionable element (for example: button+label).
- The **default point size** for mobile platforms should be larger than the default point size used on non-mobile devices.
- Place buttons where they are very **easy to access**.
- Add a **hidden label** if the icon doesn't have a label.
- For **danger button**, we recommend to reinforce accessibility by adding a danger icon (for color blindness).

</df-md-dos>
<df-md-donts>

- Do not use other color than sky or gray button on a dark sky background (sky-90).
- Do not use too bright background as the button will not be accessible anymore.
- Do not use **generic labels** like "OK", especially in the case of an error (errors are never OK).
- Do not place the default **focus on a button that destroys data**. Instead, place it on a button that performs the "safe act" and retains the content (for example: "Save") or cancels the action (for example: "Cancel").
- Do not use a button to **navigate** to another place: use a [link](/components/link) instead.
- Do not put **too much text** in a button: try to keep the length of your text to a minimum.
- Do not put **anything other than text and/or Design Factory icons** in a button.
- Do not use **normal blue buttons for dangerous or destructive actions**.
- Do not use **danger** style for easily reversible actions like **Cancel**, **Go back** or **Reset**: otherwise you will alarm the users.

</df-md-donts>
</df-md-col-2>
