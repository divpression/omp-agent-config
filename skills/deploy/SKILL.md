---
name: deploy
description: "Prepare, verify, and execute approved application releases to staging or production. Resolve deployment targets, inspect Git and database changes, verify release candidates, coordinate SSH or CI/CD deployment, isolate services, perform health checks, and recover from failed releases. Use for explicit deployment requests or deployment planning."
---

# Deploy

Release applications using their existing deployment infrastructure. Preserve application isolation, database integrity, and the user's approval boundaries in `RULES.md`.

Use Indonesian for user-facing communication, decisions, and release reports.

## 1. Resolve project and target

- Identify the active repository, project instructions, deployment documentation, and existing release mechanism.
- Read `~/.omp/agent/vps.md` before server-related work. Use it as the deployment inventory, not as authorization or proof of current server state.
- Resolve the application, environment, repository, target branch, remote host, working directory, domain, database, service identity, and deployment method.
- If the environment is unspecified, ask the user to choose staging or production. Recommend staging for unverified changes when available.
- If the environment is already explicit, do not ask again. Environment selection alone does not authorize remote operations.
- Stop affected execution when the target mapping is missing, conflicting, or unverifiable.

For planning-only requests, perform read-only local inspection and prepare the release plan. Do not commit, push, connect to the server, install dependencies, run builds or tests that modify state, execute migrations, or deploy. Identify the required verification for execution and run it only when authorized. Return the plan and stop before the execution stages.

## 2. Inspect the local release candidate

- Inspect Git status, branch, current commit, relevant changes, and existing user modifications.
- Identify the exact files intended for release. Exclude unrelated work, credentials, local artifacts, and sensitive configuration.
- Check staged and intended release content for sensitive material without printing secret values. Ignore rules do not protect already-tracked files.
- Check the relevant commit range and history that would be transferred by the approved push, not only the current staged diff or final tree. If exposed credentials are found, stop before pushing and report the affected locations without revealing their values. Do not rewrite history or rotate credentials without separate authorization.
- Inspect the project's package manager, lockfiles, runtime requirements, build scripts, deployment configuration, and CI/CD triggers.
- Determine whether pushing or merging the target branch automatically deploys, runs migrations, or restarts services.
- Inspect database schema changes, migration files, startup migration behavior, and compatibility with the currently deployed application.
- For execution requests, run the authorized project verification and relevant builds using isolated test resources. Inspect hooks and their effects before running them. Follow the selected workflow and the resource limits in `RULES.md`. For planning-only requests, identify the required checks without performing state-changing operations.

A failed mandatory check, unresolved sensitive-file exposure, or unknown release effect blocks deployment. Do not silently modify the release candidate to make it deployable.

## 3. Approve and verify remote state

Obtain scoped approval for the named read-only SSH or remote checks before connecting.

Using the verified deployment inventory:

- Confirm host identity and retain SSH host-key verification.
- Verify the target directory, repository identity, branch, deployed commit, working-tree state, and expected release history.
- Verify the specific service, its working directory, runtime, port, and application identity.
- Check relevant disk space, memory, and resource availability.
- Confirm database identity, migration state, and shared-resource dependencies when applicable.
- Inspect only necessary metadata and sanitized output. Do not print environment values, credentials, or unrelated application data.

Stop on unexpected host identity, target drift, dirty deployment state, conflicting history, insufficient resources, or ambiguous service mapping.

Do not repair server state as part of a read-only check.

## 4. Prepare and approve the exact release

If a local commit is needed, obtain scoped approval before staging and committing only the intended files.

Record the exact candidate commit and verify that its contents match the tested release. Repeat checks invalidated by subsequent changes.

Present the release draft in Indonesian:

- Application, environment, domain, and target service.
- Current deployed version and exact candidate commit.
- Verification results and remaining limitations.
- Push or merge effects, including automatic deployment triggers.
- Dependency installation, build, migration, and restart requirements.
- Expected downtime and impact on shared resources.
- Health-check criteria and rollback or recovery procedure.

Obtain explicit approval for the exact release and its mutations before pushing, merging, deploying, or triggering CI/CD.

Migration approval must explicitly identify the database, migration, expected effects, and recovery plan. Do not treat general deployment approval as migration approval.

If a push, merge, CI/CD job, dependency hook, build, or service startup can trigger a migration or another consequential operation, obtain the required approval before triggering that action. Do not defer approval until after the automatic operation has started.

If the candidate, target, migration, or material release conditions change, stop the affected actions and obtain updated approval.

## 5. Database and shared-resource safety

- Treat staging and production as distinct environments, even when they share a database server.
- Verify the exact target database and affected schema objects before migration. Never infer database identity from the host or port alone.
- Identify direct and startup-triggered migrations, data transformations, locking risks, and compatibility with old and new application versions.
- Prefer backward-compatible changes when the existing architecture permits them.
- For risky migrations, require an appropriate backup, verified recovery procedure, acceptable downtime, and explicit approval before execution.
- Keep backups within authorized storage boundaries. Never restore an entire shared database instance to recover one application without a separately approved recovery plan.
- Do not assume MariaDB schema changes can be rolled back through a SQL transaction.
- Never perform destructive schema changes, truncate data, or restart a shared database service as a routine deployment step.

Execute migrations only in the verified order required by application compatibility. Stop before any unapproved or unsafe migration, including one triggered automatically at startup.

## 6. Execute the approved release

Execute only the approved release steps, using the project's established deployment mechanism.

### Git and CI/CD

- Push only the approved commit to the approved destination.
- If CI/CD owns deployment, monitor and verify that release rather than repeating its work manually over SSH.
- For manual deployment, verify remote state again before mutation. Fetch the expected ref, compare its commit with the approved candidate, and update only to that candidate using the verified release procedure.
- Prefer fast-forward updates for existing branch-based deployments. Stop on unexpected divergence or candidate mismatch.
- Never use force-push, destructive reset, broad cleanup, or an unapproved branch switch to resolve deployment drift.

### Dependencies and build

- Use the project's verified package manager, lockfile, and runtime version.
- Prefer reproducible lockfile-based installation. For npm projects with a valid lockfile, use `npm ci` with the required project settings.
- Install dependencies and build only when the release or established deployment procedure requires them.
- Preserve development dependencies when required for building. Do not modify lockfiles on the server to bypass installation failures.
- Do not mutate live dependencies or served artifacts when doing so would break the running release. Use the existing isolated release or artifact-staging mechanism when available. If the project only supports in-place deployment, include its downtime, recovery requirements, and partial-failure risks in the release approval.
- Stop before activation if installation, build, or required migration steps fail.

### Service activation

- Restart or reload only the verified application service using its established service manager.
- For PM2, target the exact approved service name or verified process ID.
- Never use `pm2 restart all`, `pm2 stop all`, `pm2 delete all`, or `pm2 kill` during an application release.
- Use `--update-env` only when an approved environment update requires it.
- Activate the tested frontend artifacts through the existing serving mechanism when applicable.

Execute consequential stages separately, inspect their outcomes, and stop on failure. Do not continue through a failed prerequisite.

## 7. Verify the deployed application

Verify the release against its approved health criteria:

- Exact deployed commit or artifact identity.
- Target service identity, process status, uptime, and restart behavior.
- Recent sanitized application logs using bounded, non-streaming reads.
- Expected listening port and verified HTTP endpoint.
- Public routing, TLS, and frontend artifact availability when relevant.
- Database connectivity and migration state when applicable.
- Safe, non-mutating smoke checks for the affected application behavior.

Do not invent health endpoints or trigger real-user messages, payments, or production data changes as smoke tests.

A running process or successful HTTP response alone does not prove that the intended release is healthy. Distinguish verified source or artifact identity from unconfirmed runtime version information.

Allow only bounded retries appropriate to the application's verified startup behavior. Report failed or unavailable mandatory checks as incomplete verification.

## 8. Failure handling and recovery

- Stop remaining release steps when a mandatory operation or health check fails.
- Identify the last successful stage and the actual current application, artifact, service, and database state.
- Preserve sanitized failure evidence.
- Use only the previously approved rollback procedure when its prerequisites still hold.
- Before restoring older code, verify its compatibility with any schema or data changes already applied.
- Never assume reverting Git also reverts database changes, dependencies, configuration, or generated artifacts.
- If the approved rollback is unsafe or insufficient, report the blocker and obtain approval for a revised recovery plan.
- Verify recovery using the applicable health checks before claiming the service has recovered.

Do not perform unrelated infrastructure repair, database restoration, or repeated restarts to conceal a failed release.

## 9. Final release report

Report in Indonesian:

- Application, environment, and domain.
- Previous and deployed commit or artifact identifiers.
- Release operations completed.
- Database migration status, if applicable.
- Service status and verification results.
- Downtime or material impact observed.
- Rollback status, unresolved limitations, and the next necessary action.

Distinguish successful deployment, incomplete verification, failed release, and verified recovery.

Do not claim deployment success without evidence that the approved release and its mandatory verification gates have passed.