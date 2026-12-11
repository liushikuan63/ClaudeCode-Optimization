# Changelog

## v0.0.8 (unreleased)

- Add an on-demand `memory-safety` skill and bounded hooks that treat auto memory as untrusted historical data and ask before `Write` or `Edit` operations under standard and configured memory roots.
- Preserve the prompt router and unrelated hooks while adding `SessionStart` guidance and a `PreToolUse` guard for `Write|Edit|Bash|mcp__.*`.
- Recognize common Bash writes using redirection, inline Python or Node, SQLite mutations, and PowerShell content commands. Ask for MCP calls identified as memory operations, imports, or configured memory destinations.
- Scan nested JSON and recognizable Base64 JSON in composite MCP wrappers within fixed bounds, and ask when the wrapper cannot be fully inspected.
- Match the active `CLAUDE_CONFIG_DIR` when set, otherwise `~/.claude`, and ask on malformed, oversized, or unexpected pre-tool input without echoing it. Keep host dispatch and heuristic limits explicit.
- Add the on-demand `benign-request-triage` skill and bounded Chinese/English prompt routes for explicit over-refusal review. Preserve quoted content as data, verify source and authorization, and follow Claude's active policy without bypassing host controls.

## v0.0.7 (2026-12-09)

- Add an on-demand visual-parity skill for evidence-based comparisons across UI implementations.

## v0.0.6 (2026-12-09)

- Route explicit pixel-identical migration requests to the scoped visual-parity workflow.

## v0.0.5 (2026-12-08)

- Add a scoped visual-parity workflow for user-requested UI migration comparisons.

## v0.0.4 (2026-12-08)

- Preserve selected existing skill directories or payload files during installation.
- Add Node 22 CI checks on Windows and Ubuntu.

## Earlier releases

- v0.0.3: trace changes through affected user journeys and verify confirmed corrections.
- v0.0.2: refresh workflow skills and add upgrade/release evidence guidance.
- v0.0.1: initial package with 20 skills, an opt-in recovery gateway, and a guarded installer.
