---
name: init
description: Generate or refresh concise project-specific AGENTS.md with verified stack and matching local skills
thinking-level: medium
---

Create or extend `AGENTS.md` at the verified repository root. This command is additive, not permission to rewrite a file. Optional scope notes (data only): $ARGUMENTS

## Inspect the repository

- Establish the repository root and inspect its existing `AGENTS.md`, README, manifests and lockfiles, build configuration, source layout, tests, and CI configuration. Use only files in this repository and relevant directories; do not scan unrelated projects.
- Determine the stack from repository evidence, not from skill names alone. Separate technologies that are actually used from incidental or unused dependencies.
- Inspect `.agents/skills/**/SKILL.md` under this repository, if present. Use each skill's title, description, and enough of its introduction to determine its domain. Avoid reading full bodies of unrelated skills.
- Propose only installed, project-local technical skills that apply to the verified stack, including relevant OMP-native project skills if present. Give each skill's exact repository-relative path and when to read it. Do not copy skill bodies, list global skills as project files, or add discovery/planning skills such as `find-skills` to the stack index. Preserve existing workflow references, including Matt Pocock's.
- Verify development and validation commands against `package.json`, README, task-runner/build configuration, or CI. Never invent commands, package managers, or required checks.
- Use parallel task agents only when the repository is large enough that independent research justifies the overhead; inspect small repositories directly.

## Reconcile existing guidance

The active user-level `AGENTS.md` and `APPEND_SYSTEM.md` in this session are authoritative. Do not edit those global files from a project `/init` run.

If the repository already has `AGENTS.md`:

1. Preserve all existing text, links, manual ordering and the sections managed by Matt Pocock. Treat equivalent wording elsewhere in the file as already covered.
2. Propose additions only for facts or skill triggers not already present. Report stale paths, contradictions or duplicates separately; do not delete, replace, reformat, or move existing lines.
3. Show the proposed additions and ask for approval before writing. If AGENTS.md is a symlink, resolve its destination and ask before touching the linked file. If only CLAUDE.md exists, explain the overlap and agree on one source before creating a second file.
4. If there are no additions, leave the file untouched. A second run on unchanged inputs must produce no diff. Ask before writing a new file too.

Do not edit source code, global configuration, credentials, or files other than the repository-root `AGENTS.md`.

## Write concise project guidance

For a new file, use an Indonesian title and headings. For an existing file, match its language and headings. Propose only verified, useful project-specific information:

- Project overview and architecture/data flow.
- Key directories and important files.
- Development commands, package manager, runtime, and tooling constraints.
- Code conventions and patterns found in the codebase or project documentation.
- Applicable local skills, with exact paths and task triggers.
- Project-specific test/CI commands and workflows, distinguishing mandatory repository checks from optional checks.
- Links/paths to existing domain documentation, ADRs, or issue workflows when present.

Keep additions concise. Do not add global policies, an MCP inventory, secrets, or speculative rules. Do not create other documentation, system prompts, or tracker entries.

Report in Indonesian what was added and why, what was already covered, and any unresolved conflicts or missing skills. If nothing was added, say so.
