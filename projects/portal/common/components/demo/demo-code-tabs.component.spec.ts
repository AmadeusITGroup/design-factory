import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { provideDfTabSetConfig } from '@design-factory/angular/tabset';
import { expect, it, vi } from 'vitest';
import { DfdCodeService } from '../code/code-highlight.service';
import { DemoCodeTabsComponent } from './demo-code-tabs.component';

it('loads the viewer on expansion and switches source tabs without rendering empty panels', async () => {
  const codeToHtml = vi.fn((code: string) => `<pre class="shiki"><code>${code}</code></pre>`);
  TestBed.configureTestingModule({
    deferBlockBehavior: DeferBlockBehavior.Manual,
    providers: [provideDfTabSetConfig({ animated: false }), { provide: DfdCodeService, useValue: { codeToHtml } }]
  });
  const fixture = TestBed.createComponent(DemoCodeTabsComponent);
  fixture.componentRef.setInput('collapsed', true);
  fixture.componentRef.setInput('files', [
    { name: 'example.ts', code: 'const value = 1;' },
    { name: 'example.scss', code: 'button { color: red; }' }
  ]);
  await fixture.whenStable();
  expect(fixture.nativeElement.querySelector('[role="tab"]')).toBeNull();
  expect(codeToHtml).not.toHaveBeenCalled();

  fixture.componentRef.setInput('collapsed', false);
  const [viewer] = await fixture.getDeferBlocks();
  await viewer.render(DeferBlockState.Complete);
  await fixture.whenStable();

  const element: HTMLElement = fixture.nativeElement;
  expect(element.querySelector('[role="tabpanel"]:not([hidden]) pre')?.textContent).toBe('const value = 1;');
  const emptyPanels: Element[] = [];
  const observer = new MutationObserver(() => {
    const panel = element.querySelector('[role="tabpanel"]:not([hidden])');
    if (panel && !panel.querySelector('pre')) {
      emptyPanels.push(panel);
    }
  });
  observer.observe(element, { subtree: true, childList: true, attributes: true });
  try {
    for (const index of [1, 0]) {
      element.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index].click();
      await fixture.whenStable();
      expect(element.querySelector('[role="tabpanel"]:not([hidden]) pre')?.textContent).toBe(
        index === 1 ? 'button { color: red; }' : 'const value = 1;'
      );
    }
    expect(emptyPanels).toEqual([]);
  } finally {
    observer.disconnect();
  }
});
