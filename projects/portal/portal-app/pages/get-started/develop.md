---
title: 'Develop'
order: 1
noActions: true
editable: false
description: 'Your starting point for building consistent, accessible Amadeus experiences.'
---

This page is the developer entry point for using, upgrading, and contributing to Design Factory.

# What You Can Install

Design Factory is split into packages so you can adopt only what you need:

<table class="table md-dependency-table">
	<thead>
		<tr>
			<th>Package</th>
			<th>Purpose</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td><code>@design-factory/angular</code></td>
			<td>Includes next-generation Angular components.</td>
		</tr>
		<tr>
			<td><code>@design-factory/styles</code></td>
			<td>Contains global styles, utilities, and SCSS assets.</td>
		</tr>
		<tr>
			<td><code>@design-factory/tokens</code></td>
			<td>Includes the Design Tokens that empower the Design System.</td>
		</tr>
		<tr>
			<td><code>@design-factory/stylelint-plugins</code></td>
			<td>Provides Stylelint plugins for token validation to ensure CSS custom properties and Sass variables reference valid Design Factory tokens.</td>
		</tr>
	</tbody>
</table>

# Install In Your Angular App

Use schematics for first-time setup.

```bash
ng add @design-factory/angular
```

If your workspace has multiple apps:

```bash
ng add @design-factory/angular --project <your-angular-project>
```

To include the AI assistant setup with Design Factory docs and rules run:

```bash
ng generate @design-factory/angular:ai-rules
```

# Include DF Styling

When you run `ng add`, the schematic tries to append DF styles automatically in your app global stylesheet.

If your project does not have a standard global stylesheet, add the import manually.

In `src/styles.scss`:

```scss
@use '@design-factory/styles/bundle';
```

If your app uses `src/styles.css` instead, use `@import '@design-factory/styles/bundle';` in that file.

# Upgrade Existing Installations

For standard upgrades, use Angular update schematics:

```bash
ng update @design-factory/angular
```

After upgrading to Design Factory 22, follow the [component migration guide](/get-started/migrate) to move legacy
components to their replacements in `@design-factory/angular`.

Before upgrading:

- Read the [Release notes](/whats-new/release-notes/) for breaking changes.
- Keep Angular version compatibility in mind (see dependency matrix below)

# Dependencies

For the current major release v23 make sure the following dependency versions are honored:

<table class="table">
	<thead>
		<tr>
			<th>Dependency</th>
			<th>Supported Version</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>
				<span class="md-icon-label">
					<df-md-icon-button class="me-2" href="https://angular.dev/" src="assets/img/home/svg/logo_angular.svg" aria-label="Angular logo"></df-md-icon-button>
					<span>Angular</span>
				</span>
			</td>
			<td class="align-middle">22.x</td>
		</tr>
		<tr>
			<td>
				<span class="md-icon-label">
					<df-md-icon-button class="me-2" href="https://getbootstrap.com/" src="assets/img/home/svg/logo_bootstrap.svg" aria-label="Bootstrap logo"></df-md-icon-button>
					<span>Bootstrap CSS</span>
				</span>
			</td>
			<td class="align-middle">5.3.9</td>
		</tr>
	</tbody>
</table>

Reference points:

- Official support matrix: [README.md](https://github.com/AmadeusITGroup/design-factory/blob/main/README.md#dependencies)

# Contributing

For contribution workflow, ticketing expectations, pull requests, and commit conventions, see:

- [Contribution guide](/get-started/contribute)
- [CONTRIBUTING.md](https://github.com/AmadeusITGroup/design-factory/blob/main/CONTRIBUTING.md)

# Connect With The Community

<div class="row row-cols-1 row-cols-xl-2 g-6">

<df-md-card variant="subtle-highlight-icon" icon="fa-messages" title="Teams channel">
Ask developer questions and follow announcements.
<df-md-button appearance="outline" href="https://teams.microsoft.com/l/channel/19%3A064110bf4e4c41ba8e4cc05e43d4b809%40thread.skype/Developer%20Support?groupId=1ff908fc-ef5f-4666-8c63-b564173731d0&tenantId=b3f4f7c2-72ce-4192-aba4-d6c7719b5766">Join Teams (Amadeus only)</df-md-button>
</df-md-card>

<df-md-card variant="subtle-highlight-icon" icon="fa-code" title="GitHub">
Browse source code, open issues and pull requests.
<df-md-button appearance="outline" href="https://github.com/AmadeusITGroup/design-factory">Go to GitHub repository</df-md-button>
</df-md-card>

</div>
