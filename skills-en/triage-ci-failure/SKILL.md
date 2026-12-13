---
name: triage-ci-failure
description: Find the first failure in a CI job and verify the fix with the original command.
---

# Triage a CI failure

1. Record the run link, commit, OS and failing job. Compare passing and failing versions in the build matrix.
2. Locate the first failed command and the lines explaining it. Redact secrets. Track downstream cancellations separately.
3. Reproduce with matching versions and working directory. If asked to fix the problem, rerun the failing case and then the related suite. Report local and remote results.

Example — For a missing import on Linux, compare the filename's case with the tracked Git path. Confirm the same command now passes.
