import { createRef } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  DfCardButton,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardHeader,
  DfCardLink,
  DfCardMedia,
  DfCardRadio,
  DfCardRadioGroup
} from './card';
import type { DfRadioGroupHandle } from '../radio';

afterEach(cleanup);

it('forwards native button and polymorphic media attributes and refs', () => {
  const button = createRef<HTMLButtonElement>();
  const media = createRef<HTMLVideoElement>();
  render(
    <DfCardButton ref={button} name="itinerary">
      <DfCardMedia as="video" ref={media} muted />
    </DfCardButton>
  );
  expect(button.current).toHaveAttribute('name', 'itinerary');
  expect(button.current).toHaveAttribute('type', 'button');
  expect(media.current).toBeInstanceOf(HTMLVideoElement);
  expect(media.current?.muted).toBe(true);
});

it('merges a router-like anchor with forwarded props and refs', () => {
  const outer = createRef<HTMLAnchorElement>();
  const inner = createRef<HTMLAnchorElement>();
  const onClick = vi.fn();
  render(
    <DfCardLink
      ref={outer}
      onClick={onClick}
      render={
        <a ref={inner} href="#itinerary">
          View itinerary
        </a>
      }
    />
  );
  expect(outer.current).toBe(inner.current);
  expect(outer.current).toHaveAttribute('href', '#itinerary');
  fireEvent.click(outer.current!);
  expect(onClick).toHaveBeenCalledOnce();
});

it('exposes the checkbox input ref and reports both controlled and uncontrolled changes', () => {
  const input = createRef<HTMLInputElement>();
  const uncontrolled = createRef<HTMLInputElement>();
  const onCheckedChange = vi.fn();
  render(
    <DfCardCheckboxGroup>
      <DfCardCheckbox ref={input} id="checked" checked={false} onCheckedChange={onCheckedChange}>
        <DfCardHeader>Controlled</DfCardHeader>
      </DfCardCheckbox>
      <DfCardCheckbox ref={uncontrolled} defaultChecked onCheckedChange={onCheckedChange}>
        <DfCardHeader>Uncontrolled</DfCardHeader>
      </DfCardCheckbox>
    </DfCardCheckboxGroup>
  );
  expect(input.current).toHaveAttribute('id', 'checked');
  fireEvent.click(input.current!);
  expect(input.current).not.toBeChecked();
  expect(uncontrolled.current).toBeChecked();
  fireEvent.click(uncontrolled.current!);
  expect(uncontrolled.current).not.toBeChecked();
  expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
});

it('uses the radio group focus ref and reports the original typed value', () => {
  const starter = { name: 'starter' };
  const team = { name: 'team' };
  const group = createRef<DfRadioGroupHandle>();
  const input = createRef<HTMLInputElement>();
  const onValueChange = vi.fn();
  const { getByLabelText } = render(
    <DfCardRadioGroup ref={group} defaultValue={starter} onValueChange={onValueChange}>
      <DfCardRadio ref={input} value={starter}>
        <DfCardHeader>Starter</DfCardHeader>
      </DfCardRadio>
      <DfCardRadio value={team}>
        <DfCardHeader>Team</DfCardHeader>
      </DfCardRadio>
    </DfCardRadioGroup>
  );
  group.current?.focus();
  expect(input.current).toHaveFocus();
  fireEvent.click(getByLabelText('Team'));
  expect(onValueChange.mock.calls[0][0]).toBe(team);
});
