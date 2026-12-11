import { makeStateKey, PLATFORM_ID, SecurityContext, TransferState } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CodeComponent } from './code.component';
import { DfdCodeService } from './code-highlight.service';

describe('CodeComponent', () => {
  const code = 'const value = 1;';
  const html = '<pre class="shiki"><code>const value = 1;</code></pre>';
  const codeToHtml = vi.fn();

  beforeEach(() => {
    codeToHtml.mockReset().mockResolvedValue(html);
    TestBed.configureTestingModule({
      providers: [{ provide: DfdCodeService, useValue: { codeToHtml } }]
    });
  });

  it.each(['cold', 'warm'])('transfers %s server-highlighted HTML as a string', async (state) => {
    if (state === 'warm') {
      codeToHtml.mockReturnValue(html);
    }
    TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' });
    const fixture = TestBed.createComponent(CodeComponent);
    fixture.componentRef.setInput('code', code);
    fixture.componentRef.setInput('language', 'example.ts');
    await fixture.whenStable();

    expect(codeToHtml).toHaveBeenCalledWith(code, 'angular-ts');
    expect(fixture.nativeElement.querySelector('.code-section > div').innerHTML).toBe(html);
    expect(Object.values(JSON.parse(TestBed.inject(TransferState).toJson()))).toContain(html);
  });

  it('renders warm highlighting immediately, including after input changes', async () => {
    codeToHtml.mockReturnValue(html);
    const fixture = TestBed.createComponent(CodeComponent);
    fixture.componentRef.setInput('code', code);
    fixture.componentRef.setInput('language', 'example.ts');
    const renderedHtml = () =>
      TestBed.inject(DomSanitizer).sanitize(SecurityContext.HTML, fixture.componentInstance.codeHtml());

    expect(renderedHtml()).toBe(html);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.code-section > div').innerHTML).toBe(html);
    expect(codeToHtml).toHaveBeenCalledTimes(1);

    const updatedHtml = '<pre class="shiki"><code>const value = 2;</code></pre>';
    codeToHtml.mockReturnValue(updatedHtml);
    fixture.componentRef.setInput('code', 'const value = 2;');
    expect(renderedHtml()).toBe(updatedHtml);
    fixture.componentRef.setInput('language', 'text');
    expect(renderedHtml()).toBe(updatedHtml);
    expect(codeToHtml).toHaveBeenLastCalledWith('const value = 2;', 'text');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.code-section > div').innerHTML).toBe(updatedHtml);
    expect(codeToHtml).toHaveBeenCalledTimes(3);
  });

  it('uses transferred HTML immediately without highlighting it again in the browser', async () => {
    TestBed.inject(TransferState).set(makeStateKey<string>(JSON.stringify(['df-code', code, 'angular-ts'])), html);
    const fixture = TestBed.createComponent(CodeComponent);
    fixture.componentRef.setInput('code', code);
    fixture.componentRef.setInput('language', 'example.ts');

    expect(TestBed.inject(DomSanitizer).sanitize(SecurityContext.HTML, fixture.componentInstance.codeHtml())).toBe(
      html
    );
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.code-section > div').innerHTML).toBe(html);
    expect(codeToHtml).not.toHaveBeenCalled();
  });

  it('highlights changed code and language instead of reusing unrelated transferred HTML', async () => {
    TestBed.inject(TransferState).set(makeStateKey<string>(JSON.stringify(['df-code', code, 'angular-ts'])), html);
    const fixture = TestBed.createComponent(CodeComponent);
    fixture.componentRef.setInput('code', code);
    fixture.componentRef.setInput('language', 'example.ts');
    await fixture.whenStable();

    const updatedHtml = '<pre class="shiki"><code>const value = 2;</code></pre>';
    codeToHtml.mockResolvedValue(updatedHtml);
    fixture.componentRef.setInput('code', 'const value = 2;');
    await fixture.whenStable();
    expect(codeToHtml).toHaveBeenLastCalledWith('const value = 2;', 'angular-ts');
    expect(fixture.nativeElement.querySelector('.code-section > div').innerHTML).toBe(updatedHtml);

    fixture.componentRef.setInput('language', 'text');
    await fixture.whenStable();
    expect(codeToHtml).toHaveBeenLastCalledWith('const value = 2;', 'text');
  });
});
