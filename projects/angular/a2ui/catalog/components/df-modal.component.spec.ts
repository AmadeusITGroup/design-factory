import { beforeAll, describe, expect, it } from 'vitest';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { A2UI_RENDERER_CONFIG, A2uiRendererService, type BoundProperty } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';
import { DfModalComponent } from './df-modal.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

async function renderModal(props: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfModalComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', 'modal1');
  fixture.componentRef.setInput('props', props);
  await fixture.whenStable();
  return fixture;
}

// Renders a modal whose trigger is a component of a real 'modals' surface (optionally pre-populated).
async function renderOnSurface(trigger: unknown, components: Record<string, unknown>[] = []) {
  TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
  const service = TestBed.inject(A2uiRendererService);
  service.processMessages([
    { version: '1.0', createSurface: { surfaceId: 'modals', catalogId: CATALOG_ID } },
    ...(components.length ? [{ version: '1.0', updateComponents: { surfaceId: 'modals', components } }] : [])
  ] as never);
  const fixture = TestBed.createComponent(DfModalComponent);
  fixture.componentRef.setInput('surfaceId', 'modals');
  fixture.componentRef.setInput('componentId', 'modal');
  fixture.componentRef.setInput('props', { trigger: boundProperty(trigger) });
  await fixture.whenStable();
  return { service, fixture };
}

describe('DfModalComponent', () => {
  it('renders a df-modal with the trigger component host', async () => {
    const fixture = await renderModal({ trigger: boundProperty('trigger-component-key') });

    // Delegates to the real DF modal element.
    expect(fixture.debugElement.query(By.css('df-modal'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('.df-a2ui-modal-trigger a2ui-v09-component-host'))).toBeTruthy();
    expect(fixture.componentInstance.trigger()).toBe('trigger-component-key');
  });

  it('opens the DF modal from the trigger and renders the content host in df-modal-body', async () => {
    const fixture = await renderModal({
      trigger: boundProperty('trigger-component-key'),
      content: boundProperty('content-component-key')
    });

    const triggerEl = fixture.debugElement.query(By.css('.df-a2ui-modal-trigger')).nativeElement as HTMLElement;
    triggerEl.click();
    await fixture.whenStable();

    // The DF modal owns the native dialog; its df-modal-body holds the projected content host.
    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    expect(dialog).toBeTruthy();
    const body = dialog.querySelector('.df-modal-body');
    expect(body).toBeTruthy();
    expect(body!.querySelector('a2ui-v09-component-host')).toBeTruthy();
    // Not vertically centered by default (Modal guidelines).
    expect(fixture.nativeElement.querySelector('.df-modal-centered')).toBeNull();
    expect(fixture.componentInstance.content()).toBe('content-component-key');
  });

  it('maps the DF-extended title prop into a df-modal-header', async () => {
    const fixture = await renderModal({
      trigger: boundProperty('trigger-component-key'),
      content: boundProperty('content-component-key'),
      title: boundProperty('Booking summary')
    });

    (fixture.debugElement.query(By.css('.df-a2ui-modal-trigger')).nativeElement as HTMLElement).click();
    await fixture.whenStable();

    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    const header = dialog.querySelector('.df-modal-header');
    expect(header).toBeTruthy();
    expect(header!.textContent).toContain('Booking summary');
    expect(fixture.componentInstance.title()).toBe('Booking summary');
  });

  it('clamps modalType and width to the valid DF set with safe fallbacks', async () => {
    const fixture = await renderModal({
      trigger: boundProperty('trigger-component-key'),
      modalType: boundProperty('warning'),
      width: boundProperty('nonsense')
    });

    expect(fixture.componentInstance.modalType()).toBe('warning');
    // An unknown width falls back to the DF default rather than forwarding garbage.
    expect(fixture.componentInstance.width()).toBe('md');
  });

  it('falls back to default modalType when omitted', async () => {
    const fixture = await renderModal({ trigger: boundProperty('trigger-component-key') });

    expect(fixture.componentInstance.modalType()).toBe('default');
    expect(fixture.componentInstance.width()).toBe('md');
    expect(fixture.componentInstance.title()).toBe('');
  });

  it('makes a non-interactive trigger keyboard-operable and names the dialog from its title', async () => {
    const fixture = await renderModal({
      trigger: boundProperty('trigger-component-key'),
      title: boundProperty('Trip details')
    });

    const trigger = fixture.debugElement.query(By.css('.df-a2ui-modal-trigger')).nativeElement as HTMLElement;
    expect(trigger.getAttribute('role')).toBe('button');
    expect(trigger.getAttribute('tabindex')).toBe('0');

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();

    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    expect(dialog.querySelector('.df-modal-header')!.textContent).toContain('Trip details');
  });

  it('renders the actions child in the DF modal footer, after the body', async () => {
    const fixture = await renderModal({
      trigger: boundProperty('trigger-component-key'),
      content: boundProperty('content-component-key'),
      title: boundProperty('Booking summary'),
      actions: boundProperty('actions-component-key')
    });

    (fixture.debugElement.query(By.css('.df-a2ui-modal-trigger')).nativeElement as HTMLElement).click();
    await fixture.whenStable();

    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    const actions = dialog.querySelector('df-modal-actions');
    expect(actions!.querySelector('a2ui-v09-component-host')).toBeTruthy();
    expect(dialog.querySelector('.df-modal-body')!.nextElementSibling).toBe(actions);
  });

  it('renders no footer without actions, and the DF header close button dismisses the modal', async () => {
    TestBed.resetTestingModule();
    const fixture = await renderModal({
      trigger: boundProperty('trigger-component-key'),
      title: boundProperty('Booking summary')
    });

    (fixture.debugElement.query(By.css('.df-a2ui-modal-trigger')).nativeElement as HTMLElement).click();
    await fixture.whenStable();

    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    expect(dialog.querySelector('df-modal-actions')).toBeNull();
    const close = dialog.querySelector('.df-modal-header button') as HTMLButtonElement;
    expect(close.getAttribute('aria-label')).toBe('Close');
    close.click();
    await fixture.whenStable();
    expect(dialog.open).toBe(false);
  });

  it('follows the trigger model as it is created and replaced by streamed updates', async () => {
    const { service, fixture } = await renderOnSurface({ id: 'open', basePath: '/' });
    const update = (components: Record<string, unknown>[]) =>
      service.processMessages([{ version: '1.0', updateComponents: { surfaceId: 'modals', components } }] as never);
    const wrapper = () => fixture.debugElement.query(By.css('.df-a2ui-modal-trigger')).nativeElement as HTMLElement;

    // The trigger arrives after the modal: a Button is operable itself, no wrapper role.
    update([
      { component: 'Text', id: 'label', text: 'Open' },
      { component: 'Button', id: 'open', child: 'label', action: { event: { name: 'open' } } }
    ]);
    await fixture.whenStable();
    expect(wrapper().getAttribute('role')).toBeNull();

    // Replaced by a Text: the wrapper becomes the keyboard button.
    service.surfaceGroup.getSurface('modals')!.componentsModel.removeComponent('open');
    update([{ component: 'Text', id: 'open', text: 'Open' }]);
    await fixture.whenStable();
    expect(wrapper().getAttribute('role')).toBe('button');
    expect(wrapper().getAttribute('tabindex')).toBe('0');
  });

  it('keeps the df-modal host out of the layout', async () => {
    const fixture = await renderModal({ trigger: boundProperty('trigger-component-key') });

    const host = fixture.debugElement.query(By.css('df-modal')).nativeElement as HTMLElement;
    expect(getComputedStyle(host).display).toBe('contents');
  });

  it.each([
    ['TextField', 'input'],
    ['Slider', 'div']
  ])('opens the modal with Enter from a %s trigger, and keeps Space for editing', async (type, tag) => {
    const { fixture } = await renderOnSurface({ id: 'field', basePath: '/' }, [
      type === 'TextField'
        ? { component: 'TextField', id: 'field', label: 'Name', value: '' }
        : { component: 'Slider', id: 'field', value: 1, max: 5 }
    ]);

    // Stand-in for the focusable element inside the trigger: a text input, or the role=slider handle of the DF slider.
    const wrapper = fixture.debugElement.query(By.css('.df-a2ui-modal-trigger')).nativeElement as HTMLElement;
    const control = document.createElement(tag);
    if (tag === 'div') {
      control.setAttribute('role', 'slider');
    }
    wrapper.appendChild(control);
    const press = (key: string) => {
      const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      control.dispatchEvent(event);
      return event;
    };
    const dialog = () => fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;

    const space = press(' ');
    await fixture.whenStable();
    expect(space.defaultPrevented).toBe(false);
    expect(dialog().querySelector('.df-modal-body')).toBeNull();

    press('Enter');
    await fixture.whenStable();
    // The dialog content is only rendered once the modal opens.
    expect(dialog().querySelector('.df-modal-body')).toBeTruthy();
  });
});
