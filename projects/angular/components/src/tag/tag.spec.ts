import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { DfTag, DfTagButton } from './tag';

@Component({
  imports: [DfTagButton],
  template: `
    <div (click)="onAncestorClick()">
      <df-tag-button [disabled]="disabled()" aria-label="Label" (click)="onHostClick()">
        <span class="projected-label"></span>
      </df-tag-button>
    </div>
  `
})
class TagButtonHostComponent {
  readonly disabled = input(false);
  readonly onHostClick = vi.fn();
  readonly onAncestorClick = vi.fn();
}

describe('DfTag', () => {
  it('exposes the documented input defaults', async () => {
    const fixture = TestBed.createComponent(DfTag);
    fixture.componentRef.setInput('aria-label', 'Label');
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList).toContain('df-tag');
    expect(host.classList).toContain('df-tag-info');
    expect(host.classList).toContain('df-tag-soft');
    expect(host.classList).not.toContain('df-tag-lg');
    expect(fixture.componentInstance.disabled()).toBe(false);
  });

  it('emits closeRequested when its close control is activated', async () => {
    const fixture = TestBed.createComponent(DfTag);
    fixture.componentRef.setInput('aria-label', 'Label');
    await fixture.whenStable();

    const onClose = vi.fn();
    fixture.componentInstance.closeRequested.subscribe(onClose);
    const closeButton = fixture.nativeElement.querySelector('.df-tag-close') as HTMLElement;
    closeButton.click();

    expect(onClose).toHaveBeenCalledOnce();
  });

  it('makes the container the only tab stop and exposes the aria label', async () => {
    const fixture = TestBed.createComponent(DfTag);
    fixture.componentRef.setInput('aria-label', 'Label');
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.getAttribute('tabindex')).toBe('0');
    expect(host.getAttribute('aria-label')).toBe('Label');
    const closeButton = host.querySelector('.df-tag-close') as HTMLElement;
    expect(closeButton.tagName).toBe('SPAN');
    expect(closeButton.hasAttribute('tabindex')).toBe(false);
    expect(closeButton.getAttribute('aria-hidden')).toBe('true');
  });

  it('guards disabled close clicks and focuses before emitting without bubbling', async () => {
    const fixture = TestBed.createComponent(DfTag);
    fixture.componentRef.setInput('aria-label', 'Label');
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const closeIcon = host.querySelector('.df-tag-close-icon') as HTMLElement;
    const onHostClick = vi.fn();
    host.addEventListener('click', onHostClick);
    const onClose = vi.fn(() => expect(document.activeElement).toBe(host));
    fixture.componentInstance.closeRequested.subscribe(onClose);

    closeIcon.click();
    expect(onClose).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(host);

    fixture.componentRef.setInput('disabled', false);
    await fixture.whenStable();
    closeIcon.click();
    expect(onClose).toHaveBeenCalledOnce();
    expect(onHostClick).not.toHaveBeenCalled();
  });

  it('is a passive label when not closable: no close control, tab stop or removal shortcut', async () => {
    const fixture = TestBed.createComponent(DfTag);
    fixture.componentRef.setInput('aria-label', 'Label');
    fixture.componentRef.setInput('closable', false);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const onClose = vi.fn();
    fixture.componentInstance.closeRequested.subscribe(onClose);
    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true }));

    expect(host.querySelector('.df-tag-close')).toBeNull();
    expect(host.hasAttribute('tabindex')).toBe(false);
    expect(host.hasAttribute('aria-keyshortcuts')).toBe(false);
    expect(host.classList).toContain('df-tag-passive');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('focuses the container unless disabled', async () => {
    const fixture = TestBed.createComponent(DfTag);
    fixture.componentRef.setInput('aria-label', 'Label');
    await fixture.whenStable();

    fixture.componentInstance.focus();
    expect(document.activeElement).toBe(fixture.nativeElement);

    const otherButton = document.createElement('button');
    document.body.append(otherButton);
    otherButton.focus();
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    fixture.componentInstance.focus();
    expect(document.activeElement).toBe(otherButton);
    expect((fixture.nativeElement as HTMLElement).hasAttribute('tabindex')).toBe(false);
  });

  it.each(['Delete', 'Backspace'])('emits closeRequested on %s but ignores Enter and Space', async (key) => {
    const fixture = TestBed.createComponent(DfTag);
    fixture.componentRef.setInput('aria-label', 'Label');
    await fixture.whenStable();
    const onClose = vi.fn();
    fixture.componentInstance.closeRequested.subscribe(onClose);
    const host = fixture.nativeElement as HTMLElement;

    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    host.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    expect(onClose).not.toHaveBeenCalled();

    host.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    expect(onClose).toHaveBeenCalledOnce();

    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    host.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe('DfTagButton', () => {
  describe('host click handling', () => {
    it.each(['.df-tag-action', '.projected-label'])('forwards enabled clicks from %s', async (selector) => {
      const fixture = TestBed.createComponent(TagButtonHostComponent);
      await fixture.whenStable();

      const host = fixture.nativeElement.querySelector('df-tag-button') as HTMLElement;
      fixture.componentInstance.onHostClick.mockImplementation(() => expect(document.activeElement).toBe(host));
      const target = fixture.nativeElement.querySelector(selector) as HTMLElement;
      target.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(fixture.componentInstance.onHostClick).toHaveBeenCalledOnce();
      expect(fixture.componentInstance.onAncestorClick).toHaveBeenCalledOnce();
    });

    it('blocks enabled host padding clicks', async () => {
      const fixture = TestBed.createComponent(TagButtonHostComponent);
      await fixture.whenStable();

      const host = fixture.nativeElement.querySelector('df-tag-button') as HTMLElement;
      const onHostCapture = vi.fn();
      host.addEventListener('click', onHostCapture, { capture: true });
      host.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(onHostCapture).not.toHaveBeenCalled();
      expect(fixture.componentInstance.onHostClick).not.toHaveBeenCalled();
      expect(fixture.componentInstance.onAncestorClick).not.toHaveBeenCalled();
    });

    it.each(['df-tag-button', '.df-tag-action', '.projected-label'])(
      'blocks disabled clicks from %s',
      async (selector) => {
        const fixture = TestBed.createComponent(TagButtonHostComponent);
        fixture.componentRef.setInput('disabled', true);
        await fixture.whenStable();

        const target = fixture.nativeElement.querySelector(selector) as HTMLElement;
        target.dispatchEvent(new MouseEvent('click', { bubbles: true }));

        expect(fixture.componentInstance.onHostClick).not.toHaveBeenCalled();
        expect(fixture.componentInstance.onAncestorClick).not.toHaveBeenCalled();
      }
    );

    it('resumes primary clicks after re-enabling', async () => {
      const fixture = TestBed.createComponent(TagButtonHostComponent);
      fixture.componentRef.setInput('disabled', true);
      await fixture.whenStable();

      const actionButton = fixture.nativeElement.querySelector('.df-tag-action') as HTMLElement;
      fixture.componentRef.setInput('disabled', false);
      await fixture.whenStable();

      actionButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(fixture.componentInstance.onHostClick).toHaveBeenCalledOnce();
      expect(fixture.componentInstance.onAncestorClick).toHaveBeenCalledOnce();
    });
  });

  it('exposes the documented input defaults', async () => {
    const fixture = TestBed.createComponent(DfTagButton);
    fixture.componentRef.setInput('aria-label', 'Label');
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList).toContain('df-tag-button');
    expect(host.classList).toContain('df-tag-info');
    expect(host.classList).toContain('df-tag-soft');
    expect(host.classList).not.toContain('df-tag-lg');
    expect(fixture.componentInstance.disabled()).toBe(false);
  });

  it('is never closable', async () => {
    const fixture = TestBed.createComponent(DfTagButton);
    fixture.componentRef.setInput('aria-label', 'Label');
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.df-tag-close')).toBeNull();
    expect(host.hasAttribute('aria-keyshortcuts')).toBe(false);
  });

  it('focuses the container unless disabled', async () => {
    const fixture = TestBed.createComponent(DfTagButton);
    fixture.componentRef.setInput('aria-label', 'Label');
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.getAttribute('tabindex')).toBe('0');
    const actionElement = host.querySelector('.df-tag-action') as HTMLElement;
    expect(actionElement.tagName).toBe('SPAN');
    expect(actionElement.hasAttribute('tabindex')).toBe(false);
    expect(actionElement.getAttribute('aria-hidden')).toBe('true');
    fixture.componentInstance.focus();
    expect(document.activeElement).toBe(host);

    const otherButton = document.createElement('button');
    document.body.append(otherButton);
    otherButton.focus();
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    fixture.componentInstance.focus();
    expect(document.activeElement).toBe(otherButton);
  });

  it.each(['Enter', ' '])('triggers the main action with key "%s"', async (key) => {
    const fixture = TestBed.createComponent(TagButtonHostComponent);
    await fixture.whenStable();

    const host = fixture.nativeElement.querySelector('df-tag-button') as HTMLElement;
    host.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

    expect(fixture.componentInstance.onHostClick).toHaveBeenCalledOnce();
    expect(fixture.componentInstance.onAncestorClick).toHaveBeenCalledOnce();

    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    host.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    expect(fixture.componentInstance.onHostClick).toHaveBeenCalledOnce();
    expect(fixture.componentInstance.onAncestorClick).toHaveBeenCalledOnce();
  });

  it.each(['Delete', 'Backspace'])('ignores %s', async (key) => {
    const fixture = TestBed.createComponent(TagButtonHostComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement.querySelector('df-tag-button') as HTMLElement;

    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    host.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
    expect(fixture.componentInstance.onHostClick).not.toHaveBeenCalled();
  });
});
