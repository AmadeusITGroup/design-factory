import { dirname, relative, resolve } from 'path';

const DEFAULTS = {
  'design-factory': 'node_modules/@design-factory/design-factory/.ai',
  angular: 'node_modules/@design-factory/angular/.ai'
} as const;

export function resolveAiDocsPath(projectRoot: string, pkg: 'design-factory' | 'angular'): string {
  try {
    const pkgJson = require.resolve(`@design-factory/${pkg}/package.json`);
    return relative(projectRoot, resolve(dirname(pkgJson), '.ai'));
  } catch {
    return DEFAULTS[pkg];
  }
}

export function generateRuleContent(legacyPath: string, angularPath: string): string {
  return `## Design Factory – AI Rules

When working on UI components or styles in this project, follow these rules:

1. **Read the Design Factory documentation** before writing UI code. There are TWO documentation bundles:
   - New components (preferred): \`${angularPath}/index.md\` (from \`@design-factory/angular\`)
   - Legacy/older components: \`${legacyPath}/index.md\` (from \`@design-factory/design-factory\`)
2. **Always PREFER components from \`@design-factory/angular\`.** If a component exists in both bundles, use the \`@design-factory/angular\` one.
3. **Heed deprecation banners.** A legacy component doc starting with a **CRITICAL — DEPRECATED COMPONENT** banner MUST NOT be used for new work; follow its banner to the replacement in \`@design-factory/angular\`.
4. **For a specific component**, read its docs directory in the relevant bundle:
   - API (selectors, inputs, outputs, methods): \`{bundle}/docs/components/{name}/api.md\`
   - Usage and examples: \`{bundle}/docs/components/{name}/developer.md\`, \`examples.md\`
   - Guidelines: \`{bundle}/docs/components/{name}/overview.md\` and \`guidelines.md\`
   - Demo HTML + TypeScript: \`{bundle}/docs/demos/{name}/{variant}/\`
5. **Use Design Factory components** (\`df-*\` selectors) and CSS classes instead of custom implementations.
6. **Use design tokens** (CSS custom properties, e.g. \`var(--df-*)\`) instead of hard-coded values.
7. **Follow component do/don't guidelines** in the examples and guidelines docs.`;
}

export const MARKER_OPEN = '<!-- design-factory-ai-rules -->';
export const MARKER_CLOSE = '<!-- /design-factory-ai-rules -->';
/** @deprecated retained so the upgrade path can detect legacy single-marker blocks. */
export const MARKER = MARKER_OPEN;
