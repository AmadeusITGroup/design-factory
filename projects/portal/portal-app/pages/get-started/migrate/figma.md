---
title: 'Figma Designs'
description: 'Migrate Figma Designs from one version to another using the Figma plugin, which enhance the Swap Library from Figma'
editable: false
---

The **Design System Migration** Figma plugin migrates component instances from one Design Factory library version to another. It solves problems that Figma's built-in Swap Library cannot handle: property remapping, nested component migration, variant-preserving swaps, and incomplete swaps.

<df-md-alert type="info" title="Plugin access">

The plugin is available to internal Amadeus users from the Figma Community or via the Amadeus Figma Organization. Install it from the [Design System Migration plugin page](https://www.figma.com/community/plugin/1663949373392025438/design-system-migration) or search for **Design System Migration** in the Figma plugins panel.

</df-md-alert>

# Scan Your File

Open the plugin from the Figma plugins menu. On the start screen you can scan the full file or limit the scope to a current selection.

<df-md-img alt="Plugin start screen" url="assets/img/get-started/figma-migrate-start.webp" darkurl="assets/img/get-started/figma-migrate-start-dark.webp" widthpx="480" heightpx="316"></df-md-img>

The scan detects all external component instances and groups them by library. If you closed the plugin mid-session, it will offer to resume any in-progress verification on the next open.

# Pick a Migration Path

After scanning, the plugin lists the available migration paths derived from the bundled manifest chain. Select the path that matches your source version, then click **Start the review**.

<df-md-img alt="Scan results and migration path picker" url="assets/img/get-started/figma-migrate-target-migration.webp" darkurl="assets/img/get-started/figma-migrate-target-migration-dark.webp" widthpx="480" heightpx="608"></df-md-img>

Paths marked **LATEST** target the current Design Factory release. Selecting an older starting version migrates all components in one pass, including any that are already on an intermediate version.

# Review the Mapping

The review screen lists every component the plugin will migrate, grouped by source name. Each entry shows the target component, a drift tag, and a description of what changed.

Drift tags indicate the impact level:

- **Seamless**: name-only change, no visible difference.
- **Needs Review**: the mapping was inferred heuristically rather than from the manifest. Verify the target is correct before proceeding.
- **Breaking**: the new component differs in appearance or behavior. Review these entries carefully before proceeding.

Expand any row to see the per-instance controls. For each instance you can:

- **Jump to the instance** on the canvas using the target icon next to the instance name, to inspect it in context before migrating.
- **Change the target component** if the default mapping is not correct for that specific instance.
- **Override properties** to set specific property values that will be applied on top of the defaults after the swap.
- Use **Apply to all** to propagate the chosen target and properties to every instance of the same component.

Use **Don't migrate this component** to exclude an entire component from this run.

The feedback log at the bottom lists components that could not be covered by the manifest chain. These will be skipped. You can download the log as JSON for later reference.

<df-md-col-2>
<df-md-col-item>

<df-md-img alt="Mapping review top — drift tags and per-instance controls" url="assets/img/get-started/figma-migrate-review-mapping-1.webp" darkurl="assets/img/get-started/figma-migrate-review-mapping-1-dark.webp" widthpx="479" heightpx="538"></df-md-img>

</df-md-col-item>
<df-md-col-item>

<df-md-img alt="Mapping review bottom — feedback log and Execute button" url="assets/img/get-started/figma-migrate-review-mapping-2.webp" darkurl="assets/img/get-started/figma-migrate-review-mapping-2-dark.webp" widthpx="479" heightpx="538"></df-md-img>

</df-md-col-item>
</df-md-col-2>

When you are satisfied with the mapping, click **Execute** to run the migration.

# Review the Results

After execution the plugin shows a results screen with a count of migrated, skipped, and errored instances, grouped by component.

<df-md-img alt="Migration results screen" url="assets/img/get-started/figma-migrate-review-result.webp" darkurl="assets/img/get-started/figma-migrate-review-result-dark.webp" widthpx="480" heightpx="750"></df-md-img>

For each instance you can:

- **Jump to the instance** on the canvas using the target icon, to visually verify the result in context.
- **Flag** the instance for follow-up using the flag icon.
- Add an optional note to document observations or concerns.

At the end of the session:

- Use **Rollback** to undo all changes made in this run.
- Use **Continue review later** to save the session state and resume verification in a future plugin open.
- Export the results as **MD** or **JSON** for documentation or handoff.

<df-md-alert type="warning" title="Migration results require validation">

The plugin cannot guarantee that your file will look or behave as expected after migration. Always visually inspect the migrated components, paying particular attention to breaking-change entries.

</df-md-alert>

# Get Help

If a component is not covered or the migration produces unexpected results,
[contact the Design Factory team in the Designer Support channel](https://teams.microsoft.com/l/channel/19%3Ada8d4356e6a7480894af497db220de28%40thread.skype/Designer%20Support?groupId=1ff908fc-ef5f-4666-8c63-b564173731d0&tenantId=b3f4f7c2-72ce-4192-aba4-d6c7719b5766)
