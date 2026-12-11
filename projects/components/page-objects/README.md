<h1 align="center">Amadeus Design Factory Page Objects</h1>

Design Factory is the open-source Amadeus Design System for building travel digital experiences faster.  
Build with responsive and accessible tokens, components and patterns, backed by guidelines for consistent experiences at scale.

`@design-factory/page-objects` provides reusable Playwright page objects for testing Design Factory components.

[Design Factory on GitHub](https://github.com/AmadeusITGroup/design-factory)

Install alongside Playwright:

```sh
npm install --save-dev @design-factory/page-objects @playwright/test
```

Import page objects from the package's single entry point:

```ts
import { DfAccordionPO } from '@design-factory/page-objects';

const accordion = new DfAccordionPO(page);
await accordion.waitLoaded();
```

## License

This package is licensed under the [BSD 3-Clause License](https://github.com/AmadeusITGroup/design-factory/blob/main/LICENSE).
