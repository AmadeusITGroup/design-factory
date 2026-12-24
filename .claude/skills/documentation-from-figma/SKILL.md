---
name: documentation-from-figma
description: Create or update Design Factory component documentation based on a Figma selection.
---

This skill requires to have Figma MCP and figma-I/O-MCP installed and configured in the workspace.

# Component Documentation Workflow from a Figma selection

You are tasked with creating or updating the **documentation** for a Design Factory component. Documentation includes the UX/design pages that appear in the Design Factory demo portal under each component's tab set.

The user will specify:

- **Component name** (e.g., "table", "sidenav", "topnav", "drawer")
- **Figma URL** (optional) — a link to the Figma design file containing a partial / complete version of the component specs

---

## Step 1: Understand the Component

1. **Read existing documentation.** Check if the component already has portal pages at:

   ```
   projects/portal/portal-app/pages/components/<component-name>/
   projects/portal/portal-app/pages/components/<component-name>.md
   ```

   Read all existing `.md` files in that directory to understand the current state.

2. **Read the component source code** in `projects/angular/<component-name>/` (for new Angular standalone components) or `projects/design-factory/` (for legacy NgModule components) to understand its API, inputs, outputs, variants, and behavior.

3. **If a Figma URL is provided**, use the Figma MCP tools (`get_design_context`, `get_screenshot`, `get_metadata`) to extract design specifications, anatomy, variants, states, interactions, and responsive breakpoints from the Figma file. This is the primary source of truth for the visual guidelines.

4. **Discover and match placeholder images to their actual frames (CRITICAL for image export).** Guidelines pages in Figma use placeholder rectangles where the real annotated screenshots will go. The actual images live as separate named frames **outside** the guidelines page, but **inside the same parent Figma section**. Follow this sub-workflow every time you need to export images:

   **a) Identify placeholders in the guidelines page.**
   Look for these patterns in the `get_metadata` or `get_design_context` output of the guidelines frame:
   - Frames or instances named `Image`, `img outside`, or `Group 2028433*`
   - Rounded rectangles (`rounded-rectangle`) with neutral or `GettyImages` background fills (these are placeholder stand-ins)
   - Frames that are visually empty inside a content section

   **b) Determine what each placeholder represents.**
   For each placeholder, read the nearby text to understand its subject:
   - The section `<text>` heading directly above it (e.g., `"Anatomy"`, `"Main variants"`)
   - A `<text>` label node that is a sibling or child of the placeholder frame (e.g., `"No items"`, `"1 to 5items"`, `"More than 5 items"`)
   - The `name` attribute of the placeholder frame itself (e.g., `name="noitems"`, `name="1to5items"`)

   **c) Scan the parent section for sibling frames.**
   Call `get_metadata` on the **parent node** of the guidelines page (the section that contains the guidelines frame as a child). This reveals all sibling frames at the same level. These siblings are the image source frames. Their names are typically a simplified, concatenated form of the section label, optionally suffixed with `_light` or `_dark` for theme variants.

   **d) Match each placeholder to a sibling frame** using fuzzy normalization:
   - Lowercase the caption or label text and remove all spaces, punctuation, and common short words (articles, prepositions, conjunctions such as "a", "the", "with", "and", "in", "of")
   - Look for sibling frames whose names contain this simplified string as a substring
   - Prefer frames whose names end with `_light` or `_dark` — these are the paired theme variants
   - Ignore frames prefixed with `TOERASE_` — these are deprecated and should be skipped
   - When multiple sibling frames match the same key, inspect them with `get_screenshot` to pick the most representative one

   **e) Export the matched frames** using `figma_export_image` with the actual sibling frame node IDs — not a screenshot of the placeholder. Save as PNG (export 2X) to the guidelines image directory and convert to `.webp`. When both a `_light` and `_dark` frame exist for the same caption, export both and use the `darkurl` attribute in `<df-md-img>`. Make sure to add `containmode` to the `<df-md-img>`.

   **f) If no matching sibling frame is found** for a placeholder, fall back to `get_screenshot` of the placeholder's parent section frame to capture whatever is rendered there. Note the gap and flag it to the user.

5. **Gather context from existing exemplary guidelines.** If you need a reference for tone, structure, or formatting, read the sidenav guidelines at:
   ```
   projects/portal/portal-app/pages/components/sidenav/guidelines.md
   projects/portal/portal-app/pages/components/sidenav/overview.md
   projects/portal/portal-app/pages/components/sidenav/accessibility.md
   ```

---

## Step 2: Determine Scope

A fully documented component has these sub-pages (each a separate `.md` file inside the component directory):

| File               | `order` | Purpose                                                                   |
| ------------------ | ------- | ------------------------------------------------------------------------- |
| `overview.md`      | 0       | General usage, when to use / when not to use, related components          |
| `guidelines.md`    | 1       | Anatomy, Do/Don't, variants, states, interactions, responsive, UX writing |
| `examples.md`      | 2       | Demo component tags (`<df-demo-*-wrapped>`)                               |
| `api.md`           | 3       | API reference (`<df-demo-api component="..." />`)                         |
| `accessibility.md` | 4       | Keyboard navigation, screen reader, WCAG compliance, zoom                 |

**Decide what to create or update** based on what is provided in the Figma selection. Ask the user which pages they want to work on if not clear.
Figma selection will most likely contain specs relevant to either `guidelines.md` page, or `overview.md` or `accessibility.md`. Based on the titles and content of the Figma frames, determine which page(s) / sections to update.

- NEVER touch `api.md`, `examples.md`, unless the user explicitly asks you to. These pages typically require updates from developers.
- Use `figma_export_image` tool to extract images relevant to be added to the specs, to respect the figma selection.

---

## Step 3: Enhance the text / guideline

> **Skip this step** if the user explicitly asks not to enhance the content
> (e.g. "transcribe only", "no enhancement", "keep it faithful to Figma").
> In that case, copy the Figma text as-is and move to Step 4.

CRITICAL: The Figma content is a **starting point**, not the finished guideline. You MUST go beyond transcription and actively enrich every section with additional details, best practices, and actionable guidance that the Figma file does not cover. If the MD you produce reads like a copy-paste of the Figma text, you have failed this step.

For **every** section extracted from Figma, apply the following enhancement checklist:

- **Anatomy**: For each numbered element, add practical guidance (e.g., recommended label length, when an optional element should or should not be used, what icon styles work best).
- **Do/Don't blocks**: Add at least one extra Do or Don't per block that is not in the Figma. Draw from UX best practices, accessibility, and common misuse patterns for that component type.
- **Variant descriptions**: Explain _when_ to choose this variant over another, not just _what_ it is. Add decision criteria.
- **Interactions**: Add keyboard behaviour (which keys open, close, navigate), focus management, and edge cases (e.g., what happens when menu overflows the viewport).
- **Sizes**: Add guidance on how to choose the right size (e.g., match surrounding elements, density context).
- **UX writing**: Add concrete anti-patterns and explain _why_ a phrasing is better, not just what phrasing to use.
- **Responsive behaviour**: Even if "no special behaviour", explain what does happen (e.g., the menu repositions, or the component scales with its container).

Use the Figma file as the primary source of truth for design-related specs, but always supplement it with your understanding of the component and best practices. The sidenav guidelines are the quality benchmark: match that level of depth.

While enhancing content, also apply the **Writing Style rules** defined in the next paragraph. Re-read every sentence you produce and fix any violation before moving on.

### Writing Style

Apply the following style rules to **all prose** you write in documentation pages. These rules apply to every sentence, bullet point, Do/Don't item, and description.

#### Rules

- **No dashes as connectors.** Never use a hyphen (`-`) or an em dash (`—`) to join two parts of a sentence (e.g., avoid "Use this variant — it scales well" or "Use this variant - it scales well"). Instead, restructure the sentence: split it into two sentences, use a conjunction ("because", "which", "so that"), or use a colon or semicolon where grammatically appropriate.

  | Instead of                                          | Write                                                 |
  | --------------------------------------------------- | ----------------------------------------------------- |
  | "The label is required — it identifies the action." | "The label is required. It identifies the action."    |
  | "Use the compact size - it fits dense layouts."     | "Use the compact size because it fits dense layouts." |

> Add additional style rules here as the team agrees on them.

---

## Step 4: Write the Guidelines MD

### File Format

Every sub-page `.md` file starts with YAML frontmatter containing at minimum the `order` field:

```yaml
---
order: <number>
---
```

### Available Custom Markdown Tags

Use custom tags (they are converted to Angular components by the markdown builder), to structure the content and apply consistent styling.
You can find all the tag definitions and usage rules in `/projects/portal/common/md-components` — here are the most common ones for guidelines pages:

| Tag                                                                                                     | Usage                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<df-md-dos>`                                                                                           | Green "Do" box. Contains a markdown bullet list of best practices.                                                                                                                                                                                                                                                                                                                                                                                       |
| `<df-md-donts>`                                                                                         | Red "Don't" box. Contains a markdown bullet list of anti-patterns.                                                                                                                                                                                                                                                                                                                                                                                       |
| `<df-md-col-2>`                                                                                         | Two-column layout wrapper. Contains two `<df-md-col-item>` children.                                                                                                                                                                                                                                                                                                                                                                                     |
| `<df-md-col-3>`                                                                                         | Three-column layout wrapper. Contains three `<df-md-col-item>` children.                                                                                                                                                                                                                                                                                                                                                                                 |
| `<df-md-col-item>`                                                                                      | Column item inside `<df-md-col-2>` or `<df-md-col-3>`.                                                                                                                                                                                                                                                                                                                                                                                                   |
| `<df-md-alert type="info\|warning\|danger\|success\|tip">`                                              | Alert/callout box.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `<df-md-caption>`                                                                                       | Image caption (placed immediately after an image).                                                                                                                                                                                                                                                                                                                                                                                                       |
| `<df-md-card link="/path">`                                                                             | Card that links to another portal page (see card link rules below).                                                                                                                                                                                                                                                                                                                                                                                      |
| `<df-md-img url="..." darkurl="..." alt="..." widthpx="..." heightpx="..." widthpct="..."></df-md-img>` | Image component. `url` (required) is the light-mode image. `darkurl` (optional) is the dark-mode variant; the component switches automatically based on the active theme. `widthpx`/`heightpx` (required) prevent layout shifts. `widthpct` makes the image responsive (percentage of container width). Add `inverted` when the image shows content on an inverse surface (e.g. mirror examples) so the area around it uses the inverse page background. |
| `<df-md-iframe>`                                                                                        | Iframe embedding.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `<df-md-token-value>`                                                                                   | Design token value display.                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `<df-md-warning>`                                                                                       | Warning box.                                                                                                                                                                                                                                                                                                                                                                                                                                             |

**`<df-md-card>` link rules:**

The `link` attribute must point to an **existing** portal sub-page. Before writing a `<df-md-card>`, verify the target page exists by checking the `.md` files inside `projects/portal/portal-app/pages/components/<component-name>/`. The link format is `/components/<component-name>/<sub-page>` where `<sub-page>` is the filename without extension (e.g., `examples`, `overview`, `guidelines`).

- If the component has an `overview.md`, link to `/components/<name>/overview`.
- If the component only has `examples.md` (no `overview.md`), link to `/components/<name>/examples`.
- **Never guess** the sub-page — always check the filesystem first.

**Critical formatting rules:**

- Always leave a **blank line** between an opening custom tag and its markdown content. Markdown inside custom tags will not be parsed correctly without this blank line.
- Always leave a **blank line** before a closing custom tag.
- Do/Don't boxes are almost always placed side by side using `<df-md-col-2>`.
- **Separate adjacent block-level elements with `&nbsp;`.** Block-level custom tags (`<df-md-col-2>`, `<df-md-alert>`, `<df-md-img>`, `<df-md-iframe>`, …) render with no vertical spacing when placed next to each other or next to a markdown paragraph. Insert a `&nbsp;` paragraph on its own line between them to force a gap:

  ```markdown
  </df-md-col-2>

  <df-md-alert type="info">
  ```

  ```markdown
  <df-md-img containmode url="..." darkurl="..." alt="..." widthpx="..." heightpx="..." widthpct="100"></df-md-img>

  Next paragraph or tag here.
  ```

**Pattern for Do/Don't:**

```markdown
<df-md-col-2>
<df-md-dos>

- Do this good thing.
- Do this other good thing.

</df-md-dos>
<df-md-donts>

- Don't do this bad thing.
- Don't do this other bad thing.

</df-md-donts>
</df-md-col-2>
```

### Image References

Images for guidelines are stored at:

```
projects/portal-app/assets/img/components/<component-name>/overview/
projects/portal-app/assets/img/components/<component-name>/guidelines/
projects/portal-app/assets/img/components/<component-name>/accessibility/
```

Reference them in markdown as:

```markdown
![Alt text](./assets/img/components/<component-name>/guidelines/image-name.webp)
```

If images need to be created from Figma, follow the placeholder-matching workflow described in **Step 1 point 5** to locate the correct source frames before exporting. Use `figma_export_image` (available in the `figma-I/O-MCP` MCP) to export the matched frames — never export the placeholder rectangle itself. Save as PNG (2X export), then convert to `.webp` format using `cwebp`.

When both `_light` and `_dark` variants are available, export both and reference them with the `url` and `darkurl` attributes of `<df-md-img>` so the portal switches automatically based on the active theme. Make sure to add `containmode` to the `<df-md-img>`.

### Verification

Launch the script `npm run validate-image-ratios -w projects/portal/portal-app` and validate that all images referenced in the guidelines MD have the correct aspect ratio. If any image fails, re-export it from Figma with the correct dimensions or adjust the `<df-md-img>` attributes to match the actual image size.

Launch the script `npm run validate-no-unused-images -w projects/portal/portal-app` to verify that all images in the component's image directory are actually referenced in the guidelines MD. If any image is unused, check if it is a leftover from a previous version and either remove it or update the MD to reference it.

---

## Step 5: Update the Figma file (MANDATORY)

After writing the MD guidelines, you MUST push every enhancement you made back to the Figma file so it stays in sync as the single source of truth. This is NOT optional — skipping this step means the Figma file becomes outdated the moment you save the MD.

### What to update

For every text node where you added content beyond what was originally in Figma (new sentences, extra Do/Don'ts, keyboard shortcuts, decision criteria, etc.), update the corresponding Figma text node using `figma_edit_text`.

### How to identify the right nodes

1. Use `get_metadata` to list all text nodes and their IDs within the Figma selection.
2. **Check the `hidden` attribute.** If a text node has `hidden="true"`, either:
   - Make it visible first using `figma_set_properties` with `visible: true`, then edit it, OR
   - Skip it and edit the visible sibling that contains equivalent content.
3. Match each Figma text node to the corresponding section in your MD by comparing the content.

### What NOT to do

- Do NOT edit hidden nodes without making them visible — the changes will be invisible to anyone viewing the Figma file.
- Do NOT skip this step because a font failed to load. Note which nodes failed and report them to the user so they can fix them manually.

### Verification

After updating, take screenshots of the modified Figma sections using `get_screenshot` and confirm the enhanced text is visible.

---

## Interaction Guidelines

- **Ask before writing.** Before creating or modifying files, present a summary of what you plan to write/change and ask the user for approval.
- **Show content drafts.** For substantial sections (anatomy, do/don't, interactions), show the markdown draft to the user before writing it to the file.
- **Flag missing assets.** If the guidelines need images that don't exist yet, list them explicitly so the user can provide them or extract them from Figma.
- **Incremental updates.** If updating an existing guideline page, prefer editing specific sections rather than rewriting the entire file.
- **Match the existing tone.** The sidenav guidelines are the gold-standard reference. Match the same level of detail, tone, and structure.
