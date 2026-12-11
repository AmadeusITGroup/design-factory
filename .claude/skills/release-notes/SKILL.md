---
name: release-notes
description: >-
  Generate a Design Factory release from git history. Produces BOTH a detailed
  CHANGELOG.md entry (the developer reference) and human-readable GitHub release
  notes, which are the full release notes that the portal "What's New" shows a
  subset of. Use this whenever the user asks to cut a release, write release notes,
  update the changelog, summarize what changed since the last release, or prepare
  release content for a new DF version, even if they only mention one of the two
  outputs. The user provides the target version; the skill resolves the commit
  range (a chosen release branch, or main as a fallback), groups commits into
  sections, and drafts both artifacts for human review.
---

# Release notes

Design Factory ships two release artifacts from the same set of commits, and they
serve different audiences:

1. **`CHANGELOG.md`** (repo root): the developer reference. Detailed, terse,
   organized into a standard set of sections, with links back to commits. Developers
   scan it to find "did my fix land, and where." It is NOT the portal "What's New"
   source.
2. **`release-notes/<version>.md`**: the full, human-readable release notes. This is
   the body a maintainer pastes into the GitHub release, and it is the source the
   portal "What's New" page draws from, showing a curated **subset** of it. Narrative
   in style: it highlights breaking changes and headline features so a reader
   understands _what this release means for them_. No commit links; short code
   snippets are welcome where they clarify a change.

Both are **drafts for a human to edit**: a maintainer always reviews before release.
Your job is to get them 95% of the way there and surface the judgment calls, not to
publish anything.

Never create git tags, push, or publish a GitHub release. Write files only.

**Writing convention (both artifacts): do not use the em dash (`—`) character.**
Rewrite the sentence, or use a colon, parentheses, or a plain hyphen with spaces
(`-`) instead. This applies to all generated prose in `CHANGELOG.md` and
`release-notes/<version>.md`, and to every example in this skill.

## Workflow

### 1. Establish version and commit range

The **version** always comes from the user (e.g. "21.2.0"). If they didn't say,
ask — don't infer it.

The **commit range** is resolved as follows.

**Primary: a release branch the user picks.** The commits for a release are what
landed on a release branch, so a release branch is the source of truth. List the
release branches, offer the **latest as the default**, and **prompt the user to
choose which one** to generate from (they may want the newest or an older line):

```bash
# All release branches, newest last (adjust remote if upstream isn't present).
git branch -r | grep -E 'release/[0-9]+\.[0-9]+$' | sort -V
```

Present that list (highlighting the latest) via `AskUserQuestion` and let the user
pick the target release branch. The range is from the **previous** release branch
(the one just below the chosen one, by version) up to the chosen branch:

```bash
git log <prev-release-branch>..<chosen-release-branch> --no-merges --format='%H%x09%s'
```

**Fallback: `main` not yet on the latest release branch.** Use this only when there
is no suitable release branch for the work — e.g. drafting future release notes for
commits still accumulating on `main` before a branch is cut. That models the
pre-cut DF flow (work lands on `main`, then a release branch is created):

```bash
# Latest existing release branch (highest version).
git branch -r | grep -E 'release/[0-9]+\.[0-9]+$' | sort -V | tail -1
# e.g. upstream/release/21.1  -> range is that branch..main
git log <latest-release-branch>..<main> --no-merges --format='%H%x09%s'
```

Use `<main>` = the local checkout's main (`main` or `upstream/main` — check which
exists).

**Always:** confirm the resolved range with the user before generating (state the
source used, chosen release branch vs. `main` fallback, the branch names, and the
commit count). If the user instead hands you an explicit list of commits or a range,
use that verbatim and skip auto-detection. Read `git remote -v` to find the
canonical repo; commit links in the CHANGELOG point at the canonical org, not a fork.

**Prune reverted commits before classifying.** A commit and the commit that reverts
it (both within the range) net to nothing, so neither should appear in either
artifact. After resolving the range, drop both sides of every in-range revert pair:

- Find the reverts: `git log <range> --no-merges --grep='^Revert' --format='%H%x09%s'`,
  and read the body of each (`git show -s --format=%b <sha>`) for the
  `This reverts commit <sha>.` line git adds, which names the original.
- If that original SHA is **also in the range**, exclude **both** the revert and the
  original (they cancel out). If the original is **outside** the range (it shipped in
  an earlier release), keep the revert as a real change and classify it normally,
  since it undoes previously-released behavior.
- Watch for a revert-of-a-revert (re-applies the change): if A is reverted by B and B
  is reverted by C, all in range, the net effect is A applied once, so keep A and
  drop B and C.
- Titles may not start with `Revert` (a manual revert, or a `fix: revert X`). When a
  commit's diff plainly undoes another in-range commit, treat it as a revert pair
  too. If a case is ambiguous, do not silently drop it, surface it to the user.

Note in the step-8 report how many commits were dropped as reverted, so the count is
auditable.

### 2. Choose analysis depth (ask the user)

Before classifying anything, ask the user how deep to analyze the commits — this
is a real cost/quality tradeoff, so make it their call and be explicit about it:

- **Titles only (fast, cheap).** Classify and summarize from commit subjects
  alone. Good enough when commit messages are descriptive and the range is large.
- **Read the code (slower, more tokens — preferred).** Inspect the actual diff of
  each commit, and the PR description where one exists, to describe the _real_
  user-facing change rather than trusting the subject line. This catches breaking
  changes and behavior shifts that a terse subject hides, and produces far more
  accurate notes — but it reads a lot of code and burns significantly more tokens.

Warn the user plainly: "Reading the code will take longer and use more tokens,
but produces more accurate notes. Which do you want?" Recommend the deep option
for real releases; titles-only is fine for a quick preview.

If they choose the deep option:

- For each commit, look at the diff (`git show <sha>`) to understand what actually
  changed — public API, inputs/outputs, CSS classes, tokens, defaults.
- Where a PR number is in the subject (`(#1234)`), pull the PR description for
  intent and migration notes: `gh pr view 1234 --json title,body`.
- **Use subagents when the harness supports them** and the range is more than a
  handful of commits — the diffs won't all fit in context. Dispatch one
  Explore/general-purpose agent per batch of commits (e.g. group by component or by
  ~5–10 commits), each returning a structured summary: component, type, breaking?,
  user-facing effect, migration. Then classify from those summaries. This keeps
  your own context clean and lets the reads happen in parallel. If the harness has
  no subagent tool, read and classify the batches inline instead (see the
  harness-portability note below) — the analysis is the same, just sequential.

**Route commits to models by difficulty, not uniformly — this is the main cost
lever.** Commit difficulty is predictable _before_ reading the diff, from
conventional-commit type + touched path + a trailing `!`. Partition the range
first, then spend model budget where errors are likely and costly. Describe tiers
by **capability role**, not a vendor model name, and map each role to whatever the
current harness offers (Claude: Haiku/Sonnet/Opus; other harnesses: their own
small/mid/frontier models):

- **Deterministic (no model).** `chore(deps)` / pure version bumps → classify by
  regex straight to `Dependencies` (`Internal` for dev/tooling). Never send these
  to an agent.
- **Trivial (cheapest capable model; often titles-only).** `test`, `demo`, `ci`,
  docs-only, and internal `refactor`/`chore` touching no publicly-shipped path →
  almost always `excluded` or `Portal Updates`. A small/1-file diffstat reinforces
  this.
- **Substantive (mid-tier model; read the full diff).** Any `feat`/`fix`/`refactor`
  touching a shipped path (`projects/angular/components`, `projects/components/core`,
  `projects/tokens`, `projects/styles`, `projects/design-factory`) — where real
  classification and fold-vs-standalone judgment happens, and where most of the
  token budget belongs.
- **High-stakes (most capable model available).** Reserve the strongest model for
  the step-7b verification subset (below), not the bulk parse — it is a small set,
  so the expensive tier stays cheap in absolute terms.

Size alone is a weak router (a 3-line diff can be a breaking `!`); use type + path

- `!` as the primary signal and diffstat size only as a secondary nudge. Net
  effect: the cheap tiers absorb the ~95% unambiguous majority, so total cost is
  typically **lower** than a uniform run while the hard cases get more capable
  attention.

**Harness portability (important — do not assume Claude).** Model selection and
subagents are optimizations, not requirements. Degrade gracefully:

- If the harness lets you pick a model per subagent, pass the tier's role. If it
  does **not** (e.g. a single fixed model like a Copilot/GPT setup), ignore the
  tier labels and run every batch on the one available model — never pass a
  Claude-specific model id to a dispatch that would reject it. Correctness is
  unaffected; you only lose the cost saving.
- If the harness has **no subagent/task tool**, don't fan out: process the batches
  **inline and sequentially** in the main context (read diffs, classify, append to
  the analysis file, discard the diff before the next batch to control context).
  Same for the step-7b re-check — do it inline over just the risky subset.
- The genuinely load-bearing parts — the deterministic dep classification, the
  Layer-A invariant checks (step 4), and the 7a/7b source-verification gate (step 7) — are plain `git`/shell/JS and run identically on any harness. Those are what
  guarantee correctness; the model tiering and fan-out only affect speed and cost.

### 3. Confirm the section taxonomy (ask the user)

Before scanning commits, show the user the sections this release will be grouped
into and let them shape the list. Section membership drives everything downstream,
so agreeing on it up front avoids reclassifying later.

Present the **default taxonomy** below (in emit order) and ask the user to **keep
it as is, remove sections that won't apply this release, or add custom ones** —
then go to the scan. Prefer `AskUserQuestion` with `multiSelect` for the prune,
and accept free-form additions. Don't invent sections silently: this step is the
place for the user to add one.

| Section → CHANGELOG heading                                                  | Use for                                                                                                                                                                                                                                                      | Sub-groups (`####`, only when populated)                                                                                              |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `Overview` → `### Overview`                                                  | a short hand-written intro: the theme of the release and what to know first. Not derived from a single commit — built from the release themes you ask the user for in this step                                                                              | —                                                                                                                                     |
| `Breaking changes` → `### BREAKING CHANGES ⛓️‍💥`                               | every change requiring consumer action — any `!` commit, or a breaking effect you found in the diff/body                                                                                                                                                     | `Tokens & Styles`, `Forms`, `Legacy Components`, `Components (@design-factory/angular)`                                               |
| `Deprecations` → `### Deprecations ⚠️`                                       | anything announcing a deprecation (often flagged in the body, not the type)                                                                                                                                                                                  | —                                                                                                                                     |
| `Angular Components` → `### Angular Components (@design-factory/angular) 🆕` | Angular components (`@design-factory/angular`) shipping or stabilizing this release; describe each component's API                                                                                                                                           | one `#### ComponentName` per component; group not-yet-stable ones under an `@experimental` note as `#### ComponentName @experimental` |
| `Features` → `### Features ✅`                                               | `feat` commits that change public/product behavior and aren't a new Angular component                                                                                                                                                                        | —                                                                                                                                     |
| `Bug fixes` → `### Bug fixes 🐛`                                             | `fix` commits affecting shipped packages                                                                                                                                                                                                                     | —                                                                                                                                     |
| `Portal Updates` → `### Portal Updates 🌌`                                   | changes scoped to the portal/docs site (`(portal)` scope, portal-only `docs`)                                                                                                                                                                                | —                                                                                                                                     |
| `Miscellaneous` → `### Miscellaneous 🎡`                                     | build/tooling changes worth noting that aren't dependency bumps                                                                                                                                                                                              | —                                                                                                                                     |
| `Dependencies` → `### Dependencies 📦`                                       | dependency version bumps consumers care about (Angular, ag-grid, Playwright, AgnosUI)                                                                                                                                                                        | `Internal` for dev-only/tooling dependency bumps                                                                                      |
| `To Be Sorted` → `### To Be Sorted 🗂️`                                       | last resort — only commits you genuinely cannot place after a real attempt. **Minimize this.** Every entry here gets resolved with the user one-by-one in step 5 before the CHANGELOG is written, so it should be near-empty by the time anything is emitted | —                                                                                                                                     |
| `excluded` (kept in the file, never emitted)                                 | internal noise: most `test`, `refactor`, `demo`, `ci`, `build`, routine `chore` not even worth surfacing under `To Be Sorted`                                                                                                                                | —                                                                                                                                     |

Not every release uses every section — a patch release may be just `Bug fixes`.
`Overview`, the `Breaking changes` sub-groups, and the `Angular Components`
subsections appear only when they have content. `To Be Sorted` is a temporary
holding area, not an output section: prefer it over silently dropping a commit you
truly can't place, but expect to empty it with the user in step 5.

Record the confirmed section list; classification in the next step assigns every
commit to one of these (or `excluded`).

**Also ask the user for the release themes** that the Overview and release notes
should convey — the framing a commit list can't tell you. Ask an open question
like: "Is there anything about this release the notes should lead with — a
headline narrative, or how to frame groups of changes?" Prompt specifically for
distinctions that change how entries are presented, e.g.:

- which new Angular components are **stable** vs shipping **`@experimental`** (this
  splits the `Angular Components` section and sets each commit's `experimental`
  flag — you cannot reliably infer stable-vs-experimental from diffs alone);
- the Angular/major-version story, or a migration theme;
- anything being sunset or renamed that the intro should prepare readers for.

Capture the answer verbatim in the analysis file (a top-level `themes` field) so
both the Overview prose and the release-notes intro draw from the same source.

### 4. Classify commits and write the analysis file (the shared source of truth)

Capture the per-commit understanding in **one structured file** before generating
any prose. Everything downstream — the CHANGELOG entry and the release notes —
reads from this file, so the expensive commit analysis happens exactly once and
both outputs stay consistent.

This matters most on the deep path: subagents can't share your context, so each
one returns its batch as JSON and you merge those into this single file. It's also
a checkpoint the maintainer can inspect and correct _before_ two documents get
generated from it — fixing a field here is cheaper than regenerating prose twice.

**Classifying each commit.** Parse the conventional-commit type and scope
(`type(scope): subject`); a trailing `!` (e.g. `feat!:`, `fix(tabset)!:`) _signals_
a breaking change — but see the in-range rule below: it only counts as `Breaking
changes` if the affected API shipped in a **previous** release. When you read the
code in step 2, let the actual diff override a misleading subject — the diff is
ground truth for what section a change belongs in. Assign each commit a `section`
drawn from the taxonomy confirmed in step 3 (or `excluded`), and where that section
has sub-groups (`Breaking changes`, `Dependencies`) assign the `subGroup` too.

**Make a real placement decision for every commit — `To Be Sorted` is a last
resort, not a parking lot.** Reading the diff (step 2) almost always tells you the
section: a `chore(deps)` is `Dependencies`; a portal/docs change is `Portal
Updates`; test/demo/ci/internal-refactor noise is `excluded`. Only route a commit
to `To Be Sorted` when you have genuinely tried and still can't decide — its
subject is opaque _and_ its diff is ambiguous. Aim to leave it empty; whatever
remains there is resolved interactively with the user at the start of step 5.

When a `refactor` or `chore` _does_ change behavior a consumer would notice, give
it a real section and describe the effect, not the refactor. Capitalize the
component to match existing entries (`sidenav` → `SideNav`, `buttongroup` →
`ButtonGroup`); check recent CHANGELOG entries for canonical casing before
inventing one.

**The in-range rule (applies to every follow-up commit — fixes AND breaking
changes).** Before you file a `fix` under `Bug fixes` or a `!`/breaking commit
under `Breaking changes`, decide whether the thing it touches shipped in a
**previous** release or was **introduced within this same range**. The range is
all-new work, so a component born this range (it has, or will have, an `Angular
Components` / `Features` entry here) has **no prior public API to fix or break** —
any later commit against it is just that same new thing landing in its final form.

Build the set of components/APIs introduced in-range first (scan the `feat`s), then
for each `fix` or breaking commit ask: _does an earlier in-range commit introduce
the component/API this one modifies?_

- **Introduced in-range** → **fold it** into that introducing commit's entry; do
  **not** emit it under `Bug fixes` or `Breaking changes`. Set `foldInto` to the
  introducing commit's `short` SHA and keep the introducing commit's `section`
  (usually `Angular Components` or `Features`). Both SHAs are linked on the one
  merged entry — exactly how changelog 22's wrapped-component subsections list the
  initial `feat` plus its follow-up `fix`/`refactor`/`!` commits together. Describe
  the component in its final form; the mid-range API churn (a renamed input, merged
  directives) never happened as far as a first-time consumer is concerned.
- **Shipped previously** → it is a genuine `Bug fix` / `Breaking change`; file it
  there with its `migration` note.
- **Unsure** → default a fix to `Bug fixes`; for a breaking (`!`) commit, do NOT
  guess — surface it to the user (leave it in `To Be Sorted` with a note) rather
  than mislabel a new component's shaping as a breaking change.

Concrete example from changelog 22: `df-button` and `df-dropdown` are **new** this
release. "Merge link directives into `dfButton`" and "rename Dropdown `open`→
`opened`" are therefore **fold-ins under those components**, NOT breaking changes —
whereas removing the _legacy_ SideNav (shipped in 21.0/21.1) and Drawer's
`sizeChange` (shipped in 21.1) ARE breaking. The tell: a component with a
`#### ComponentName` entry in `Angular Components` this release cannot also appear
under `Breaking changes` — if you wrote both, the breaking entry is wrong.

Only the _net_ effect reaches the changelog: if feature A shipped in-range and a
later fix corrected its default, describe A in its final, correct form and cite
both SHAs — never "added A" followed by "fixed A's default" as two entries. This
applies across sections: an in-range fix to a new `Feature`, `Angular Components`
entry, or `Portal Updates` page folds into that entry, not into `Bug fixes`.

**One commit, one place (single-placement invariant).** Every commit SHA is
emitted in exactly ONE location in the CHANGELOG. A commit either has its own
entry in exactly one `section`, or has `foldInto` set (and then appears only on the
entry it folds into) — never both, and never in two sections. In particular:

- Do not list a commit under both its component's `Angular Components`/`Features`
  entry and again under `Bug fixes`/`Breaking changes` — that is the fold rule
  failing; pick the folded location only.
- A version-bump `feat` that is also the headline dependency change belongs in ONE
  of `Features` or `Dependencies` (prefer `Dependencies` for a pure bump; if it's
  genuinely both a feature and a bump, keep it in `Features` and don't repeat the
  SHA under `Dependencies`).
  Each commit object carries the single `section` (+ optional `foldInto`) that
  decides its one home; if you catch yourself wanting to cite a SHA twice, the
  classification is wrong — fix the analysis file, don't duplicate.

**Write `release-notes/<version>.analysis.json`.** It's a working artifact, not a
deliverable — don't commit it (add `release-notes/*.analysis.json` to
`.gitignore` if it isn't already). One object per commit:

```json
{
  "version": "21.2.0",
  "range": "upstream/release/21.1..upstream/main",
  "depth": "code",
  "themes": "Angular 22 support; Alert/Accordion/Button stable, Slider/Toggle @experimental",
  "commits": [
    {
      "sha": "ea2ed3c55...",
      "short": "ea2ed3c",
      "pr": 3450,
      "type": "feat",
      "scope": "buttongroup",
      "component": "ButtonGroup",
      "breaking": false,
      "section": "Angular Components",
      "subGroup": null,
      "experimental": false,
      "foldInto": null,
      "summary": "new df-button-group component; default appearance is outline",
      "migration": null,
      "snippet": null
    }
  ]
}
```

Field notes: `section` is one of the sections confirmed in step 3 (default set,
in emit order: `Overview`, `Breaking changes`, `Deprecations`, `Angular
Components`, `Features`, `Bug fixes`, `Portal Updates`, `Miscellaneous`,
`Dependencies`, `To Be Sorted`) or
`excluded` (internal noise — keep the row so the reviewer can see what was dropped
and why). `subGroup` is the `####` sub-heading within a section that has them
(`Breaking changes` → `Tokens & Styles`/`Forms`/`Legacy Components`/`Components
(@design-factory/angular)`; `Dependencies` → `Internal`), else `null`.
`experimental` (Angular Components only) marks a component still tagged
`@experimental`. `foldInto` is the `short` SHA of an earlier in-range commit this
one is a follow-up to (a fix for something introduced this range) — `null` for a
standalone entry; when set, this commit is merged into that entry rather than
emitted on its own, and both SHAs are linked there. `summary` is the _user-facing_
effect, not the raw subject. `migration` is required for breaking changes.
`snippet` holds a short code sample when one clarifies a feature or migration.
Top-level `themes` holds the release framing captured in step 3.

For an `Angular Components` (or otherwise featured) entry, optionally record an
`apiClaims` object capturing the identifiers the prose/snippet will assert —
`{ "selectors": [...], "inputs": [...], "values": [...], "sourcePath": "projects/angular/components/src/<c>/<c>.ts" }`.
This is the closed set the step-7 gate lints against source, so the prose only ever
uses identifiers that have been grep-confirmed. Populate/​correct it during step-7
verification.

After writing it, show the user a compact summary (counts per section and
sub-group, the breaking changes, anything under `To Be Sorted`, anything excluded)
and let them correct it before you continue.

**Verify the classification — two cheap layers, not a re-parse of everything.**
Re-reading all commits with a second fleet of agents roughly doubles the run cost
to re-confirm the ~95% that were never in doubt. Instead spend verification only
where misclassification is both likely and costly:

- **Layer A — invariant checks (deterministic, zero model tokens).** With a small
  script over the analysis file, assert: every commit has a valid `section`; the
  commit count reconciles to `git rev-list --count --no-merges <range>` (nothing
  silently dropped); the single-placement invariant holds (no SHA in two places);
  every `foldInto` points at a real in-range commit for the **same component**;
  every `!`/`breaking` commit is either in `Breaking changes` **or** has a
  `foldInto` (never dropped without a decision); every `Angular Components`
  `component` maps to a real component directory on the ref; and each `experimental`
  flag matches the `@experimental`/`@since` tags in that component's source. These
  catch the dropped / double-placed / mislabeled-flag errors for free.
- **Layer B — targeted re-check of the risky subset (one batch, capable model).**
  Deterministically flag only the error-prone commits: any `breaking: true` or `!`,
  any `feat`/`fix`/`refactor` touching a shipped component path (fold-vs-standalone
  decisions), anything with `foldInto` set, and anything still in `To Be Sorted`.
  This is typically ~30–50 commits, not the whole range. Dispatch **one** agent on
  the most-capable-available tier (see the harness-portability note in step 2 — if
  there is no model selection or no subagent tool, do this re-read inline on the one
  available model) that re-reads _only those_ diffs and returns, per commit, the
  confirmed `section` + `subGroup` + `foldInto` + `breaking`, flagging any it would
  change. Cost ≈ one to two batches — about a tenth of a full double-parse — while
  covering essentially all the decisions that matter.

Optional, for a major release where you want extra assurance: run a
two-agents-then-tiebreaker **consensus on the Layer-B subset only** (two independent
re-classifications; a third capable agent re-reads just the commits they disagree
on). Applying consensus to the filtered subset rather than all commits keeps it
affordable. Apply any Layer-A/B correction to the analysis file before continuing;
re-run Layer A until it passes.

### 5. Resolve `To Be Sorted` with the user, then write the CHANGELOG.md entry

**First, empty the `To Be Sorted` bucket interactively.** Before writing any
prose, go through the remaining `To Be Sorted` commits **one at a time** and ask
the user where each belongs. For each, show the short SHA, subject, and a one-line
gist of what the diff does, then offer (via `AskUserQuestion`) the existing
sections as options plus "**new section**" and "**exclude**". Apply the answer to
the analysis file — set the commit's `section` (and `subGroup`), or add the new
section the user names (record it in the confirmed taxonomy so it emits in order).
Only leave a commit in `To Be Sorted` if the user explicitly says to. The goal is
that the emitted CHANGELOG has an empty or near-empty `To Be Sorted` section.

**Then validate the analysis file before emitting anything.** Run these checks and
fix the analysis file until all pass — they catch the two mistakes that most often
slip through:

1. **No cross-section duplication.** A given SHA must resolve to exactly one
   emitted location. If a commit has `foldInto` set, it must NOT also stand as its
   own bullet, and it must not appear in a different `section` than its target.
2. **New components never appear under `Breaking changes`.** For every commit in
   `Breaking changes`, confirm the affected component/API is NOT one introduced
   in-range (i.e. it has no `#### ` entry in this release's `Angular Components`
   and no new-component `Features` entry). If it does, it was misclassified —
   re-apply the in-range rule and fold it.

A quick way to run check 1 after you draft the block: extract every commit SHA per
section and confirm no SHA appears under two headings, e.g.
`grep -oE '/commit/[0-9a-f]+' <block> | sort | uniq -d` should be empty (dedupe the
short-vs-full SHA forms first). Do not present the CHANGELOG until both checks pass.

Then, working from the (now-validated) analysis file, prepend a new version block
above the current top entry. Emit only sections that have entries, in the taxonomy
order from step 3.
Group by component: when several commits share a component, merge them into one
bullet describing the net user-facing change rather than one bullet per commit.

Match the existing format exactly:

```markdown
## [<version>](https://github.com/<org>/<repo>/tree/<version>) (<YYYY-MM-DD>)

### Features ✅

- **ComponentName:** concise description of the net change ([<shortsha>](https://github.com/<org>/<repo>/commit/<fullsha>))
```

Format notes, learned from the existing file and changelog 22 (PR #3470):

- Header links to the git tree for that version tag; date is the release date
  (ask the user if unknown — don't guess today's date unless they confirm).
- Bold the component with a trailing colon: `- **SideNav:** …`. Multiple
  components share one bullet with a comma-joined bold prefix:
  `- **Autocomplete,Datepicker,Popover:** …`.
- The commit link is optional in practice — historical entries sometimes omit it
  for higher-level summaries. Include it for concrete per-component changes; omit
  it for a rolled-up narrative bullet. Use the **short SHA** as link text, **full
  SHA** in the URL.
- Wrap code identifiers in backticks (`` `SidenavLink` ``, `` `mode` ``) as the
  existing entries do.
- **Overview** is free prose (no bullets): a couple of sentences built from the
  analysis file's `themes` — the release framing and what to know first (e.g. which
  Angular components are stable vs `@experimental`, the Angular-version story).
  Keep it plain and factual — no marketing tone, superlatives, or `!`/emoji hype
  (see the release-notes tone rule in step 6).
- **Emit order** (only sections with content): `Overview`, `BREAKING CHANGES`,
  `Deprecations`, `Angular Components`, `Features`, `Bug fixes`, `Portal Updates`,
  `Miscellaneous`, `Dependencies`, `To Be Sorted`.
- **Breaking changes** and **Dependencies** use `####` sub-headings for their
  sub-groups; emit a sub-heading only when it has entries. Each breaking-change
  bullet must state what changed _and_ what the consumer does about it.
- **Angular Components** uses one `#### ComponentName` per component, each with a
  short prose description of the component's public API (selectors, key inputs/
  outputs) followed by its commit links. Put `@experimental` components after a
  divider (`---`) with an experimental caveat, heading them `#### ComponentName
@experimental`. See changelog 22 for the exact shape.
- **To Be Sorted** should normally be empty after the step-5 resolution. Emit the
  section only if the user chose to leave commits unfiled; then list them raw
  (short SHA link + subject) under a short note that they still need placing.
- **Folded fixes** (`foldInto` set) are never their own bullet: merge them into the
  entry they point at and append their SHA link after the introducing commit's, so
  one entry carries several links, e.g.
  `- **Dropdown:** … ([4432d4d](…/4432d4d25), [bdcb02c](…/bdcb02c3b), [b8354d8](…/b8354d847))`.
  Describe the feature in its final, corrected form — not "added X" then "fixed X".

Pull the `sha`/`short`, `component`, and `summary` for each bullet straight from
the analysis file — no need to re-read git.

### 6. Draft the GitHub release notes — interactively

The release notes are a _story_, not a list, so don't just dump the CHANGELOG.
The maintainer knows which changes matter most this cycle, so involve them:

1. From the analysis file, extract the candidate **highlight topics**: every
   `breaking: true` commit, every new **stable** `Angular Components` entry (skip
   any with `experimental: true`), plus the notable features (new inputs, behavior
   changes users will feel). Present them as a short list and ask the user which to
   feature prominently and which to keep brief. Breaking changes are always
   featured; confirm the rest. Reuse the `migration` and `snippet` fields the
   analysis already captured rather than re-deriving them.
2. Write `release-notes/<version>.md` with this shape:

```markdown
## Overview

<A short, upbeat framing of the release drawn from the analysis file's `themes`.
DF house style is warm and enthusiastic: a headline line with a `🔥` and a `!`
is on-brand here (e.g. "This release officially supports Angular 22! 🔥"). Then a
sentence or two on the main theme (e.g. the expanded Angular component library),
and, when there's a migration path, one concrete, copy-pasteable example of how
to adopt it (the actual `ng generate` command and follow-up step).>

## ⚠️ Breaking Changes

- **short label**: what changed and exactly what the consumer does about it (name
  the replacement class/token/input). One line each; a short inline code fragment
  is fine. Group token/style ones under a **Tokens & Styles:** bullet with
  sub-points.

## Deprecations

<One condensed paragraph, not a per-component list: name the deprecated set
together and their replacement, and state the removal version. E.g. "The legacy
ng-bootstrap or css-class-based Accordion, Alert, Button, ButtonGroup, Dropdown and
Tooltip are deprecated in favor of their Design Factory replacements. Their support
will be removed in version 24.">

## ✨ Highlights

### <Framework/major theme, e.g. Angular 22>

<A few plain lines of framing that a commit list can't tell you, e.g. the default
change-detection strategy, a newly-stable framework feature, migration guidance.>

### New components (@design-factory/angular)

Each component lives in its own secondary entry point, e.g. `@design-factory/angular/button`.
List ONLY stable components here (`experimental: false`). Do not include
`@experimental` components anywhere in the release notes.

- **ComponentName**: one terse sentence on what it is / its main entry point.
  [Check the documentation](https://design-factory.amadeus.net/components/<name>)

### <Other headline topics, e.g. Automated migration, Tooling>

<Prose + the copy-pasteable command or config block that a reader would actually
use (a migration command, a recommended config). This is where code blocks earn
their place.>

## Other changes

- Brief bullets for the rest (minor additions), each with a doc link where useful.
```

Section order mirrors the CHANGELOG: **Overview → Breaking Changes → Deprecations
→ Highlights → Other changes**. Emit `Deprecations` before `Highlights` so readers
see what is going away before what is new. (The file has no top-level `# <version>`
title — GitHub supplies the version; start at `## Overview`.)

Match the DF house style — **read the real release body in
`references/examples.md` ("House-style reference") before writing** and mirror its
voice and shape:

- **Release notes showcase STABLE work only; omit `@experimental` entirely.** The
  release notes feature new **stable** components and shipped changes. Never mention
  `@experimental` components in the release notes (no "New stable components"
  qualifier is needed either, since only stable ones appear — the section is just
  "New components"). Experimental components are surfaced ONLY in the CHANGELOG
  (under its `Angular Components` `@experimental` subsection). When building the
  release notes from the analysis file, filter out every entry with
  `experimental: true`, and drop any Highlights/Other-changes line whose only
  subject is an experimental component.
- **Warm, enthusiastic tone is the house style, not dry.** Unlike the CHANGELOG
  Overview (which stays plain), the release-notes Overview may open with an upbeat
  headline including `🔥` and a `!` (e.g. "This release officially supports Angular
  22! 🔥"). Keep the enthusiasm to the framing; the body stays concrete. Avoid
  empty superlatives ("biggest ever", "game-changing"): enthusiasm about real
  things, yes; hype about nothing, no.
- **Component highlights are terse, not paragraphs.** One sentence per component
  (what it is / its main entry point) followed by a **"Check the documentation"**
  link. Do NOT write a long API paragraph or a code snippet per component: the
  docs page carries the API. Reserve code blocks for the Overview migration
  example, the Automated-migration section, and Tooling config.
- **Give a concrete adoption path.** Where a migration schematic exists, show the
  real command and follow-up (e.g. `ng generate @design-factory/angular:migrate-accordion`
  then run `.df-migration/prompt.md`). Where a tool has a recommended config, paste
  it.
- **No commit links or SHAs.** Link to component docs pages
  (`https://design-factory.amadeus.net/components/<name>`) with the literal text
  "Check the documentation" for components, as the house style does.
- **Highlights carry framing the commits can't.** The Angular subsection is the
  place for things like "OnPush is now the default change detection strategy" or "a
  framework feature is now stable" — capture these from the `themes` you gathered
  in step 3, not from diffs.
- Omit sections that are empty. A patch release may be just "## Bug fixes".
- **No em dash (`—`).** As stated at the top, never use the `—` character in the
  prose. Use a colon, parentheses, or a spaced hyphen (`-`), or restructure the
  sentence. (The house-style reference in `references/examples.md` predates this
  rule and still contains em dashes; follow this rule, not that punctuation.)

### 7. Verify against source — a blocking, low-cost gate

The prose and snippets you wrote describe component APIs (selectors, input/output
names, allowed values, defaults, migration commands). These are **derived from
commit summaries, not from the code** — exactly where hallucinations creep in: an
invented input, a wrong selector (`<div dfX>` vs `<df-x>`), a made-up value
(`appearance="primary"` when the real set is `solid|outline|text`), a flipped
default, or a snippet that doesn't compile. Commit messages are NOT source of truth
for API shape; the component `.ts` (selectors, `input()`/`output()`/`model()`) and
`README.md` are.

**This is a blocking gate: do not present either document until it passes.** Almost
all of it is `grep`, which is deterministic and near-free on tokens — grep output
is exit codes and single lines, never file dumps. Do NOT reach for
subagent-per-component here; that is slow and token-heavy. Use inline `git grep`
against the release ref (`<ref>` = the branch/tag you analyzed, e.g.
`upstream/main`) and only escalate to a subagent for the rare component whose source
is too large to sample inline.

Run these three checks in order:

**7a. Identifier-existence lint (deterministic, catches most hallucinations).**
Every "checkable" token you put in the two documents must exist in source. Checkable
tokens are: component selectors and directive names (`df-*`, `dfFoo`), input/output
names, CSS classes and design tokens (`--df-*`, `$df-*`), and CLI commands
(`ng generate …:<schematic>`). Prefer generating this list from the analysis file
(see the discipline note below) so it's a closed set. Then grep each in ONE batched
Bash call against the ref — anything not found is a **hard fail**:

```bash
REF=upstream/main
for id in df-button-group dfDropdownToggle --df-color-inert-neutral-main-pageBackground migrate-accordion; do
  # -e guards tokens that start with `--`/`-` (CSS/SCSS vars) from being read as git options
  if git grep -qF -e "$id" "$REF" -- projects/ ; then echo "PASS $id"; else echo "FAIL $id"; fi
done
```

A `FAIL` means the identifier is invented, misspelled, or renamed — fix the analysis
file and regenerate before continuing. For **removals** you claimed (breaking
changes, in-range folds), invert the check: the old identifier must be **absent**
(`git grep -qF -e "$id"` returns non-zero) and the new one present.

**7b. Semantic spot-check (what grep can't judge: values & defaults).**
Existence isn't enough for claims like "default appearance is outline" or "allowed
values are sm/md/lg". For each featured component, pull just the declaration lines
inline — one cheap call, a few dozen lines, not whole files — and read the enum
type and default off them:

```bash
git grep -nE "selector:|input\(|output\(|model\(" "$REF" -- projects/angular/components/src/<c>/<c>.ts
git show "$REF:projects/angular/components/src/<c>/<c>.types.ts"   # allowed-value unions
```

Confirm every stated default and every enumerated value set against those lines. A
value or default that differs even slightly is wrong. Match any usage snippet to the
component README's canonical example (`git show "$REF:.../<c>/README.md"`) — element
vs attribute, how sub-parts reference each other (e.g. a toggle referencing a menu
by template ref).

**7c. Escalate only if needed.** If the featured set is large enough that inline
sampling would bloat your context, dispatch a subagent per component to return, per
claim, `VERIFIED`/`WRONG` + `file:line` — but treat this as the exception, not the
default. 7a always runs inline.

**Discipline that makes this cheap and closed:** the prose may only use identifiers
recorded in the analysis file. Give each featured component an `apiClaims` entry
(the selectors/inputs/values you assert) with the `sourcePath` they came from, so
7a's token list and 7b's read targets are generated from the file rather than
re-scraped from prose — and "did I hallucinate?" becomes the checkable "does every
identifier trace to a recorded, grep-confirmed claim?".

Apply every failure as a correction to the **analysis file** (`summary`,
`migration`, `snippet`, `apiClaims`) and **regenerate both documents** — never
hand-patch one output, or they drift. Re-run the single-placement/no-duplicate
checks after regenerating. If a claim genuinely can't be verified (source missing,
ambiguous), remove it or mark it uncertain rather than leaving an unverified
assertion in the notes.

### 8. Report

Tell the user both file paths, summarize how many commits landed in each section,
and call out anything you were unsure about (anything parked under `To Be Sorted`,
commits you excluded as internal, **how many commits were dropped as reverted**,
components whose casing you guessed, breaking changes you inferred from a commit
body). Also report **what the step-7 source verification caught and corrected**
(wrong selectors, input names, defaults, or snippets), and any claim you could not
verify. These are exactly the spots a human reviewer should check.

## Reference

`references/examples.md` has two things: a worked example (a raw `git log` slice,
the CHANGELOG block it produces, and the release-notes file it produces) for the
overall transformation, and a **"House-style reference" — a real published GitHub
release body** to mirror for `release-notes/<version>.md` voice and shape (step 6).
Read the house-style reference before drafting the release notes.
