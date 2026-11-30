---
name: draft-release-notes
description: Turn a release's pull requests or Git diff into user-facing changes and migration instructions.
---

# Draft release notes

1. Identify the release and comparison range. If the user hasn't supplied a range, inspect the available tags and state the range you used.
2. Describe changes in terms of what users will see. Combine related pull requests into one outcome. Include internal changes when they have a consequence for users or maintainers.
3. For breaking changes, identify who is affected, the previous and current behavior, and the known migration step. Flag any step that needs verification.
4. Link items to the relevant pull request or commit. Distinguish merged work from a published release. Return a draft unless asked to publish it.

Example request: “Draft user-facing release notes for the changes between v1.2.0 and v1.3.0.”
