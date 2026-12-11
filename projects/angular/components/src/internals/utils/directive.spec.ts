import type { Directive as AgnosUIDirective, SSRHTMLElement } from '@design-factory/core/types';
import { Component, ElementRef, inject, Injector, OnInit, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { useDirectivesForElements, useDirectiveForElement } from './directive';

type LogEntry = { type: 'init' | 'destroy'; element: SSRHTMLElement };

describe('useDirectiveForElement', () => {
  let log: LogEntry[];

  beforeEach(() => {
    log = [];
  });

  const directive: AgnosUIDirective = (element: SSRHTMLElement) => {
    log.push({ type: 'init', element });
    return {
      destroy: () => {
        log.push({ type: 'destroy', element });
      }
    };
  };

  it('applies a directive to a template element via viewChild', async () => {
    @Component({ template: `<span #target>content</span>` })
    class TestComponent {
      readonly target = viewChild.required<ElementRef>('target');

      constructor() {
        useDirectiveForElement(this.target, directive);
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    const span = fixture.nativeElement.querySelector('span');
    expect(log).toHaveLength(1);
    expect(log[0].type).toBe('init');
    expect(log[0].element).toBe(span);

    fixture.destroy();
    expect(log).toHaveLength(2);
    expect(log[1].type).toBe('destroy');
    expect(log[1].element).toBe(span);
  });

  it('accepts a static HTMLElement', async () => {
    @Component({ template: '' })
    class TestComponent {
      constructor() {
        useDirectiveForElement(inject(ElementRef).nativeElement, directive);
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(log).toHaveLength(1);
    expect(log[0].type).toBe('init');
    expect(log[0].element).toBe(fixture.nativeElement);

    fixture.destroy();
    expect(log).toHaveLength(2);
    expect(log[1].type).toBe('destroy');
    expect(log[1].element).toBe(fixture.nativeElement);
  });

  it('accepts an ElementRef', async () => {
    @Component({ template: '' })
    class TestComponent {
      constructor() {
        useDirectiveForElement(inject(ElementRef), directive);
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(log).toHaveLength(1);
    expect(log[0].type).toBe('init');
    expect(log[0].element).toBe(fixture.nativeElement);

    fixture.destroy();
    expect(log).toHaveLength(2);
    expect(log[1].type).toBe('destroy');
    expect(log[1].element).toBe(fixture.nativeElement);
  });

  it('does not apply the directive when element is null', async () => {
    @Component({ template: '' })
    class TestComponent {
      constructor() {
        useDirectiveForElement(null, directive);
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(log).toHaveLength(0);
    fixture.destroy();
  });

  it('destroys and re-creates when signal element changes', async () => {
    @Component({ template: '' })
    class TestComponent {
      readonly el = signal<HTMLElement | null>(null);

      constructor() {
        useDirectiveForElement(() => this.el(), directive);
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(log).toHaveLength(0);

    const div = document.createElement('div');
    fixture.componentInstance.el.set(div);
    await fixture.whenStable();
    expect(log).toHaveLength(1);
    expect(log[0].type).toBe('init');
    expect(log[0].element).toBe(div);

    const span = document.createElement('span');
    fixture.componentInstance.el.set(span);
    await fixture.whenStable();
    expect(log).toHaveLength(3);
    expect(log[1].type).toBe('destroy');
    expect(log[1].element).toBe(div);
    expect(log[2].type).toBe('init');
    expect(log[2].element).toBe(span);

    fixture.destroy();
  });

  it('accepts an explicit injector', async () => {
    const el = document.createElement('article');

    @Component({ template: '' })
    class TestComponent implements OnInit {
      readonly injector = inject(Injector);

      ngOnInit(): void {
        useDirectiveForElement(el, directive, this.injector);
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(log).toHaveLength(1);
    expect(log[0].type).toBe('init');
    expect(log[0].element).toBe(el);
    fixture.destroy();
  });
});

describe('useDirectivesForElements', () => {
  type NamedLogEntry = { type: 'init' | 'destroy'; name: string; element: SSRHTMLElement };
  let log: NamedLogEntry[];

  beforeEach(() => {
    log = [];
  });

  const createNamedDirective = (name: string): AgnosUIDirective => {
    const directive: AgnosUIDirective = (element: SSRHTMLElement) => {
      log.push({ type: 'init', name, element });
      return {
        destroy: () => {
          log.push({ type: 'destroy', name, element });
        }
      };
    };
    return directive;
  };

  it('links directives from a flat directive map', async () => {
    const refDirective = createNamedDirective('ref');
    const floatingDirective = createNamedDirective('floating');

    const el1 = document.createElement('div');
    const el2 = document.createElement('span');

    type Directives = { ref: AgnosUIDirective; floating: AgnosUIDirective };
    const directiveMap: Directives = { ref: refDirective, floating: floatingDirective };

    @Component({ template: '' })
    class TestComponent {
      result: Directives;

      constructor() {
        this.result = useDirectivesForElements(directiveMap, { ref: el1, floating: el2 });
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(log).toHaveLength(2);
    expect(log[0].type).toBe('init');
    expect(log[0].name).toBe('ref');
    expect(log[0].element).toBe(el1);
    expect(log[1].type).toBe('init');
    expect(log[1].name).toBe('floating');
    expect(log[1].element).toBe(el2);
    expect(fixture.componentInstance.result).toBe(directiveMap);

    fixture.destroy();
    expect(log).toHaveLength(4);
    expect(log[2].type).toBe('destroy');
    expect(log[2].name).toBe('ref');
    expect(log[3].type).toBe('destroy');
    expect(log[3].name).toBe('floating');
  });

  it('links directives from an object with a directives property', async () => {
    const refDirective = createNamedDirective('ref');
    const floatingDirective = createNamedDirective('floating');

    const el1 = document.createElement('div');

    const widget = {
      api: { someMethod: () => {} },
      directives: { ref: refDirective, floating: floatingDirective }
    };

    @Component({ template: '' })
    class TestComponent {
      widget: typeof widget;

      constructor() {
        this.widget = useDirectivesForElements(widget, { ref: el1 });
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(log).toHaveLength(1);
    expect(log[0].type).toBe('init');
    expect(log[0].name).toBe('ref');
    expect(log[0].element).toBe(el1);
    expect(fixture.componentInstance.widget).toBe(widget);

    fixture.destroy();
  });

  it('supports reactive element accessors in links', async () => {
    const refDirective = createNamedDirective('ref');

    type Directives = { ref: AgnosUIDirective };
    const directiveMap: Directives = { ref: refDirective };

    @Component({ template: '' })
    class TestComponent {
      readonly el = signal<HTMLElement | null>(null);

      constructor() {
        useDirectivesForElements(directiveMap, { ref: () => this.el() });
      }
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(log).toHaveLength(0);

    const div = document.createElement('div');
    fixture.componentInstance.el.set(div);
    await fixture.whenStable();
    expect(log).toHaveLength(1);
    expect(log[0].type).toBe('init');
    expect(log[0].name).toBe('ref');
    expect(log[0].element).toBe(div);

    fixture.destroy();
  });
});
