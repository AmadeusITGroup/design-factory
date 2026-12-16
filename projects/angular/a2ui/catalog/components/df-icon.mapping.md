# Icon mapping

A2UI Icon (1.0) rendered as `<df-icon>` from `@design-factory/angular/icon`.

## Prop mapping

| A2UI prop                    | Type                                              | DF binding                  | Notes                                                                                                                                                                                   |
| ---------------------------- | ------------------------------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                       | string, `{ svgPath }` or `{ "@path" }` (required) | `[class]` or `[icon]` (SVG) | Standard names map to Font Awesome classes; `{ svgPath }` renders a literal SVG path through the `df-icon` vector configuration; `{ "@path": "/..." }` binds the name to the data model |
| `@accessibility.label`       | string or dynamic value                           | `aria-label`                | On the df- element through `a2uiAccessibilityTarget`; a labelled icon gets `role="img"`; without a nonempty label the icon stays `aria-hidden`                                          |
| `@accessibility.description` | string or dynamic value                           | `aria-description`          | On the df- element through `a2uiAccessibilityTarget`                                                                                                                                    |
| `weight`                     | number                                            | `[style.flex]`              | On the df- element                                                                                                                                                                      |

An icon without a nonempty `@accessibility.label` (a description alone does not name it) is decorative and gets `aria-hidden="true"`.

## Standard icon mapping

Icons use the light style, the Design Factory default. Names that stand for an active or selected state (`check`, `error`, `favorite`, `info`, `star`, `starHalf`, `warning`) use the solid style. A name outside the table renders as `fa-light fa-<name>`.

| A2UI name          | Font Awesome class                 |
| ------------------ | ---------------------------------- |
| `accountCircle`    | `fa-light fa-circle-user`          |
| `add`              | `fa-light fa-plus`                 |
| `arrowBack`        | `fa-light fa-arrow-left`           |
| `arrowForward`     | `fa-light fa-arrow-right`          |
| `attachFile`       | `fa-light fa-paperclip`            |
| `calendarToday`    | `fa-light fa-calendar-day`         |
| `call`             | `fa-light fa-phone`                |
| `camera`           | `fa-light fa-camera`               |
| `check`            | `fa-solid fa-check`                |
| `close`            | `fa-light fa-xmark`                |
| `delete`           | `fa-light fa-trash-can`            |
| `download`         | `fa-light fa-download`             |
| `edit`             | `fa-light fa-pen`                  |
| `event`            | `fa-light fa-calendar-days`        |
| `error`            | `fa-solid fa-circle-exclamation`   |
| `fastForward`      | `fa-light fa-forward`              |
| `favorite`         | `fa-solid fa-heart`                |
| `favoriteOff`      | `fa-light fa-heart`                |
| `folder`           | `fa-light fa-folder`               |
| `help`             | `fa-light fa-circle-question`      |
| `home`             | `fa-light fa-house`                |
| `info`             | `fa-solid fa-circle-info`          |
| `locationOn`       | `fa-light fa-location-dot`         |
| `lock`             | `fa-light fa-lock`                 |
| `lockOpen`         | `fa-light fa-lock-open`            |
| `mail`             | `fa-light fa-envelope`             |
| `menu`             | `fa-light fa-bars`                 |
| `moreVert`         | `fa-light fa-ellipsis-vertical`    |
| `moreHoriz`        | `fa-light fa-ellipsis`             |
| `notificationsOff` | `fa-light fa-bell-slash`           |
| `notifications`    | `fa-light fa-bell`                 |
| `pause`            | `fa-light fa-pause`                |
| `payment`          | `fa-light fa-credit-card`          |
| `person`           | `fa-light fa-user`                 |
| `phone`            | `fa-light fa-phone`                |
| `photo`            | `fa-light fa-image`                |
| `play`             | `fa-light fa-play`                 |
| `print`            | `fa-light fa-print`                |
| `refresh`          | `fa-light fa-rotate-right`         |
| `rewind`           | `fa-light fa-backward`             |
| `search`           | `fa-light fa-magnifying-glass`     |
| `send`             | `fa-light fa-paper-plane`          |
| `settings`         | `fa-light fa-gear`                 |
| `share`            | `fa-light fa-share-nodes`          |
| `shoppingCart`     | `fa-light fa-cart-shopping`        |
| `skipNext`         | `fa-light fa-forward-step`         |
| `skipPrevious`     | `fa-light fa-backward-step`        |
| `star`             | `fa-solid fa-star`                 |
| `starHalf`         | `fa-solid fa-star-half-stroke`     |
| `starOff`          | `fa-light fa-star`                 |
| `stop`             | `fa-light fa-stop`                 |
| `upload`           | `fa-light fa-upload`               |
| `visibility`       | `fa-light fa-eye`                  |
| `visibilityOff`    | `fa-light fa-eye-slash`            |
| `volumeDown`       | `fa-light fa-volume-low`           |
| `volumeMute`       | `fa-light fa-volume-xmark`         |
| `volumeOff`        | `fa-light fa-volume-off`           |
| `volumeUp`         | `fa-light fa-volume-high`          |
| `warning`          | `fa-solid fa-triangle-exclamation` |

## Component variables

The override renders `df-icon`, so it does not read the upstream `--a2ui-icon-size`, `--a2ui-icon-color`, `--a2ui-icon-font-family` or `--a2ui-icon-font-variation-settings` variables. The icon takes its size from the surrounding `font-size` and its color from the surrounding text color (`currentColor`); a custom SVG path fills the icon box and is filled with `currentColor`.
