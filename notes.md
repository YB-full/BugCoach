# Model tests

## Response time – prompt: "Say hello"

| Date | Model | Try 1 | Try 2 | Try 3 |
|---|---|---|---|---|
| 2026-12-29 | gemini-3.8-flash | 21.94 s |error 503 | |
| 2026-12-29 | gemini-3.5-flash-lite | 1.65 s |1.73 s | |

## 2. API errors

| Date | Time | Model | Error |
|---|---|---|---|
| 2026-12-29 | 11:03 | gemini-3.8-flash | 503 – high demand |
| 2026-12-29 | 12:10 | gemini-3.5-flash-lite | 503 – high demand |

## 3. Prompt versions

- **v1** (2026-12-29): first version. JSON with "message" and "bugs", max 5 bugs, hint without the answer.
- **v2** (2026-12-29): "message" must not reveal the bug. Reason: in v1 it gave away the cause in 2 runs out of 2.
- **v3** (2026-12-29): each category now has a definition. Reason: sample 2 got "syntax" instead of "undefined-or-null".
- **v4** (2026-12-29): category = cause, not symptom. I changed the expected category of sample 4 from "undefined-or-null" to "logic", because the real cause is a missing return.
- **Back to v3** (2026-12-29): v4 gave the wrong category for sample 2.

## 4. Training samples

- Sample 1: loop with `<=` (bug, no longer in test.js)
- Sample 2: `testCode2`, multiply with (e, b) (bug)
- Sample 3: `testCode1`, loop with `<` (no bug)
- Sample 4: `testCode3`, Python without return (bug)

| # | Prompt | Language | Expected line | Expected category | Model | Line found | Invented bugs | Good hint? | Time |
|---|---|---|---|---|---|---|---|---|---|
| 1 | v1 | JavaScript | 3 | off-by-one | gemini-3.1-flash-lite | 3 | 0 | yes | not measured |
| 1 | v1 | JavaScript | 3 | off-by-one | gemini-3.1-flash-lite | 3 | 0 | yes | 3.072 s |
| 1 | v2 | JavaScript | 3 | off-by-one | gemini-3.1-flash-lite | 3 | 0 | yes | 1.433 s |
| 2 | v2 | JavaScript | 3 | undefined-or-null | gemini-3.5-flash-lite | 3 (wrong category: syntax) | 0 | yes | 1.270 s |
| 3 | v2 | JavaScript | no bug | none | gemini-3.5-flash-lite | none | 0 | - | 1.125 s |
| 2 | v3 | JavaScript | 3 | undefined-or-null | gemini-3.5-flash-lite | 3 | 0 | yes | 1.311 s |
| 3 | v3 | JavaScript | no bug | none | gemini-3.5-flash-lite | none | 0 | - | 1.208 s|
| 4 | v3 | Python | 5 | logic (changed after the test) | gemini-3.5-flash-lite | 5 | 0 | yes | 4.127 s |
| 2 | v4 | JavaScript | 3 | undefined-or-null | gemini-3.5-flash-lite | 3 (wrong category: logic) | 0 | yes | 1.982 s |
| 3 | v4 | JavaScript | no bug | none | gemini-3.5-flash-lite | none | 0 | - | 13.353 s |
| 4 | v4 | Python | 5 | logic | gemini-3.5-flash-lite | 5 | 0 | yes | 3.433 s |

## 5. Ideas

- If the selected language does not match the code, show a warning instead of listing false bugs.