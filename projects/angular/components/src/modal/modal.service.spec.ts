import {
  ApplicationRef,
  Component,
  computed,
  type DebugElement,
  DestroyRef,
  getDebugNode,
  inject,
  InjectionToken,
  Injector,
  input,
  inputBinding,
  output,
  outputBinding,
  signal,
  TemplateRef,
  viewChild
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  DfModal,
  type DfModalDisableUserDismissal,
  type DfModalDismissReason,
  DfModalHeader,
  injectDfModalApi,
  type DfModalRef,
  type DfModalType,
  type DfModalWidth
} from './modal';
import { DfModalClose, DfModalDismiss } from './modal-action';
import { DfModalService, injectDfModalRef } from './modal.service';

interface ModalResult {
  saved: boolean;
}

const MODAL_COMPONENT_VALUE = new InjectionToken<string>('ModalComponentValue');

@Component({ selector: 'df-modal-template-context-probe', template: '' })
class ModalTemplateContextProbe {
  readonly modal = input.required<DfModalRef<ModalResult>>();
  readonly close = input.required<(result: ModalResult) => void>();
  readonly dismiss = input.required<(reason?: DfModalDismissReason) => void>();
}

@Component({
  selector: 'df-modal-component-content-probe',
  imports: [DfModalDismiss],
  template: `<button dfModalDismiss>Cancel</button>`
})
class ModalComponentContentProbe {
  readonly api = injectDfModalApi();
  readonly modal = injectDfModalRef<ModalResult>();
  readonly injectedValue = inject(MODAL_COMPONENT_VALUE, { optional: true });
  readonly label = input('');
  readonly saved = output<string>();
}

const modalContentDestroyed = vi.fn();

@Component({ template: '' })
class ModalLifecycleContentProbe {
  constructor() {
    inject(DestroyRef).onDestroy(modalContentDestroyed);
  }
}

@Component({
  template: `
    <ng-template #content let-modal let-close="close" let-dismiss="dismiss">
      <df-modal-header>{{ heading() }}</df-modal-header>
      <df-modal-template-context-probe [modal]="modal" [close]="close" [dismiss]="dismiss" />
      <button id="template-close" [dfModalClose]="result">Save template</button>
    </ng-template>
  `,
  imports: [DfModalClose, DfModalHeader, ModalTemplateContextProbe]
})
class ModalTemplateHost {
  readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly heading = signal('Template modal');
  readonly result = { saved: true };
}

@Component({
  template: `
    <df-modal #modal [animated]="false" disableUserDismissal>
      <ng-template />
    </df-modal>
  `,
  imports: [DfModal]
})
class DeclarativeModalHost {
  readonly modal = viewChild.required(DfModal);
}

const getServiceModalHost = (): HTMLElement | null => document.body.querySelector('body > df-modal');

const getTemplateContextProbe = (): ModalTemplateContextProbe => {
  const element = getServiceModalHost()?.querySelector('df-modal-template-context-probe');
  return (getDebugNode(element!) as DebugElement).componentInstance as ModalTemplateContextProbe;
};

const getComponentContentProbe = (): ModalComponentContentProbe => {
  const element = getServiceModalHost()?.querySelector('df-modal-component-content-probe');
  return (getDebugNode(element!) as DebugElement).componentInstance as ModalComponentContentProbe;
};

afterEach(() => {
  document.querySelectorAll('body > df-modal').forEach((element) => element.remove());
});

test('should identify injectDfModalRef when called outside an injection context', () => {
  expect(() => injectDfModalRef()).toThrow(/NG0203: injectDfModalRef\(\) can only be used within an injection context/);
});

describe('DfModalService with template content', () => {
  test('should render the template with its declaration context and modal reference', async () => {
    const fixture = TestBed.createComponent(ModalTemplateHost);
    await fixture.whenStable();

    const service = TestBed.inject(DfModalService);
    const result = { saved: true };
    const ref = service.open<ModalResult>(fixture.componentInstance.content(), { animated: false });
    await expect(ref.shown).resolves.toBe(true);
    await fixture.whenStable();

    expect(getServiceModalHost()?.textContent).toContain('Template modal');
    const context = getTemplateContextProbe();
    expect(context.modal()).toBe(ref);

    fixture.componentInstance.heading.set('Updated template modal');
    await fixture.whenStable();
    expect(getServiceModalHost()?.textContent).toContain('Updated template modal');

    context.close()(result);

    await expect(ref.outcome).resolves.toEqual({ status: 'closed', result });
    await ref.hidden;
    expect(getServiceModalHost()).toBeNull();
  });

  test('should expose the named dismiss handler', async () => {
    const fixture = TestBed.createComponent(ModalTemplateHost);
    await fixture.whenStable();

    const disableUserDismissal = vi.fn(
      (reason: 'backdrop' | 'escape' | 'close-button' | 'cancel') => reason === 'backdrop'
    );
    const ref = TestBed.inject(DfModalService).open<ModalResult>(fixture.componentInstance.content(), {
      animated: false,
      disableUserDismissal
    });
    await fixture.whenStable();

    getTemplateContextProbe().dismiss()('cancel');

    await expect(ref.outcome).resolves.toEqual({ status: 'dismissed', reason: 'cancel' });
    expect(disableUserDismissal).toHaveBeenCalledWith('cancel');
  });

  test('should close template content with the action directive', async () => {
    const fixture = TestBed.createComponent(ModalTemplateHost);
    await fixture.whenStable();

    const ref = TestBed.inject(DfModalService).open<ModalResult>(fixture.componentInstance.content(), {
      animated: false
    });
    await fixture.whenStable();

    (getServiceModalHost()?.querySelector('#template-close') as HTMLButtonElement).click();

    await expect(ref.outcome).resolves.toEqual({ status: 'closed', result: fixture.componentInstance.result });
  });

  test('should bind modal options reactively', async () => {
    const fixture = TestBed.createComponent(ModalTemplateHost);
    await fixture.whenStable();

    const disableCancel = vi.fn((reason: 'backdrop' | 'escape' | 'close-button' | 'cancel') => reason === 'cancel');
    const animated = signal(false);
    const centered = signal(true);
    const disableUserDismissal = signal<DfModalDisableUserDismissal>(disableCancel);
    const hideCloseButton = signal(true);
    const role = signal<'dialog' | 'alertdialog'>('alertdialog');
    const type = signal<DfModalType>('error');
    const width = signal<DfModalWidth>('xl');
    const ref = TestBed.inject(DfModalService).open<ModalResult>(fixture.componentInstance.content(), {
      animated,
      centered,
      disableUserDismissal,
      hideCloseButton,
      role,
      type,
      width
    });
    await fixture.whenStable();

    const modalHost = getServiceModalHost();
    expect(modalHost).not.toBeNull();
    const modal = (getDebugNode(modalHost!) as DebugElement).componentInstance as DfModal;

    expect(modal.animated()).toBe(false);
    expect(modal.centered()).toBe(true);
    expect(modal.disableUserDismissal()).toBe(disableCancel);
    expect(modal.hideCloseButton()).toBe(true);
    expect(modal.role()).toBe('alertdialog');
    expect(modal.type()).toBe('error');
    expect(modal.width()).toBe('xl');

    animated.set(true);
    centered.set(false);
    disableUserDismissal.set(false);
    hideCloseButton.set(false);
    role.set('dialog');
    type.set('info');
    width.set('sm');
    await fixture.whenStable();

    expect(modal.animated()).toBe(true);
    expect(modal.centered()).toBe(false);
    expect(modal.disableUserDismissal()).toBe(false);
    expect(modal.hideCloseButton()).toBe(false);
    expect(modal.role()).toBe('dialog');
    expect(modal.type()).toBe('info');
    expect(modal.width()).toBe('sm');

    modal.close({ saved: false });
    await ref.outcome;
  });
});

describe('DfModalService with component content', () => {
  test('should provide the modal reference and parent injector', async () => {
    const service = TestBed.inject(DfModalService);
    const applicationRef = TestBed.inject(ApplicationRef);
    const injectedValue = 'injected value';
    const injector = Injector.create({ providers: [{ provide: MODAL_COMPONENT_VALUE, useValue: injectedValue }] });
    const ref = service.open<ModalResult>(ModalComponentContentProbe, {
      animated: false,
      injector
    });
    await applicationRef.whenStable();

    const content = getComponentContentProbe();
    expect(content.api.isOpen()).toBe(true);
    expect(content.modal).toBe(ref);
    expect(content.injectedValue).toBe(injectedValue);

    const result = { saved: true };
    content.api.close(result);

    await expect(ref.outcome).resolves.toEqual({ status: 'closed', result });
    expect(content.api.isOpen()).toBe(false);
  });

  test('should apply component bindings', async () => {
    const service = TestBed.inject(DfModalService);
    const applicationRef = TestBed.inject(ApplicationRef);
    const label = signal('Initial label');
    const onSaved = vi.fn();
    const ref = service.open<ModalResult>(ModalComponentContentProbe, {
      animated: false,
      bindings: [inputBinding('label', label), outputBinding<string>('saved', onSaved)]
    });
    await applicationRef.whenStable();

    const content = getComponentContentProbe();
    expect(content.label()).toBe('Initial label');

    label.set('Updated label');
    await applicationRef.whenStable();
    expect(content.label()).toBe('Updated label');

    content.saved.emit('saved');
    expect(onSaved).toHaveBeenCalledWith('saved');

    content.modal.close({ saved: true });
    await ref.outcome;
  });

  test('should dismiss component content with the action directive', async () => {
    const service = TestBed.inject(DfModalService);
    const applicationRef = TestBed.inject(ApplicationRef);
    const ref = service.open<ModalResult>(ModalComponentContentProbe, { animated: false });
    await applicationRef.whenStable();

    (getServiceModalHost()?.querySelector('[dfModalDismiss]') as HTMLButtonElement).click();

    await expect(ref.outcome).resolves.toEqual({ status: 'dismissed', reason: 'cancel' });
  });
});

describe('DfModalService lifecycle', () => {
  test.each(['close', 'dismiss'] as const)(
    'should destroy component content and the host before hidden resolves on %s',
    async (action) => {
      modalContentDestroyed.mockClear();
      const applicationRef = TestBed.inject(ApplicationRef);
      const ref = TestBed.inject(DfModalService).open(ModalLifecycleContentProbe, { animated: false });
      await applicationRef.whenStable();

      expect(getServiceModalHost()).not.toBeNull();

      ref[action](undefined);

      await ref.hidden;
      expect(modalContentDestroyed).toHaveBeenCalledOnce();
      expect(getServiceModalHost()).toBeNull();
      await expect(ref.outcome).resolves.toEqual(
        action === 'close' ? { status: 'closed', result: undefined } : { status: 'dismissed', reason: 'programmatic' }
      );
    }
  );

  test('should report whether a modal is open', async () => {
    const service = TestBed.inject(DfModalService);
    const status = computed(() => (service.hasOpenModals() ? 'open' : 'closed'));
    const fixture = TestBed.createComponent(DeclarativeModalHost);
    await fixture.whenStable();

    expect(status()).toBe('closed');

    const ref = fixture.componentInstance.modal().open<ModalResult>();
    expect(status()).toBe('open');

    ref.close({ saved: true });
    await ref.outcome;
    expect(status()).toBe('closed');
  });

  test('should dismiss all open modals', async () => {
    const service = TestBed.inject(DfModalService);
    const fixture = TestBed.createComponent(DeclarativeModalHost);
    await fixture.whenStable();

    const disableUserDismissal = vi.fn(() => true);
    const firstRef = fixture.componentInstance.modal().open<ModalResult>();
    const secondRef = service.open<ModalResult>(ModalComponentContentProbe, {
      animated: false,
      disableUserDismissal
    });
    disableUserDismissal.mockClear();

    service.dismissAll();

    await expect(Promise.all([firstRef.outcome, secondRef.outcome])).resolves.toEqual([
      { status: 'dismissed', reason: 'programmatic' },
      { status: 'dismissed', reason: 'programmatic' }
    ]);
    expect(disableUserDismissal).not.toHaveBeenCalled();
    expect(service.hasOpenModals()).toBe(false);
  });
});
