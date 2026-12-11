import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { DfInsertIconDirective } from './insert-icon.directive';
import { By } from '@angular/platform-browser';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import * as unit from './insert-icon.directive.spec';
import { describe, expect, it, beforeEach } from 'vitest';

@Component({
  template: `
    @for (testCase of getCases(); track testCase) {
      <ngb-alert id="{{ testCase }}" dfInsertAlertIcon [type]="testCase">Test message</ngb-alert>
    }
  `,

  imports: [NgbAlert, DfInsertIconDirective]
})
class TestComponent {
  getCases(): string[] {
    const result = Object.keys(unit.InsertIconDirectiveTestCases);
    return result;
  }
}

describe('By using InsertIconDirective alert type', () => {
  let fixture: ComponentFixture<TestComponent>;
  let debugElement: DebugElement;
  const testCases = unit.InsertIconDirectiveTestCases;

  beforeEach(async () => {
    fixture = TestBed.createComponent(TestComponent);
    await fixture.whenStable();
    debugElement = fixture.debugElement;
  });

  it.each(Object.keys(testCases).map((testCase) => [testCase, testCases[testCase]]))(
    '%s should be rendered with %s',
    (testCase, caseClass) => {
      const insertAlertIcon = debugElement.query(By.css('#' + testCase));
      expect(insertAlertIcon).toBeDefined();
      expect(insertAlertIcon.children).toBeDefined();
      expect(insertAlertIcon.children[0]).toBeDefined();
      expect(insertAlertIcon.children[0].name === 'span').toBeDefined();
      expect(insertAlertIcon.children[0].classes[caseClass]).toBeTruthy();
    }
  );
});
