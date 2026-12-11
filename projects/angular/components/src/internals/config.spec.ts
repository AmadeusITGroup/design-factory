import { Component, viewChild } from '@angular/core';
import { injectDfComponentConfig, provideDfComponentConfig } from './config';
import { callWidgetFactory } from './config';
import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { createWidgetFactory } from '@design-factory/core/utils/widget';
import type { PropsConfig, Widget, WidgetFactory } from '@design-factory/core/types';
import { stateStores, writablesForProps } from '@design-factory/core/utils/stores';

type MyComponentConfig = {
  someOption: number;
};
type MyComponentWidget = Widget<MyComponentConfig, MyComponentConfig, object, object>;

const COMPONENT_KEY = 'myComponentKey';
const provideDfTestComponentConfig = provideDfComponentConfig<MyComponentConfig>(COMPONENT_KEY);
const injectDfTestComponentConfig = injectDfComponentConfig<MyComponentConfig>(COMPONENT_KEY);

const myComponentFactory: WidgetFactory<MyComponentWidget> = createWidgetFactory(
  COMPONENT_KEY,
  (config?: PropsConfig<MyComponentConfig>) => {
    const [stateProps, patch] = writablesForProps({ someOption: 0 }, config);
    return {
      ...stateStores(stateProps),
      patch,
      directives: {},
      api: {}
    };
  }
);

@Component({
  selector: `df-child-test`,
  template: ``,
  providers: [provideDfTestComponentConfig()]
})
class ChildTestComponent {
  readonly config = injectDfTestComponentConfig();
  readonly widget = callWidgetFactory(myComponentFactory);

  setSomeOption(value: number) {
    this.config.set({
      someOption: value
    });
  }
}

@Component({
  selector: `df-parent-test`,
  template: `<df-child-test />`,
  imports: [ChildTestComponent],
  providers: [provideDfTestComponentConfig(() => ({ someOption: 2 }))]
})
class ParentTestComponent {
  readonly config = injectDfTestComponentConfig();
  readonly childComponent = viewChild.required(ChildTestComponent);
  readonly widget = callWidgetFactory(myComponentFactory);
}

@Component({
  template: `<df-parent-test />`,
  imports: [ParentTestComponent]
})
class RootTestComponent {
  readonly config = injectDfTestComponentConfig();
  readonly parentComponent = viewChild.required(ParentTestComponent);
  readonly widget = callWidgetFactory(myComponentFactory);

  constructor() {
    this.config.set({ someOption: 1 });
  }
}

describe('config', () => {
  let fixture: ComponentFixture<RootTestComponent>;
  let rootComponent: RootTestComponent;
  let parentComponent: ParentTestComponent;
  let childComponent: ChildTestComponent;

  beforeEach(async () => {
    fixture = TestBed.createComponent(RootTestComponent);
    rootComponent = fixture.componentInstance;
    parentComponent = rootComponent.parentComponent();
    childComponent = parentComponent.childComponent();
    await fixture.whenStable();
  });

  it('should handle component configs', () => {
    expect(rootComponent.config().someOption).toBe(1);
    expect(rootComponent.widget.state.someOption()).toBe(1);

    expect(parentComponent.config().someOption).toBe(undefined);
    expect(parentComponent.widget.state.someOption()).toBe(2);

    expect(childComponent.config().someOption).toBe(undefined);
    expect(childComponent.widget.state.someOption()).toBe(2);
  });

  it('should allow child to override config', () => {
    childComponent.setSomeOption(3);

    expect(rootComponent.config().someOption).toBe(1);
    expect(rootComponent.widget.state.someOption()).toBe(1);

    expect(parentComponent.config().someOption).toBe(undefined);
    expect(parentComponent.widget.state.someOption()).toBe(2);

    expect(childComponent.config().someOption).toBe(3);
    expect(childComponent.widget.state.someOption()).toBe(3);
  });
});
