---
order: 4
---

<df-md-alert type="info" title="Badge component split">

The former Badge component has been split into Badge and Tag. Informational (badge) and interactive (tag) use cases now have dedicated components, providing clearer semantics and more predictable behavior.

</df-md-alert>

# Accessible name

Users must be able to understand what actions are available on a Tag and how to perform them. A Tag is either clickable (`df-tag-button`) or closable (`df-tag`), never both.

Always provide an `aria-label` that names the Tag value and describes the available keyboard action. Write it in the user's language.

- Clickable Tag (`df-tag-button`): `Success. Press Enter to select`.
- Closable Tag (`df-tag`): `Warning. Press Delete to remove`.
- Passive Tag (`df-tag` with `[closable]="false"`): name the value only, without a keyboard action: `Warning`.

# Keyboard navigation

**Enter** and **Space** are supported only on actionable tags and have the same effect as activating the tag directly.

**Tab** moves focus forward to the next focusable element. Each interactive Tag is a single focusable element. A passive Tag (`[closable]="false"`) is not focusable and has no keyboard shortcuts.

<df-md-img containmode url="/assets/img/components/tag/tab_light_2x.webp" darkurl="/assets/img/components/tag/tab_dark_2x.webp" alt="Tab moves focus from the first tag to the second tag" widthpx="580" heightpx="368" widthpct="100"></df-md-img>

**Shift+Tab** moves focus in reverse.

<df-md-img containmode url="/assets/img/components/tag/shift_tab_light_2x.webp" darkurl="/assets/img/components/tag/shift_tab_dark_2x.webp" alt="Shift+Tab moves focus from the second tag to the first tag" widthpx="580" heightpx="368" widthpct="100"></df-md-img>

**Delete/Backspace** requests the removal of a closable Tag (not available on a passive Tag), with the same effect as clicking its close button.

<df-md-img containmode url="/assets/img/components/tag/delete_light_2x.webp" darkurl="/assets/img/components/tag/delete_dark_2x.webp" alt="Delete requests the removal of the focused tag" widthpx="608" heightpx="368" widthpct="100"></df-md-img>
