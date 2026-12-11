import { createRef } from 'react';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DfAlert, DfAlertConfigProvider } from './index';
import {
  createTransition,
  installTransitionMocks,
  restoreTransitionMocks,
  setTransitions
} from '../utils/transitions.test-utils';

afterEach(() => {
  cleanup();
  restoreTransitionMocks();
});

describe('DfAlert', () => {
  beforeEach(installTransitionMocks);

  it('forwards native attributes, merges className, and forwards its ref', () => {
    const ref = createRef<HTMLDivElement>();
    const { getByRole } = render(
      <DfAlert ref={ref} title="Custom" className="custom-alert" id="alert-id" data-testid="alert" />
    );
    const alert = getByRole('alert');

    expect(ref.current).toBe(alert);
    expect(alert).toHaveClass('df-alert', 'custom-alert');
    expect(alert).toHaveAttribute('id', 'alert-id');
    expect(alert).toHaveAttribute('data-testid', 'alert');
  });

  it('expands uncontrolled details and reports state changes', () => {
    const onExpandedChange = vi.fn();
    const { getByRole } = render(
      <DfAlert title="Notice" expandable defaultExpanded={false} animated={false} onExpandedChange={onExpandedChange}>
        Additional details
      </DfAlert>
    );
    const button = getByRole('button', { name: 'See more' });

    fireEvent.click(button);
    expect(getByRole('button', { name: 'See less' })).toBeTruthy();
    fireEvent.click(getByRole('button', { name: 'See less' }));
    expect(getByRole('button', { name: 'See more' })).toBeTruthy();
    expect(onExpandedChange).toHaveBeenCalledWith(true);
    expect(onExpandedChange).toHaveBeenCalledWith(false);
  });

  it('keeps controlled expansion in sync with the prop', () => {
    const onExpandedChange = vi.fn();
    const props = { title: 'Notice', expandable: true, expanded: false, onExpandedChange };
    const { getByRole, rerender } = render(<DfAlert {...props}>Additional details</DfAlert>);
    const button = getByRole('button', { name: 'See more' });

    fireEvent.click(button);
    expect(onExpandedChange).toHaveBeenCalledWith(true);
    expect(getByRole('button', { name: 'See more' })).toBeTruthy();

    rerender(
      <DfAlert {...props} expanded>
        Additional details
      </DfAlert>
    );
    expect(getByRole('button', { name: 'See less' })).toBeTruthy();
  });

  it('removes a non-animated alert and calls onClosed once', async () => {
    const onClosed = vi.fn();
    const ref = createRef<HTMLDivElement>();
    const { getByRole } = render(<DfAlert ref={ref} title="Notice" dismissible animated={false} onClosed={onClosed} />);
    fireEvent.click(getByRole('button', { name: 'Close' }));

    await waitFor(() => expect(onClosed).toHaveBeenCalledTimes(1));
    expect(ref.current).toBeNull();
  });

  it('calls onClosed after the fade transition finishes', async () => {
    const onClosed = vi.fn();
    const fadeTransition = createTransition('opacity');
    setTransitions([fadeTransition.transition]);
    const { getByRole } = render(<DfAlert title="Notice" dismissible onClosed={onClosed} />);
    const alert = getByRole('alert');
    fireEvent.click(getByRole('button', { name: 'Close' }));

    expect(alert.isConnected).toBe(true);
    expect(onClosed).not.toHaveBeenCalled();

    fadeTransition.finish();
    await waitFor(() => {
      expect(alert.isConnected).toBe(false);
      expect(onClosed).toHaveBeenCalledTimes(1);
    });
  });

  it('does not call onClosed when unmounted during the fade', async () => {
    const onUnmountedClosed = vi.fn();
    const unmountedTransition = createTransition('opacity');
    setTransitions([unmountedTransition.transition]);
    const view = render(<DfAlert title="Notice" dismissible onClosed={onUnmountedClosed} />);
    fireEvent.click(view.getByRole('button', { name: 'Close' }));
    view.unmount();
    unmountedTransition.finish();
    await Promise.resolve();
    await Promise.resolve();
    expect(onUnmountedClosed).not.toHaveBeenCalled();
  });

  it('merges provider values and lets nested providers and alert props override them', async () => {
    const onClosed = vi.fn();
    const { getByRole, getByText } = render(
      <DfAlertConfigProvider
        config={{ animated: true, ariaCloseButtonLabel: 'Dismiss', expandLabel: 'Open', collapseLabel: 'Hide' }}
      >
        <DfAlert title="Outer" expandable defaultExpanded dismissible onClosed={onClosed}>
          Outer details
        </DfAlert>
        <DfAlertConfigProvider config={{ expandLabel: 'Nested' }}>
          <DfAlert
            title="Nested"
            expandable
            dismissible
            animated={false}
            expandLabel="Override"
            ariaCloseButtonLabel="Close now"
            onClosed={onClosed}
          >
            Nested details
          </DfAlert>
        </DfAlertConfigProvider>
      </DfAlertConfigProvider>
    );

    expect(getByRole('button', { name: 'Hide' })).toBeTruthy();
    expect(getByRole('button', { name: 'Dismiss' })).toBeTruthy();
    expect(getByRole('button', { name: 'Override' })).toBeTruthy();
    fireEvent.click(getByRole('button', { name: 'Close now' }));
    expect(getByText('Outer details')).toBeTruthy();
    await waitFor(() => expect(onClosed).toHaveBeenCalledTimes(1));
    expect(onClosed).toHaveBeenCalledTimes(1);
  });
});
