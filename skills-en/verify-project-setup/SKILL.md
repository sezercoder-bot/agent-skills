---
name: verify-project-setup
description: Verify a project's installation or quickstart instructions from a first-time user's starting point. Covers setup, first launch, and an example task.
---

# Verify project setup

1. Record the starting state. Identify the operating system, tool versions, preinstalled dependencies, and services the guide assumes. Use a temporary copy when practical. If the existing environment already has part of the setup, state that limitation.
2. Run the documented commands in order and capture the first failing step. If you apply an undocumented workaround to diagnose the failure, report that result separately from the documented path.
3. After setup, verify a real user action. Load the sample data, check the output of an example command, or open the expected screen. A successful exit from a launcher counts only if it demonstrates the expected behavior.
4. If missing access or permissions stop a dependency from working, identify the affected step. Complete the independent checks the environment supports.
5. Report the environment, commands you ran, first deviation, expected behavior, and observed result. If asked to edit the guide, make the smallest useful correction and rerun the affected step.
