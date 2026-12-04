// RTK Pi extension adapted for OMP: rewrites supported Bash commands through `rtk rewrite`.
// Requires rtk >= 0.23.0 in PATH; OMP loads this Pi-compatible extension globally.

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent"
import { isToolCallEventType } from "@earendil-works/pi-coding-agent"

const REWRITE_TIMEOUT_MS = 2_000
const MIN_SUPPORTED_RTK_MINOR = 23
const RTK_GIT_WRITE = /\brtk\s+(?:git\s+)?(?:commit|push)\b/i
const RAW_GIT_WRITE = /\bgit\s+(?:commit|push)\b/i

function parseSemver(raw: string): [number, number, number] | null {
  const m = raw.trim().match(/(\d+)\.(\d+)\.(\d+)/)
  if (!m) return null
  return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)]
}

async function rewriteCommand(
  pi: ExtensionAPI,
  cmd: string,
  signal?: AbortSignal
): Promise<string | null> {
  const result = await pi.exec("rtk", ["rewrite", cmd], {
    timeout: REWRITE_TIMEOUT_MS,
    signal,
  })
  if (result.killed) return null
  if (result.code !== 0 && result.code !== 3) return null
  return result.stdout.trim() || null
}

export default async function (pi: ExtensionAPI) {
  const ver = await pi.exec("rtk", ["--version"], { timeout: REWRITE_TIMEOUT_MS })
  if (ver.code !== 0) {
    console.warn("[rtk] rtk binary not found in PATH — extension disabled")
    return
  }

  const parsed = parseSemver(ver.stdout.replace(/^rtk\s+/, ""))
  if (parsed) {
    const [major, minor] = parsed
    if (major === 0 && minor < MIN_SUPPORTED_RTK_MINOR) {
      console.warn(`[rtk] rtk ${ver.stdout.trim()} is too old (need >= 0.23.0) — extension disabled`)
      return
    }
  }

  pi.on("tool_call", async (event, ctx) => {
    try {
      if (!isToolCallEventType("bash", event)) return

      const cmd = event.input.command
      if (typeof cmd !== "string" || cmd.trim() === "") return

      // Keep commits and pushes visible to pi-secret-guard, which scans raw Git commands.
      if (RTK_GIT_WRITE.test(cmd)) {
        return {
          block: true,
          reason: "Run git commit/push without the rtk prefix so pi-secret-guard can inspect it.",
        }
      }
      if (RAW_GIT_WRITE.test(cmd)) return

      if (cmd.startsWith("rtk ") || process.env.RTK_DISABLED === "1") return

      const rewritten = await rewriteCommand(pi, cmd, ctx.signal)
      if (rewritten && rewritten !== cmd && !RTK_GIT_WRITE.test(rewritten)) {
        event.input.command = rewritten
      }
    } catch (err) {
      console.warn("[rtk] unexpected error in tool_call handler; passing through command", err)
    }
  })
}
