# omp-agent-config

User-level instructions, commands, skills, and extensions for Oh My Pi (OMP). Herdr integration is optional and requires a separate Herdr installation.

Four core files govern agent behavior, security constraints, and execution flow:

- `RULES.md` sets non-negotiable boundaries on authorization, data safety, host protection, and verification integrity.
- `AGENTS.md` establishes human ownership over technical decisions, scopes of work, and bilingual communication rules.
- `PERSONALITY.md` describes how the main agent responds.
- `APPEND_SYSTEM.md` adds workflow and tool guidance; it does not install optional skills.

## Safety and approvals

`RULES.md` requires scoped approval before pushes, issue or PR changes, deployments, production migrations, destructive data operations, exports, real-user messages, or additional charges. Project and workflow rules can require approval for local commits too. Credentials and `.env` files must not be deleted or overwritten; verification cannot be weakened to make a run pass. Delegated workers share the global `task.maxConcurrency` budget; Herdr workers count toward it and also have a smaller cap in `RULES.md`. Local test workers have a separate limit. These instructions are not an operating-system sandbox.

## Commands

### `/init [scope]`

Inspects the repository root, package manifests, and active development commands, then drafts additions for `AGENTS.md`.

- Preserves existing sections managed by external tools or Matt Pocock workflows (`## Agent skills`, `Issue tracker`, `Domain docs`).
- Inserts verified stack commands, local patterns, and domain constraints into repository-level instructions.
- Refuses to write through symlinks or create competing instruction files when `CLAUDE.md` is present.
- Shows the proposed diff and waits for approval before touching the disk.

### `/codebase-audit [target]`

Performs a read-only structural audit of the project or target directory.

- Uses `codebase-memory` (or fallback source search) to trace call graphs and symbol references.
- Flags **shallow modules**: thin wrappers or pass-through utilities that increase navigation friction without reducing caller complexity.
- Flags **duplicate UI components**: overlapping modals, buttons, or form controls with identical responsibilities.
- Flags **utility duplication**: copy-pasted formatters, validators, and math routines across routes.
- Outputs findings grouped into three priority tiers with concrete reproduction locations and deletion/merge recommendations.

### `/modern-web-audit [target]`

Audits client-side HTML, CSS, and JavaScript using the local Google Chrome Modern Web Guidance corpus.

- Checks custom modal/dialog scripts against native `<dialog>` and the Popover API.
- Checks layout hacks against CSS Subgrid, Container Queries (`@container`), `:has()`, and `light-dark()`.
- Checks custom validation scripts against `:user-invalid` and native form controls.
- Runs locally with `DISABLE_TELEMETRY=1`. Does not alter files during audit runs.

## Ticket Workflows and Herdr Integration

This repository supports direct ticket execution in OMP alongside native [Herdr](https://herdr.dev) integration:

```mermaid
flowchart TD
  A[ticket-orchestrator plans the roadmap] --> B["Direct execution in OMP"]
  B --> C["Project implementation workflow (e.g. BMAD, GSD, TDD)"]
```

1. **Herdr status (`extensions/herdr-omp-agent-state.ts`)**: For a root OMP session with the required Herdr environment, the extension reports activity to its pane. Nested and non-Herdr sessions do not send those updates.
2. **Herdr skills (`skills/herdr` & `skills/herdr-core`)**: Provides official command guidance for controlling the Herdr terminal multiplexer layout (`herdr`) and managing sub-agents or background processes (`hc`).
3. **Roadmap planning (`skills/ticket-orchestrator`)**: Reads project tickets, resolves dependency order, selects appropriate AI models per task complexity, and drafts an execution roadmap.
4. **Execution and close-out**: Tickets use the project's verified implementation workflow directly in OMP, with native subagents when useful. The direct interactive session reconciles the tracker only after the required checks and scoped approval.
## Skills Catalog

| Skill | Purpose | Key References / Tools |
| :--- | :--- | :--- |
| `ticket-orchestrator` | Task sequencing, dependency resolution, and model selection | Generates roadmap in `.ai/` |
| `herdr` | Control Herdr multiplexer layout, tabs, and panes | `herdr` CLI |
| `herdr-core` | Run sub-agents, background workers, and terminals | `hc` CLI |
| `codebase-memory` | Structural code knowledge graph for impact analysis | Calls/callees, blast radius, Cypher queries |
| `chrome-extensions` | Manifest V3 extension engineering and Web Store readiness | CSP sandbox, permissions audit, listing templates |
| `modern-web-guidance` | Web-platform guidance fetched by `setup.sh` | Local `modern-web.mjs` after setup |
| `deploy` | Staging and production release management | Pre-flight verification, SSH/systemd rollback |
| `project-agents` | Additive repository instructions manager | Reconciles Matt Pocock and custom setups |
| `ponytail-debt` | Technical debt ledger for deferred shortcuts | Scans `shortcut:` and `ponytail:` comments |
| `ponytail-help` | Quick reference for minimal-diff engineering | Lite, full, and ultra modes |

When the optional Ponytail plugin is installed, use `/ponytail` to select its mode. The extension supplies the base rules, so the included config disables the separate `skill:ponytail` entry to avoid loading them twice. Review, audit, and gain stay available; the namespaced debt and help copies are disabled in favor of the local versions. A project can override `disabledExtensions`; use `omp skill list` to check what the current directory loads.

## Optional runtime extensions

- `extensions/rtk.ts` rewrites supported Bash commands only when `rtk >= 0.23.0` is installed and enabled; otherwise it passes commands through. It does not rewrite Git commits or pushes.
- `extensions/te-omp-config.ts` sets `TOKENECONOMIZER_HOME` when that variable is unset. It does not configure other TokenEconomizer options.

## Language

Replies to the owner use Indonesian. Code identifiers and comments, commit messages, and agent-to-agent prompts use English; existing project documents keep their own language. Explain trade-offs before requesting a decision, and mark the recommended choice `(Rekomendasi)`.

## Local files and publishing

`.gitignore` excludes the listed local filenames and runtime state. It cannot detect arbitrary secrets, protect files already tracked, or prevent forced additions. Inspect intended files and outgoing commits before publishing.

- `vps.md` and `mcp.json` are ignored local files; `vps.example.md` and `mcp.example.json` are public templates, not verified credentials or server settings.
- Databases (`*.db` and SQLite WAL files), memories, session transcripts, and caches are ignored.
- `config.yml` is tracked. Keep credentials out of it and review any changes before a public push.

## Installation

### 1. Clone into a fresh OMP agent directory

Do not run these commands over an existing `~/.omp/agent` directory. If one already exists, preserve it at a separate, unused location and reconcile its configuration before installing this repository.

```bash
git clone https://github.com/firdaus12p/omp-agent-config.git ~/.omp/agent
cd ~/.omp/agent
```

### 2. Run the setup script

Read `setup.sh` first. It copies example configuration only when the corresponding file is missing, downloads the current upstream web-guidance repository with Git (not a pinned revision), and creates a skill symlink. It does not check provider access, model availability, or all local prerequisites. This step requires network access.

```bash
chmod +x setup.sh
./setup.sh
```

### 3. Choose providers and optional services

The clone includes a tracked `config.yml`; `setup.sh` does not overwrite it. Before starting OMP, set `modelRoles.default` to a model available to an authenticated provider in `enabledProviders`. If you use `config.example.yml` instead, its GitHub Copilot model does not match its `enabledProviders` list (`cursor`), so edit both. The setup script does not log you in or verify a model.

The setup script also copies `mcp.example.json` to `mcp.json` when it is missing. The template contains optional server entries, including package-runner commands that can download packages. Remove unused entries, pin versions you intend to run, and supply credentials through your approved local mechanism. Do not put secrets in tracked files.

For remote releases, use `vps.example.md` only as a template for the ignored private `vps.md`. Host access and deployments still require separate approval.

## License

MIT License. See [LICENSE](LICENSE) for details.
