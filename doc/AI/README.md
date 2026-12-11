# AI Documentation for Design Factory

This document describes the architecture, design decisions, and rationale behind the AI documentation feature that ships with the `@design-factory/design-factory` and `@design-factory/angular` packages.

## Overview

Design Factory generates and ships a `.ai/` folder inside its npm package containing structured, AI-optimized documentation for every component, design token, and foundation. A companion Angular schematic (`ai-rules`) injects instructions into AI coding assistants (Claude, Codex, GitHub Copilot) so they know where to find and how to use these docs.

The goal: **any AI agent working on a project that uses Design Factory should automatically discover and follow the design system's rules, components, and tokens — without the developer having to explain them manually.**

![Architecture diagram](diagram.svg)

## Architecture

The feature has two distinct parts:

### 1. Documentation generation pipeline (`scripts/generate-ai-docs.ts`)

A build-time script that reads from the portal's source-of-truth and produces a self-contained `.ai/` folder:

```
Portal sources                        Generated output
─────────────────                     ──────────────────
pages/components/{slug}/*.md    →     .ai/docs/components/{slug}/*.md
portal/demos/src/{component}/   →     .ai/docs/demos/{slug}/{variant}/*.ts|html
pages/foundations/*.md          →     .ai/foundations.md
tokens/figma/t0.json, t1.json  →     .ai/design-tokens.md
                                      .ai/index.md (component catalog)
```

**Key transformations during generation:**

- **Custom tag stripping** — Portal markdown uses custom HTML tags (`<df-demo-*>`, `<df-md-dos>`, `<df-md-donts>`, `<df-md-col-2>`, etc.) for layout in the web portal. These are meaningless to an AI agent and are stripped or transformed into plain markdown headings and bullet lists.
- **Demo tag resolution** — `<df-demo-{name}-wrapped>` tags are replaced with section headings and links to the actual demo source code, so the AI can read real working examples.
- **Internal link rewriting** — Absolute portal routes (e.g., `/components/button`) are rewritten to relative markdown paths that work within the `.ai/` folder structure.
- **Token JSON to markdown** — Figma token JSON files (T0 palette, T1 theme, T2 general) are parsed and rendered into a structured reference document explaining the 4-tier token architecture with CSS variable patterns.
- **API doc generation** — Angular component metadata (selectors, `@Input()`, `@Output()`) is extracted from TSDoc and rendered as markdown tables.

### 2. Consumer-facing schematic (`projects/angular/components/schematics/ai-rules/`)

An `ng generate` schematic that downstream projects run from the next-generation Angular package to configure their AI assistants:

```
ng generate @design-factory/angular:ai-rules
```

This creates or updates two files:

| File        | AI Tools                     | Format                            |
| ----------- | ---------------------------- | --------------------------------- |
| `AGENTS.md` | Claude, Codex, Copilot, etc. | Markdown with HTML comment marker |

`AGENTS.md` is the standard instructions file recognized by all major AI coding tools.

The schematic is idempotent — running it twice won't duplicate content, thanks to an HTML comment marker (`<!-- design-factory-ai-rules -->`).

## Output structure

```
.ai/
├── index.md                              # Component catalog (56 components)
├── design-tokens.md                      # 4-tier token reference (T0–T3)
├── foundations.md                         # Typography, spacing, grid, data-viz
└── docs/
    ├── components/{slug}/
    │   ├── {slug}.md                     # Frontmatter (title, description, links)
    │   ├── examples.md                   # Transformed demos with do/don't
    │   ├── module.md                     # Angular import instructions
    │   ├── overview.md                   # Component overview
    │   ├── guidelines.md                 # Usage guidelines
    │   ├── accessibility.md              # Accessibility guidance
    │   └── api.md                        # Selectors, inputs, outputs
    └── demos/{slug}/{variant}/
        ├── {component}-{variant}.ts      # Demo component source
        └── {component}-{variant}.html    # Demo template
```

## Design decisions

### Why ship docs inside the npm package?

**Decision:** The `.ai/` folder is included in the published npm package via `ng-package.json` assets.

**Alternatives considered:**

- **External URL / hosted docs** — AI agents would need network access and couldn't work offline. Many corporate environments have restricted network access. Fetching docs on every prompt would add latency.
- **Generate at consumer side** — The consumer would need the portal sources and generation tooling. This leaks internal build complexity and creates version-mismatch risks.
- **README-only approach** — A single README can't cover 56 components with APIs, examples, and do/don't rules at the level of detail an agent needs. Agents work better with structured, navigable files they can selectively read.

**Why this works:** The docs ship as plain markdown files alongside the library code. They're versioned with the package, require no network access, and any AI tool that can read files can use them. When a developer upgrades the package, the docs update automatically.

### Why transform portal markdown instead of writing separate AI docs?

**Decision:** The generation script reads portal pages and demo sources, transforming them into AI-friendly markdown rather than maintaining a parallel documentation set.

**Rationale:**

- **Single source of truth** — The portal is already the canonical documentation. Maintaining separate AI docs would inevitably drift out of sync.
- **Automatic coverage** — When a new component is added to the portal, it automatically appears in the AI docs on the next generation run.
- **Custom tags are the only problem** — The portal content is already well-structured markdown. The only issue is custom HTML tags used for portal-specific layout (two-column grids, demo embedding, do/don't styling). Stripping these is a well-defined, mechanical transformation.

### Why a schematic instead of a postinstall script?

**Decision:** Consumers run `ng generate @design-factory/angular:ai-rules` explicitly rather than having the rules injected automatically via a postinstall hook.

**Rationale:**

- **Explicit opt-in** — Not every project wants AI rules injected. The schematic lets teams choose when and whether to adopt this.
- **Postinstall is unreliable** — Many projects and CI systems disable postinstall scripts for security (`--ignore-scripts`). A schematic is the Angular-idiomatic way to scaffold project configuration.
- **Transparency** — The schematic creates visible files that developers can review, customize, and commit. There's no hidden side effect during `npm install`.

### Why use `require.resolve` for the docs path?

**Decision:** The `@design-factory/angular` schematic resolves both package locations at runtime using `require.resolve('@design-factory/angular/package.json')` and `require.resolve('@design-factory/design-factory/package.json')` instead of hardcoding `node_modules/@scope/package/.ai` paths.

**Rationale:**

- **Package manager compatibility** — A hardcoded `node_modules/` path works for most package managers (npm, pnpm, yarn classic, bun) because they all create a `node_modules/@scope/package` entry (or symlink). However, `require.resolve` is the universally correct way to locate a package in Node.js — it works with every package manager including Yarn PnP.
- **No staleness risk** — Unlike copying docs locally, the resolved path points to the live package location. When the package is updated, the docs update in place.
- **Graceful fallback** — If `require.resolve` fails (e.g., the package isn't installed yet during initial setup), it falls back to the conventional `node_modules/...` path.

**Alternatives considered:**

- **Copy `.ai/` into the project** — Would go stale on library updates unless the user re-runs the schematic. This defeats the "always up-to-date" property.
- **Symlink** — A project-local symlink to the resolved path would also go stale after `npm install` rebuilds `node_modules`, and symlinks have cross-platform issues on Windows.

### Why `AGENTS.md`?

**Decision:** The schematic writes rules to `AGENTS.md` (the emerging standard recognized by Claude, Codex, Copilot, and others)

**Rationale:**

- **One file for all tools** — `AGENTS.md` is recognized by all major AI coding assistants. A single file eliminates the need to maintain tool-specific formats that all contain the same content.

### Why markdown over structured formats (JSON, YAML)?

**Decision:** All generated documentation is plain markdown, not JSON schemas or YAML configs.

**Rationale:**

- **LLMs read markdown natively** — Current AI models are trained on vast amounts of markdown. It's the format they understand best, and it allows mixing prose explanations with code examples naturally.
- **Human-readable** — Developers can open and read the `.ai/` docs directly. This makes the system debuggable and transparent.
- **No parsing required** — AI tools read the files as-is. There's no need for the agent to understand a custom schema or configuration format.

## Why plain files over MCP, skills, or sub-agents?

A design system's documentation could be exposed to AI agents through several mechanisms beyond static files. We evaluated each and chose the simplest: shipping markdown files that the agent reads directly, with rules pointing it there. Here's why.

### Why not an MCP server?

MCP (Model Context Protocol) servers expose tools that an AI agent can call during a conversation. A Design Factory MCP server could offer tools like `get_component_docs(name)` or `search_tokens(query)`. We rejected this approach for several reasons:

**Context pollution from tool definitions.** Every MCP server the agent connects to injects its tool schemas into the system prompt. A Design Factory MCP with tools for searching components, tokens, foundations, and demos would add hundreds of tokens of tool definitions to every single conversation — even those that have nothing to do with UI work. The agent pays this cost in context window space whether or not it ever calls the tools.

**Tool calls are not free.** Each MCP tool call is a round-trip: the agent must decide to call a tool, format the request, wait for the response, and then parse the result. For documentation lookup, this adds latency and token overhead compared to the agent simply reading a file it already knows the path to. File reads are a primitive every agent already has; there's no need to wrap them in a protocol layer.

**MCP is for operations, not reference material.** MCP shines when the agent needs to _do_ things — create Figma frames, run database queries, send messages. Reading documentation is fundamentally a retrieval task, not an action. The agent is already excellent at reading files and navigating directory structures. Adding an MCP intermediary adds indirection without adding capability.

**Dependency and setup burden.** An MCP server requires the consumer to install, configure, and run a separate process. It needs to be compatible with every AI tool the team uses. By contrast, markdown files in `node_modules` require zero configuration — they're just there.

**Comparison with operational MCPs:** Tools like UI Cortex (a Figma MCP) are a good fit for MCP because they perform operations the agent can't do through file reads (creating design frames, manipulating layers, reading live Figma state). Design Factory documentation has no such operational need — it's pure reference content.

### Why not a skill / prompt template?

Skills (or prompt templates) are pre-written prompt expansions that inject a multi-step workflow when triggered. For example, a "Design Factory component" skill could inject instructions like: "1. Read the component index, 2. Find the relevant component, 3. Read its API docs, 4. Read its examples, 5. Generate code following the patterns."

**Using a design system component isn't a repeatable workflow.** A skill makes sense for standardized multi-step procedures — commit workflows, PR creation, deployment checklists. But component usage is deeply contextual: sometimes the agent needs one component, sometimes five; sometimes it needs the API, sometimes just the do/don'ts; sometimes it's building from scratch, sometimes modifying existing code. A rigid step-by-step template would either be too generic to help or too specific to fit most situations.

**The agent discovers what it needs dynamically.** With the rules-and-files approach, the agent reads `index.md`, sees what components exist, and selectively reads only the docs relevant to the current task. This is the natural way an LLM operates — it follows references, reads what it needs, and ignores the rest. A skill would front-load information the agent may not need, wasting context window space.

**Skills are tool-specific.** Each AI tool has its own template or instruction system. A skill would need to be implemented separately for each tool. The `AGENTS.md` standard eliminates this fragmentation.

### Why not a sub-agent / delegated research?

Sub-agents (or spawned agents) run in a separate context to perform a task and return results. A "Design Factory research agent" could be dispatched to study the documentation and return a summary relevant to the current task.

**Component usage must happen in the main context.** The agent working on the user's code needs to see the component documentation alongside the existing codebase, the current file being edited, and the conversation history. A sub-agent operates in an isolated context — it can't see the code being written. It would return a summary, but the main agent would still need to interpret that summary against the actual code. This adds a lossy translation step.

**Parallel sub-agents create inconsistency.** If the agent is building a page that uses multiple Design Factory components and delegates each to a separate sub-agent, the results won't be coordinated. One sub-agent might use one pattern for forms while another uses a different approach for the same page. The main agent would then have to reconcile these inconsistent outputs — defeating the purpose of delegation.

**The overhead isn't justified for file reads.** Sub-agents make sense for expensive, independent research tasks — exploring a large unfamiliar codebase, analyzing CI logs, reviewing a long PR. Reading a few well-structured markdown files from a known location is fast and cheap. The overhead of spawning a sub-agent (context setup, result serialization, main agent parsing) would exceed the cost of just reading the files directly.

### Summary

| Approach         | Concern                                             | Why static files win                                         |
| ---------------- | --------------------------------------------------- | ------------------------------------------------------------ |
| MCP server       | Context pollution, tool call overhead, setup burden | Files require no tools, no server, no configuration          |
| Skill            | Too rigid for contextual usage, tool-specific       | Agent discovers what it needs dynamically from `index.md`    |
| Sub-agent        | Isolated context, inconsistent parallel results     | Component docs must be read alongside the code being written |
| **Static files** | —                                                   | Zero overhead, always available, naturally composable        |

The guiding principle: **don't add infrastructure when the agent's existing capabilities (reading files, following references) already solve the problem.** The simplest delivery mechanism — markdown files shipped in the package, with a few lines of rules pointing the agent to them — is also the most robust.

## Build and release integration

The generation pipeline is integrated into the release workflow:

1. **Development:** Run `npm run generate-ai-docs -w projects/angular/components` to preview the next-generation bundle; use `projects/design-factory` for the legacy bundle.
2. **Build:** Each package's `generate-ai-docs` wireit task is a dependency of its own `build` task. Running `npm run build` at the root automatically generates both bundles before packaging.
3. **Wireit dependency tracking:** The generation script declares its input files (portal pages, demo sources, API docs) and its dependency on `portal-app:docs` (which generates `api-docs.ts`), so wireit can skip re-generation when inputs haven't changed.

## How an AI agent uses this

![Agent setup](agent-setup.svg)

When a developer using any AI coding assistant works on a project with Design Factory:

1. The AI tool reads the rules file (`AGENTS.md`).
2. The rules instruct it to read the `.ai/` documentation before writing UI code.
3. For a specific component (e.g., building a form with a datepicker), the agent reads:
   - `docs/components/datepicker/api.md` for selectors, inputs, and outputs
   - `docs/components/datepicker/examples.md` for do/don't guidelines
   - `docs/demos/datepicker/basic/` for a working code example
   - `design-tokens.md` for the correct CSS custom properties
4. The agent produces code that uses the correct `df-*` components, design tokens, and patterns — without the developer having to explain the design system.
