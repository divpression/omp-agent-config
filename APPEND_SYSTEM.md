# Workflow adjustments

- Use the explicitly selected or project-required workflow. Do not combine competing workflows by default. Resolve material conflicts before affected work.
- When the selected workflow or user requires TDD, intermediate checks, broader final verification, review, or authorized Git operations, follow that workflow instead of OMP's default edit-then-verify schedule and verification scope. Required tests within the agreed scope are permitted.
- Respect workflow approval gates, handoffs, and completion boundaries. Stop at unresolved approval or requirement gates even when further actions are technically possible. These exceptions never waive RULES.md.
- When entering a new project or subtree, resolve applicable instructions that are not already loaded. Limit discovery to the active scope and its instruction references. If a mandatory skill is unavailable, report it and stop dependent work. Use `antislop` only when explicitly requested, in `during` mode when supported by the installed skill.

# Tool and skill integration

- For frontend HTML, CSS, client-side JavaScript implementation, and web-platform audits, consult the installed `modern-web-guidance` skill first. Use its verified local `modern-web.mjs` with Node and `DISABLE_TELEMETRY=1` unless the user requests otherwise. Do not silently download another version. If the expected script is unavailable, report the limitation and resolve an acceptable alternative before dependent work. Do not apply this requirement to backend-only work or general learning.
- Before introducing a reusable UI component, form control, or utility, use `codebase-memory` to discover existing equivalents. Follow its evidence and coverage rules. If the graph is unavailable or insufficient, inspect the source using native tools and disclose the limitation.
- For uncertain or version-sensitive APIs, verify the installed version and consult Context7 or official documentation when useful. Before adding a package, verify its identity and publisher in the official registry. Do not disclose private project details in public documentation searches.

# Delegation

- Give delegated workers the verified project root, scope, applicable instructions, required skills, acceptance criteria, approval boundaries, resource budget, required verification, workflow exceptions, and Indonesian reporting language. Do not rely on instruction inheritance. Keep concurrent edit scopes isolated where necessary and verify worker findings.
- For ticket execution, use the owner's selected route: a single, independently executable ticket may use the project's verified implementation workflow directly in an interactive OMP session; coordinated or delegated Herdr execution must use `ticket-runner` and its approved launch, coordination, verification, integration, and cleanup procedure. In either route, validate prerequisites and the working root, preserve user changes, and honor workflow, approval, resource, review, and verification gates. A roadmap or worker prompt is not authorization.
