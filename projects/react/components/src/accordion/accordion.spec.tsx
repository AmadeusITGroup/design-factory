import { createRef, useState } from 'react';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemInteractive,
  DfAccordionSelectable,
  DfAccordionItemSelectable,
  DfAccordionConfigProvider
} from './index';
import {
  createTransition,
  installTransitionMocks,
  restoreTransitionMocks,
  setTransitions
} from '../utils/transitions.test-utils';

beforeEach(installTransitionMocks);
afterEach(() => {
  cleanup();
  restoreTransitionMocks();
});

describe('DfAccordion', () => {
  it('forwards root and item attributes, refs and content props', () => {
    const root = createRef<HTMLDivElement>();
    const item = createRef<HTMLDivElement>();
    const interactive = createRef<HTMLDivElement>();
    const view = render(
      <DfAccordion ref={root} data-testid="root" itemHeadingLevel={3}>
        <DfAccordionItem ref={item} data-testid="item" id="first" title={<em>Title</em>} defaultExpanded>
          Body
        </DfAccordionItem>
        <DfAccordionItemInteractive
          ref={interactive}
          data-testid="interactive"
          title="Interactive"
          interactiveSection={<a href="#first">Action</a>}
        />
      </DfAccordion>
    );
    expect(root.current).toBe(view.getByTestId('root'));
    expect(item.current).toBe(view.getByTestId('item'));
    expect(interactive.current).toBe(view.getByTestId('interactive'));
    expect(item.current?.id).toBe('first');
    expect(view.getByText('Body')).toBeTruthy();
    expect(view.getByText('Title').tagName).toBe('EM');
    expect(view.getByText('Action')).toBeTruthy();
  });

  it('supports empty roots and empty item bodies', () => {
    const view = render(
      <DfAccordion itemHeadingLevel={3}>
        <DfAccordionItem title="Empty" />
      </DfAccordion>
    );
    fireEvent.click(view.getByRole('button', { name: 'Empty' }));
    view.rerender(<DfAccordion itemHeadingLevel={3} />);
    expect(view.queryByText('Empty')).toBeNull();
  });

  it('updates uncontrolled items and reports expansion and completion once', async () => {
    const change = vi.fn();
    const shown = vi.fn();
    const hidden = vi.fn();
    const groupShown = vi.fn();
    const groupHidden = vi.fn();
    const view = render(
      <DfAccordion itemHeadingLevel={3} animated={false} onItemShown={groupShown} onItemHidden={groupHidden}>
        <DfAccordionItem id="item" title="Title" onExpandedChange={change} onShown={shown} onHidden={hidden}>
          Body
        </DfAccordionItem>
      </DfAccordion>
    );
    expect(shown).not.toHaveBeenCalled();
    expect(hidden).not.toHaveBeenCalled();
    fireEvent.click(view.getByRole('button'));
    await waitFor(() => expect(shown).toHaveBeenCalledTimes(1));
    expect(groupShown).toHaveBeenCalledWith('item');
    expect(change).toHaveBeenLastCalledWith(true);
    expect(view.getByText('Body')).toBeTruthy();
    fireEvent.click(view.getByRole('button'));
    await waitFor(() => expect(hidden).toHaveBeenCalledTimes(1));
    expect(groupHidden).toHaveBeenCalledWith('item');
    expect(change).toHaveBeenLastCalledWith(false);
    expect(view.queryByText('Body')).toBeNull();
  });

  it('does not change a controlled item until its prop changes', () => {
    const change = vi.fn();
    const renderItem = (expanded: boolean) => (
      <DfAccordion itemHeadingLevel={3} animated={false}>
        <DfAccordionItem title="Title" expanded={expanded} onExpandedChange={change}>
          Body
        </DfAccordionItem>
      </DfAccordion>
    );
    const view = render(renderItem(false));
    fireEvent.click(view.getByRole('button'));
    expect(change).toHaveBeenCalledWith(true);
    expect(view.queryByText('Body')).toBeNull();
    view.rerender(renderItem(true));
    expect(view.getByText('Body')).toBeTruthy();
    fireEvent.click(view.getByRole('button'));
    expect(change).toHaveBeenLastCalledWith(false);
    expect(view.getByText('Body')).toBeTruthy();
  });

  it('closes uncontrolled siblings and requests controlled sibling changes', () => {
    const controlled = vi.fn();
    const uncontrolled = vi.fn();
    const view = render(
      <DfAccordion itemHeadingLevel={3} closeOthers animated={false}>
        <DfAccordionItem title="Controlled" expanded onExpandedChange={controlled}>
          Controlled body
        </DfAccordionItem>
        <DfAccordionItem title="First" onExpandedChange={uncontrolled}>
          First body
        </DfAccordionItem>
        <DfAccordionItem title="Second">Second body</DfAccordionItem>
      </DfAccordion>
    );
    fireEvent.click(view.getByRole('button', { name: 'First' }));
    expect(controlled).toHaveBeenLastCalledWith(false);
    expect(view.getByText('Controlled body')).toBeTruthy();
    fireEvent.click(view.getByRole('button', { name: 'Second' }));
    expect(uncontrolled).toHaveBeenLastCalledWith(false);
    expect(view.queryByText('First body')).toBeNull();
    expect(view.getByText('Second body')).toBeTruthy();
  });

  it('supports controlled item usage with closeOthers', () => {
    function Example() {
      const [first, setFirst] = useState(true);
      const [second, setSecond] = useState(false);
      return (
        <DfAccordion itemHeadingLevel={3} closeOthers animated={false}>
          <DfAccordionItem title="First" expanded={first} onExpandedChange={setFirst}>
            First body
          </DfAccordionItem>
          <DfAccordionItem title="Second" expanded={second} onExpandedChange={setSecond}>
            Second body
          </DfAccordionItem>
        </DfAccordion>
      );
    }
    const view = render(<Example />);
    fireEvent.click(view.getByRole('button', { name: 'Second' }));
    expect(view.queryByText('First body')).toBeNull();
    expect(view.getByText('Second body')).toBeTruthy();
  });

  it('honors group destroyOnHide and item overrides', () => {
    const view = render(
      <DfAccordion itemHeadingLevel={3} itemDestroyOnHide={false}>
        <DfAccordionItem title="Retained">Retained body</DfAccordionItem>
        <DfAccordionItem title="Removed" destroyOnHide>
          Removed body
        </DfAccordionItem>
      </DfAccordion>
    );
    expect(view.getByText('Retained body')).toBeTruthy();
    expect(view.queryByText('Removed body')).toBeNull();
  });

  it('waits for completion callbacks and cancels them on unmount', async () => {
    const shown = vi.fn();
    const hidden = vi.fn();
    const opening = createTransition('height');
    setTransitions([opening.transition]);
    const view = render(
      <DfAccordion itemHeadingLevel={3}>
        <DfAccordionItem title="Title" onShown={shown} onHidden={hidden}>
          Body
        </DfAccordionItem>
      </DfAccordion>
    );
    fireEvent.click(view.getByRole('button'));
    expect(shown).not.toHaveBeenCalled();
    opening.finish();
    await waitFor(() => expect(shown).toHaveBeenCalledTimes(1));
    const closing = createTransition('height');
    setTransitions([closing.transition]);
    fireEvent.click(view.getByRole('button'));
    view.unmount();
    closing.finish();
    await Promise.resolve();
    await Promise.resolve();
    expect(hidden).not.toHaveBeenCalled();
  });

  it('merges nested configuration and applies root overrides', async () => {
    const shown = vi.fn();
    const view = render(
      <DfAccordionConfigProvider config={{ animated: false, ariaToggleButtonLabel: 'Open' }}>
        <DfAccordionConfigProvider config={{ ariaToggleButtonLabel: 'Nested' }}>
          <DfAccordion itemHeadingLevel={3} onItemShown={shown}>
            <DfAccordionItemInteractive id="nested" title="Nested title">
              Body
            </DfAccordionItemInteractive>
          </DfAccordion>
          <DfAccordion itemHeadingLevel={3} ariaToggleButtonLabel="Override">
            <DfAccordionItemInteractive title="Override title" />
          </DfAccordion>
        </DfAccordionConfigProvider>
      </DfAccordionConfigProvider>
    );
    expect(view.getByRole('button', { name: 'Override' })).toBeTruthy();
    fireEvent.click(view.getByRole('button', { name: 'Nested' }));
    await waitFor(() => expect(shown).toHaveBeenCalledWith('nested'));
  });
});

describe('DfAccordionSelectable', () => {
  it('forwards refs, props and subsection content and supports uncontrolled values', () => {
    const root = createRef<HTMLDivElement>();
    const item = createRef<HTMLDivElement>();
    const change = vi.fn();
    const view = render(
      <DfAccordionSelectable
        ref={root}
        data-testid="root"
        itemHeadingLevel={3}
        defaultValue="a"
        onValueChange={change}
        name="choice"
        animated={false}
      >
        <DfAccordionItemSelectable
          ref={item}
          data-testid="item"
          value="a"
          title="First"
          subsection={<em>Subsection</em>}
        >
          First body
        </DfAccordionItemSelectable>
        <DfAccordionItemSelectable value="b" title="Second">
          Second body
        </DfAccordionItemSelectable>
      </DfAccordionSelectable>
    );
    expect(root.current).toBe(view.getByTestId('root'));
    expect(item.current).toBe(view.getByTestId('item'));
    expect(view.getByText('Subsection')).toBeTruthy();
    expect(view.getByText('First body')).toBeTruthy();
    fireEvent.click(view.getByRole('radio', { name: 'Second' }));
    expect(change).toHaveBeenCalledWith('b');
    expect(view.queryByText('First body')).toBeNull();
    expect(view.getByText('Second body')).toBeTruthy();
    expect(view.getByRole('radio', { name: 'Second' })).toHaveAttribute('name', 'choice');
  });

  it('requests controlled selection and supports clearing the value', () => {
    const change = vi.fn();
    const example = (value: string) => (
      <DfAccordionSelectable itemHeadingLevel={3} value={value} onValueChange={change} animated={false}>
        <DfAccordionItemSelectable value="a" title="First">
          Body
        </DfAccordionItemSelectable>
      </DfAccordionSelectable>
    );
    const view = render(example(''));
    fireEvent.click(view.getByRole('radio'));
    expect(change).toHaveBeenCalledWith('a');
    expect(view.queryByText('Body')).toBeNull();
    view.rerender(example('a'));
    expect(view.getByText('Body')).toBeTruthy();
    view.rerender(example(''));
    expect(view.queryByText('Body')).toBeNull();
  });

  it('generates distinct radio names for separate groups', () => {
    const view = render(
      <>
        {['First', 'Second'].map((title) => (
          <DfAccordionSelectable key={title} itemHeadingLevel={3}>
            <DfAccordionItemSelectable value="a" title={title} />
          </DfAccordionSelectable>
        ))}
      </>
    );
    const radios = view.getAllByRole('radio') as HTMLInputElement[];
    expect(radios[0].name).toBeTruthy();
    expect(radios[0].name).not.toBe(radios[1].name);
  });
});
