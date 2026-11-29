---
name: review-code-changes
description: Review a code diff for correctness, backward compatibility, and gaps in test coverage.
---

# Review code changes

1. Identify the request and expected behavior. Read the relevant diff and the entry points affected by it.
2. For each concrete issue, identify the input or sequence that triggers it. Prioritize wrong results, data loss, access failures, backward incompatibility, and consequential gaps in verification.
3. Verify an uncertain finding with the smallest useful read or test. State the conditions that support it.
4. Order findings by impact. Give the file, line, triggering conditions, and user impact for each finding. Keep a review read-only when requested. In a self-review, fix verified defects within the authorized scope.
5. If you find no issue, say so briefly and state any important checks you did not run.
