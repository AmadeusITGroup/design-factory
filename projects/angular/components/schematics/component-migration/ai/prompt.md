Please finish the Design Factory component migration in my current working tree.

The deterministic Design Factory migration schematics have already run.

## Inputs

Use my current working tree and current git diff as the migration source of truth.

Before editing, read the applicable non-style sections of every generated component guide under `.df-migration/`, for
example `.df-migration/button/guide.md`.

Use the installed package source code as the API and behavior source of truth when it is available. In workspaces with
more than one `node_modules`, use the package instance that the migrated project would resolve, preferring the closest
applicable `node_modules` from the project or workspace path:

- legacy components and schematics: `node_modules/@design-factory/design-factory`;
- legacy ng-bootstrap behavior: `node_modules/@ng-bootstrap/ng-bootstrap`;
- new Angular components: `node_modules/@design-factory/angular`;
- shared component behavior, when available in the installed package graph: `node_modules/@design-factory/*`.

If there is any doubt about how a legacy or new component works, or if a migration decision depends on component
behavior, inspect the actual implementation and TypeScript declaration files before editing. If the relevant package
source is not available locally, use the available typings and generated guides, leave cases that depend on unknown
behavior unresolved, and report the missing source in the final summary.

The deterministic migration may have:

- rewritten safe mechanical template and TypeScript usages;
- added standalone imports;
- added `TODO(df-migration ...)` comments for cases that need AI or manual review.

## Rules

- Treat all existing staged, unstaged, and untracked changes as intentional migration output or user context. Preserve
  them and unrelated behavior unless they are clearly incorrect.
- Work only in the unstaged working tree. Never change the Git index, existing staged snapshot, commits, branches,
  stashes, or tags. You may edit a file that has staged changes, but every AI edit must appear only in the unstaged diff.
  Use Git commands only for read-only inspection.
- Resolve only component migrations that have generated guides under `.df-migration/` unless I explicitly ask for a
  broader or narrower scope, and prefer small local edits over broad refactors.
- Follow the generated guides and resolve API or behavior questions from component source code and typings, not
  assumptions.
- Do not run formatters or reformat files globally. Limit formatting-only edits to migration-touched lines.
- Do not migrate unit tests, e2e tests, page objects, snapshots, or test-only selectors unless I explicitly ask for test
  migration. If tests still reference legacy component selectors or CSS classes, or no longer match source signatures
  you changed, report them as follow-up work instead of adding compatibility code to the source.
- Ignore `TODO(df-migration <component>.style): [human] ...` comments. Do not investigate, resolve, remove, or edit them,
  and do not modify stylesheet files.
- Resolve every `TODO(df-migration ...)` that is not marked `[human]`. Leave one unresolved only when it needs a product,
  design, or behavior decision that the code, guides, and package source cannot answer, and give the reason for each
  unresolved TODO in the final summary.
- Remove a `TODO(df-migration ...)` only after resolving it. Always preserve `[human]` TODOs and anything a guide marks
  for preservation or exclusion. You may still improve code around a `[human]` TODO when the guide and intent make the
  change safe.
- Preserve custom classes, event handlers, ARIA attributes, router directives, form attributes, and test selectors unless
  the component guide explicitly says to change them.
- Remove old imports only after confirming that they are unused, and remove empty import declarations.

## Suggested Workflow

1. Inspect the existing changes using read-only Git commands.
2. Read the relevant non-style guide sections and find non-style TODOs or remaining legacy APIs.
3. Make the smallest changes needed to finish the migration.
4. Run the narrowest useful validation for the touched files or projects.
5. Confirm that the staged diff is unchanged and every AI edit is unstaged.
6. Report each unresolved non-`[human]` TODO with its reason, known remaining legacy usages, affected tests, and
   validation results.

## Validation

Use validation commands already defined by the client project. Validation is best effort: if a command fails, report the
command and the relevant failure summary, but do not assume the whole migration is invalid.

Prefer narrow TypeScript compilation or typecheck commands for the touched project when available. Run narrow build,
unit, or e2e commands only when the command is clear and appropriately scoped. If a full build is broad, slow, or known
to fail for unrelated reasons, do not run it unless I explicitly ask.

Only fix validation failures that are clearly caused by the component migration and are in migration-owned source files.
Do not fix unrelated failures, and do not update tests/page objects unless I explicitly ask for test migration.
