---
name: project-agents
description: Create, audit, or add verified project guidance to a repository's AGENTS.md without rewriting existing instructions or changing Matt Pocock's setup. Use for project AGENTS.md work, not for global agent policies or tracker setup.
compatibility: Requires OMP with the user-level commands/init.md prompt installed.
---

# Project AGENTS.md

Read `~/.omp/agent/commands/init.md` for the shared repository inspection and drafting rules. Use it as a reference, not as a command to invoke. If it is unavailable, report that and stop; do not fall back to a different `/init`.

## Inspect one repository

- Verify the project root and inspect its exact `AGENTS.md` and `CLAUDE.md` paths. If `CLAUDE.md` exists (with or without `AGENTS.md`), either path is a symlink, or an instruction override is active at the root, keep the run read-only. Report the existing source and ask the owner to resolve the canonical file separately. Never create a competing instructions file or edit through a symlink.
- Verify the current layout, package manager, and commands against active manifests, lockfiles, scripts, CI and relevant docs. Distinguish planned work and prototypes from the shipping code. Do not run project commands or install anything to gather this evidence.

## Draft only verified gaps

- Preserve the entire existing `## Agent skills` section through the next heading at the same or higher level (or end of file), including manual subsections. Preserve `Issue tracker`, `Triage labels`, and `Domain docs` wherever present. Reserve `## Agent skills` for Matt's setup, even in a new file; use a distinct heading such as `## Technical skills` for other skill guidance. Do not insert anything inside a managed block, including marker-delimited blocks from other tools.
- Leave `docs/agents/issue-tracker.md`, `docs/agents/triage-labels.md`, and `docs/agents/domain.md` untouched. If the project uses or requests Matt's workflow and its setup is missing or inconsistent, report it rather than inventing or repairing config. If the owner wants that setup, recommend the installed `setup-matt-pocock-skills` as a separate, explicitly requested run. Never invoke it from this skill.
- Keep the guide short: a project map, verified commands (with directory and when to run them), local conventions that matter, risky operations that require approval, and links to existing docs. List only relevant, verified skills with a task trigger and exact path, outside the protected sections. Match the project's language and avoid copying global rules, docs, or temporary ticket status.
- For an existing file, propose insertions only, using a suitable existing section outside protected blocks when possible. Treat equivalent guidance as already covered. Report stale paths, duplicates, or contradictory rules with their location and a suggested fix, separately from the proposed additions. Never silently correct them or override them with a new rule. With no useful additions, leave the file untouched.

## Preview, apply, and verify

1. For an audit or a draft-only request, stop after reporting. Otherwise show the exact proposed diff for the root `AGENTS.md` (including for a new file), explain why, and wait for explicit approval. Use `(Rekomendasi)` when presenting choices; silence is not approval.
2. Recheck the target and baseline from when the diff was proposed. If either has changed, stop and propose a fresh diff. Create the file only if absent; for an existing file use insertion-only edits, never a whole-file write. Do not delete, replace, move, or reformat any existing text. Write only the approved `AGENTS.md`, nothing else.
3. Verify the result against the pre-edit version, not only against Git HEAD: no changes beyond the approved insertions, all existing text and managed blocks unchanged, and no other file edited. Report what changed, what was preserved, and any findings left unapplied. A second run on unchanged inputs must propose no diff.
