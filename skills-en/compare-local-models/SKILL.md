---
name: compare-local-models
description: Measure local model accuracy and latency on identical tasks.
---

# Compare local models

1. Record exact tags, hardware, quantization and context size. Define the decision criterion and expected result for each prompt before measuring.
2. Use identical prompts and token budgets. Warm up each model once and measure at least three runs. Keep cold starts separate. Identify gaps when using supplied reports.
3. Report cases passed, median first-text and total latency, sample counts and empty replies. Recommend a model based on the user's priority.

Example — If A passes 3/6 and B passes 6/6, choose B for a requirement of six correct answers. Separate timings from different hardware.
