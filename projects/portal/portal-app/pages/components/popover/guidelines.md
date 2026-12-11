---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/popover/guidelines/anatomy_light_2x.webp" darkurl="/assets/img/components/popover/guidelines/anatomy_dark_2x.webp" alt="Popover anatomy showing the title, body text, and action link numbered one, two, and three" widthpx="1062" heightpx="398" widthpct="100"></df-md-img>

- **Title (1)**: A heading naming the subject. Optional.
- **Body (2)**: Contextual explanatory text. Optional when other content provides the complete message.
- **Action link (3)**: A contextual link to further information. Optional.

# Main variants

## Default

Default type only shows contextual information related to the triggering element. Here the Popover serves as a lightweight preview or summary without requiring any follow-up action.

<df-md-img containmode url="/assets/img/components/popover/guidelines/default_light_2x.webp" darkurl="/assets/img/components/popover/guidelines/default_dark_2x.webp" alt="A Popover with a title and body text and no action link" widthpx="808" heightpx="340" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use when the **information presented in the popover is sufficient** on its own.

</df-md-dos>
<df-md-donts>

- Don't **add an action when users have no meaningful next step** to take.
- Don't **introduce navigation solely to compensate for missing content**.

</df-md-donts>
</df-md-col-2>

## With action

Allows users to go beyond the information displayed in the Popover. The action provides access to additional content or a more complete experience while keeping the Popover focused on a short summary.

<df-md-img containmode url="/assets/img/components/popover/guidelines/withaction_light_2x.webp" darkurl="/assets/img/components/popover/guidelines/withaction_dark_2x.webp" alt="A Popover containing a title, body text, and an action link" widthpx="808" heightpx="396" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use a single action whose **name directly relates to the displayed content**.
- Use when the Popover acts as a **preview of more detailed information**.

</df-md-dos>
<df-md-donts>

- Don't **include multiple actions** inside the popover container.
- Don't **use the action as the primary reason for opening the Popover**.

</df-md-donts>
</df-md-col-2>

## Custom popover

While the default Popover covers the most common use cases, custom content can be used to display richer information such as media, metadata, contact details, statuses, or structured layouts while maintaining the same Popover behavior and interaction patterns.

<df-md-img containmode url="/assets/img/components/popover/guidelines/custom_light_2x.webp" darkurl="/assets/img/components/popover/guidelines/custom_dark_2x.webp" alt="A custom Popover displaying a list of airline options and additional contextual text" widthpx="792" heightpx="618" widthpct="100"></df-md-img>

# Sizes

Popovers are available in three sizes: Small, Medium, and Large. The main difference between sizes is the typography, with text scaling to improve readability and content hierarchy. The Small size also uses a smaller corner radius.

# Interactions

## Opening and dismissal

- **Opening**: The Popover opens in response to a deliberate user action (click or keyboard activation on its trigger). It does not appear automatically.
- **Positioning**: The panel appears close to the trigger element.
- **Dismissal**: Clicking the trigger again, clicking outside the Popover or pressing Escape closes it. The surrounding page remains interactive throughout.
- **Non-blocking**: The Popover is not a modal dialog. It does not block interaction with the rest of the page.

# Responsive behaviour

Keep the Popover and its trigger visible as the viewport changes. Choose the placement and alignment that fit the available space around the trigger, rather than prescribing one placement for a device type. Preserve readable text and access to all content without clipping or horizontal scrolling.

# Content/UX writing guidelines

- **Title (optional)**: Keep it to 3–6 words that name the subject clearly. Omit it when the body copy is self-explanatory.
- **Body**: One focused idea per popover. Use plain language; avoid jargon. Aim for 1–3 short sentences.
- **Action link (optional)**: Use a verb phrase that describes the destination ("Learn more about pricing"). Do not use generic labels such as "Click here".
- **Tone**: Neutral and informative. A Popover explains, it does not warn, alert, or demand a decision.

<df-demo-alert-ux-guidelines />
