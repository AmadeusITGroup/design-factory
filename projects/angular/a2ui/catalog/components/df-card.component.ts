import { Component, computed, effect, inject, signal, untracked, ViewEncapsulation } from '@angular/core';
import {
  A2uiRendererService,
  AccessibilityTargetDirective,
  CatalogComponent,
  ComponentBinder,
  ComponentHostComponent,
  type BoundProperty,
  type Child
} from '@a2ui/angular';
import { ComponentContext } from '@a2ui/web_core';
import {
  DfCard,
  DfCardActions,
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/angular/card';
import { DfCardApi } from './df-card.api';
import { namedGroupRole } from './df-named-group-role';

/** Maps the A2UI Image `fit` vocabulary to the CSS `object-fit` value. */
const OBJECT_FIT: Record<string, string> = {
  contain: 'contain',
  cover: 'cover',
  fill: 'fill',
  none: 'none',
  scaleDown: 'scale-down'
};

/**
 * Design Factory renderer for the A2UI Card (A2UI 1.0). Delegates to the DF `df-card`
 * component (`@design-factory/angular/card`) and maps the A2UI Card props onto the
 * DF card anatomy:
 *
 * - `media`    -> `dfCardMedia`
 * - `title`    -> `df-card-header`
 * - `subtitle` -> `df-card-subtitle` (inside the header)
 * - `child`    -> `df-card-body`
 * - `caption`  -> `df-card-caption` (inside the body, after the child)
 * - `actions`  -> `df-card-actions` (after the body)
 *
 * Media: when `media` points to an A2UI `Image` component, the renderer emits a native
 * `<img dfCardMedia>`, exactly like the Design Factory card examples, so DF's own media
 * styling (flush top corners, square bottom, full width) applies to the real image. The
 * Image props are bound with the same `ComponentBinder` and `basePath` the component host
 * uses, so a literal url and a url bound inside a List template both resolve, and both
 * stay reactive to data model updates. Any other media component falls back to a
 * `<div dfCardMedia>` wrapper around the component host.
 *
 * Every other child-id slot is rendered through `a2ui-v09-component-host` with the card's own
 * `dataContextPath()` as `basePath`, so a card inside a List template resolves each slot
 * against the current row rather than the surface root. `weight` is applied as `flex` and `@accessibility`
 * lands on the `df-card` element (the universal host is `display: contents`), so the card
 * participates in weighted Row / Column layouts.
 *
 * The DF component carries the card's visual styling and DF tokens, so no
 * component-level token bridge is required.
 */
@Component({
  selector: 'df-a2ui-card',
  encapsulation: ViewEncapsulation.None,
  // In 1.0 the component mounts on an <a2ui-ng-card> host, not on its own selector: the
  // class keeps the unencapsulated styles below scoped to this renderer either way.
  host: { class: 'df-a2ui-card' },
  imports: [
    AccessibilityTargetDirective,
    ComponentHostComponent,
    DfCard,
    DfCardActions,
    DfCardBody,
    DfCardCaption,
    DfCardHeader,
    DfCardMedia,
    DfCardSubtitle
  ],
  styles: `
    /* df-card-actions already pads its content; drop the stock A2UI Button margin so a
       button in the actions slot aligns with the card body text. */
    .df-a2ui-card df-card-actions {
      --a2ui-button-margin: 0;
    }
    /* Fallback path only (non-Image media projected through the host inside a wrapper
       div): clip the wrapper to the card corners and make the host block-level so
       the projected content fills the slot with no inline baseline gap. */
    .df-a2ui-card .df-card-media:has(a2ui-v09-component-host) {
      overflow: hidden;
      line-height: 0;
    }
    .df-a2ui-card .df-card-media a2ui-v09-component-host {
      display: block;
    }
  `,
  template: `
    <df-card a2uiAccessibilityTarget [attr.role]="role()" [style.flex]="weight()">
      @if (mediaImage(); as img) {
        <img dfCardMedia [src]="img.url" [alt]="img.alt" [style.object-fit]="img.objectFit" />
      } @else if (media(); as key) {
        <div dfCardMedia>
          <a2ui-v09-component-host [componentKey]="key" [surfaceId]="surfaceId()" />
        </div>
      }
      @if (title()) {
        <df-card-header>
          {{ title() }}
          @if (subtitle()) {
            <df-card-subtitle>{{ subtitle() }}</df-card-subtitle>
          }
        </df-card-header>
      }
      <df-card-body>
        @if (child(); as key) {
          <a2ui-v09-component-host [componentKey]="key" [surfaceId]="surfaceId()" />
        }
        @if (caption(); as key) {
          <df-card-caption>
            <a2ui-v09-component-host [componentKey]="key" [surfaceId]="surfaceId()" />
          </df-card-caption>
        }
      </df-card-body>
      @if (actions(); as key) {
        <df-card-actions>
          <a2ui-v09-component-host [componentKey]="key" [surfaceId]="surfaceId()" />
        </df-card-actions>
      }
    </df-card>
  `
})
export class DfCardComponent extends CatalogComponent<typeof DfCardApi> {
  private readonly rendererService = inject(A2uiRendererService);
  private readonly binder = inject(ComponentBinder);

  /** The media `Image` component's props, bound against this card's data context, or
   *  `undefined` when media is absent or is not an Image. Set from the constructor effect
   *  because binding creates signals and cannot run inside a `computed`. */
  private readonly mediaImageProps = signal<Record<string, BoundProperty> | undefined>(undefined);

  readonly media = computed(() => this.slot('media'));
  readonly title = computed(() => this.props()['title']?.value() as string | undefined);
  readonly subtitle = computed(() => this.props()['subtitle']?.value() as string | undefined);
  readonly child = computed(() => this.slot('child'));
  readonly caption = computed(() => this.slot('caption'));
  readonly actions = computed(() => this.slot('actions'));
  readonly role = computed(() => namedGroupRole(this.props()));
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);

  /** Native-image payload for an `Image` media child; `undefined` selects the host fallback. */
  readonly mediaImage = computed(() => {
    const props = this.mediaImageProps();
    const url = props?.['url']?.value();
    if (typeof url !== 'string' || !url) {
      return undefined;
    }
    const description = props?.['description']?.value();
    const fit = props?.['fit']?.value();
    return {
      url,
      alt: typeof description === 'string' ? description : '',
      objectFit: typeof fit === 'string' ? OBJECT_FIT[fit] : undefined
    };
  });

  /** A child slot as a Child reference: the binder resolves child ids to one, a plain id is still accepted. */
  private slot(name: string): Child | undefined {
    const value = this.props()[name]?.value() as string | Child | undefined;
    return typeof value === 'string' ? { id: value, basePath: this.dataContextPath() } : value;
  }

  constructor() {
    super();
    effect((onCleanup) => {
      const id = this.media()?.id;
      const basePath = this.dataContextPath();
      const surface = id ? this.rendererService.surfaceGroup?.getSurface(this.surfaceId()) : undefined;
      if (!id || !surface) {
        this.mediaImageProps.set(undefined);
        return;
      }
      // Rebind on the same triggers the component host uses: model creation and updates.
      const rebind = () => {
        const model = surface.componentsModel.get(id);
        // An Image carrying an accessibility envelope goes through the component host, which applies it to the rendered image.
        const isImage =
          model?.type === 'Image' && !('@accessibility' in model.properties) && !('accessibility' in model.properties);
        // shortcut: bind(context) is deprecated for bindNode(node), but the media node is not resolved here; migrate when bind is removed.
        // eslint-disable-next-line @typescript-eslint/no-deprecated
        this.mediaImageProps.set(isImage ? this.binder.bind(new ComponentContext(surface, id, basePath)) : undefined);
      };
      let updated = surface.componentsModel.get(id)?.onUpdated.subscribe(rebind);
      // The media component may arrive after the card.
      const created = surface.componentsModel.onCreated.subscribe((model) => {
        if (model.id === id) {
          updated?.unsubscribe();
          updated = model.onUpdated.subscribe(rebind);
          rebind();
        }
      });
      untracked(rebind);
      onCleanup(() => {
        created.unsubscribe();
        updated?.unsubscribe();
      });
    });
  }
}
