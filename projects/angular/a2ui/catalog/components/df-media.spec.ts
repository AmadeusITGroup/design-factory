import { beforeAll, describe, expect, it } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';
import { provideDfA2UI } from '../../provide-df-a2ui';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

const CATALOG_ID = 'https://design-factory.amadeus.net/a2ui/catalogs/df/1.0/catalog.json';

type Lit = HTMLElement & { updateComplete?: Promise<unknown> };

// All the elements of the tree, including the ones in shadow roots.
const allElements = (root: ParentNode): Lit[] =>
  Array.from(root.querySelectorAll<Lit>('*')).flatMap((el) => [
    el,
    ...(el.shadowRoot ? allElements(el.shadowRoot) : [])
  ]);

// Lit elements render after the Angular stability: wait for their updateComplete (children render once
// their parent has updated, so repeat until no new element shows up).
async function settle(root: HTMLElement) {
  const done = new Set<Lit>();
  for (let pending = allElements(root).filter((el) => !done.has(el)); pending.length;) {
    for (const el of pending) await el.updateComplete;
    pending.forEach((el) => done.add(el));
    pending = allElements(root).filter((el) => !done.has(el));
  }
}

// Finds an element by selector in the tree, including shadow roots.
const find = <T extends Element>(root: ParentNode, selector: string) =>
  allElements(root).find((el) => el.matches(selector)) as unknown as T;

// Text, Image, Video and AudioPlayer use the upstream renderers themed by the DF token bridge.
describe('Content and media components (upstream renderers)', () => {
  async function render(component: Record<string, unknown>) {
    TestBed.configureTestingModule({ providers: [provideDfA2UI()] });
    TestBed.inject(A2uiRendererService).processMessages([
      { version: '1.0', createSurface: { surfaceId: 'media', catalogId: CATALOG_ID } },
      { version: '1.0', updateComponents: { surfaceId: 'media', components: [{ id: 'root', ...component }] } }
    ] as never);
    const fixture = TestBed.createComponent(SurfaceComponent);
    fixture.componentRef.setInput('surfaceId', 'media');
    await fixture.whenStable();
    const dom = fixture.nativeElement as HTMLElement;
    await settle(dom);
    return dom;
  }

  describe('Text', () => {
    it.each(['body', 'caption'])('%s: a named text is a note with its label and description', async (variant) => {
      const dom = await render({
        component: 'Text',
        text: 'Hello',
        variant,
        '@accessibility': { label: 'Greeting', description: 'A greeting' }
      });
      const span = find<HTMLElement>(dom, `.a2ui-text-${variant}`);

      expect(span.textContent).toContain('Hello');
      expect(span.getAttribute('role')).toBe('note');
      expect(span.getAttribute('aria-label')).toBe('Greeting');
      expect(span.getAttribute('aria-description')).toBe('A greeting');
    });

    it('an unnamed text has no role and no aria-label', async () => {
      const dom = await render({ component: 'Text', text: 'Hello', variant: 'body' });
      const span = find<HTMLElement>(dom, '.a2ui-text-body');

      expect(span.hasAttribute('role')).toBe(false);
      expect(span.hasAttribute('aria-label')).toBe(false);
    });

    it('sets the weight as flex', async () => {
      const dom = await render({ component: 'Text', text: 'Hello', weight: 3 });

      expect(find<HTMLElement>(dom, '.a2ui-text').style.flex).toContain('3');
    });
  });

  describe('Image', () => {
    const image = { component: 'Image', url: 'https://example.com/a.png', description: 'A landscape' };

    it('uses the description as alt, and the accessibility label ahead of it', async () => {
      const described = await render(image);
      expect(find<HTMLImageElement>(described, 'img').getAttribute('alt')).toBe('A landscape');
      expect(find<HTMLImageElement>(described, 'img').getAttribute('src')).toBe('https://example.com/a.png');
      TestBed.resetTestingModule();

      const labelled = await render({ ...image, '@accessibility': { label: 'Label', description: 'Long text' } });
      const img = find<HTMLImageElement>(labelled, 'img');
      expect(img.getAttribute('alt')).toBe('Label');
      expect(img.getAttribute('aria-description')).toBe('Long text');
    });

    it('applies the fit (cover by default) and the variant class', async () => {
      const def = await render(image);
      expect(find<HTMLImageElement>(def, 'img').style.objectFit).toBe('cover');
      expect(find<HTMLImageElement>(def, 'img').classList.contains('a2ui-image-default')).toBe(true);
      TestBed.resetTestingModule();

      const avatar = await render({ ...image, fit: 'scaleDown', variant: 'avatar' });
      const img = find<HTMLImageElement>(avatar, 'img');
      expect(img.style.objectFit).toBe('scale-down');
      expect(img.classList.contains('a2ui-image-avatar')).toBe(true);
    });

    it('sets the weight as flex', async () => {
      const dom = await render({ ...image, weight: 3 });

      expect(allElements(dom).some((el) => el.style.flex.startsWith('3'))).toBe(true);
    });
  });

  describe('Video', () => {
    it('renders a native video with its label and description', async () => {
      const dom = await render({
        component: 'Video',
        url: 'https://example.com/a.mp4',
        '@accessibility': { label: 'Flower', description: 'A blooming flower' }
      });
      const video = find<HTMLVideoElement>(dom, 'video');

      expect(video.getAttribute('src')).toBe('https://example.com/a.mp4');
      expect(video.hasAttribute('controls')).toBe(true);
      expect(video.getAttribute('aria-label')).toBe('Flower');
      expect(video.getAttribute('aria-description')).toBe('A blooming flower');
    });

    it('sets the weight as flex', async () => {
      const dom = await render({ component: 'Video', url: 'https://example.com/a.mp4', weight: 3 });

      expect(allElements(dom).some((el) => el.style.flex.startsWith('3'))).toBe(true);
    });
  });

  describe('AudioPlayer', () => {
    const audio = { component: 'AudioPlayer', url: 'https://example.com/a.mp3', description: 'Roar' };

    it('names the audio from its visible description unless a label is given', async () => {
      const dom = await render(audio);
      const el = find<HTMLAudioElement>(dom, 'audio');
      const description = find<HTMLElement>(dom, '.a2ui-audio-description');

      expect(el.getAttribute('src')).toBe('https://example.com/a.mp3');
      expect(description.textContent).toContain('Roar');
      expect(el.getAttribute('aria-labelledby')).toBe(description.id);
      expect(el.hasAttribute('aria-label')).toBe(false);
    });

    it('uses the accessibility label ahead of the description, plus the accessibility description', async () => {
      const dom = await render({ ...audio, '@accessibility': { label: 'Roar sample', description: 'A dinosaur' } });
      const el = find<HTMLAudioElement>(dom, 'audio');

      expect(el.getAttribute('aria-label')).toBe('Roar sample');
      expect(el.hasAttribute('aria-labelledby')).toBe(false);
      expect(el.getAttribute('aria-description')).toBe('A dinosaur');
    });

    it('sets the weight as flex', async () => {
      const dom = await render({ ...audio, weight: 3 });

      expect(allElements(dom).some((el) => el.style.flex.startsWith('3'))).toBe(true);
    });
  });
});
