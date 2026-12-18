import { afterRenderEffect, Component, computed, effect, ElementRef, inject, signal, untracked } from '@angular/core';
import {
  A2uiRendererService,
  AccessibilityTargetDirective,
  CatalogComponent,
  ComponentHostComponent
} from '@a2ui/angular';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalHeader,
  type DfModalType,
  type DfModalWidth
} from '@design-factory/angular/modal';
import { DfModalApi } from './df-modal.api';
import { namedGroupRole } from './df-named-group-role';

const MODAL_TYPES: readonly DfModalType[] = ['default', 'info', 'warning', 'error'];
/** Trigger types that already provide their own keyboard-operable control. */
const INTERACTIVE_TRIGGERS = ['Button', 'CheckBox', 'ChoicePicker', 'DateTimeInput', 'Slider', 'TextField'];
/** Input triggers that open the modal on Enter, which has no other meaning in a single-line input or slider. Space keeps editing. */
const ENTER_OPENS_TRIGGERS = ['Slider', 'TextField'];
const MODAL_WIDTHS: readonly DfModalWidth[] = ['sm', 'md', 'lg', 'xl'];

/**
 * Design Factory renderer for the A2UI Modal (1.0). Delegates to the real DF
 * modal (`<df-modal>` from @design-factory/angular/modal), the same delegation
 * pattern as df-divider → @design-factory/angular/separator.
 *
 * The A2UI `trigger` component is rendered inline and opens the modal; the A2UI
 * `content` component is projected into `<df-modal-body>`. Both are resolved via
 * `a2ui-v09-component-host`. This stays a pure renderer: no layout wrapper, the
 * DF modal owns the dialog chrome, backdrop and dismissal.
 *
 * Uses the DF-extended Modal Api (see df-modal.api.ts) to also map the DF-specific
 * props `title` (→ `<df-modal-header>`, required), `actions` (→ `<df-modal-actions>`), `modalType` (→ DF `type`) and
 * `width` (→ DF `width`). Both are `z.enum` props, so schema validation rejects
 * unknown values; the clamp to the valid DF set here is only a defensive guard.
 *
 * Accessible name: the dialog is named by its required `title` heading (`aria-labelledby`), which
 * wins over the `@accessibility` label set on the `<dialog>` itself, so the trigger keeps its own name.
 * The optional `actions` child is rendered in the DF modal footer (`<df-modal-actions>`). `a2uiAccessibilityTarget` sits on `df-modal`, a labelled group
 * only for the A2UI host; `weight` binds `[style.flex]` on the trigger wrapper because the
 * `df-modal` overlay has no layout box.
 */
@Component({
  selector: 'df-a2ui-modal',
  imports: [AccessibilityTargetDirective, ComponentHostComponent, DfModal, DfModalActions, DfModalBody, DfModalHeader],
  template: `
    <div
      class="df-a2ui-modal-trigger"
      [style.flex]="weight()"
      [attr.role]="triggerIsInteractive() ? null : 'button'"
      [attr.tabindex]="triggerIsInteractive() ? null : 0"
      (click)="modal.open()"
      (keydown.enter)="openFromKeyboard($event, modal)"
      (keydown.space)="openFromKeyboard($event, modal)"
    >
      @if (trigger()) {
        <a2ui-v09-component-host [componentKey]="trigger()!" [surfaceId]="surfaceId()" />
      }
    </div>

    <df-modal #modal a2uiAccessibilityTarget [attr.role]="role()" [type]="modalType()" [width]="width()">
      <ng-template>
        <df-modal-header>{{ title() }}</df-modal-header>
        <df-modal-body>
          @if (content()) {
            <a2ui-v09-component-host [componentKey]="content()!" [surfaceId]="surfaceId()" />
          }
        </df-modal-body>
        @if (actions(); as key) {
          <df-modal-actions>
            <a2ui-v09-component-host [componentKey]="key" [surfaceId]="surfaceId()" />
          </df-modal-actions>
        }
      </ng-template>
    </df-modal>
  `,
  styles: `
    df-modal {
      display: contents;
    }
    .df-a2ui-modal-trigger {
      cursor: pointer;
      display: inline-block;
    }
  `
})
export class DfModalComponent extends CatalogComponent<typeof DfModalApi> {
  readonly trigger = computed(() => this.props()['trigger']?.value());
  readonly content = computed(() => this.props()['content']?.value());

  private readonly rendererService = inject(A2uiRendererService);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly role = computed(() => namedGroupRole(this.props()));

  /** `false` when the trigger is a non-interactive component (Text, Icon...), so the wrapper must act as the button. */
  readonly triggerIsInteractive = computed(() => {
    const type = this.triggerType();
    return !!type && INTERACTIVE_TRIGGERS.includes(type);
  });

  /** Type of the trigger component model, kept current as the model is created, replaced or removed. */
  private readonly triggerType = signal<string | undefined>(undefined);

  /** Footer actions, usually a Row of Buttons. */
  readonly actions = computed(() => this.props()['actions']?.value());
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);

  constructor() {
    super();
    effect((onCleanup) => {
      const id = this.trigger()?.id;
      const surface = id ? this.rendererService.surfaceGroup?.getSurface(this.surfaceId()) : undefined;
      if (!id || !surface) {
        this.triggerType.set(undefined);
        return;
      }
      // The trigger may arrive after the modal, or be replaced by a component of another type.
      const created = surface.componentsModel.onCreated.subscribe((model) => {
        if (model.id === id) {
          this.triggerType.set(model.type);
        }
      });
      const deleted = surface.componentsModel.onDeleted.subscribe((deletedId) => {
        if (deletedId === id) {
          this.triggerType.set(undefined);
        }
      });
      untracked(() => this.triggerType.set(surface.componentsModel.get(id)?.type));
      onCleanup(() => {
        created.unsubscribe();
        deleted.unsubscribe();
      });
    });
    // The dialog lives in the df-modal view, out of reach of a2uiAccessibilityTarget: copy the
    // @accessibility label and description onto it (the heading, when there is one, takes precedence).
    afterRenderEffect(() => {
      const a11y = this.props()['@accessibility']?.value() as { label?: unknown; description?: unknown } | undefined;
      const dialog = this.element.querySelector('dialog');
      for (const [name, value] of [
        ['aria-label', a11y?.label],
        ['aria-description', a11y?.description]
      ] as const) {
        if (typeof value === 'string' && value) {
          dialog?.setAttribute(name, value);
        } else {
          dialog?.removeAttribute(name);
        }
      }
    });
  }

  /**
   * Keyboard activation for a non-interactive trigger (the wrapper is the button); interactive triggers activate
   * natively via click. TextField inputs and the Slider handle do not, so Enter opens the modal from them while Space and
   * the other keys keep editing the value (a multi-line TextField keeps Enter for new lines).
   */
  openFromKeyboard(event: Event, modal: { open(): unknown }): void {
    const target = event.target;
    const enterInInput =
      (event as KeyboardEvent).key === 'Enter' &&
      target instanceof HTMLElement &&
      (target instanceof HTMLInputElement || target.getAttribute('role') === 'slider') &&
      ENTER_OPENS_TRIGGERS.includes(this.triggerType() ?? '');
    if (target === event.currentTarget || enterInInput) {
      event.preventDefault();
      modal.open();
    }
  }

  readonly title = computed(() => {
    const value = this.props()['title']?.value();
    return typeof value === 'string' ? value : '';
  });

  readonly modalType = computed<DfModalType>(() => {
    const value = this.props()['modalType']?.value();
    return MODAL_TYPES.includes(value as DfModalType) ? (value as DfModalType) : 'default';
  });

  readonly width = computed<DfModalWidth>(() => {
    const value = this.props()['width']?.value();
    return MODAL_WIDTHS.includes(value as DfModalWidth) ? (value as DfModalWidth) : 'md';
  });
}
