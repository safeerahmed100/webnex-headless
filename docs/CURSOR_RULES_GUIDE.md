# Cursor Rules — GitHub Repos & Ready-to-Use Sources

> A curated reference of the best public repositories for downloadable .mdc Cursor rules.
> Pull from these rather than writing from scratch for well-established tools.

---

## How Cursor Rules Work (Quick Recap)

Cursor uses `.mdc` files inside `.cursor/rules/`. Each file has a frontmatter header:

```
---
description: When this rule applies (Cursor uses this for auto-attach)
globs: ["app/**/*.tsx"]       # file patterns that trigger this rule
alwaysApply: false            # true = always injected into context
---
```

Three scopes:

- **Project rules** — `.cursor/rules/*.mdc` in your repo (what we've built)
- **Global rules** — Cursor Settings → Rules → applied to all your projects
- **`.cursorrules`** — legacy format, still works but being phased out; Agent ignores it

---

## The Best Repos to Pull Rules From

### 1. awesome-cursorrules

**`github.com/PatrickJS/awesome-cursorrules`**
The most comprehensive curated list. Hundreds of rules organised by framework/language.

Directly useful for webnexdesigns.com:

```bash
# Clone and browse — pick what you need
git clone https://github.com/PatrickJS/awesome-cursorrules
```

Key rules to grab:

- `rules/nextjs-app-router-cursorrules/` — Next.js App Router patterns
- `rules/typescript-cursorrules/` — strict TypeScript rules
- `rules/tailwindcss-cursorrules/` — Tailwind best practices
- `rules/react-typescript-cursorrules/` — React + TS component patterns

---

### 2. cursor.directory

**`cursor.directory`** (web) / **`github.com/cursor-directory/cursor-directory`**
Community-submitted rules with search and filtering. Has a web UI — search by stack.

Search these for webnexdesigns.com:

- "Next.js 16"
- "Payload CMS"
- "Tailwind CSS"
- "TypeScript strict"
- "SEO"

---

### 3. Cursor Rules Hub

**`github.com/bmadcode/cursor-custom-agents-rules-generator`**
Focuses on agent behaviour and multi-file workflows — good for understanding how AGENTS.md
and rules files interact in Agent mode.

---

### 4. Payload CMS rules (sources)

Payload doesn't maintain an official `.mdc` standard, but this repo already includes `payload-cms.mdc` as the most complete local reference.

If you want more examples, check:

- `github.com/payloadcms/payload` (issues/discussions) for community-contributed patterns
- Payload Discord `#next-js` channel

---

## How to Add a Rule from GitHub

### Option A — Copy a single file (recommended for one-offs)

```bash
# Example: grabbing the TypeScript strict rule from awesome-cursorrules
curl -o .cursor/rules/typescript.mdc \
  https://raw.githubusercontent.com/PatrickJS/awesome-cursorrules/main/rules/typescript-cursorrules/.cursorrules

# Then convert .cursorrules format → .mdc format by adding frontmatter:
```

```
---
description: TypeScript strict mode patterns
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: true
---
[paste content here]
```

### Option B — Use cursor.directory inline install

Some rules on cursor.directory have a one-click copy button. Paste the content into
a new file at `.cursor/rules/[name].mdc` and add the frontmatter header.

### Option C — Reference in global Cursor settings

For rules you want across ALL your projects (not just webnexdesigns.com):

1. Open Cursor → Settings (⌘,) → Rules
2. Paste rule content in the "Global Rules" box
3. These apply to every project without needing a `.mdc` file

Good candidates for global rules:

- "Never use console.log in production paths"
- "Always use named exports except for framework files"
- "Always add error handling to async functions"

---

## Rules already in this repo (workspace `.cursor/rules/`)

| File                                                                                                                                                                          | Notes                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `nextjs.mdc`, `design-system.mdc`, `typescript.mdc`, `seo.mdc`, `payload-cms.mdc`, `analytics-performance.mdc`, `accessibility.mdc`, `copy-messaging.mdc`, `resend-email.mdc` | `globs` include **`*.js` / `*.jsx`** so they attach to the current codebase. |

## Recommended rules to add later

| Rule File                    | When to add                 | Source                                                                  |
| ---------------------------- | --------------------------- | ----------------------------------------------------------------------- |
| `upstash-redis.mdc`          | Rate limiting on API routes | [awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) |
| `sentry.mdc`                 | Error monitoring            | [cursor.directory](https://cursor.directory)                            |
| `tailwind-components.mdc`    | Larger component library    | awesome-cursorrules                                                     |
| `payload-access-control.mdc` | Multi-role Payload admin    | Payload docs                                                            |

## Natural-language copy (optional)

- **[blader/humanizer](https://github.com/blader/humanizer)** — Claude Code skill (`SKILL.md`) to reduce “AI-ish” writing; based on Wikipedia/WikiProject AI Cleanup patterns. Install into Claude Code’s skills directory, **or** port key bullets into `copy-messaging.mdc` for Cursor.
- Third-party overview: [ucstrategies.com — Humanizer skill](https://ucstrategies.com/news/this-hidden-claude-humanizer-skill-makes-ai-writing-sound-like-a-real-person/) (not official Anthropic documentation).

---

## Quick commands for this project

**Windows (PowerShell)** — from repo root:

```powershell
Get-ChildItem .cursor\rules\*.mdc | ForEach-Object { Get-Content $_ -TotalCount 8 }
Select-String -Path .cursor\rules\*.mdc -Pattern "globs:"
```

**macOS / Linux:**

```bash
find .cursor/rules -name "*.mdc" | xargs head -5
grep -h "globs:" .cursor/rules/*.mdc
```

---

## Rule Writing Tips (from Community Learnings)

1. **Shorter is better.** Cursor injects rules into context on every relevant file. A 50-line
   rule beats a 500-line rule that gets ignored because it's too noisy.

2. **Use `globs` not `alwaysApply: true`** unless the rule truly applies to everything.
   `alwaysApply: true` costs context window on every request.

3. **Code examples > prose.** Cursor responds to "do it like this" far better than
   "you should always ensure that components follow the pattern of...".

4. **One concern per file.** Keep SEO rules in `seo.mdc`, Payload rules in `payload-cms.mdc`.
   Don't combine unrelated concerns — it confuses auto-attach.

5. **Test with Agent mode.** Open a page file and ask Cursor to "add a new service page".
   Check which rules it attached in the context panel. If the wrong rules fired, adjust `globs`.
