# omp-agent-config

Global agent instructions, safety boundaries, custom slash commands, and multi-agent orchestration for Oh My Pi (OMP) and Herdr.

Three custom commands cover repository audits and onboarding:

- `/init` inspects a repository and drafts or enriches a root `AGENTS.md` following Matt Pocock principles, preserving existing instructions without overwriting.
- `/codebase-audit` scans a codebase for shallow wrapper modules, duplicate UI components, and redundant helper logic using structural graph discovery.
- `/modern-web-audit` evaluates frontend markup and styles against Google Chrome's Modern Web Guidance, identifying legacy JavaScript patterns that can be replaced by native web platform features.

Four core files govern agent behavior, security constraints, and execution flow:

- `RULES.md` sets non-negotiable boundaries on authorization, data safety, host protection, and verification integrity.
- `AGENTS.md` establishes human ownership over technical decisions, scopes of work, and bilingual communication rules.
- `PERSONALITY.md` enforces a direct, outcome-first colleague persona free of sycophancy, excessive reassurance, and decorative formatting.
- `APPEND_SYSTEM.md` integrates runtime tool policies, frontend guidance retrieval, and worker delegation protocols.

## The Core Rules: What Gets Blocked

`RULES.md` serves as a machine-checked constitution for agent actions. The agent cannot waive these boundaries on its own.

| Action Category | Blocked Without Prior Human Approval | Permitted Autonomously |
| :--- | :--- | :--- |
| **Git & GitHub** | `git push`, branch deletion, PR creation/merge, issue mutations | Local branch creation, status checks, diff inspections, local staging/committing within scope |
| **Infrastructure** | Connecting to remote servers, running deployment scripts, applying migrations | Reading local deploy manifests, validating configuration syntax |
| **Data & Files** | Deleting databases, clearing `.env` files, overwriting SSH keys | Scoped source edits, removing dead code made obsolete by the task |
| **Verification** | Disabling tests, dropping assertions, suppressing linter errors, bypassing hooks | Running test files that touch the changed code, adding tests for edge cases |
| **Privilege** | Invoking `sudo` or unattended root escalation | Invoking `pkexec` with an absolute path after displaying the password dialog prompt |
| **Subagents** | Spawning more than two active delegated agents or concurrent test runners | Up to two isolated worker agents running serially or under resource caps |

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

## Multi-Agent Workflows with Herdr

This repository provides an out-of-the-box pipeline for multi-agent coordination between OMP and [Herdr](https://herdr.dev):

```
                        +----------------------+
                        | ticket-orchestrator  |
                        | (Roadmap & Planning) |
                        +----------+-----------+
                                   |
                  Generates .ai/rencana-model-*.md
                                   |
                                   v
                        +----------------------+
                        |    ticket-runner     |
                        | (Execution & Verify) |
                        +----------+-----------+
                                   |
                    Spawns workers via Herdr CLI (hc)
                                   |
                                   v
+----------------------------------+----------------------------------+
| Worker 1: Isolated Git Worktree  | Worker 2: Isolated Git Worktree  |
| Telemetry: herdr-omp-agent-state | Telemetry: herdr-omp-agent-state |
+----------------------------------+----------------------------------+
```

1. **Telemetry sync (`extensions/herdr-omp-agent-state.ts`)**: Connects each OMP session to the Herdr IPC socket (`HERDR_SOCKET_PATH`), streaming real-time agent lifecycle states (idle, busy, streaming) to the corresponding Herdr terminal pane.
2. **Roadmap planning (`skills/ticket-orchestrator`)**: Reads project tickets, resolves dependency order, selects appropriate AI models per task complexity, and drafts an execution roadmap.
3. **Worker dispatch (`skills/ticket-runner`)**: Consumes the roadmap, launches isolated worker agents in dedicated worktrees via `hc`, verifies implementation against acceptance criteria, and enforces clean joins.

## Skills Catalog

| Skill | Purpose | Key References / Tools |
| :--- | :--- | :--- |
| `ticket-orchestrator` | Task sequencing, dependency resolution, and model selection | Generates roadmap in `.ai/` |
| `ticket-runner` | Execution of approved tickets in isolated worktrees | Herdr CLI (`hc`), git worktrees |
| `codebase-memory` | Structural code knowledge graph for impact analysis | Calls/callees, blast radius, Cypher queries |
| `chrome-extensions` | Manifest V3 extension engineering and Web Store readiness | CSP sandbox, permissions audit, listing templates |
| `modern-web-guidance` | Google Chrome modern web platform recommendations | Local `modern-web.mjs`, guides corpus |
| `deploy` | Staging and production release management | Pre-flight verification, SSH/systemd rollback |
| `project-agents` | Additive repository instructions manager | Reconciles Matt Pocock and custom setups |
| `ponytail-debt` | Technical debt ledger for deferred shortcuts | Scans `shortcut:` and `ponytail:` comments |
| `ponytail-help` | Quick reference for minimal-diff engineering | Lite, full, and ultra modes |

## Extensions & Token Optimization

Context window space is directly preserved through two runtime extensions:

- **`extensions/rtk.ts`**: Automatically intercepts Bash tool calls and routes supported commands through `rtk rewrite`. Compresses verbose terminal outputs (such as `git status`, test runs, or directory listings) before injecting them into the context window. Requires `rtk >= 0.23.0`.
- **`extensions/te-omp-config.ts`**: Configures TokenEconomizer runtime parameters (`TOKENECONOMIZER_HOME`, `TE_MICROSKILLS=envfacts`).

## Bilingual Communication Protocol

The agent strictly divides languages by role to maintain clear communication while preventing code contamination:

- **Human-Agent Dialogue**: Indonesian is used for chat messages, task explanations, decision requests, ticket roadmaps, and audit reports.
- **Codebase Artifacts**: English is strictly required for code identifiers, comments, tests, git commit messages, and agent-to-agent worker prompts.
- **Decision Requests**: Material trade-offs must be stated before asking for a choice, with the recommended option explicitly tagged as `(Rekomendasi)`.

## What Gets Protected: The Boundary Model

This repository is structured so that private infrastructure details and local session histories never reach GitHub:

- **`vps.md`**: Contains private server IP addresses, SSH credentials, and deploy paths. Strictly ignored by `.gitignore`. A sanitized `vps.example.md` is provided as a schema template.
- **`mcp.json`**: May contain proprietary MCP server paths or active third-party API keys. Ignored by `.gitignore`. A sanitized `mcp.example.json` provides the public reference.
- **Local Databases & Memories**: `*.db`, SQLite WAL files, Mnemopi memory banks (`memories/`), and session transcripts (`sessions/`) are excluded from tracking.
- **`config.yml`**: Tracks base model preferences and UI options. Sensitive secrets are kept in environment variables or external credential stores.

Verify ignore status locally:
```bash
git check-ignore -v vps.md mcp.json agent.db sessions/ memories/
```

## Installation

### 1. Clone into OMP Agent Directory

```bash
# Backup existing agent directory if present
[ -d ~/.omp/agent ] && mv ~/.omp/agent ~/.omp/agent.bak

# Clone repository
git clone https://github.com/firdaus12p/omp-agent-config.git ~/.omp/agent
cd ~/.omp/agent
```

### 2. Run Initializer

```bash
chmod +x setup.sh
./setup.sh
```

The script verifies local prerequisites, creates default configuration files if missing, fetches the upstream Modern Web Guidance corpus into `resources/`, and links the required skill symlinks.

### 3. Configure Local Credentials

1. **Model Preferences**: Adjust `config.yml` to specify your preferred AI model roles:
   ```yaml
   modelRoles:
     default: github-copilot/gemini-3.8-flash-1m:high
   ```
2. **MCP Servers**: Copy `mcp.example.json` to `mcp.json` (if not done by `setup.sh`) and add personal API keys:
   ```json
   {
     "mcpServers": {
       "context7": {
         "command": "npx",
         "args": ["@upstash/context7-mcp@1.0.31"],
         "env": { "CONTEXT7_API_KEY": "YOUR_KEY" }
       }
     }
   }
   ```
3. **Remote Servers (Optional)**: If using `deploy`, copy `vps.example.md` to `vps.md` and set strict file permissions:
   ```bash
   cp vps.example.md vps.md
   chmod 600 vps.md
   ```

## Architecture Note

Oh My Pi (OMP) is built on top of the **Pi Coding Agent core engine** (`@earendil-works/pi-coding-agent`). Extensions in `extensions/` and skills in `skills/` conform to the Pi package specification and load directly inside OMP's interactive TUI environment.

## License

MIT License. See [LICENSE](LICENSE) for details.
