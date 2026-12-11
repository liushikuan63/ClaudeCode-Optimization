# Changelog

## v0.0.9 (2026-12-11)

- Keep ordinary ETL and other safe-completion requests out of refusal triage unless the prompt ties them to an explicit prior refusal. Preserve routing for requests to review or safely complete a refused task.
- Pin the adapted triage skill and its MIT notice to Qoder-Optimization v0.4.1, and cite the XSTest NAACL 2024 paper.

## v0.0.8 (2026-12-11)

- Keep ordinary MCP file operations allowed when their absolute path belongs to another platform and does not lexically match a configured memory root.
- Add the on-demand `memory-safety` skill and a `SessionStart` reminder about the provenance of auto memory. `PostToolUse` adds a fixed untrusted-source reminder after recognized memory reads and searches, with a generic reminder for unclassifiable matching results.
- The `PreToolUse` guard covers `Write|Edit|Bash|PowerShell|NotebookEdit|mcp__.*`. It asks before recognized writes under standard or configured memory roots, including `autoMemoryDirectory` from user and project settings. The installer preserves unrelated hooks and settings.
- Explicit memory MCP reads and searches proceed. Memory mutations, unknown memory operations, and incomplete bounded scans ask for confirmation. Composite calls support nested JSON and recognizable Base64 JSON. Malformed or oversized pre-tool input also asks for confirmation.
- Route explicit over-refusal concerns in Chinese and English to `benign-request-triage`, including natural follow-ups about an earlier refusal. Quoted text, code and ordinary translations of refusal terminology do not trigger that route. The skill checks the requested output, quoted material, source, and authorization under the active host policy. Its [upstream MIT notice](notices/LICENSE-qoder-benign-request-triage.txt) ships in the ZIP and with the installed skill reference.
- Route explicit repair triage to `verify-before-claim`. The [repair-contract reference](payload/skills/verify-before-claim/references/repair-contract.md) covers evidence for the cause, uncertainty, authorized reversible recovery, materially different fixes, scope, and verification through the affected caller.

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
