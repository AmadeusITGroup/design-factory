import { defineConfig } from '@playwright/test';
import angularConfig, { type ComponentTestOptions } from './playwright.config';
import reactComponents from './react-components.json';

const CI = process.env['CI'];

export default defineConfig<ComponentTestOptions>({
  ...angularConfig,
  // Angular owns the references; React only verifies them.
  snapshotPathTemplate: `{testDir}/${CI ? '_snapshots' : '_local'}/angular/{testFileDir}/{arg}{ext}`,
  updateSnapshots: 'none',
  expect: {
    ...angularConfig.expect,
    toMatchAriaSnapshot: {
      pathTemplate: '{testDir}/_a11y/angular/{testFileDir}/{arg}{ext}'
    }
  },
  projects: [
    {
      name: 'react',
      testMatch: reactComponents.map((component) => `**/${component}/**/*.spec.ts`),
      grepInvert: /@legacy|@angular/,
      use: {
        legacy: false,
        baseURL: `http://localhost:${process.env['REACT_PORT'] || '4202'}`
      }
    }
  ]
});
