import { beforeEach, describe, expect, test } from 'vitest';
import { createOverflowTooltip, type OverflowTooltipWidget } from './tooltip-overflow';

describe('TooltipOverflow', () => {
  let widget: OverflowTooltipWidget;
  let element: HTMLElement;

  beforeEach(() => {
    widget = createOverflowTooltip();
    element = document.body.appendChild(document.createElement('div'));
  });

  test('should have default state', () => {
    const state = widget.state$();
    expect(state.content).toBe('');
    expect(state.size).toBe('md');
    expect(state.animated).toBe(true);
    expect(state.overflowing).toBe(false);
  });

  test('should detect horizontal overflow', async () => {
    element.textContent = 'Very long text that will overflow the container';
    element.style.width = '50px';
    element.style.overflow = 'hidden';
    element.style.whiteSpace = 'nowrap';

    widget.directives.referenceDirective(element);

    // Wait for ResizeObserver to fire
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(widget.state$().overflowing).toBe(true);
  });

  test('should use element textContent as tooltip content by default', async () => {
    element.textContent = 'Default tooltip content';
    widget.directives.referenceDirective(element);

    // Wait for MutationObserver to fire
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(widget.state$().content).toBe('Default tooltip content');
  });

  test('should allow content override', () => {
    element.textContent = 'Element text';
    widget.patch({ content: 'Override content' });
    widget.directives.referenceDirective(element);

    expect(widget.state$().content).toBe('Override content');
  });

  test('should update content when textContent changes', async () => {
    widget.directives.referenceDirective(element);
    element.textContent = 'Initial text';

    // Wait for MutationObserver
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(widget.state$().content).toBe('Initial text');

    element.textContent = 'Updated text';
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(widget.state$().content).toBe('Updated text');
  });

  test('should ignore vertical overflow', async () => {
    element.textContent = 'Text';
    element.style.height = '10px';
    element.style.overflow = 'hidden';
    // Vertical overflow but no horizontal overflow

    widget.directives.referenceDirective(element);

    await new Promise((resolve) => setTimeout(resolve, 100));

    // Should not detect overflow since we're only checking horizontal
    expect(widget.state$().overflowing).toBe(false);
  });
});
