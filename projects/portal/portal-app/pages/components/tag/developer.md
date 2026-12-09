---
order: 2
---

# Basic Usage

Use `<df-tag>` for a label that can be removed, and `<df-tag-button>` for a label that can be clicked. Both need an
`aria-label`: the message read by screen readers when the tag gets the focus. It should name the tag and say which keys
to press.

```angular-html
<df-tag aria-label="Paris. Press Delete to remove">Paris</df-tag>
<df-tag-button aria-label="Berlin. Press Enter to select">Berlin</df-tag-button>
```

<df-demo-tag-basic-wrapped layout="compact"></df-demo-tag-basic-wrapped>

# Removable Tags

`df-tag` is removable by default: it has a close button and a tab stop. Listen to `closeRequested` to know when the user
clicks the button, or presses `Delete` or `Backspace` on the tag. The tag does not remove itself: remove it from your own
data in the handler.

For a passive label, set `[closable]="false"`. The tag then has no close button, no `Delete`/`Backspace` shortcuts and
no tab stop, so `closeRequested` is never emitted.

```angular-html
<df-tag aria-label="Paris" [closable]="false">Paris</df-tag>
```

The removed tag had the focus, so it is also up to you to move the focus somewhere else. Otherwise, it goes back to
the page body and keyboard users lose their place. In the demo below, the focus moves to the next tag, the previous one,
or the "Reset" button when no tag is left.

```angular-html
@for (city of cities(); track city) {
  <df-tag [aria-label]="city + '. Press Delete to remove'" (closeRequested)="remove($index)">{{ city }}</df-tag>
}
<button #resetButton dfButton (click)="reset()">Reset</button>
```

```ts
private readonly tags = viewChildren(DfTag);
private readonly resetButton = viewChild.required<ElementRef<HTMLButtonElement>>('resetButton');

remove(index: number) {
  const tags = this.tags();
  const nextFocus = tags[index + 1] ?? tags[index - 1] ?? this.resetButton().nativeElement;
  nextFocus.focus();
  this.cities.update((cities) => cities.filter((_, i) => i !== index));
}
```

<df-demo-tag-removable-wrapped layout="compact"></df-demo-tag-removable-wrapped>

# Interactive Tags

`df-tag-button` is a tag that does something when clicked. Listen to the usual `(click)` event: it also fires when the
user presses `Enter` or `Space`. Don't put links, buttons or form fields inside it.

```angular-html
<df-tag-button aria-label="Flights. Press Enter to select" (click)="select('Flights')">Flights</df-tag-button>
```

<df-demo-tag-interactive-wrapped layout="compact"></df-demo-tag-interactive-wrapped>

# Types, Appearances and Sizes

Tags use the same `type` values as badges (default `info`), and the `soft` (default) and `outline` appearances. They can
be medium (default) or large; the small size is not available.

```angular-html
<df-tag type="success" size="lg" aria-label="Success">Success</df-tag>
<df-tag type="success" appearance="outline" aria-label="Success">Success</df-tag>
```

<df-demo-tag-variants-wrapped layout="compact"></df-demo-tag-variants-wrapped>

# Disabled State

Add `disabled` to make a tag unusable. It can no longer be focused or clicked, and its close button is disabled too.

<!-- prettier-ignore -->
```angular-html
<df-tag disabled aria-label="Paris">Paris</df-tag>
<df-tag-button disabled aria-label="Madrid">Madrid</df-tag-button>
```

<df-demo-tag-disabled-wrapped layout="compact"></df-demo-tag-disabled-wrapped>
