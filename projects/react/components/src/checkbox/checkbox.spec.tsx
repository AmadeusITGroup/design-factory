import { createRef, useState } from 'react';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent } from './checkbox';
import { DfFormField, DfLabel } from '../form-field';

afterEach(cleanup);

describe('DfCheckbox', () => {
  it('uses defaultChecked and reports each user change', () => {
    const onChange = vi.fn();
    const onCheckedChange = vi.fn();
    const { getByRole } = render(
      <DfCheckbox defaultChecked onChange={onChange} onCheckedChange={onCheckedChange}>
        News
      </DfCheckbox>
    );
    const input = getByRole('checkbox');

    expect(input).toBeChecked();
    fireEvent.click(input);
    expect(input).not.toBeChecked();
    fireEvent.click(input);
    expect(onCheckedChange.mock.calls).toEqual([[false], [true]]);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('requests checked changes without replacing the controlled state', () => {
    const onCheckedChange = vi.fn();
    const { getByRole, rerender } = render(
      <DfCheckbox checked={false} defaultChecked onCheckedChange={onCheckedChange}>
        News
      </DfCheckbox>
    );
    const input = getByRole('checkbox');

    fireEvent.click(input);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(input).not.toBeChecked();
    rerender(
      <DfCheckbox checked onCheckedChange={onCheckedChange}>
        News
      </DfCheckbox>
    );
    expect(input).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledOnce();
  });

  it('forwards the input ref, form attributes and native blur handler', () => {
    const ref = createRef<HTMLInputElement>();
    const onBlur = vi.fn();
    const { container, getByRole } = render(
      <DfCheckbox
        ref={ref}
        id="news"
        name="notifications"
        value="news"
        form="settings"
        className="settings-checkbox"
        style={{ marginTop: '4px' }}
        onBlur={onBlur}
      >
        News
      </DfCheckbox>
    );
    const input = getByRole('checkbox');

    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute('id', 'news');
    expect(input).toHaveAttribute('name', 'notifications');
    expect(input).toHaveAttribute('value', 'news');
    expect(input).toHaveAttribute('form', 'settings');
    expect(container.firstElementChild).toHaveClass('settings-checkbox');
    expect(container.firstElementChild).toHaveStyle({ marginTop: '4px' });
    fireEvent.blur(input);
    expect(onBlur).toHaveBeenCalledOnce();
  });
});

describe('DfCheckboxGroup', () => {
  it('reports changes to controlled and uncontrolled options, including individually disabled options', () => {
    const onNewsChange = vi.fn();
    const onUpdatesChange = vi.fn();
    const onChange = vi.fn();

    function Example() {
      const [news, setNews] = useState(false);
      return (
        <DfCheckboxGroup>
          <DfCheckboxGroupParent>All</DfCheckboxGroupParent>
          <DfCheckbox
            disabled
            checked={news}
            onCheckedChange={(checked) => {
              setNews(checked);
              onNewsChange(checked);
            }}
          >
            News
          </DfCheckbox>
          <DfCheckbox onCheckedChange={onUpdatesChange} onChange={onChange}>
            Updates
          </DfCheckbox>
        </DfCheckboxGroup>
      );
    }

    const { getByRole } = render(<Example />);
    fireEvent.click(getByRole('checkbox', { name: 'All' }));
    expect(onNewsChange.mock.calls).toEqual([[true]]);
    expect(onUpdatesChange.mock.calls).toEqual([[true]]);
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(getByRole('checkbox', { name: 'All' }));
    expect(onNewsChange.mock.calls).toEqual([[true], [false]]);
    expect(onUpdatesChange.mock.calls).toEqual([[true], [false]]);
  });

  it('forwards group props and registers only the group with the form field', () => {
    const ref = createRef<HTMLDivElement>();
    const onBlur = vi.fn();
    const { getByRole, getByText } = render(
      <DfFormField>
        <DfLabel>Notifications</DfLabel>
        <DfCheckboxGroup ref={ref} id="notifications" onBlur={onBlur} required>
          <DfCheckboxGroupParent>All</DfCheckboxGroupParent>
          <DfCheckbox>News</DfCheckbox>
        </DfCheckboxGroup>
      </DfFormField>
    );
    const group = getByRole('group');
    const news = getByRole('checkbox', { name: 'News' });

    expect(ref.current).toBe(group);
    expect(group).toHaveAttribute('id', 'notifications');
    expect(news).not.toBeRequired();
    expect(getByText('*')).toBeVisible();
    fireEvent.blur(news);
    expect(onBlur).toHaveBeenCalledOnce();
  });

  it('uses the uncontrolled defaults again after a native form reset', async () => {
    const formRef = createRef<HTMLFormElement>();
    const onCheckedChange = vi.fn();
    const { getByRole } = render(
      <form ref={formRef}>
        <DfCheckboxGroup>
          <DfCheckboxGroupParent>All</DfCheckboxGroupParent>
          <DfCheckbox defaultChecked>News</DfCheckbox>
          <DfCheckbox onCheckedChange={onCheckedChange}>Updates</DfCheckbox>
        </DfCheckboxGroup>
      </form>
    );
    const selectAll = getByRole('checkbox', { name: 'All' });
    fireEvent.click(selectAll);
    expect(selectAll).toBeChecked();

    formRef.current?.reset();
    await waitFor(() => expect(selectAll).not.toBeChecked());
    expect(getByRole('checkbox', { name: 'News' })).toBeChecked();
    expect(getByRole('checkbox', { name: 'Updates' })).not.toBeChecked();
    expect(onCheckedChange.mock.calls).toEqual([[true]]);
  });
});
