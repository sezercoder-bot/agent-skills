---
name: design-test-scenarios
description: Turn a feature description into executable test scenarios with explicit expected results and clear acceptance criteria.
---

# Design test scenarios

1. Extract observable acceptance criteria from the feature description. Capture missing or conflicting rules as open questions.
2. Give each scenario a starting state, action, and observable outcome. Specify the visible state, returned value, persistent record, or outbound request that proves the result.
3. Add boundaries, permissions, failure, and retry cases where they change behavior. Trace each scenario to the relevant acceptance criterion.
4. Choose the least expensive test level that can prove the result. Use unit tests for isolated computation, integration tests for contracts, and end-to-end tests for critical user paths. Distinguish planned scenarios from tests that actually ran.

Example request: “Design normal, invalid-input, and retry scenarios for this CSV import specification.”
