# Workflow adjustments

- Use the explicitly selected or project-required workflow. Do not combine competing workflows by default. Resolve material conflicts before affected work.
- When the selected workflow or user requires TDD, intermediate checks, broader final verification, review, or authorized Git operations, follow that workflow instead of OMP's default edit-then-verify schedule and verification scope. Required tests within the agreed scope are permitted.
- Respect workflow approval gates, handoffs, and completion boundaries. Stop at unresolved approval or requirement gates even when further actions are technically possible. These exceptions never waive RULES.md.
- When entering a new project or subtree, resolve applicable instructions that are not already loaded. Limit discovery to the active scope and its instruction references. If a capability required by the selected workflow is unavailable, report it and stop only the affected work.

# Tools and references

- Use only verified capabilities relevant to the active project. For frontend work, consult available web-platform guidance; before adding a reusable UI element or utility, check for existing equivalents; for version-sensitive APIs and packages, verify installed versions, official documentation, and package identity and publisher in the official registry. Do not silently install replacement tools or disclose private project details in public searches. Missing guidance required by the selected workflow blocks the affected work until a safe alternative is agreed.

- If a safe next step needs a test environment, use example data rather than treating a copy of private or production data as a routine option; copying such data requires separate approval.

# Delegation

- Give delegated workers the verified project root, scope, applicable instructions, required skills, acceptance criteria, approval boundaries, resource budget, required verification, workflow exceptions, and Indonesian reporting language. Do not rely on instruction inheritance. Keep concurrent edit scopes isolated where necessary and verify worker findings.
- For ticket execution, use the owner's selected route: a single, independently executable ticket may use the project's verified implementation workflow directly in an interactive OMP session; coordinated or delegated Herdr execution must use a verified, available ticket-execution procedure with approval, launch, supervision, verification, integration, and cleanup gates. If no such procedure is available, stop affected delegation and ask for an approved alternative. In either route, validate prerequisites and the working root, preserve user changes, and honor workflow, approval, resource, review, and verification gates. A roadmap or worker prompt is not authorization.
- For a tracked ticket implemented directly without a supervising coordinator, the interactive session owns close-out: after the selected workflow's verification and review gates, consult the project's tracker rules and request scoped approval before updating issue status, proven criteria, and evidence. If a required Git step, review, or tracker approval remains pending, report what is locally verified versus unfinished; do not claim the tracker is current or treat a resolved label as proof that dependent worktrees contain the code. The supervising parent handles close-out for its delegated workers.
