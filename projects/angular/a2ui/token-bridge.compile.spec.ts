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
const stylesDir = existsSync(join(tryDir, 'styles/components/_text.scss'))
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

  it('keeps the Text margin reset of upstream and DF buttons', () => {
    const css = sass.compile(join(stylesDir, 'components/_text.scss')).css;
    expect(css).toContain(':not(:where(.a2ui-button *, .df-btn *))');
    expect(css).toContain('--_a2ui-text-margin: var(--a2ui-text-margin)');
  });
});
