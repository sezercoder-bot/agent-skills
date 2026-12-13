---
name: plan-data-migration
description: Plan schema changes with backward compatibility checks and recovery steps.
---

# Plan a data migration

1. Identify source and target versions, legacy readers and stable identifiers. Define mappings for missing, empty and invalid fields.
2. Create fictional normal, legacy, duplicate and partially migrated rows. Write the expected result for each. Run twice on a copy and compare counts, IDs and relationships.
3. Report rollback criteria, backup verification and how to preserve concurrent writes. Treat deployment to live data as a separate authorization decision.

Example — When adding a language field to chat records, preserve IDs and text. Check that a second run retains any language preference already set.
