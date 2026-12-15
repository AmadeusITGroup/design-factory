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
import { ComponentContext, DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import {
  DfCard,
  DfCardActions,
  DfCardBody,
  DfCardButton,
  DfCardCaption,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardHeader,
  DfCardMedia,
  DfCardRadio,
  DfCardRadioGroup,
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
 * Variants: `variant` `button` renders `button[dfCardButton]` (the whole card fires `action`),
 * `checkbox` renders `df-card-checkbox` (two-way `checked`) and `radio` renders `df-card-radio`
 * (`value` is this card's option, `selectedValue` the shared data model path). DF guidelines forbid
 * interactive content inside a selectable or clickable card, so these variants render the media,
 * header and body only and ignore `actions`.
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
    DfCardButton,
    DfCardCaption,
    DfCardCheckbox,
    DfCardCheckboxGroup,
    DfCardHeader,
    DfCardMedia,
    DfCardRadio,
    DfCardRadioGroup,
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
    @switch (variant()) {
      @case ('button') {
        <button
          dfCardButton
          type="button"
          a2uiAccessibilityTarget
          [style.flex]="weight()"
          [disabled]="disabled()"
          (click)="handleClick()"
        >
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
        </button>
      }
      @case ('checkbox') {
        <df-card-checkbox-group [style.flex]="weight()" [hideCheckboxButton]="hideIndicator()">
          <df-card-checkbox
            [checked]="checked()"
            [disabled]="disabled()"
            [aria-label]="accessibleLabel()"
            (checkedChange)="handleCheckedChange($event)"
          >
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
          </df-card-checkbox>
        </df-card-checkbox-group>
      }
      @case ('radio') {
        <df-card-radio-group
          [style.flex]="weight()"
          [name]="radioName()"
          [hideRadioButton]="hideIndicator()"
          [value]="selectedValue()"
          (valueChange)="handleSelectedValueChange($event)"
        >
          <df-card-radio [value]="value()" [disabled]="disabled()" [aria-label]="accessibleLabel()">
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
          </df-card-radio>
        </df-card-radio-group>
      }
      @default {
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
      }
    }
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
  readonly variant = computed(() => (this.props()['variant']?.value() as string | undefined) ?? 'default');
  readonly disabled = computed(() => (this.props()['disabled']?.value() as boolean | undefined) ?? false);
  readonly hideIndicator = computed(() => (this.props()['hideIndicator']?.value() as boolean | undefined) ?? false);
  readonly checked = computed(() => (this.props()['checked']?.value() as boolean | undefined) ?? false);
  readonly value = computed(() => (this.props()['value']?.value() as string | undefined) ?? this.componentId());
  readonly selectedValue = computed(() => this.props()['selectedValue']?.value() as string | undefined);
  /** Cards bound to the same data model path share one native radio name, so arrow keys move between them. */
  readonly radioName = computed(() => {
    const raw = this.props()['selectedValue']?.raw as { path?: string; '@path'?: string } | undefined;
    return `df-a2ui-${this.surfaceId()}-${raw?.['@path'] ?? raw?.path ?? this.componentId()}`;
  });
  /** The selectable variants name their native input through the DF API, not through the card host. */
  readonly accessibleLabel = computed(() => {
    const a11y = this.props()['@accessibility']?.value() as { label?: unknown } | undefined;
    return typeof a11y?.label === 'string' ? a11y.label : null;
  });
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

  handleClick(): void {
    // The binder resolves `action` to an async closure; the declared action object is on `raw`.
    const action = this.props()['action']?.raw as Action | undefined;
    const surface = this.rendererService.surfaceGroup?.getSurface(this.surfaceId());
    if (action && surface) {
      const dataContext = new DataContext(surface, this.dataContextPath());
      void surface.dispatchAction(dataContext.resolveAction(action), this.componentId());
    }
  }

  handleCheckedChange(checked: boolean): void {
    this.props()['checked']?.onUpdate(checked);
  }

  handleSelectedValueChange(value: string | undefined): void {
    if (value !== undefined) {
      this.props()['selectedValue']?.onUpdate(value);
    }
  }
}
