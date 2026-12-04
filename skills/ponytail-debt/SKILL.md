---
name: ponytail-debt
description: Report deliberate shortcut comments, including HTML and SQL comments, as a read-only debt ledger. Use for /ponytail-debt or requests to list deferred work.
---

# Ponytail debt

Read and report only. Do not write a ledger, change the mode, or edit code unless the user separately asks.

## Scan

From the requested repository or folder, search comments while honoring `.gitignore` and excluding `.git`, dependencies, generated files, and caches:

```sh
git grep --no-index --exclude-standard -nE '(#|//|/[*]|<!--|--) ?(shortcut|ponytail):' -- .
```

The supported comment prefixes are `#`, `//`, `/*`, `<!--`, and SQL `--`. If the user names a different marker, search for that marker instead. If the stack uses another comment prefix, include it. For a named folder, search that folder rather than the whole repository.

Check each hit in context: count only deliberate deferrals in actual comments, not examples, quoted strings, prose, or unrelated keyboard shortcuts. Older `ponytail:` markers count too. Extract the simplified behavior, its limit, and the trigger or upgrade path from the comment; do not invent missing information.

## Output

Group one row per marker by file: `<file>:<line>, <simplification>. limit: <ceiling>. revisit: <trigger>.` Translate the prose and labels into Indonesian. Tag a marker without an upgrade trigger as `no-trigger`. End with the number of markers and the number without a trigger; if none exist, say so. An owner may be identified with `git blame -L<line>,<line>` when requested.

Ask before saving this report to a file. The default is a one-shot report, not a persistent ledger.
