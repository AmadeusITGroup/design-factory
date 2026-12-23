---
order: 1
---

# Anatomy

<df-md-img containmode url="assets/img/components/modal/guidelines/anatomy_light.webp" darkurl="assets/img/components/modal/guidelines/anatomy_dark.webp" alt="Modal anatomy" widthpx="1519" heightpx="892" widthpct="100"></df-md-img>
&nbsp;

**Title (1)**: Summarises the purpose of the Modal. Should be clear and action-oriented.

**Close button (2)**: Allows the user to dismiss the Modal without completing the intended action.

**Body (3)**: Contains the main content — text, form fields, media, or other components.

**Primary action(s) (4)**: The main call to action that confirms or submits the Modal’s intent.

**Secondary action (5)**: A less prominent action, typically to cancel or dismiss without consequence.

**Backdrop (6)**: A semi-transparent overlay that dims the background, reinforces focus on the Modal, and prevents interaction with the page behind it.

# Main variants: Do/Don’t

The Modal has 4 main configurations depending on the context and severity of the interaction.

## Basic

The Basic Modal is the default configuration. It displays a title, body content, and an action footer. Use it for confirmations, simple decisions, or informational prompts that require an explicit acknowledgement.

<df-md-img containmode url="assets/img/components/modal/guidelines/basic_light.webp" darkurl="assets/img/components/modal/guidelines/basic_dark.webp" alt="Modal basic variant" widthpx="1128" heightpx="776" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use the Basic Modal for **single-step interactions** that require a clear user decision.
- Keep body content concise **one idea per Modal**.
- Always include a cancel or dismiss option alongside the primary action.

</df-md-dos>
<df-md-donts>

- Don’t use the Basic Modal for complex multi-step forms; use a dedicated page instead.
- Don’t leave out the footer actions unless the intent is purely informational and dismissal via close button alone is sufficient.

</df-md-donts>
</df-md-col-2>

## Scrolling body

The Modal body is scrollable by default when its content exceeds the available space. The header and footer remain fixed while only the body scrolls. Always ensure the scrollable area has sufficient visible content to signal scrollability to the user.

<df-md-img containmode url="assets/img/components/modal/guidelines/scroll_light.webp" darkurl="assets/img/components/modal/guidelines/scroll_dark.webp" alt="Modal scroll in body variant" widthpx="1128" heightpx="1422" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Allow the Modal body to scroll when its content exceeds the available space.
- **Keep the header and footer visible** at all times so users retain access to actions.

</df-md-dos>
<df-md-donts>

- Don’t force users to scroll through excessive content; **stay concise**.
- Don’t hide critical information below the fold without a visual scroll indicator.
- **Don’t add nested scrolling regions** inside the Modal body; they create competing scroll contexts.

</df-md-donts>
</df-md-col-2>

## Other variants: when to use which

### Informative

The Informative Modal communicates neutral contextual information that the user must acknowledge before continuing. It does not imply a critical situation. This configuration is typically triggered by system events or informational onboarding steps, not by direct user action.

<df-md-img containmode url="assets/img/components/modal/guidelines/informative_light.webp" darkurl="assets/img/components/modal/guidelines/informative_dark.webp" alt="Modal informative variant" widthpx="1128" heightpx="776" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use for **tips, guidance, or feature introductions** that require explicit acknowledgement.
- Pair with a single clear acknowledgement action such as "Got it" or "OK".

</df-md-dos>
<df-md-donts>

- Don’t use for errors or urgent warnings (use the Warning or Error configuration instead).
- **Don’t include multiple competing actions**; the user should only need to acknowledge.

</df-md-donts>
</df-md-col-2>

### Warning

The Warning Modal alerts the user to a potentially harmful or irreversible action before they proceed. The visual draws immediate attention to the severity of the situation.

<df-md-img containmode url="assets/img/components/modal/guidelines/warning_light.webp" darkurl="assets/img/components/modal/guidelines/warning_dark.webp" alt="Modal warning variant" widthpx="1128" heightpx="776" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use when an action could lead to **data loss, irreversible changes, or significant consequences.**
- Always offer a clear way to cancel and return safely.
- **Keep the warning message concise and direct.**

</df-md-dos>
<df-md-donts>

- Don't overuse the Warning variant for minor or routine confirmations, it **loses urgency through repetition**.
- Don't use Warning for informational content that carries no risk.

</df-md-donts>
</df-md-col-2>

### Error

The Error Modal signals that something has gone wrong and requires user attention before proceeding. It should communicate what failed and, where possible, provide a recovery path.

<df-md-img containmode url="assets/img/components/modal/guidelines/error_light.webp" darkurl="assets/img/components/modal/guidelines/error_dark.webp" alt="Modal error variant" widthpx="1128" heightpx="776" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- **Clearly describe the error** in plain language.
- Provide an actionable next step: retry, contact support, or dismiss.
- **Always allow the user to exit** the Modal safely.

</df-md-dos>
<df-md-donts>

- Don't use technical error codes without an **easily understandable explanation**.
- Don't block the user permanently, always allow a way out.

</df-md-donts>
</df-md-col-2>

# Interactions

## Opening and dismissal

Opening: The Modal opens in response to a deliberate user action (button click, system trigger). It should not open automatically without a clear cause.

Positioning: The Modal is not vertically centered by default. It can be centered when necessary. The backdrop dims the background.

Dismissal: By default, the Modal can be dismissed via the close button in the header, the secondary action in the footer, the backdrop, or the Escape key. These dismissal paths can be disabled or guarded when the interaction requires an explicit completion action.

Scroll behaviour: When body content overflows, the body scrolls by default while the header and footer remain fixed.

# Responsive behaviour

On mobile devices the Modal adapts to a bottom sheet anchored to the bottom of the viewport. This reduces the visual footprint of the backdrop and improves touch accessibility.

<df-md-img containmode url="assets/img/components/modal/guidelines/responsive_light.webp" darkurl="assets/img/components/modal/guidelines/responsive_dark.webp" alt="Modal responsive behaviour" widthpx="1128" heightpx="1900" widthpct="100"></df-md-img>

# Content/UX writing guidelines

Write Modal titles that clearly state the intent of the interaction. Avoid vague or generic labels. Keep body content focused: one idea, one decision, one outcome.

For action labels:

- Primary action → use a verb that reflects the exact outcome ("Delete", "Confirm booking", "Save changes")
- Secondary action → use "Cancel" or "Go back" — never just "No"
- Informative close → use "Got it" or "OK" — not "Close"

<df-demo-alert-ux-guidelines />
