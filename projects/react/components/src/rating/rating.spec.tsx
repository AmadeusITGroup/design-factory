import { createRef, StrictMode, useState } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfError, DfFormField, DfHint, DfLabel } from '../form-field';
import { DfRating, DfRatingConfigProvider, type DfRatingConfig } from './index';
import { useDfRatingConfig } from './rating.config';

afterEach(cleanup);

function select(container: HTMLElement, value: number) {
  fireEvent.click(container.querySelectorAll('.df-rating-star')[value - 1]);
}

describe('DfRating', () => {
  it('initializes an uncontrolled value once and reports selections and clearing', () => {
    const change = vi.fn();
    const { container, getByTestId, rerender } = render(
      <DfRating data-testid="rating" defaultValue={2} showValue resettable onValueChange={change} />
    );
    expect(getByTestId('rating')).toHaveTextContent('2');
    expect(change).not.toHaveBeenCalled();
    select(container, 4);
    expect(getByTestId('rating')).toHaveTextContent('4');
    expect(change.mock.calls).toEqual([[4]]);
    rerender(<DfRating data-testid="rating" defaultValue={1} showValue resettable onValueChange={change} />);
    expect(getByTestId('rating')).toHaveTextContent('4');
    select(container, 4);
    expect(getByTestId('rating')).toHaveTextContent('0');
    expect(change.mock.calls).toEqual([[4], [null]]);
  });

  it.each([undefined, null, 0])('renders an empty value %s without reporting a change', (value) => {
    const change = vi.fn();
    const { getByTestId } = render(<DfRating data-testid="rating" value={value} showValue onValueChange={change} />);
    expect(getByTestId('rating')).toHaveTextContent('0');
    expect(change).not.toHaveBeenCalled();
  });

  it('keeps the controlled value when the parent does not accept a selection', () => {
    const change = vi.fn();
    const { container, getByTestId, rerender } = render(
      <DfRating data-testid="rating" value={2} showValue onValueChange={change} />
    );
    select(container, 4);
    expect(change).toHaveBeenCalledExactlyOnceWith(4);
    expect(getByTestId('rating')).toHaveTextContent('2');
    rerender(<DfRating data-testid="rating" value={3} showValue onValueChange={change} />);
    expect(getByTestId('rating')).toHaveTextContent('3');
    expect(change).toHaveBeenCalledTimes(1);
  });

  it('supports controlled parent updates and uses the latest callback', () => {
    const first = vi.fn();
    const latest = vi.fn();
    function Host({ onChange }: { onChange: (value: number | null) => void }) {
      const [value, setValue] = useState<number | null>(null);
      return (
        <DfRating
          data-testid="rating"
          value={value}
          showValue
          resettable
          onValueChange={(next) => {
            onChange(next);
            setValue(next);
          }}
        />
      );
    }
    const { container, getByTestId, rerender } = render(<Host onChange={first} />);
    select(container, 3);
    expect(getByTestId('rating')).toHaveTextContent('3');
    expect(first).toHaveBeenCalledExactlyOnceWith(3);
    rerender(<Host onChange={latest} />);
    select(container, 3);
    expect(getByTestId('rating')).toHaveTextContent('0');
    expect(latest).toHaveBeenCalledExactlyOnceWith(null);
    expect(first).toHaveBeenCalledTimes(1);
  });

  it('forwards hover and leave callbacks without committing a value', () => {
    const hover = vi.fn();
    const leave = vi.fn();
    const change = vi.fn();
    const { container, getByTestId } = render(
      <DfRating
        data-testid="rating"
        defaultValue={2}
        showValue
        onHover={hover}
        onLeave={leave}
        onValueChange={change}
      />
    );
    fireEvent.mouseEnter(container.querySelectorAll('.df-rating-star')[3]);
    expect(hover).toHaveBeenCalledExactlyOnceWith(4);
    expect(getByTestId('rating')).toHaveTextContent('2');
    fireEvent.mouseLeave(getByTestId('rating'));
    expect(leave).toHaveBeenCalledExactlyOnceWith(4);
    expect(change).not.toHaveBeenCalled();
  });

  it('forwards native attributes, styles, handlers and an object ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    const blur = vi.fn();
    const click = vi.fn();
    const { getByTestId } = render(
      <DfRating
        ref={ref}
        data-testid="rating"
        id="review"
        title="Review"
        style={{ marginTop: 4 }}
        onBlur={blur}
        onClick={click}
      />
    );
    const root = getByTestId('rating');
    expect(ref.current).toBe(root);
    expect(root).toHaveAttribute('id', 'review');
    expect(root).toHaveAttribute('title', 'Review');
    expect(root).toHaveStyle({ marginTop: '4px' });
    ref.current?.focus();
    expect(root).toHaveFocus();
    fireEvent.blur(root);
    fireEvent.click(root);
    expect(blur).toHaveBeenCalledOnce();
    expect(click).toHaveBeenCalledOnce();
  });

  it('cleans up callback refs and widget listeners on unmount', () => {
    const dispose = vi.fn();
    const ref = vi.fn(() => dispose);
    const change = vi.fn();
    const { container, getByTestId, unmount } = render(
      <StrictMode>
        <DfRating ref={ref} data-testid="rating" onValueChange={change} />
      </StrictMode>
    );
    const selectedStar = container.querySelectorAll('.df-rating-star')[2];
    expect(ref).toHaveBeenCalledWith(getByTestId('rating'));
    select(container, 3);
    expect(change).toHaveBeenCalledExactlyOnceWith(3);
    unmount();
    expect(dispose).toHaveBeenCalled();
    fireEvent.click(selectedStar);
    expect(change).toHaveBeenCalledTimes(1);
  });

  it('uses field label and description ids and preserves explicit associations', () => {
    const { getByTestId, rerender } = render(
      <DfFormField>
        <DfLabel id="rating-label">Rating</DfLabel>
        <DfRating data-testid="rating" id="rating-control" aria-describedby="description" />
        <DfError id="rating-error">Required</DfError>
        <DfHint id="rating-hint">Choose a star</DfHint>
      </DfFormField>
    );
    const root = getByTestId('rating');
    expect(root.id).toBe('rating-control');
    expect(root).toHaveAttribute('aria-labelledby', 'rating-label');
    expect(root).toHaveAttribute('aria-describedby', 'description rating-error rating-hint');
    rerender(
      <DfFormField>
        <DfLabel id="rating-label">Rating</DfLabel>
        <DfRating data-testid="rating" aria-labelledby="custom-label" />
      </DfFormField>
    );
    expect(getByTestId('rating')).toHaveAttribute('aria-labelledby', 'custom-label');
    expect(getByTestId('rating').id).not.toBe('');
  });
});

describe('DfRatingConfigProvider', () => {
  function Config({ overrides = {} }: { overrides?: DfRatingConfig }) {
    const config = useDfRatingConfig(overrides);
    return (
      <output>
        {config.ariaLabel}: {config.ariaValueText(2, 5)}
      </output>
    );
  }

  it('uses defaults without a provider', () => {
    const { getByText } = render(<Config />);
    expect(getByText('Rating: 2 out of 5')).toBeInTheDocument();
  });

  it('passes provider and instance value formatters to the rating widget', () => {
    const configured = vi.fn((value: number, max: number) => `${value} sur ${max}`);
    const override = vi.fn((value: number, max: number) => `${value}/${max}`);
    const { rerender } = render(
      <DfRatingConfigProvider config={{ ariaValueText: configured }}>
        <DfRating value={2} />
      </DfRatingConfigProvider>
    );
    expect(configured).toHaveBeenCalledWith(2, 5);
    configured.mockClear();
    rerender(
      <DfRatingConfigProvider config={{ ariaValueText: configured }}>
        <DfRating value={3} ariaValueText={override} />
      </DfRatingConfigProvider>
    );
    expect(override).toHaveBeenCalledWith(3, 5);
    expect(configured).not.toHaveBeenCalled();
  });

  it('merges nested providers, updates config and gives instance overrides precedence', () => {
    const { getByText, rerender } = render(
      <DfRatingConfigProvider
        config={{ ariaLabel: 'Évaluation', ariaValueText: (value, max) => `${value} sur ${max}` }}
      >
        <DfRatingConfigProvider config={{ ariaLabel: 'Note' }}>
          <Config />
        </DfRatingConfigProvider>
      </DfRatingConfigProvider>
    );
    expect(getByText('Note: 2 sur 5')).toBeInTheDocument();
    rerender(
      <DfRatingConfigProvider config={{ ariaLabel: 'Bewertung', ariaValueText: (value, max) => `${value} von ${max}` }}>
        <Config />
        <Config overrides={{ ariaLabel: 'Score', ariaValueText: (value, max) => `${value}/${max}` }} />
      </DfRatingConfigProvider>
    );
    expect(getByText('Bewertung: 2 von 5')).toBeInTheDocument();
    expect(getByText('Score: 2/5')).toBeInTheDocument();
  });
});
