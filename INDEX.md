# ClaudeCode-Optimization Index

This repository is a public source tree for an opt-in Claude Code toolkit. Start with the [README](README.md) for version downloads, [change history](CHANGELOG.md), tag-specific download steps, compatibility, installation, privacy boundaries, and test coverage.

## Package inventory

- [Complete file catalog](catalog.json) — asset path, category, installation mode, byte size, and SHA-256 for every managed file except the two generated manifests themselves.
- [Skill manifest](skills-manifest.json) — the on-demand skills, their route names, and source files.
- [CHANGELOG.md](CHANGELOG.md) — release highlights by version.
- [Qoder-Optimization MIT notice](notices/LICENSE-qoder-benign-request-triage.txt) — license for the adapted request-triage skill.
- [Qoder v0.4.4 method adaptation map](payload/skills/benign-request-triage/references/qoder-043-adaptation-map.md) — eight triage groups, Claude skill mappings, verification boundaries, fixed source commit and file hashes, and MIT attribution.
- `npm run assets:check` verifies both generated manifests; `npm run assets:write` regenerates them from the package allowlist.
- `npm run validate` checks the package structure and manifest freshness. `npm test` runs the offline regression suite.

## Skills

- Evidence, continuity, and memory safety: `verify-before-claim`, `continuation-audit`, `capability-maintenance`, `memory-safety`.
- [Task retrospectives](payload/skills/capability-maintenance/SKILL.md) include an [offline probe comparator](payload/skills/capability-maintenance/scripts/compare-probes.cjs) with scoped recall and an [offline Harness² self-evolution checker](payload/skills/capability-maintenance/scripts/harness-evolve.cjs) covering surface budgets, leakage tripwires, parallel/sequential recursion, blind selection, anti-poisoning reflection, and prefix-causal domain library indexing.
- Repair triage: `verify-before-claim` provides the [repair-contract reference](payload/skills/verify-before-claim/references/repair-contract.md) for diagnosis, authorized recovery, and caller verification.
- Request safety and platform refusals: `benign-request-triage`.
- Safe changes: `safe-text`, `backup-retention`, `database-safety`, `development-delivery`.
- Backend and contracts: `api-contracts`, `request-recovery`, `spring-mybatis`, `rust-engineering`.
- Browser and performance: `browser-e2e`, `frontend-a11y`, `visual-detail`, `visual-parity`, `performance-evidence`.
- Workflow and collaboration: `windows-project-workflow`, `github-ci-evidence`, `parallel-work`, `plan-review`, `docs-workflow`.

Skills are loaded on demand. A catalog entry or file's presence does not mean it has been installed into a user's Claude configuration or triggered by the host.

## Related optimization repositories

- [Qoder-Optimization](https://github.com/liushikuan63/Qoder-Optimization)
- [DSH-Optimization](https://github.com/liushikuan63/DSH-Optimization)
- [Codex-Optimization](https://github.com/liushikuan63/Codex-Optimization)
