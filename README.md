# OMP Setup for All (`OMP-SETUP-FOR-ALL`)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OMP Compatible](https://img.shields.io/badge/OMP-Agent%20Ready-blue.svg)](https://github.com/firdaus12p/OMP-SETUP-FOR-ALL)
[![Pi Engine](https://img.shields.io/badge/Pi-Coding%20Agent-purple.svg)](https://github.com)

A battle-tested, production-ready global agent configuration and prompt architecture for **Oh My Pi (OMP)** and Pi-compatible AI coding agents.

This setup enforces **disciplined autonomy**, **strict data safety boundaries**, **Matt Pocock-aligned software principles**, and **token-economical execution workflows**.

---

## 📑 Table of Contents

- [Core Philosophy](#-core-philosophy)
- [Architecture & File Structure](#-architecture--file-structure)
- [Prompt Hierarchy & Rules](#-prompt-hierarchy--rules)
- [Custom Commands](#-custom-commands)
- [Skills Ecosystem](#-skills-ecosystem)
- [Extensions & Token Optimization](#-extensions--token-optimization)
- [Security & Privacy Boundary](#-security--privacy-boundary)
- [Installation & Quick Start](#-installation--quick-start)
- [MCP Servers Configuration](#-mcp-servers-configuration)
- [License](#-license)

---

## 💡 Core Philosophy

1. **Safety First, Explicit Boundaries**: AI agents should never push to remote branches, mutate production state, deploy code, or alter sensitive infrastructure without explicit, human-scoped authorization.
2. **Matt Pocock Principles (Anti-Bloat & Lean Guidance)**: Avoid monolithic or fragile instructions. Project guidance files must be additive, cohesive, and preserve developer intent.
3. **Bilingual Workflow Separation**: 
   - **Indonesian**: Used for human-facing replies, task discussions, and user reporting to maintain intuitive communication.
   - **English**: Strictly enforced for code, comments, identifiers, git commit messages, and agent-to-agent worker prompts.
4. **Token Economization**: Context windows are valuable. This configuration integrates shell command rewriting (`rtk`), token economizing plugins, and graph-augmented codebase lookups to minimize context wastage.

---

## 📂 Architecture & File Structure

```text
~/.omp/agent/
├── AGENTS.md               # Global user persona, communication standards & scope boundaries
├── RULES.md                # Non-negotiable security, data safety & authorization boundaries
├── PERSONALITY.md          # Pragmatic, respectful, no-flattery colleague persona
├── APPEND_SYSTEM.md        # Runtime workflows, skill integrations & delegation policies
├── config.example.yml      # Base OMP configuration template (model roles, memory, TUI)
├── mcp.example.json        # MCP server integration templates (Supabase, GitHub, Context7)
├── vps.example.md          # Template for remote server safety (actual vps.md is untracked)
├── setup.sh                # Automated environment setup script
├── commands/               # Custom slash commands
│   ├── init.md             # /init - Intelligent repository onboarding & AGENTS.md generation
│   ├── codebase-audit.md   # /codebase-audit - Architectural and duplication audits
│   └── modern-web-audit.md # /modern-web-audit - Google Chrome modern web audits
├── extensions/             # Agent runtime extensions
│   ├── rtk.ts              # RTK bash command rewriting for token minimization
│   ├── te-omp-config.ts    # TokenEconomizer integration
│   └── herdr-omp-agent-state.ts # Herdr state synchronization
├── skills/                 # Agent domain capabilities & workflows
│   ├── chrome-extensions/  # Manifest V3 extension engineering & store readiness
│   ├── codebase-memory/    # Knowledge graph & structural impact analysis
│   ├── deploy/             # Staging & production deployment safety gates
│   ├── modern-web-guidance # Upstream Google Chrome modern web guidance (symlinked)
│   ├── ponytail-debt/      # Technical debt ledger reporter
│   ├── ponytail-help/      # Lean senior engineering quick reference
│   ├── project-agents/     # Safe Matt Pocock-compatible AGENTS.md manager
│   ├── ticket-orchestrator/ # Dependency resolution & execution planning
│   └── ticket-runner/      # Worker execution via Herdr
└── .gitignore              # Strict exclusion for credentials, DBs, and runtime state
```

---

## 🛡️ Prompt Hierarchy & Rules

### 1. `AGENTS.md`
Defines the working relationship between the user and the agent:
- The human developer retains ownership over all technical and architectural decisions.
- Establishes the bilingual standard: Indonesian for conversation, English for codebase artifacts.
- Enforces evidence-based recommendations grounded in actual repository code.

### 2. `RULES.md`
Strict, non-waivable safety gates:
- **Authorization**: Mandatory approval required prior to any `git push`, PR mutations, cloud deployments, data deletion, or production migrations.
- **Verification Integrity**: Prohibits disabling tests, weakening assertions, or bypassing lint checks to fake a passing state.
- **Resource Constraints**: Concurrency caps for local test workers and delegated subagents.
- **Host Safety**: Dedicated precautions for remote server operations and privileged host actions.

### 3. `PERSONALITY.md`
Establishes an effective colleague persona:
- Direct, constructive, and free of sycophantic flattery.
- Leads with outcomes and answers first, followed by technical reasoning.
- Uncompromising on engineering correctness and practical impact.

### 4. `APPEND_SYSTEM.md`
Augments the system prompt with tool execution protocols:
- Mandatory consultation of **Modern Web Guidance** for frontend HTML/CSS/JS work.
- Structural discovery via **Codebase Memory** prior to introducing new components.
- Standardized worker delegation rules for ticket-based workflows.

---

## ⚡ Custom Commands

| Command | Description |
| :--- | :--- |
| `/init [scope]` | Inspects the current repository and safely generates or enriches a root `AGENTS.md` without overriding existing Matt Pocock setups or clobbering existing developer rules. |
| `/codebase-audit [target]` | Performs a read-only architectural audit to detect shallow modules, duplicate UI components, and repetitive helper routines. |
| `/modern-web-audit [target]` | Audits web UI against official Google Chrome web-platform standards (e.g. native `<dialog>`, Popover API, Container Queries, `:has()`, `:user-invalid`). |

---

## 🧩 Skills Ecosystem

- **`ticket-orchestrator`**: Ingests user specifications or tickets, resolves dependencies, matches tasks with optimal AI models, and produces an actionable roadmap.
- **`ticket-runner`**: Executes planned roadmap items in isolated worker sessions through Herdr (`hc`), enforcing verification gates.
- **`codebase-memory`**: Interfaces with a knowledge graph MCP to map symbol dependencies, call chains, and transitive blast radius before making widespread changes.
- **`chrome-extensions`**: Complete guide and verification suite for Chrome Extension Manifest V3, CSP, sandbox boundaries, and Chrome Web Store review guidelines.
- **`deploy`**: Guides releases to staging or production with pre-flight checks, rollback readiness, and explicit sign-off gates.
- **`ponytail-*`**: Encourages lean, minimal-diff solutions that eliminate unnecessary abstractions.

---

## 🔒 Security & Privacy Boundary

This repository is designed from the ground up for safe public distribution:
- **No Private Server Details**: All hostnames, SSH keys, and IP addresses belong in `vps.md`, which is strictly excluded via `.gitignore`. A sanitized `vps.example.md` is provided as a reference.
- **No Local Databases Tracked**: Local SQLite databases (`*.db`, `*.db-wal`, `*.db-shm`), session history, and Mnemopi memory banks are untracked.
- **Zero Hardcoded Secrets**: Active `config.yml` and `mcp.json` files are ignored to prevent credential leakage.

To verify your local repository is clean at any time:
```bash
git status -s
git check-ignore -v vps.md config.yml mcp.json
```

---

## 🚀 Installation & Quick Start

### 1. Clone to your OMP Agent Directory
```bash
# Backup existing setup if present
[ -d ~/.omp/agent ] && mv ~/.omp/agent ~/.omp/agent.bak

# Clone this repository
git clone https://github.com/firdaus12p/OMP-SETUP-FOR-ALL.git ~/.omp/agent
cd ~/.omp/agent
```

### 2. Run the Environment Initializer
```bash
chmod +x setup.sh
./setup.sh
```
The script will:
- Initialize `config.yml` from `config.example.yml`.
- Initialize `mcp.json` from `mcp.example.json`.
- Fetch the Google Chrome Modern Web Guidance corpus into `resources/`.
- Ensure all skill symlinks are correctly established.

### 3. Configure Your Environment
1. **Model & API Configuration**: Edit `config.yml` to choose your default model and providers:
   ```yaml
   modelRoles:
     default: github-copilot/gemini-3.8-flash-1m:high
   ```
2. **MCP Integration**: Edit `mcp.json` and insert your personal API keys (GitHub, Context7, Supabase, etc.).
3. **(Optional) Server Inventory**: If using remote deployments, copy `vps.example.md` to `vps.md` and adjust permissions:
   ```bash
   cp vps.example.md vps.md
   chmod 600 vps.md
   ```

---

## 🔌 MCP Servers Configuration

This setup includes first-class support for the following Model Context Protocol (MCP) servers (see `mcp.example.json`):

| Server | Purpose |
| :--- | :--- |
| **Codebase Memory** | Code graph exploration, symbol callers/callees, and impact analysis. |
| **Context7** | Live, up-to-date documentation retrieval for external libraries. |
| **GitHub** | Repository, issue, PR, and GitHub Actions integration. |
| **Supabase** | Database migrations, advisors, schema inspections, and edge functions. |
| **Playwright** | Headless browser testing and web interaction. |

---

## 📄 License

This repository is distributed under the open-source **MIT License**. See [LICENSE](LICENSE) for details.

Developed and maintained with care by [firdaus12p](https://github.com/firdaus12p).
