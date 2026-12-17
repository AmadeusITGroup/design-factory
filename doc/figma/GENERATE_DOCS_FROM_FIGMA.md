# Generate Component Documentation from Figma

This guide explains how to use the **documentation-from-figma** skill to generate or update Design Factory component documentation pages directly from Figma design specs.

The skill reads a Figma selection, extracts design specifications (anatomy, variants, Do/Don'ts, interactions, sizes, etc.), enhances them with best practices, writes portal-ready markdown files, exports images, and syncs the enhancements back to the Figma file.

![Workflow](./figma-to-md.svg)

## Prerequisites

The skill depends on two MCP servers that must be installed and connected:

| MCP Server                      | Purpose                                                                           | Type                                 |
| ------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------ |
| **Figma Remote MCP** (by Figma) | Read-only access to Figma files: screenshots, metadata, design context, variables | HTTP                                 |
| **figma-I/O-MCP** (internal)    | Write access to Figma: create/edit elements, export images, update text           | stdio (via Figma plugin + WebSocket) |

## Installation

### 1. Figma Remote MCP

This is Figma's official MCP server. You can choose between two options: a remote HTTP server hosted by Figma, or a local server you run yourself.

This repo has it already configured in `.vscode/mcp.json` for easy use with GitHub Copilot and Claude Code in VS Code.

### 2. figma-I/O-MCP

This is an internal MCP server that communicates with a Figma plugin via WebSocket. It requires a local MCP server and a Figma plugin.

#### 2a. Install the Figma plugin

1. Open the **Figma Desktop App**
2. Go to **Menu > Plugins > Development > Import plugin from manifest**
3. Select the `plugin/manifest.json` from the figma-I/O-MCP repository
4. Run the plugin from the Plugins menu
5. Click **Connect** in the plugin UI to establish the WebSocket connection
6. Click **Scan Components in Current File** to discover your component library

#### 2b. Configure the MCP server

The MCP server can be installed via the published npm package (recommended) or from a local build.

As for the figma MCP server, it is pre-configured in `.vscode/mcp.json` for easy use with GitHub Copilot and Claude Code in VS Code.

> [!IMPORTANT]
> The Figma plugin must be running and connected before the AI agent can use figma-I/O-MCP tools. If tools return connection errors, open the plugin in Figma and click **Connect**.

## Usage

### With Claude Code

Invoke the skill directly by typing the slash command, followed by the Figma URL:

```
/documentation-from-figma https://www.figma.com/design/<fileKey>/<fileName>?node-id=<nodeId>&m=dev
```

Or describe the task in natural language — Claude will detect the skill automatically:

```
Update the dropdown guidelines with the content in https://www.figma.com/design/...?node-id=1764-3435&m=dev
```

```
Create guidelines for the sidenav component based on this Figma page: https://www.figma.com/design/...
```

### With GitHub Copilot

GitHub Copilot does not support Claude Code skills natively, but you can achieve the same result by referencing the skill file as context. In Copilot Chat, use:

```
@workspace Based on the instructions in .claude/skills/documentation-from-figma/SKILL.md, update the dropdown guidelines using this Figma URL: https://www.figma.com/design/...?node-id=1764-3435&m=dev
```

Or with Copilot Agent mode, paste the Figma URL and ask:

```
Follow the workflow described in .claude/skills/documentation-from-figma/SKILL.md to generate the guidelines for the dropdown component from this Figma selection: https://www.figma.com/design/...
```

> [!TIP]
> For best results with Copilot, include the skill file as context so the agent follows the correct structure, enhancement checklist, and Figma sync steps.

## What the skill does

The workflow runs in five steps:

1. **Understand the component** — reads existing portal docs, component source code, SCSS styles, and the Figma selection
2. **Determine scope** — identifies which pages to create or update (`guidelines.md`, `overview.md`, `accessibility.md`)
3. **Enhance the content** — enriches Figma text with best practices, keyboard interactions, decision criteria, and additional Do/Don'ts
4. **Write the markdown** — creates the portal MD file with exported WebP images and custom tags (`<df-md-dos>`, `<df-md-donts>`, `<df-md-alert>`, etc.)
5. **Update Figma** — pushes all enhancements back to the Figma file text nodes so it stays in sync as the single source of truth

When writing portal Markdown, give long or multi-paragraph `<df-md-alert>` blocks a concise `title` that tells readers what the alert is about. Short, single-sentence callouts can stay untitled.

```html
<df-md-alert type="info" title="Where each navigation level belongs">
  Keep first-level destinations in TopNav and use SideNav for deeper levels. Use Scrollspy when readers need to jump
  between sections on a long page.
</df-md-alert>
```

## Output

For a component named `dropdown`, the skill produces:

```
projects/portal/portal-app/pages/components/dropdown/
  guidelines.md          # The generated guidelines page

projects/portal/portal-app/assets/img/components/dropdown/guidelines/
  anatomy.webp           # Exported and converted images from Figma
  variant-basic.webp
  variant-split.webp
  ...
```

## Troubleshooting

| Problem                            | Solution                                                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `figma_export_image` returns empty | Make sure the Figma plugin is running and connected. Check the plugin UI for connection status.                    |
| MCP tools not found                | Run `/mcp` in Claude Code to reconnect MCP servers, or restart the Figma plugin.                                   |
| Port 5173 already in use           | The `start.sh` wrapper handles this automatically. If using a fixed port, pick a different one with `--port 5174`. |
