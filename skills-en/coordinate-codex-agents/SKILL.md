---
name: coordinate-codex-agents
description: Scope work for Codex agents, coordinate concurrent changes, and verify the combined result.
---

# Coordinate Codex agents

1. Define expected behavior, scope, and verification criteria. Read the relevant repository instructions.
2. Match each assignment to its purpose. Architecture, implementation, read-only review, visual inspection, and text scanning are distinct tasks. Start only agents authorized for the work.
3. Give each editing agent specific file ownership. If assignments touch the same file, schedule them sequentially or use isolated worktrees. Keep read-only reviewers within read-only permissions.
4. Ask each agent to report changed files, real command outcomes, and unverified points. Before acting on a finding, check the relevant code and the triggering conditions.
5. After integrating changes, run the required repository checks plus scenarios for the affected behavior. Report observed outcomes and follow the user's Git authorization and repository branch rules.
