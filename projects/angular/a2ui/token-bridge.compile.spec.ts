import { describe, expect, it } from 'vitest';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { existsSync } from 'node:fs';
import * as sass from 'sass';

const tryDir = dirname(fileURLToPath(import.meta.url));
const bridgeDir = existsSync(join(tryDir, 'test-fixtures/token-bridge.spec-fixture.scss'))
  ? join(tryDir, 'test-fixtures')
  : join(process.cwd(), 'test-fixtures');
// The test builder bundles specs into a temporary directory, so source-relative paths only work from cwd (the project dir).
const stylesDir = existsSync(join(tryDir, 'styles/components/_button.scss'))
  ? join(tryDir, 'styles')
  : join(process.cwd(), 'styles');

describe('a2ui token-bridge.scss', () => {
  it('compiles and aliases shared A2UI variables to DF tokens under .df-a2ui-theme', () => {
    const result = sass.compile(join(bridgeDir, 'token-bridge.spec-fixture.scss'));
    const css = result.css;
    expect(css).toContain('.df-a2ui-theme');
    expect(css).toContain('--a2ui-color-primary: var(--df-color-primary-main-default-background)');
    expect(css).toContain('--a2ui-spacing-m: var(--df-spacing-3)');
    expect(css).toContain('--a2ui-font-size-m: var(--df-typo-sizing-default)');
  });
});

describe('a2ui button text color forwarding', () => {
  it('forwards the DF button foreground into the Text shadow root for every state and appearance', () => {
    const css = sass.compile(join(stylesDir, 'components/_button.scss')).css;
    // currentColor follows the DF button color (enabled, hover and per-appearance disabled).
    expect(css).toMatch(/\.df-a2ui-theme \.df-btn\s*{[^}]*--_a2ui-text-color:\s*currentColor/i);
    // The caption variant reads its own property, which must follow the button foreground too.
    expect(css).toMatch(/\.df-a2ui-theme \.df-btn\s*{[^}]*--a2ui-text-caption-color:\s*currentColor/i);
    // No fixed solid disabled foreground may be forced on borderless (text appearance) buttons.
    expect(css).not.toContain('--df-button-solid-basic-color-disabled-foreground');
  });
});
