import { describe, expect, it } from 'vitest';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { existsSync } from 'node:fs';
import * as sass from 'sass';

const tryDir = dirname(fileURLToPath(import.meta.url));
const bridgeDir = existsSync(join(tryDir, 'test-fixtures/token-bridge.spec-fixture.scss'))
  ? join(tryDir, 'test-fixtures')
  : join(process.cwd(), 'test-fixtures');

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
