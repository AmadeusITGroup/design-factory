---
title: 'Angular Components v22'
description: 'Migrate legacy components from @design-factory/design-factory to their replacements in @design-factory/angular.'
editable: false
---

Components from `@design-factory/design-factory` are gradually being deprecated in favor of the new components available
in `@design-factory/angular`. This guide explains how to move from the legacy components to their new replacements—for
example, from the **legacy Alert** (`<ngb-alert>`) to the
[new DF Alert](/components/alert) (`<df-alert>`).

See [What You Can Install](/get-started/develop#what-you-can-install) for an overview of the packages Design Factory
maintains and delivers.

The migration combines deterministic schematics with an AI-assisted review. Keeping the output of these two phases
separate makes each set of changes easier to understand and validate. You do not need to migrate every component at
once; the migration can be completed one component at a time.

# Prepare And Scan

Before scanning, follow the [upgrade guidance](/get-started/develop#upgrade-existing-installations) to make sure your
application uses Design Factory 22 and has `@design-factory/angular` installed. Updating the legacy package to version 22
installs the matching Angular package automatically:

```bash
ng update @design-factory/design-factory
ng generate @design-factory/angular:component-migration
```

If your application already uses Design Factory 22 but does not have the Angular package, install it with
`ng add @design-factory/angular` before running the scan.

The component migration scan reports legacy usages for every supported component without changing any files.

Use `--project <project>` to select an application in a multi-project workspace, or `--all` to scan every buildable
application.

# Run Component Migrations

Run the migration schematic for each component found by the scan:

```bash
ng generate @design-factory/angular:migrate-<component>
```

Add `--scan` to report usages of that component without changing any files. The `--project` and `--all` options are also
available for individual component migrations.

Although you can run several component migrations before starting the AI-assisted phase, it is usually easier to migrate
and validate one component at a time. Some components are best migrated before others, so start with smaller,
foundational components before moving to larger, composite components.

Each schematic makes deterministic changes and, when it finds legacy usages, generates instructions in `.df-migration`.
Review these changes before starting the AI-assisted phase. You can stage the approved changes together with
`.df-migration` to keep the deterministic output separate from the AI-assisted changes.

# Complete The AI-Assisted Migration

Start an AI tool officially supported by Amadeus from the application workspace and ask it to execute the instructions
in `.df-migration/prompt.md`. You can do this from an AI chat in VS Code or with an approved CLI tool such as Claude Code
or GitHub Copilot.

The following example uses GitHub Copilot:

```bash
copilot --autopilot -i 'Please execute the instructions in .df-migration/prompt.md.'
```

This command uses the model and reasoning effort configured in your AI tool. In GitHub Copilot CLI, you can change them
with `/model` or the `--model` and `--reasoning-effort` options.

<df-md-alert type="info" title="Model recommendation">

Use a coding model approved by your organization. Start with a balanced model and medium reasoning effort, and only move
to a more capable model or higher reasoning effort if the migration requires it. Top-tier models consume significantly
more tokens without being necessary for these constrained, guide-driven migrations.

</df-md-alert>

# Review And Validate

<df-md-alert type="warning" title="Migration results require validation">

The migration cannot guarantee that your application will compile or run afterward. Always review the changes and
complete the relevant build, test, and runtime validation for your project.

</df-md-alert>

- Review the AI-assisted changes before staging them.
- Resolve or acknowledge every `TODO(df-migration ...)` and preserve `[human]` TODOs for human verification.
- Build or type-check the affected applications and run the relevant tests.
- Visually inspect the affected applications and flows to verify every migrated component.
- Pay particular attention to custom style overrides. Ideally, avoid overriding the default component styles; when an
  override is necessary, verify it across all relevant states and screen sizes.
- If anything is unclear,
  [contact the Design Factory team in the Developer Support channel](https://teams.microsoft.com/l/channel/19%3A064110bf4e4c41ba8e4cc05e43d4b809%40thread.skype/Developer%20Support?groupId=1ff908fc-ef5f-4666-8c63-b564173731d0&tenantId=b3f4f7c2-72ce-4192-aba4-d6c7719b5766)
  or [open an issue](https://github.com/AmadeusITGroup/design-factory/issues/new?template=1-bug_dev.yml).
