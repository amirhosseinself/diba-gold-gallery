# Skill Governance (Diba Gold Gallery)

## Purpose
This document defines how project-specific OpenCode skills are used, maintained, and evolved for this repository.

## Available Skills
| Skill | Purpose | Primary users |
|---|---|---|
| `project-architecture` | Project structure, module boundaries, routing/data-flow patterns, where code belongs | frontend-developer, backend-developer, project-manager, researcher, ecommerce-specialist |
| `project-uiux` | RTL Persian UI system, tokens, layout, accessibility, motion, visual consistency | uiux-designer, frontend-developer, art-director, design-critic, qa-engineer |
| `framework-development` | Next.js 16.4 App Router patterns, server/client boundaries, route handlers/actions, caching/revalidation | frontend-developer, backend-developer, qa-engineer |
| `code-quality` | TypeScript/React quality, validation, error handling, maintainability, safe changes | all coding/review agents |
| `backend-and-data` | Prisma/PostgreSQL schema, repositories, auth, pricing/order logic, security/data integrity | backend-developer, ecommerce-specialist |
| `testing-and-qa` | Lint/build/check commands, manual QA matrix, responsive/a11y/security verification | qa-engineer, frontend-developer, backend-developer, project-manager |
| `project-seo-and-performance` | Metadata/sitemap/robots, Persian content SEO, image/font/perf/CWV rules | frontend-developer, researcher, ecommerce-specialist |

## Discovery and Loading (OpenCode)
- Skills live in `.opencode/skills/<skill-name>/SKILL.md` (project-local) and follow OpenCode skill frontmatter (`name`, `description`).
- OpenCode discovers project skills from `.opencode/skills/` (and also supports global/compatible locations). The `skill` tool lists available skills; agents load them by name when relevant.
- Agents must load only skills relevant to the task. Do not preload every skill.
- This environment confirmed discovery after creation by surfacing the new skills in available skills.

## How to Use Skills During Work
1. Identify task scope (UI, backend, routing, QA, SEO, etc.).
2. Load the matching skill(s) via the `skill` tool.
3. Follow the skill instructions and checklists.
4. If code reality conflicts with a skill, trust code evidence and create a proposal (do not silently "fix" the skill during unrelated work).

## Introducing a New Skill
- Create a new skill only when there is a real, repeated domain not covered by existing skills.
- Place it under `.opencode/skills/<name>/SKILL.md` with clear frontmatter and project-specific instructions.
- Add `references/` only for detailed material.
- Update this governance file, `SKILL_CHANGELOG.md`, and the relevant agent instructions.
- Validate discovery (`skill` tool lists it) and that references/paths are real.

## Improvement Proposals (Human-Approved)
- Agents must NOT edit existing skills during ordinary development tasks.
- When a gap is found, create a proposal file in `.opencode/skill-proposals/`.
- Filename format: `YYYY-MM-DD_<skill>_<short-slug>.md` (or include a unique ID).
- Use `.opencode/skill-proposals/TEMPLATE.md`.

Required proposal fields:
- Proposal ID
- Target skill
- Problem / missing instruction
- Evidence (actual file paths, task context, observed behavior)
- Proposed change
- Expected benefits
- Risks / breaking impact
- Validation procedure

## Approval and Application
- User reviews proposals and explicitly approves or rejects.
- Only approved proposals may be applied to skill files.
- Rejected proposals remain un-applied (status can be marked in the proposal file).
- After applying an approved proposal:
  - update the target `SKILL.md`/references
  - add an entry to `.opencode/skill-history/<skill>.md`
  - add an entry to `.opencode/SKILL_CHANGELOG.md`
  - bump version (semantic versioning)

## Versioning Policy
- Start at `1.0.0` for initial skill creation.
- Patch (`x.y.Z`): clarifications, typo fixes, non-behavioral instruction tuning.
- Minor (`x.Y.z`): new guidance sections, new references, additive rules.
- Major (`X.y.z`): breaking/restrictive rule changes or major scope reshaping.
- Never invent historical versions.

## Conflict Resolution
Before proposing/applying changes:
- Check for duplicate instructions across skills.
- Check consistency with actual code/config.
- Prefer the most specific skill (e.g., pricing formula detail belongs in `backend-and-data`, not duplicated everywhere).
- If two skills overlap, keep a short rule in one and cross-reference.

## Validation Procedure
- Structural: frontmatter exists, file names/paths valid, references exist.
- Technical: instructions match `package.json`, Next/Prisma/Tailwind versions, and actual code patterns.
- Integration: agent docs reference correct skills; no unsupported OpenCode config keys invented.
- Discovery: skill appears in OpenCode available skills.
- Safety: no secrets, no destructive commands, no app behavior changes bundled into skill maintenance.

## Ownership / Review
- Project owner (user) is the approval authority for skill changes.
- Agents may propose, but never self-approve.
