# Drawer

## API

Import the standalone exports from `@design-factory/angular/drawer`.

```html
<df-drawer
  [className]="''"
  [bodyScroll]="false"
  [backdrop]="true"
  [container]="null"
  [(size)]="300"
  [resizable]="false"
  [visible]="false"
  [keepInDom]="false"
  [configuration]="'overlay'"
  [position]="'inline-start'"
  [focusOnInit]="true"
  aria-labelledby="title-id"
  aria-describedby="description-id"
  (sizeChange)="onSizeChange($event)"
  (visibleChange)="onVisibleChange($event)"
  (minimizedChange)="onMinimizedChange($event)"
  (maximizedChange)="onMaximizedChange($event)"
  (resizingChange)="onResizingChange($event)"
  (minSize)="onMinSize()"
  (maxSize)="onMaxSize()"
>
  Drawer content

  <ng-template dfDrawerHeader>
    <h2 dfDrawerTitle>Header title</h2>
  </ng-template>
  <ng-template dfDrawerBody>Body content</ng-template>
  <ng-template dfDrawerFooter>Footer content</ng-template>
</df-drawer>
```

```ts
// types
type DfDrawerPosition = 'inline-start' | 'inline-end' | 'block-start' | 'block-end';
type DfDrawerConfiguration = 'overlay' | 'inline';

// programmatic API
await this.drawer.open(); // Promise<void>
await this.drawer.close(); // Promise<void>
```

## Notes

- Header, body, and footer sections are opt-in via `ng-template[dfDrawerHeader]`, `ng-template[dfDrawerBody]`, and `ng-template[dfDrawerFooter]`. When none are provided, `<ng-content>` is used directly.
- By default the drawer and backdrop are portalled to `document.body`. Override this with the `container` input.
- `configuration="inline"` keeps the drawer in the document flow; the surrounding content is pushed rather than overlaid.
- `keepInDom` preserves the drawer's DOM subtree (and component state) while it is hidden, at the cost of keeping it rendered.
- `size` is a two-way binding; it updates when the user drags the splitter handle (requires `resizable="true"`).
- An overlay drawer is a modal dialog and needs an accessible name: mark its visible heading with `dfDrawerTitle` or set the `aria-labelledby` input. An explicit `aria-labelledby` value wins over the `dfDrawerTitle` element. `aria-describedby` points to elements describing the drawer.
