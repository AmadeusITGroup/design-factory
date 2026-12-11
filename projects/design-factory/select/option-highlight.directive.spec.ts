import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DfOptionHighlightDirective } from './option-highlight.directive';
import { By } from '@angular/platform-browser';
import { describe, expect, it, beforeEach } from 'vitest';

@Component({
  template: `
    <span id="test1" [dfOptionHighlight]="term()">My text is highlighted</span>
    <span id="test2" [dfOptionHighlight]="term()">My text is not highlighted</span>
    <span id="test3" [dfOptionHighlight]="term()">My text is highlighted</span>
    <span id="test4" [dfOptionHighlight]="term()">My ťëxť is highlighted text</span>
    @if (showNew()) {
      <span id="test5" [dfOptionHighlight]="term()">New label</span>
    }
    <span id="test6" [dfOptionHighlight]="term()">+My text is) high\\lighted</span>
    <span id="test7" [dfOptionHighlight]="term()">My text is highlighted</span>
  `,
  imports: [DfOptionHighlightDirective]
})
class TestComponent {
  term = signal('');
  showNew = signal(false);
}

describe('DfOptionHighlightDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  const highlightClass = '.highlighted';

  beforeEach(async () => {
    fixture = TestBed.createComponent(TestComponent);
    await fixture.whenStable();
  });

  it('should have five elements with highlight directive', () => {
    const highlightDirectives = fixture.debugElement.queryAll(By.directive(DfOptionHighlightDirective));
    expect(highlightDirectives.length).toBe(6);
  });

  it('should have one element with highlighted text when term matching', async () => {
    const span = fixture.debugElement.query(By.css('#test1'));
    fixture.componentInstance.term.set('is high');
    await fixture.whenStable();
    expect(span.nativeElement.querySelectorAll(highlightClass)[0].innerHTML).toBe('is');
    expect(span.nativeElement.querySelectorAll(highlightClass)[1].innerHTML).toBe('high');
    expect(span.nativeElement.textContent).toBe('My text is highlighted');
  });

  it('should have one element with no highlighted text when term not matching', async () => {
    const span = fixture.debugElement.query(By.css('#test2'));
    fixture.componentInstance.term.set('non matching');
    await fixture.whenStable();
    expect(span.nativeElement.querySelector(highlightClass)).toBeNull();
    expect(span.nativeElement.innerHTML).toBe('My text is not highlighted');
  });

  it('should have multiple elements with highlighted text when term matching', async () => {
    const span = fixture.debugElement.query(By.css('#test3'));
    fixture.componentInstance.term.set('text highlighted');
    await fixture.whenStable();
    expect(span.nativeElement.querySelectorAll(highlightClass)[0].innerHTML).toBe('text');
    expect(span.nativeElement.querySelectorAll(highlightClass)[1].innerHTML).toBe('highlighted');
    expect(span.nativeElement.textContent).toBe('My text is highlighted');
  });

  it('Highlights special characters', async () => {
    const span = fixture.debugElement.query(By.css('#test4'));
    fixture.componentInstance.term.set('ťëxť');
    await fixture.whenStable();
    expect(span.nativeElement.querySelector(highlightClass).innerHTML).toBe('ťëxť');
    expect(span.nativeElement.textContent).toBe('My ťëxť is highlighted text');
  });

  it('should highlight text when label changed', async () => {
    fixture.componentInstance.term.set('new');
    fixture.componentInstance.showNew.set(true);
    await fixture.whenStable();
    const span = fixture.debugElement.query(By.css('#test5'));
    expect(span.nativeElement.querySelector(highlightClass).innerHTML).toBe('New');
    expect(span.nativeElement.textContent).toBe('New label');
  });

  it('should highlight text with an special character at the beginning of the term', async () => {
    const span = fixture.debugElement.query(By.css('#test6'));

    fixture.componentInstance.term.set('+My text');
    await fixture.whenStable();
    expect(span.nativeElement.querySelectorAll(highlightClass)[0].innerHTML).toBe('+My');
    expect(span.nativeElement.querySelectorAll(highlightClass)[1].innerHTML).toBe('text');
    expect(span.nativeElement.textContent).toBe('+My text is) high\\lighted');
  });

  it('should highlight text with an special character at the end of the term', async () => {
    const span = fixture.debugElement.query(By.css('#test6'));

    fixture.componentInstance.term.set('is)');
    await fixture.whenStable();
    expect(span.nativeElement.querySelectorAll(highlightClass)[0].innerHTML).toBe('is)');
    expect(span.nativeElement.textContent).toBe('+My text is) high\\lighted');
  });

  it('should highlight text with an special character in the middle of the term', async () => {
    const span = fixture.debugElement.query(By.css('#test6'));

    fixture.componentInstance.term.set('high\\l');
    await fixture.whenStable();
    expect(span.nativeElement.querySelectorAll(highlightClass)[0].innerHTML).toBe('high\\l');
    expect(span.nativeElement.textContent).toBe('+My text is) high\\lighted');
  });

  it('should unhighlight text when clear is triggered', async () => {
    const span = fixture.debugElement.query(By.css('#test7'));
    fixture.componentInstance.term.set('text');
    await fixture.whenStable();
    expect(span.nativeElement.querySelectorAll(highlightClass)[0].innerHTML).toBe('text');
    fixture.componentInstance.term.set('');
    await fixture.whenStable();
    expect(span.nativeElement.querySelectorAll(highlightClass).length).toBe(0);
  });
});
