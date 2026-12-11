import {
  Component,
  createComponent,
  createEnvironmentInjector,
  EnvironmentInjector,
  ViewEncapsulation
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expect, it, vi } from 'vitest';
import { useComponentStyles } from './component-styles';

const createCarrier = vi.fn();

@Component({
  selector: 'df-test-style-carrier',
  encapsulation: ViewEncapsulation.None,
  styles: '.df-test-style-consumer { color: rebeccapurple; }',
  template: ''
})
class TestStyles {
  constructor() {
    createCarrier();
  }
}

@Component({ template: '<span class="df-test-style-consumer">Styled</span>' })
class TestConsumer {
  constructor() {
    useComponentStyles(TestStyles);
  }
}

it('reuses a detached style carrier until its environment injector is destroyed', () => {
  const environmentInjector = createEnvironmentInjector([], TestBed.inject(EnvironmentInjector));
  const first = createComponent(TestConsumer, { environmentInjector });
  const second = createComponent(TestConsumer, { environmentInjector });
  const styles = () =>
    Array.from(document.head.querySelectorAll('style')).filter((style) =>
      style.textContent.includes('.df-test-style-consumer')
    );

  expect(createCarrier).toHaveBeenCalledTimes(1);
  expect(document.querySelector('df-test-style-carrier')).toBeNull();
  expect(first.location.nativeElement.querySelector('df-test-style-carrier')).toBeNull();
  expect(styles()).toHaveLength(1);
  first.destroy();
  expect(styles()).toHaveLength(1);
  second.destroy();
  expect(styles()).toHaveLength(1);

  environmentInjector.destroy();
  expect(styles()).toHaveLength(0);
});
