<df-demo-modal-deprecated-basic-wrapped></df-demo-modal-deprecated-basic-wrapped>

<df-md-col-2>
<df-md-dos>

- **Content:** Include a short description or supplementary information.
- **Title:** Include a short message explaining to the user what has happened.
- **Use modals sparingly**, because they interrupt user workflow.
- **Simplify modals** by removing unnecessary elements, or content that does not support user tasks.
- [Tooltips](/components/tooltip) and [popovers](/components/popover) can be placed within modals as needed. When modals are closed, any tooltips and popovers within are also automatically dismissed.
- **Large modals** are best suited to complex tasks, or require an [input](/components/input) method editor, as they group a series of tasks together before they can be saved.
- **Cross [icon](/components/icon)** must always be used, because it visually reassures the user that the modal can be closed.
- **Use basic modal** when you require the user to interact with it, and produce a basic response or action (which is not a warning or an error). It should have a cross [icon](/components/icon) to close, and [buttons](/components/button) for the basic actions.
- **Mobile:** Full width with **8px** margin.
- When displaying a **large amount of data**, scrollbar appears on the browser side.
- The **overlay** blocks scrolling on the page underneath.
- Provide a label for the **modal dialog**.
- **Dismiss:** Modals may be dismissed in 4 ways:
  - Using the **“X”** (when available) in the upper right-hand corner of the modal.
  - Pressing **Esc** key, always available.
  - **Clicking/touching** outside of the modal area, always available.
  - **Clicking a button** with a **dismiss** action attached.

</df-md-dos>
<df-md-donts>

- Don't open a modal **from within a modal**.
- Avoid including **scrolling content** within a modal.
- Don't use **Yes/No** as labels. [Button](/components/button) labels must indicate the outcome of the decision, such as **Agree/Disagree, Save/Cancel, Accept/Cancel**, etc. Use an action verb.
- Modal **should never be obscured** by other elements or appear partially on screen, to keep focus on the modal.
- Avoid modals with **multiple steps**.
- Modal **always retains focus** until dismissed or a required action has been taken, such as choosing a setting.
- Don't open many different modals from the same screen.
- Don't use **full-screen** modal on desktop.
- For desktop and tablet, do not exceed a minimum size of 35% and maximum of 80%.

</df-md-donts>
</df-md-col-2>

<df-demo-modal-deprecated-centered-wrapped></df-demo-modal-deprecated-centered-wrapped>

<!-- No specific do/don't guidelines for centered modal, so none included. -->

<df-demo-modal-deprecated-information-wrapped></df-demo-modal-deprecated-information-wrapped>

<df-md-col-2>
<df-md-dos>

- Use when **no action** is required of the user.

</df-md-dos>
<df-md-donts>

N/A

</df-md-donts>
</df-md-col-2>

<df-demo-modal-deprecated-alert-wrapped></df-demo-modal-deprecated-alert-wrapped>

<df-md-col-2>
<df-md-dos>

- **Use warning modal** to **warn** users of the consequence of their action before they confirm, and accept the risk. It should have a cross [icon](/components/icon) to close, and [buttons](/components/button) for the actions.
- **Use information modal** to provide only information, and no response or action is needed from the user. It should have only a cross [icon](/components/icon) to close, and no other actions.
- **Use error modal to notify** users that an error has occurred. It should have a cross [icon](/components/icon) to close, and other action [buttons](/components/button) when needed.

</df-md-dos>
<df-md-donts>

N/A

</df-md-donts>
</df-md-col-2>

<df-demo-modal-deprecated-long-wrapped></df-demo-modal-deprecated-long-wrapped>

<df-md-col-2>
<df-md-dos>

- Use when you have a long content to display (limit as much as possible the scrolling).
- Use the scroll bar in the modal body when you want to ensure that the action buttons are always accessible to the user. A good example is a modal with “Terms and Conditions”.

</df-md-dos>
<df-md-donts>

N/A

</df-md-donts>
</df-md-col-2>

<df-demo-modal-deprecated-component-wrapped></df-demo-modal-deprecated-component-wrapped>

<!-- No specific do/don't guidelines for component modal, so none included. -->

<df-demo-modal-deprecated-withoutheader-wrapped></df-demo-modal-deprecated-withoutheader-wrapped>

<df-md-col-2>
<df-md-dos>

- Use a modal carefully and for very specific situations, like when an action is expected from it (for example: for a wizard).

</df-md-dos>
<df-md-donts>

N/A

</df-md-donts>
</df-md-col-2>
