---
name: ponytail-help
description: "Help for using Ponytail in Oh My Pi (omp): modes, commands, defaults, and safe updates of the pinned Git installation. Use for /ponytail-help or questions about Ponytail in omp."
---

# Ponytail help for omp

Show this reference in Indonesian. This is a one-shot, read-only answer: do not change the mode, configuration, or files.

## Modes

| Mode | Behavior |
| --- | --- |
| `lite` | Do the requested work and mention the smaller option. |
| `full` | Make the smallest complete change; default for new sessions. |
| `ultra` | Also challenge unjustified parts before implementing. |
| `off` | Stop injecting Ponytail rules in this session. |

`/ponytail` reports the active mode, or activates the default if off. `/ponytail status` reports the active and default modes. `/ponytail <mode>` switches this session; `stop ponytail` and `normal mode` also turn it off. `/ponytail default <mode>` saves the default for new sessions. `PONYTAIL_DEFAULT_MODE` takes precedence over `~/.config/ponytail/config.json`, which takes precedence over `full`.

## Commands

| Command | Purpose |
| --- | --- |
| `/ponytail-review [target]` | Read-only review of a diff, branch, PR, or named files. |
| `/ponytail-audit [scope]` | Read-only, prioritized audit of a repository or named area. |
| `/ponytail-debt [marker]` | Read-only ledger of deliberate shortcut comments. |
| `/ponytail-gain` | Published benchmark figures, not savings measured in this repository. |
| `/ponytail-help` | This OMP reference. |

The Claude Code band and board are not available in omp.

## Updating this omp installation

This user installation came from a reviewed Git commit, not a marketplace entry. Check the installed version with `omp plugin list`, compare the official repository's changes against the currently pinned commit, and review the new commit before installing it with `omp plugin install 'github:DietrichGebert/ponytail#<reviewed-commit-sha>'` (replace the angle-bracketed value with its exact SHA). Restart omp to load the new extension. Do not follow Claude Code's `/plugin` or marketplace auto-update instructions for this installation. Keep local skill overrides outside the installed package.

Official references: https://github.com/DietrichGebert/ponytail and https://omp.sh/docs/plugins
