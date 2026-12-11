---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/toggle/overview/generalusage_light.webp" darkurl="/assets/img/components/toggle/overview/generalusage_dark.webp" alt="Toggle general usage" widthpx="538" heightpx="240" widthpct="100"></df-md-img>

A **Toggle** is a control used to turn a **single binary option on or off**. It represents a setting that takes effect **immediately** when the user interacts with it.

Toggles are best suited for **system or feature states** such as enabling or disabling functionality (for example, Wi-Fi, notifications, or location access). Because changes are applied instantly, users should clearly understand **what is being modified** and the **current state** at all times.

<df-md-col-2>
<df-md-dos>

- Use a Toggle only for **binary on/off states**.
- Apply changes **immediately** when the Toggle is activated.
- Always provide a **clear label describing what the Toggle controls**.
- Display the **current state** (such as On / Off) next to the Toggle.
- Use Toggles consistently for similar settings across the product.

</df-md-dos>
<df-md-donts>

- Don't use a Toggle when user action requires **confirmation** (use a button instead).
- Don't use a Toggle for **multiple or mutually exclusive choices**.
- Don't hide the current state or rely on color alone to convey it.
- Don't use Toggles for actions that behave like commands (e.g. "Submit", "Delete").

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

## Components

The Toggle belongs to the family of **controls** and is closely related to other selection and action components.

- **Checkbox:** Use when users can select **one or more options** from a list, or when changes are applied after a form submission.
- **Radio button:** Use when users must choose **one option among several mutually exclusive options**.
- **Button:** Use when triggering an **explicit action** rather than representing a persistent state.

When the choice represents a **persistent state that can be switched on and off instantly**, the Toggle is the preferred component.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/checkbox"></df-md-card>
<df-md-card link="/components/radio"></df-md-card>
<df-md-card link="/components/button/overview"></df-md-card>
</div>
