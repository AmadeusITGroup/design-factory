import {
  ApplicationRef,
  assertInInjectionContext,
  type Binding,
  type ComponentRef,
  createComponent,
  DOCUMENT,
  EnvironmentInjector,
  inject,
  InjectionToken,
  Injector,
  inputBinding,
  isSignal,
  Service,
  type Signal,
  TemplateRef,
  type Type
} from '@angular/core';
import { toAngularSignal } from '@design-factory/angular/internals';
import { dismissAllModals, hasOpenModals as hasOpenCoreModals } from '@design-factory/core/components/modal';
import {
  DfModal,
  type DfModalDisableUserDismissal,
  type DfModalRef,
  type DfModalType,
  type DfModalWidth
} from './modal';

const DF_MODAL_REF = new InjectionToken<DfModalRef<unknown>>('DfModalRef');

const bindModalInput = <T>(bindings: Binding[], name: string, value: T | Signal<T> | undefined): void => {
  if (value !== undefined) {
    bindings.push(inputBinding(name, isSignal(value) ? value : () => value));
  }
};

/**
 * Options for a modal created by `DfModalService.open()`.
 *
 * Modal input options accept either direct values or Angular signals. Signal changes continue to update the modal
 * while its opening remains active. `bindings` and `injector` apply only to component content.
 *
 * @since 22.1
 */
export interface DfModalOpenOptions {
  /**
   * Whether opening and closing are animated.
   *
   * @defaultValue Configured value or `true`
   */
  animated?: boolean | Signal<boolean>;

  /** Angular input and output bindings applied when the content is a component. */
  bindings?: Binding[];

  /**
   * Whether the modal is vertically centered.
   *
   * @defaultValue `false`
   */
  centered?: boolean | Signal<boolean>;

  /**
   * Parent injector used when the content is a component. Defaults to the service's environment injector.
   */
  injector?: Injector;

  /**
   * Whether user-initiated dismissal requests are disabled completely or selectively by reason.
   *
   * A predicate returns `true` to block the given reason. Programmatic dismissal always remains available.
   *
   * @defaultValue `false`
   */
  disableUserDismissal?: DfModalDisableUserDismissal | Signal<DfModalDisableUserDismissal>;

  /**
   * Accessible dialog role. When omitted, warning modals use `alertdialog` and all other types use `dialog`.
   *
   * @defaultValue Derived from `type`
   */
  role?: 'dialog' | 'alertdialog' | Signal<'dialog' | 'alertdialog'>;

  /**
   * Whether to hide the standard close button rendered by `<df-modal-header>`.
   *
   * @defaultValue `false`
   */
  hideCloseButton?: boolean | Signal<boolean>;

  /**
   * Visual type of the modal.
   *
   * @defaultValue `'default'`
   */
  type?: DfModalType | Signal<DfModalType>;

  /**
   * Responsive maximum width preset of the modal.
   *
   * @defaultValue `'md'`
   */
  width?: DfModalWidth | Signal<DfModalWidth>;
}

/**
 * Injects the reference for component content created by `DfModalService.open()`.
 *
 * Prefer `injectDfModalApi()` when content only needs to manipulate its containing modal. Inject the reference when it
 * also needs the typed outcome or visual completion for this specific opening.
 *
 * @returns The reference controlling the service-created modal that contains the component.
 * @throws When called outside an Angular injection context or outside component content created by `DfModalService`.
 *
 * @since 22.1
 */
export function injectDfModalRef<TResult = void>(): DfModalRef<TResult> {
  assertInInjectionContext(injectDfModalRef);
  return inject(DF_MODAL_REF) as DfModalRef<TResult>;
}

/**
 * Coordinates active Design Factory modal openings and creates imperative instances backed by the declarative
 * {@link DfModal} component.
 *
 * @since 22.1
 */
@Service()
export class DfModalService {
  private readonly applicationRef = inject(ApplicationRef);
  private readonly document = inject(DOCUMENT);
  private readonly environmentInjector = inject(EnvironmentInjector);

  /**
   * Angular signal indicating whether any Design Factory modal has a logically active opening.
   *
   * A modal finishing its visual exit transition no longer counts as open after its outcome has settled.
   *
   * @returns `true` when at least one opening remains logically active.
   */
  readonly hasOpenModals = toAngularSignal(hasOpenCoreModals);

  /**
   * Requests programmatic dismissal of every logically open Design Factory modal in reverse opening order.
   *
   * Programmatic dismissal bypasses each modal's user-dismissal policy.
   */
  dismissAll(): void {
    dismissAllModals();
  }

  /**
   * Creates, renders and opens a modal containing a template or component.
   *
   * Template content receives the modal reference as its implicit context and named `close` and `dismiss` handlers.
   * Component content can call `injectDfModalApi()` to control the modal or inject the per-opening reference with
   * `injectDfModalRef()`. It also accepts component-only `bindings` and `injector` options.
   *
   * @param content - Template or component rendered inside the modal shell.
   * @param options - Modal inputs and component-content creation options.
   * @returns A typed reference whose outcome resolves when the opening is closed or dismissed.
   */
  open<TResult = void>(
    content: TemplateRef<unknown> | Type<unknown>,
    {
      animated,
      bindings: contentBindings = [],
      centered,
      disableUserDismissal,
      hideCloseButton,
      injector,
      role,
      type,
      width
    }: DfModalOpenOptions = {}
  ): DfModalRef<TResult> {
    const hostElement = this.document.body.appendChild(this.document.createElement('df-modal'));
    const modalBindings: Binding[] = [];
    bindModalInput(modalBindings, 'animated', animated);
    bindModalInput(modalBindings, 'centered', centered);
    bindModalInput(modalBindings, 'disableUserDismissal', disableUserDismissal);
    bindModalInput(modalBindings, 'hideCloseButton', hideCloseButton);
    bindModalInput(modalBindings, 'role', role);
    bindModalInput(modalBindings, 'type', type);
    bindModalInput(modalBindings, 'width', width);

    let componentRef: ComponentRef<DfModal> | undefined;
    const removeModal = () => {
      componentRef?.destroy();
      hostElement.remove();
    };

    try {
      componentRef = createComponent(DfModal, {
        bindings: modalBindings,
        hostElement,
        environmentInjector: this.environmentInjector
      });

      this.applicationRef.attachView(componentRef.hostView);
      componentRef.changeDetectorRef.detectChanges();
      const modal = componentRef.instance;

      modal.hidden.subscribe(removeModal);

      return modal.ɵopen<TResult>((modalRef) => {
        if (content instanceof TemplateRef) {
          modal.ɵsetContent(content, modalRef);
        } else {
          modal.ɵsetComponent(
            content,
            Injector.create({
              providers: [{ provide: DF_MODAL_REF, useValue: modalRef }],
              parent: injector ?? this.environmentInjector
            }),
            this.environmentInjector,
            contentBindings
          );
        }
      });
    } catch (error) {
      removeModal();
      throw error;
    }
  }
}
