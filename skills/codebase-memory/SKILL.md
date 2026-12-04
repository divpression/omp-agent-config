---
name: codebase-memory
description: "Use the codebase knowledge graph for architecture exploration, component reuse discovery, cross-module dependencies, call chains, impact analysis, dead-code candidates, structural audits, and graph queries. Complements native LSP and source tools without duplicating their work."
---

# Codebase Memory

Use graph evidence to understand code relationships efficiently. Treat the graph as a structural index, not the source of truth.

## 1. Tool selection

| Need | Preferred tool |
|---|---|
| Architecture and module overview | `get_architecture` |
| Structural discovery and reusable code candidates | `search_graph` |
| Incoming and outgoing call chains | `trace_path` |
| Impact of current Git changes | `detect_changes` |
| Complex relationships and aggregates | `query_graph` |
| Graph labels, relationships, and properties | `get_graph_schema` |
| Source of a qualified symbol | `get_code_snippet` |
| Index coverage and recorded gaps | `check_index_coverage` |
| Definitions, references, types, and rename | Native LSP when available |
| Exact text and configuration | Native Find/Grep |
| Actual implementation and behavior | Source inspection |

Use the smallest sufficient tool set. Do not repeat equivalent searches through graph, LSP, and text tools without a material verification need. Preserve OMP's native LSP requirements.

## 2. Project and index validation

- Before structural exploration, resolve the active repository or worktree and its exact indexed project using `list_projects` and `index_status`. Confirm identity, freshness, and generation when available.
- Reuse validated session context. Recheck after compaction if that context was lost, when switching projects or worktrees, or when source changes make freshness uncertain.
- Never use another project's graph as evidence for the active project.
- If the index is missing, stale, or unsuitable, use local source tools or obtain scoped approval to create or refresh the index. Follow the approval boundaries in `RULES.md`. Verify the relevant automatic indexing/watch settings when material; a previously approved project-scoped indexing policy may cover refreshes within that scope. Do not treat an automatic index as authorization to index other projects or worktrees.
- If MCP is unavailable, disclose the limitation and continue with native tools where sufficient. Do not claim graph verification.

## 3. Evidence tiers

- **Scout:** Fast, narrow positive discovery. Results are provisional. Do not make absence, exhaustive-impact, or dead-code claims.
- **Verify (default):** Task-directed graph queries, relevant trace directions, exact source verification for material claims, and complete relevant pagination.
- **Auditor:** Bounded-scope structural audit using a current graph generation, complete relevant pagination, broader relationships and both call directions when material, and explicit unresolved limitations.

Choose the lowest tier sufficient for the task. Escalate when risk, uncertainty, or the required conclusion demands stronger evidence.

## 4. Query and verification workflow

1. Identify the specific structural question and relevant scope.
2. Use narrow `search_graph`, `get_architecture`, or `trace_path` queries as appropriate. Discover exact qualified symbols before tracing ambiguous names.
3. For Cypher queries, inspect the relevant graph schema first and bound returned results. Follow pagination when required by the chosen evidence tier.
4. Once evidence paths are known, batch them into `check_index_coverage`. Include relevant scopes for negative or exhaustive claims. Check additional evidence paths discovered later before relying on them.
5. For partial, skipped, excluded, stale, pending, or unknown coverage, inspect the affected source paths or ranges directly.
6. Verify material findings against the current source. A clean coverage result means no recorded gap, not proof of completeness.

Treat zero-degree nodes as dead-code candidates, not confirmed unused code. Account for framework entry points, exports, dynamic imports, runtime dispatch, configuration, and external callers before recommending removal.

Graph relationships indicate indexed structural connections; they do not independently prove runtime behavior or correctness.

## 5. Delegation

Reuse graph evidence already collected by the parent. When a worker has verified access to the correct project graph, it may perform assigned graph queries directly without repeating completed searches.

When the worker lacks suitable MCP access, gather the required evidence and coverage in the parent first. Pass the evidence tier, project identity, freshness, bounded scope, relevant queries, pagination state, qualified symbols, source paths, coverage gaps, verified findings, and unresolved questions.

Verify that graph evidence matches the worker's actual repository or worktree. Use local source tools for missing coverage or changes not represented by the index. Do not claim access or verification that did not occur.

## 6. Reporting

For material graph-based findings, identify the relevant symbols or source paths, explain their relationships, and disclose coverage or freshness limitations.

Distinguish verified source facts from graph-derived candidates and unresolved inferences. Match reporting detail to the request and evidence tier.