import { isPlatformBrowser } from '@angular/common';
import {
  computed,
  DOCUMENT,
  effect,
  inject,
  Injectable,
  PLATFORM_ID,
  provideAppInitializer,
  Signal,
  signal,
  WritableSignal
} from '@angular/core';

/**
 * The view transition animation configuration for {@link DfThemeService}.
 *
 * @since 21.1
 */
export type DfViewTransitionAnimation<T extends string> = {
  /**
   * The setup function is called before the view transition starts. It can be used to prepare the DOM for the upcoming theme change, e.g. by adding necessary styles or classes.
   */
  setup?: () => Promise<void> | void;
  /**
   * The animation function is called after the view transition has started. It can be used to perform any necessary animations during the theme change. The function receives the theme that is being applied as an argument.
   */
  animation: (theme: T) => Promise<void> | void;
  /**
   * The cleanup function is called after the view transition has completed. It can be used to remove any temporary styles or classes added during the setup or animation phases.
   */
  cleanup?: () => Promise<void> | void;
};

/**
 * The DfThemeService is an abstract service that manages the theme state of the application.
 *
 * It provides functionality to select and apply themes, persist user preferences, and handle system theme changes.
 *
 * @since 21.1
 */
@Injectable({
  providedIn: 'root',
  useFactory: () => new DfThemeDefaultService()
})
export abstract class DfThemeService<ThemeMode extends string> {
  // The configuration of the theme service that must be provided by concrete implementations
  /**
   * An array of all available theme options. Must include at least the default light and dark themes, and optionally 'auto' if the service should support automatic theme selection based on system preferences.
   */
  abstract readonly allOptions: ThemeMode[];
  /**
   * The key used to store the user's theme preference in local storage. This is required if `syncLocalStorage` is true.
   */
  abstract readonly storageKey: string;
  /**
   * Whether to synchronize the user's theme selection with local storage. If true, the service will persist the selected theme in local storage and listen for changes to update the theme across tabs/frames.
   */
  abstract readonly syncLocalStorage: boolean;
  /**
   * The view transition animation configuration. If provided, the service will use the View Transitions API to animate theme changes. If not provided, theme changes will be applied immediately without animation.
   */
  abstract readonly viewTransitionAnimation: DfViewTransitionAnimation<Exclude<ThemeMode, 'auto'>> | undefined;

  private readonly document = inject(DOCUMENT);
  private readonly preferred: WritableSignal<ThemeMode>;
  private readonly system: WritableSignal<Exclude<ThemeMode, 'auto'>>;
  private readonly toApply: Signal<Exclude<ThemeMode, 'auto'>>;
  protected readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /**
   * The currently selected theme option by the user.
   */
  readonly selected: Signal<ThemeMode>;

  /**
   * The currently applied theme. This signal is triggered after the view transition has started.
   */
  readonly applied: WritableSignal<Exclude<ThemeMode, 'auto'>>;

  private themeApplied = false;

  constructor(
    /**
     * The default light theme.
     */
    // eslint-disable-next-line @angular-eslint/prefer-inject
    private readonly defaultLight: Exclude<ThemeMode, 'auto'>,
    /**
     * The default dark theme.
     */
    // eslint-disable-next-line @angular-eslint/prefer-inject
    private readonly defaultDark: Exclude<ThemeMode, 'auto'>
  ) {
    let defaultMode: Exclude<ThemeMode, 'auto'> = defaultLight;
    if (this.isBrowser) {
      defaultMode = window.matchMedia('(prefers-color-scheme: dark)').matches ? defaultDark : defaultLight;
    }
    this.preferred = signal<ThemeMode>(defaultMode);
    this.system = signal<Exclude<ThemeMode, 'auto'>>(defaultMode);
    this.applied = signal<Exclude<ThemeMode, 'auto'>>(defaultMode);

    this.selected = computed(() =>
      this.allOptions.includes(this.preferred())
        ? this.preferred()
        : this.allOptions.includes('auto' as ThemeMode)
          ? ('auto' as ThemeMode)
          : defaultMode
    );
    this.toApply = computed(() => {
      const selected = this.selected();
      return selected === 'auto' ? this.system() : (selected as Exclude<ThemeMode, 'auto'>);
    });
  }

  protected init() {
    if (this.isBrowser) {
      // System theme preference change handling
      if (this.allOptions.includes('auto' as ThemeMode)) {
        window
          .matchMedia('(prefers-color-scheme: dark)')
          .addEventListener('change', (event) => this.system.set(event.matches ? this.defaultDark : this.defaultLight));
      }

      // Local storage handling
      if (this.syncLocalStorage) {
        this.preferred.set(window.localStorage.getItem(this.storageKey) as ThemeMode);
        effect(() => window.localStorage.setItem(this.storageKey, this.selected()));

        // Updates the theme across tabs/frames
        // Note: it is raised only in "other" tabs/frames, not the one that changes the storage
        window.addEventListener('storage', ({ key, newValue }) => {
          if (key === this.storageKey) {
            this.preferred.set((newValue as ThemeMode) ?? 'auto');
          }
        });
      }

      // In the browser - apply with animation (maybe)
      effect(() => void this.applyThemeWithAnimation(this.toApply()));
    } else {
      if (this.allOptions.includes('auto' as ThemeMode)) {
        this.preferred.set('auto' as ThemeMode);
      }
      // on the server - just apply directly
      effect(() => this.applyTheme(this.toApply()));
    }

    // valid selected theme and actually applied theme

    this.applied.set(this.toApply());
  }

  setTheme(theme: ThemeMode) {
    this.preferred.set(theme);
  }

  private applyTheme(theme: Exclude<ThemeMode, 'auto'>) {
    this.document.documentElement.setAttribute('data-df-theme', theme);
    this.themeApplied = true;
    this.applied.set(theme);
  }

  private async applyThemeWithAnimation(theme: Exclude<ThemeMode, 'auto'>) {
    // Use View Transitions API if available and user has not requested reduced motion
    if (
      !this.themeApplied ||
      !this.viewTransitionAnimation ||
      !this.document.startViewTransition ||
      window.parent !== window ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      this.applyTheme(theme);
      return;
    }

    const { setup, animation, cleanup } = this.viewTransitionAnimation;

    if (setup) {
      await setup();
    }

    try {
      const viewTransition = this.document.startViewTransition(() => this.applyTheme(theme));
      await viewTransition.ready;
      await animation(theme);
      await viewTransition.finished;
    } catch {
      this.applyTheme(theme);
    } finally {
      if (cleanup) {
        await cleanup();
      }
    }
  }
}

/**
 * The modes supported by the {@link DfThemeDefaultService}.
 *
 * @since 21.1
 */
export type DfThemeDefaultMode = 'auto' | 'light' | 'dark';
/**
 * The storage key used by the {@link DfThemeDefaultService} to persist the user's theme selection in local storage.
 *
 * @since 21.1
 */
export const DF_THEME_DEFAULT_STORAGE_KEY = 'df-theme';

/**
 * The default {@link DfThemeService} implementation.
 *
 * - It supports the modes `auto`, `light` and `dark`, and uses local storage to persist the user's selection.
 * - It provides a cross fade transition when changing themes.
 *
 * @since 21.1
 */
@Injectable()
export class DfThemeDefaultService extends DfThemeService<DfThemeDefaultMode> {
  override readonly allOptions = ['auto', 'light', 'dark'] satisfies DfThemeDefaultMode[];
  override readonly storageKey = DF_THEME_DEFAULT_STORAGE_KEY;
  override readonly syncLocalStorage = true;

  private styleElement!: HTMLStyleElement;

  override readonly viewTransitionAnimation = {
    setup: () => {
      this.styleElement = document.createElement('style');
      this.styleElement.textContent = `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            animation: false !important;
            mix-blend-mode: normal !important;
        }
        * {
          transition: none !important;
        } 
        ::view-transition-old(root) {
          animation: fade-out 300ms ease both !important;
        }
        ::view-transition-new(root) {
          animation: fade-in 300ms ease both !important;
        }
        @keyframes fade-out {
          from { opacity: 1; }
          to   { opacity: 0; }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .df-topnav-header {
          view-transition-name: unset !important;
        }
      `;
      document.head.appendChild(this.styleElement);
    },
    animation: () => {},
    cleanup: () => {
      this.styleElement.remove();
    }
  };

  constructor() {
    super('light', 'dark');
    this.init();
  }
}

/**
 * Provides the {@link DfThemeService} and initializes it on app startup.
 *
 * This should be included in the providers array of the root module or component to ensure the theme service is available and initialized when the application starts.
 *
 * @since 21.1
 */
export const provideDfThemeService = () =>
  provideAppInitializer(() => {
    inject(DfThemeService);
  });
