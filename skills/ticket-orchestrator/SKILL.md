---
name: ticket-orchestrator
description: "Plan project tickets, stories, or epics by resolving dependencies, selecting available models and supported reasoning levels, choosing execution modes, and producing an actionable roadmap with worker prompts. Use for ticket sequencing, model recommendations, execution planning, or deciding what to work on next. Supports BMAD, Matt Pocock skills, custom workflows, and projects without a framework."
---

# Ticket Orchestrator

Produce an evidence-based execution roadmap for the active project. This skill owns planning, model selection, dependency ordering, and execution recommendations. Execution and verification follow the selected workflow: use its verified implementation skill directly, or Ticket Runner for approved Herdr orchestration.

Write plans and user-facing communication in Indonesian. Write executable worker prompts entirely in English.

## 1. Resolve scope and workflow

- Resolve the active project root, requested tickets, existing tracker, specifications, and planning artifacts. Keep all project-specific information inside that project.
- Reuse existing artifacts and decisions. Do not create a competing specification, ticket system, or workflow.
- Read the acceptance criteria, status, prerequisites, and relevant requirements of each in-scope ticket.
- Identify the installed workflow and applicable skills. Follow BMAD, Matt Pocock, or custom project workflows as configured. If none exists, plan directly from the requirements and repository evidence.
- Verify actual skill names, paths, and invocation methods. Do not assume a framework or skill is installed.
- Resolve implementation decisions, required test boundaries, and consequential ambiguities before assigning unattended work. Preserve mandatory workflow approval gates.
- Planning does not authorize implementation, tracker mutations, installations, or release actions. Follow `RULES.md`.

For advice-only requests, answer without creating files or starting workers.

## 2. Establish model availability

Use the intended execution environment, defaulting to OMP.

- Read the project's `.ai/available-models.md` when present, including provider restrictions, quotas, preferred models, and escalation conditions.
- Verify availability using the execution environment's model inventory and documented controls. For OMP, inspect `omp models --help` and the supported inventory commands when necessary.
- Distinguish catalog availability, confirmed account access, supported reasoning controls, and remaining quota. None implies the others.
- Use `omp usage` or another verified usage interface when relevant. Label unavailable quota information as `kuota belum diverifikasi`. Do not expose credentials or spend quota merely to probe access.
- Use official documentation or relevant benchmarks when model capabilities materially affect the recommendation. Do not disclose private ticket details in external searches.
- Preserve exact provider-qualified model identifiers. Do not invent model versions or reasoning settings.
- Update project model inventory only when authorized and when confirmed information has materially changed.

If model availability remains unconfirmed, preserve the dependency plan and mark the affected execution step as blocked for model assignment. Do not fabricate a primary model or prevent completion of independent planning work.

## 3. Select model and reasoning level

Choose the least costly available model that can reasonably satisfy the task's complexity, risk, and verification requirements.

| Work | Suggested capability | Reasoning demand |
|---|---|---|
| Mechanical edits and small documentation changes | Fast | Low |
| Scoped UI, CRUD, validation, localized bugs | Balanced | Low to medium |
| Cross-layer features and integration | Balanced or heavy | Medium to high |
| Architecture, broad refactoring, unclear bugs | Heavy | High |
| Authentication, permissions, payments, security, migrations | Heavy | High |
| Requirements clarification and specification | Balanced or heavy | Medium to high |
| Ticket decomposition and dependency planning | Balanced | Medium |
| Code review | Balanced or heavy | Match risk and breadth |

These are selection heuristics, not fixed model rankings or performance guarantees.

For each execution step:

- Recommend one primary model and explain why it fits.
- Map reasoning demand to an exact supported setting. Record provider-managed reasoning when no selectable control exists.
- Recommend a fallback only when availability, suitability, and allowed data destinations are known. Record the conditions for using it; recommendations are not authorization.
- When the ideal model is unavailable, narrow the work, strengthen verification, or require appropriate review. Do not present a weaker model as equivalent without evidence.

After a failed attempt, diagnose the cause before recommending another model or higher reasoning. A test intentionally failing during TDD is not an execution failure.

## 4. Resolve dependencies and readiness

Build a dependency map from ticket requirements and relevant codebase evidence.

- Distinguish explicit dependencies from inferred dependencies, with reasons and source references.
- Consider shared files, API contracts, schemas, migrations, configuration, generated files, lockfiles, and integration requirements.
- Use Codebase Memory for material structural questions when available, following its evidence and coverage rules.
- Verify prerequisites against the authoritative tracker and implementation evidence. A status label alone is not proof that a dependency is usable.
- Classify tickets as ready now, ready after a named prerequisite, blocked, or completed. Preserve unknown status explicitly.
- Detect missing prerequisites, dependency cycles, unresolved requirements, and conflicting changes.
- Prefer an order that unblocks downstream work without sacrificing correctness.

## 5. Choose execution modes

| Mode | Use when |
|---|---|
| Standalone | One independently executable ticket |
| Bundled | Closely related tickets fit one coherent implementation and verification boundary, and the selected workflow permits bundling |
| Sequential | Tickets depend on earlier outputs or modify shared contracts or edit surfaces |
| Parallel | Tickets are independently ready, with stable contracts and non-conflicting changes |

Default to one active implementation worker. Recommend parallel execution only when its expected benefit justifies coordination and resource costs.

For an independently executable ticket, offer direct interactive execution with the verified implementation skill when allowed by applicable instructions, or Ticket Runner when the owner wants coordinated Herdr execution. "Standalone" describes dependencies, not a required launcher. Do not require a parent agent in a direct session.

For parallel work, plan separate Git worktrees or another explicitly approved isolation mechanism, including integration order and verification. Worktree isolation does not remove logical dependencies.

Respect the concurrency limits in `RULES.md`. Preserve every ticket's acceptance criteria and required workflow checkpoints.

## 6. Produce the execution roadmap

For an authorized roadmap request, update the existing roadmap for the same scope when available. If none exists, save a new roadmap under `.ai/rencana-model-<scope>.md` using a filesystem-safe scope identifier. For advice-only requests or when artifact creation is not authorized, provide the requested guidance without writing files.

The roadmap owns execution recommendations. The project's existing tracker remains authoritative for recorded ticket status.

Include:

### Context and status

- Project root, scope, source artifacts, workflow, and planning date.
- Ticket counts by status and unresolved requirements.
- Relevant model inventory, evidence date, availability, reasoning controls, and quota limitations.

### Dependencies and readiness

For each ticket, record:

- ID, title, and source reference.
- Current status and prerequisite evidence.
- Ready now, ready after a prerequisite, or blocked.
- Specific blocker or unresolved requirement.

### Execution steps

For every planned step, include:

- Step number, ticket IDs, execution mode, and prerequisites.
- Exact primary provider/model and supported thinking setting, or an explicit model-assignment blocker if availability is unconfirmed.
- Proposed fallback and permitted escalation conditions, or no fallback.
- Verified implementation workflow and required skill paths.
- Expected edit surfaces, isolation requirements, conflict risks, and integration order.
- Acceptance criteria and required intermediate and final verification.
- Required approval gates and unresolved permissions.
- One complete English implementation prompt with shared ticket requirements and explicit clauses for direct interactive execution versus a supervised Ticket Runner worker.

Keep model and reasoning settings in step metadata, not inside the worker prompt.

The worker prompt must identify the ticket sources, specifications, applicable project rules, required skills, agreed decisions, scope, acceptance criteria, verification, and reporting language. Use verified paths and commands. Do not duplicate entire skill bodies.

The prompt must not assume a parent agent, approved worktree, baseline SHA, or permission that has not been verified. In direct use, instruct the agent to inspect the execution root and prerequisites before edits and, if blocked, present read-only evidence and ask the owner via OMP questions (or chat if unavailable) for a scoped decision or approval. Arrange execution from the approved root only after the gate passes. In Ticket Runner use, let its preflight supply verified launch details. Never trade away baseline safeguards, workflow reviews and commits, or resource and cost gates for convenience.
Direct interactive implementation sessions may use native OMP subagents for independent slices when useful, within `RULES.md` limits; a Ticket Runner worker is already delegated through Herdr and must not delegate again. If the direct session has the wrong working root, inspect and perform authorized preparation or supported handoff steps yourself; ask the owner only for missing approval or a step your tools cannot safely perform, and explain why. Do not silently launch a detached Herdr session. The prompt must keep a ticket in progress when required checks fail: diagnose and repair in-scope causes, rerun affected and final checks after the last edit, and explain any approval or unrelated-failure blocker instead of claiming completion. No-commit decisions do not waive local repair and verification.

Specify who reconciles the authoritative ticket after the selected workflow's required verification: the direct interactive session owns its ticket; a supervised Herdr worker reports evidence and the Ticket Runner parent owns the tracker update. Require scoped approval for issue mutations, mark only verified acceptance criteria, record the code location and commit/integration state, and refresh only the affected roadmap status. A locally resolved ticket must not be offered for reimplementation, but its label alone does not prove that downstream worktrees contain its code. When review or another mandatory gate is unresolved, report progress and ask for the decision instead of falsely marking completion. Follow the tracker's own close/merge semantics; never infer permission from the plan.

Check that the implementation skill's review/commit sequence is compatible with the review skill's diff semantics. If not, record the conflict and ask the owner for an explicit execution-only decision; do not silently reorder steps or modify installed skills. Approval of a sequence is not approval of any specific commit.

### Conflict and integration notes

Document work that cannot run together and the required integration sequence.

### Next action

Identify the next ready step or the exact blocker that prevents execution.

## 7. Handoff and maintenance

- Confirm that every unfinished in-scope ticket appears in the roadmap.
- Do not mark planned work as implemented or completed.
- Report the roadmap path, status summary, recommended next action, model, and reasoning level in Indonesian.
- Include a copy-paste implementation prompt only when it safely handles unresolved prerequisites as interactive preflight; label it as preflight-only until edits are authorized. Do not require a nonexistent parent or imply that the roadmap grants execution approval.
- On execution requests, follow the owner's chosen route when allowed by applicable instructions: the direct verified implementation skill for a standalone ticket or Ticket Runner for approved Herdr execution. When a material decision or approval is unresolved, show the evidence and ask a focused OMP question (or ask in chat if unavailable) before proceeding; never silently launch or mutate state.
- When new evidence changes dependencies, requirements, availability, or status, update only the affected plan sections within the authorized scope.
- Preserve completed work and verification evidence. Do not rewrite unrelated decisions.
- If the roadmap cannot be saved, report the limitation and obtain an appropriate writable destination or permission to provide it in chat.