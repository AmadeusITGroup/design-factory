import { Component, computed, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfAlert, DfAlertDetails, DfAlertTitle } from './alert';
import type { DfAlertType } from './alert';
import { injectDfAlertConfig, provideDfAlertConfig } from './alert.config';

@Component({
  template: `
    <df-alert
      [animated]="false"
      [expandable]="expandable()"
      [expanded]="expanded()"
      (closed)="onClosed()"
      (expandedChange)="expanded.set($event); onExpandedChange($event)"
    >
      @if (showTitle()) {
        <df-alert-title> Explicit title </df-alert-title>
      } @else {
        Alert title fallback
      }
      @if (showDetails()) {
        <df-alert-details> Alert details </df-alert-details>
      }
    </df-alert>
  `,
  imports: [DfAlert, DfAlertTitle, DfAlertDetails]
})
class AlertTestComponent {
  readonly alert = viewChild.required(DfAlert);
  readonly expandable = signal(false);
  readonly expanded = signal(false);
  readonly showDetails = signal(false);
  readonly showTitle = signal(false);
  onClosed = vi.fn();
  onExpandedChange = vi.fn();
}

@Component({
  template: `<df-alert dismissible>Dismissible alert</df-alert>`,
  imports: [DfAlert]
})
class DismissibleAlertTestComponent {}

describe('DfAlert', () => {
  it('should identify injectDfAlertConfig when called outside an injection context', () => {
    expect(() => injectDfAlertConfig()).toThrow(
      /NG0203: injectDfAlertConfig\(\) can only be used within an injection context/
    );
  });

  it('should identify injectDfAlertConfig when called within a reactive context', () => {
    const config = computed(() => injectDfAlertConfig());

    expect(() => config()).toThrow(/NG0602: injectDfAlertConfig\(\) cannot be called from within a reactive context/);
  });

  describe('configuration', () => {
    it('applies provideDfAlertConfig values to alert state', async () => {
      TestBed.configureTestingModule({
        providers: [
          provideDfAlertConfig({
            animated: false,
            ariaCloseButtonLabel: 'Chiudi avviso',
            expandLabel: 'Mostra di più',
            collapseLabel: 'Comprimi'
          })
        ]
      });

      const fixture = TestBed.createComponent(DfAlert);
      await fixture.whenStable();

      const alertState = (fixture.componentInstance as any).state;
      expect(alertState.animated()).toBe(false);
      expect(alertState.ariaCloseButtonLabel()).toBe('Chiudi avviso');
      expect(alertState.expandLabel()).toBe('Mostra di più');
      expect(alertState.collapseLabel()).toBe('Comprimi');
    });

    it('updates icon classes when alert type changes', async () => {
      const fixture = TestBed.createComponent(DfAlert);
      await fixture.whenStable();

      let icon = fixture.nativeElement.querySelector('.df-alert-icon > svg') as HTMLElement;
      expect(icon.getAttribute('data-icon')).toBe('triangle-exclamation');

      fixture.componentRef.setInput('type', 'danger');
      await fixture.whenStable();

      icon = fixture.nativeElement.querySelector('.df-alert-icon > svg') as HTMLElement;
      expect(icon.getAttribute('data-icon')).toBe('octagon-xmark');
    });

    it('updates the role when alert type changes', async () => {
      const fixture = TestBed.createComponent(DfAlert);
      await fixture.whenStable();

      const alert = fixture.nativeElement.querySelector('.df-alert') as HTMLElement;
      const expectedRoles: Record<DfAlertType, 'alert' | 'status'> = {
        success: 'status',
        info: 'status',
        tip: 'status',
        warning: 'alert',
        danger: 'alert'
      };

      for (const [type, role] of Object.entries(expectedRoles) as [DfAlertType, 'alert' | 'status'][]) {
        fixture.componentRef.setInput('type', type);
        await fixture.whenStable();

        expect(alert.getAttribute('role')).toBe(role);
      }
    });

    it('does not apply size modifier classes by default', async () => {
      const fixture = TestBed.createComponent(DfAlert);
      await fixture.whenStable();

      const alert = fixture.nativeElement.querySelector('.df-alert') as HTMLElement;
      expect(alert.classList.contains('df-alert-sm')).toBe(false);
      expect(alert.classList.contains('df-alert-md')).toBe(false);
      expect(alert.classList.contains('df-alert-lg')).toBe(false);
    });

    it('renders default projected content as the title when no explicit title is provided', async () => {
      const fixture = TestBed.createComponent(AlertTestComponent);
      await fixture.whenStable();

      const title = fixture.nativeElement.querySelector('.df-alert-title') as HTMLElement;
      expect(title.textContent).toContain('Alert title fallback');
      expect(fixture.nativeElement.querySelector('.df-alert-details')).toBeNull();
      expect(fixture.nativeElement.querySelector('.df-alert-actions')).toBeNull();
      expect(fixture.nativeElement.querySelector('.df-alert-close-button')).toBeNull();
      expect(fixture.nativeElement.querySelector('.df-alert-dismissible')).toBeNull();
    });

    it('renders a close button when dismissal is enabled', async () => {
      const fixture = TestBed.createComponent(DismissibleAlertTestComponent);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-alert-close-button')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('.df-alert-dismissible')).toBeTruthy();
    });

    it('renders explicit title and inline details without a collapse button by default', async () => {
      const fixture = TestBed.createComponent(AlertTestComponent);
      fixture.componentInstance.showTitle.set(true);
      fixture.componentInstance.showDetails.set(true);
      await fixture.whenStable();

      const title = fixture.nativeElement.querySelector('.df-alert-title') as HTMLElement;
      const details = fixture.nativeElement.querySelector('.df-alert-details') as HTMLElement;
      expect(title.textContent).toContain('Explicit title');
      expect(details.textContent).toContain('Alert details');
      expect(fixture.nativeElement.querySelector('.df-alert-collapse-button')).toBeNull();
    });

    it('renders a collapse button only when details are present and expandable is enabled', async () => {
      const fixture = TestBed.createComponent(AlertTestComponent);
      fixture.componentInstance.showDetails.set(true);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-alert-collapse-button')).toBeNull();

      fixture.componentInstance.expandable.set(true);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-alert-collapse-button')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('.df-alert-close-button')).toBeNull();
    });
  });

  describe('close', () => {
    let fixture: ComponentFixture<AlertTestComponent>;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AlertTestComponent);
      fixture.componentInstance.showDetails.set(true);
      fixture.componentInstance.expandable.set(true);
      await fixture.whenStable();
    });

    it('emits closed output on close()', async () => {
      await fixture.componentInstance.alert().close();
      expect(fixture.componentInstance.onClosed).toHaveBeenCalledTimes(1);
    });

    it('close() returns a promise that resolves after the alert is closed', async () => {
      await expect(fixture.componentInstance.alert().close()).resolves.toBeUndefined();
    });

    it('removes alert from DOM after close()', async () => {
      expect(fixture.nativeElement.querySelector('.df-alert')).toBeTruthy();

      await fixture.componentInstance.alert().close();
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-alert')).toBeNull();
    });
  });

  describe('expandedChange', () => {
    let fixture: ComponentFixture<AlertTestComponent>;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AlertTestComponent);
      fixture.componentInstance.showDetails.set(true);
      fixture.componentInstance.expandable.set(true);
      await fixture.whenStable();
    });

    it('propagates true to parent signal when child model expands', async () => {
      fixture.componentInstance.alert().expanded.set(true);
      await fixture.whenStable();

      expect(fixture.componentInstance.expanded()).toBe(true);
      expect(fixture.componentInstance.onExpandedChange).toHaveBeenCalledWith(true);
    });

    it('propagates false to parent signal when child model collapses', async () => {
      fixture.componentInstance.alert().expanded.set(true);
      await fixture.whenStable();
      fixture.componentInstance.onExpandedChange.mockReset();

      fixture.componentInstance.alert().expanded.set(false);
      await fixture.whenStable();

      expect(fixture.componentInstance.expanded()).toBe(false);
      expect(fixture.componentInstance.onExpandedChange).toHaveBeenCalledWith(false);
    });
  });
});
