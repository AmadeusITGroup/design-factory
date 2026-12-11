---
order: 4
---

# Button without icon

The visible label is replaced with a spinner while the button is loading. The button’s width remains unchanged to prevent layout shifts. We keep the label available to assistive technologies, but hide it visually. We announce that the button is loading so screen reader users receive the same feedback.

<df-md-img containmode url="/assets/img/components/progressindicator/accessibility/button_without_icon_light.webp" darkurl="/assets/img/components/progressindicator/accessibility/button_without_icon_dark.webp" alt="Button without icon" widthpx="1032" heightpx="200" widthpct="100"></df-md-img>

# Button with icon

**Built in:**
For an icon-only button, we replace the icon with a spinner and preserve its accessible name.

**What you need to do:**
Replace only the icon with a spinner and keep the label visible. When the button has icons on both sides, replace the right-hand icon.

<df-md-img containmode url="/assets/img/components/progressindicator/accessibility/button_with_icon_light.webp" darkurl="/assets/img/components/progressindicator/accessibility/button_with_icon_dark.webp" alt="Button with icon" widthpx="1028" heightpx="632" widthpct="100"></df-md-img>

# Sensitive or long-running actions

**What you need to do:**
For sensitive or long-running actions, you may change the label to a verb in progress, such as “Deleting” or “Saving”. This optional wording reassures users that the action is being processed.

<df-md-img containmode url="/assets/img/components/progressindicator/accessibility/sensitive_action_light.webp" darkurl="/assets/img/components/progressindicator/accessibility/sensitive_action_dark.webp" alt="Sensitive or long-running action" widthpx="1028" heightpx="344" widthpct="100"></df-md-img>

# Activation and keyboard focus

We ignore clicks and repeated activation while the button is loading. Also keeping the button focusable with the keyboard and preserve a visible focus indicator.

A loading button remains in the Tab order, but cannot trigger the action again until processing is complete.

# Loader at page level

A loader at page level blocks all interaction while the operation is in progress.
We do not allow clicks, keyboard activation or Tab / Shift + Tab navigation to the underlying interface.

We keep the interface unavailable until loading finishes, then restore interaction. This blocking behavior differs from a loading button, which remains keyboard-focusable.
