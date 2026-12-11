# @design-factory/angular-e2e-app

SSR test app used by component e2e tests and local verification.

## Commands

- `npm run generate-routes` - generates routes from the `src/app/routes` folder
- `npm run start` - starts local dev server at 4201
- `npm run start:ssr` - builds everything and starts local SSR server at 4201

## Notes

- Routes are generated to simplify adding new test components in `/routes` folder. Convention is `a.b.c.ts` -> `a/b/c`
  route.
- The SSR server is the default target for `components-e2e` in CI.
