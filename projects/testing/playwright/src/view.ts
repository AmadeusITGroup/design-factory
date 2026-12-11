import type { Page } from '@playwright/test';

const DEFAULT_VIEWPORT_HEIGHT = 720;
const DEFAULT_BREAKPOINTS = {
  xs: 360,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1400,
  xxxl: 1600
};

export type Media = keyof typeof DEFAULT_BREAKPOINTS;
export type Theme = 'light' | 'dark';

export type ViewOptions = {
  media?: Media;
  height?: number;
  rtl?: boolean;
  theme?: Theme;
};

export type ViewContext = Required<Pick<ViewOptions, 'media' | 'rtl' | 'theme'>>;

type RuntimeThemeDirection = {
  theme: Theme;
  dir: 'ltr' | 'rtl';
};

export const createSetView =
  (page: Page, viewContext: ViewContext): ((viewOptions: ViewOptions) => Promise<void>) =>
  async ({ media, height = DEFAULT_VIEWPORT_HEIGHT, rtl, theme }: ViewOptions) => {
    // Update view context
    viewContext.media = media ?? viewContext.media;
    viewContext.rtl = rtl ?? viewContext.rtl;
    viewContext.theme = theme ?? viewContext.theme;

    // Set viewport size
    const width = DEFAULT_BREAKPOINTS[viewContext.media] + 1;
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });

    // Keep the current document in sync so setView can be used after navigation.
    const runtimeThemeDirection: RuntimeThemeDirection = {
      theme: viewContext.theme,
      dir: viewContext.rtl ? 'rtl' : 'ltr'
    };

    await page.evaluate(({ theme, dir }: RuntimeThemeDirection) => {
      document.documentElement.setAttribute('data-df-theme', theme);
      document.documentElement.setAttribute('dir', dir);
    }, runtimeThemeDirection);
  };
