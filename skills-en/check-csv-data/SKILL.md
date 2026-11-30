---
name: check-csv-data
description: Find CSV schema, required field, unique key, and date consistency issues. Report findings with source line numbers.
---

# Check CSV data

1. Identify column names, the delimiter, and what each record represents. Get required fields, unique keys, and date formats from the user's rules. If rules are unavailable, report structural issues you can verify.
2. Use a CSV parser so quoted delimiters and multiline cells remain intact. Track invalid headers and unexpected column counts separately.
3. Count blank required fields and duplicate keys, including composite keys if applicable. Check calendar validity and flag ambiguous dates without changing them.
4. For each issue, give the rule, column, and source line. Include only values needed to explain a finding. If the user requests cleanup, write the result to a separate file.

Example request: “Check this CSV for missing email, duplicate record IDs, and invalid YYYY-MM-DD registration dates.”
