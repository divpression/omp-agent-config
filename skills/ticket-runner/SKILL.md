---
name: ticket-runner
description: "Execute approved, ready project tickets in OMP through Herdr. Consume an existing execution roadmap, validate prerequisites and workflow gates, launch isolated workers within resource limits, verify results, and maintain execution progress. Use only for explicit ticket execution requests."
---

# Ticket Runner

Execute approved ticket work using OMP and Herdr (`hc`). Consume the roadmap produced by `ticket-orchestrator`; do not recreate its planning process.

Write user-facing communication and execution reports in Indonesian. Preserve English worker prompts.

## 1. Resolve execution scope

- Locate the active project, authoritative ticket sources, and matching `.ai/rencana-model-*.md` roadmap.
- Identify the requested ticket IDs and execution step. If the target or intended batch is unclear, ask a focused question and recommend one ready ticket by default.
- If no suitable roadmap exists, use `ticket-orchestrator` to prepare the missing plan. Write a roadmap only when artifact creation is authorized. Do not treat planning as execution approval.
- Revalidate ticket status, prerequisites, acceptance criteria, model availability, required skills, and relevant repository state.
- Verify that the implementation workflow is installed and applicable. Use its actual entry point rather than assuming `/implement` or a BMAD command exists.
- Stop affected execution when requirements, prerequisites, permissions, or mandatory workflow gates remain unresolved.

Do not expand the requested ticket scope.

## 2. Preflight and approval

Prepare one concise execution draft in Indonesian containing:

- Target tickets and verified readiness.
- Primary provider/model, supported thinking setting, and quota limitations.
- Exact execution mode, worker count, working directories, and expected edit surfaces.
- Required skills, relevant MCP tools, and implementation decisions.
- Acceptance criteria, intermediate checks, final verification, and integration method.
- Proposed fallback conditions, data destinations, and additional costs.
- Required local Git operations, exact ticket IDs and tracker fields to update (status, verified criteria, evidence), roadmap updates, or other actions needing approval.

Default to sequential execution with one implementation worker.

Obtain explicit approval for the proposed execution wave before creating worktrees, launching workers, or editing implementation files. Authorized roadmap creation is a planning action and does not grant execution approval. Reuse existing approval only when it covers the exact draft and applicable workflow gates.

Resolve required interactive design decisions and test boundaries before unattended execution. If the selected workflow requires a local commit, independent review, or full-suite verification, include those requirements in preflight. Do not grant a worker blanket permission to commit, merge, push, or deploy.

## 3. Prepare the execution environment

Before launching:

- Verify `omp`, `hc`, the installed CLI capabilities, and the applicable Herdr agent guidance using `hc --skill` when available.
- Capture the parent's `HC_TERMINAL_ID` and validate it with `hc get`.
- Confirm the approved model, reasoning setting, provider boundaries, working directory, and active configuration.
- Check whether automatic fallback, role models, prewalk, or session resumption could violate the approved execution scope or provider boundaries. Prevent unauthorized transitions using supported session controls. Do not silently modify global configuration.
- Record the starting Git branch, commit, and existing user changes. Do not overwrite, reset, stash, or include unrelated user work.
- For parallel execution, prepare separately approved worktrees or equivalent isolation. Verify that workers cannot modify overlapping edit surfaces or interfere with shared runtime resources.
- Distinguish the canonical project root from each worker's execution worktree. Verify that required specifications, ticket artifacts, instructions, skills, and configuration are accessible from the worker. Worktrees do not automatically contain untracked, ignored, or uncommitted files. Verify that the worker baseline includes all approved prerequisites. Supply only required approved artifacts or verified read-only references to the canonical project root. Never copy secrets or allow workers to edit the canonical source tree from an isolated assignment.
- For external OMP workers, enforce the no-recursive-delegation policy using verified session-specific controls. Set `task.maxRecursionDepth: 0` through a supported worker-session configuration overlay; verify the effective setting before assigning implementation. Disable other delegation routes through supported controls where available, and explicitly prohibit eval agent spawning, workpools, additional Herdr workers, and delegation through alternative tools. Do not modify global settings for this purpose. If the necessary controls are unavailable or the approved limits cannot be maintained, stop and resolve an alternative with the user.
- Allocate the available worker and testing budget according to `RULES.md`.

If Herdr or a required capability is unavailable, report the blocker and use only an explicitly approved alternative.

## 4. Launch approved OMP workers

For each approved execution boundary:

1. Read the exact worker prompt and model metadata from the roadmap.
2. Preserve its acceptance criteria and implementation decisions.
3. Add the actual execution root, applicable project instructions, required skill paths, relevant evidence, approval boundaries, assigned verification, and resource budget.
4. Include the applicable workflow exceptions from `APPEND_SYSTEM.md`, especially intermediate TDD checks and required handoffs. Do not rely on inherited context.
5. Instruct workers to stop and contact the parent when a new decision, permission, or material scope change is required.
6. Require a completion or blocker report in Indonesian. Supply the captured parent terminal ID as a literal destination for `hc send`.

Use the installed Herdr syntax to launch OMP interactively with a unique terminal name, the verified working directory, exact provider-qualified model ID, supported thinking setting, and the approved prompt.

The intended command shape is `hc run --bg --parent <verified-parent-id> --name <name> --cwd <root> omp --model <provider/model> --thinking <level> <prompt>`.

Treat this as an argument structure, not a literal shell command. Include the verified worker-session configuration overlay from preflight (using `--config` if supported) before the prompt. Omit unsupported or provider-managed thinking options. Quote arguments safely and verify the installed CLI syntax. Never use `--no-parent`, `--no-notify`, automatic approval flags, or Pi instead of OMP for a supervised worker.

Capture the returned child terminal identity. Use `hc get` to verify that it is live, belongs to the verified parent, runs OMP in the approved worktree on the approved model, and received its first task (check delivery metadata when available and inspect its screen if uncertain). Launch, supervise, and recover the worker yourself; `hc attach` is optional viewing for the owner, not a command they must run to start or continue the work.

Do not blindly resend a task or launch another worker when startup or delivery status is uncertain.
If the terminal exits or is stopped by a restart, do not claim it is still running. Inspect its history and saved work, then resume only the approved task without duplicating a possibly active worker.

## 5. Monitor and coordinate

- Track only workers created for the current approved wave.
- Use `hc get`, `hc wait`, and `hc read --lines 100` or additional bounded history when needed.
- Distinguish working, awaiting approval, blocked, failed, idle, and completed states. A message, timeout, or idle terminal alone does not prove completion.
- If a worker returns with required checks still failing, keep its ticket in progress and direct continued diagnosis, in-scope repair, and verification after the last edit. A no-commit decision does not end this work. For a new permission, material scope change, or unrelated failure, ask the owner in the interactive parent via OMP Questions: name the failed check, cause, smallest proposed action, reason, and risk. Do not close the wave merely because a worker returned or a terminal was opened.
- Resolve new user decisions in the parent. Send only the relevant approved clarification to the intended child.
- Do not retry failed work blindly, increase reasoning automatically, or switch models without applicable approval.
- Keep parallel workers inside their assigned scopes and shared resource limits.
- Do not begin a dependent ticket before its prerequisite has passed the required verification and integration gates.

## 6. Verify and integrate

Treat worker reports as claims requiring verification.

- Inspect each worker's actual changes against its assigned baseline, acceptance criteria, and approved scope.
- Verify reported findings and check results using relevant source, diagnostics, and command evidence.
- Preserve the selected workflow's required verification. Run missing or invalidated checks and checks needed after integration. Avoid repeating valid checks against an unchanged candidate without a material reason.
- When a workflow requires full-suite verification or independent review, satisfy that requirement within the approved resource budget. Do not substitute narrower checks without resolving the requirement.
- Preserve existing user changes and unrelated repository state.
- Integrate parallel results only through the approved method. Resolve conflicts without silently changing another ticket's behavior.
- Revalidate affected contracts and dependent behavior after integration.

If a required check fails, diagnose and correct the in-scope cause. Respect existing unrelated failures and report their impact. Do not claim completion while a required check, integration step, or acceptance gate remains unresolved.

Before recording a ticket as complete, match each acceptance criterion and required review to evidence for the final candidate. Do not equate passing tests with a committed or integrated branch; verify that dependent tickets' execution baseline contains the prerequisite code. If evidence is missing, keep the work open and ask for the necessary decision rather than reporting completion.

For workflows requiring human acceptance, report the work as awaiting acceptance rather than marking it done.

## 7. Record progress and continue

Update the existing roadmap within the approved scope:

- Ticket implementation and verification results.
- Changed files or commits, where applicable.
- Completed, pending-integration, awaiting-acceptance, and blocked work.
- Remaining checks and unresolved decisions.
- Next ready action.

After the selected workflow's completion gates pass, reconcile the exact approved ticket in the authoritative tracker: update its completion status, check only proven criteria, and record verification, code location, and whether the work was committed or integrated. The Herdr worker reports evidence; the parent makes the authorized tracker change and then updates the affected roadmap sections. If the approval does not cover that mutation, ask the owner via OMP Questions instead of silently leaving a misleading ready label or editing without permission. Follow the tracker's own close/merge rules; a completed local implementation does not by itself unblock a dependent worktree lacking its code.

Continue to the next approved ticket only after revalidating its readiness. If context has become insufficient, preserve verified progress and use an approved handoff or fresh session. Do not use arbitrary context percentages as proof of readiness.
An approved wave, including two approved tickets, remains under the parent's supervision until each ticket passes its required verification and integration gates or is explicitly blocked by an unresolved owner decision. Never report a wave complete merely because its workers were launched.

## 8. Cleanup and final report

After preserving the required output and verification evidence, clean up only terminals created for the completed wave:

- Use `hc kill` only when the owned worker is no longer needed and is still running.
- Use `hc rm` only for finished terminals whose required evidence has been retained.
- Preserve active, blocked, or user-requested sessions when further work or investigation is needed.

Do not delete worktrees, branches, unintegrated changes, or other user resources without applicable authorization. Do not alter Herdr layout, tabs, or theme unless requested.

Report in Indonesian:

- Ticket outcomes and user-visible changes.
- Verification performed and its results.
- Integration and acceptance status.
- Blockers, remaining checks, and the next ready ticket.
- Updated roadmap path and any applicable approval needed.

Never mark a ticket complete based solely on a worker summary or a passing check that does not establish its acceptance criteria.