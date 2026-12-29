# Model tests

## Response time – prompt: "Say hello"

| Date | Model | Try 1 | Try 2 | Try 3 |
|---|---|---|---|---|
| 2026-12-29 | gemini-3.8-flash | 21.94 s |error 503 | |
| 2026-12-29 | gemini-3.5-flash-lite | 1.65 s |1.73 | |

## 2. API errors

| Date | Time | Model | Error |
|---|---|---|---|
| 2026-12-29 | 11:03 | gemini-3.8-flash | 503 – high demand |
| 2026-12-29 | 12:10 | gemini-3.5-flash-lite | 503 – high demand |

## 3. Prompt versions

- **v1** (2026-12-29): first version. JSON with "message" and "bugs", max 5 bugs, hint without the answer.
- **v2** (2026-12-29): "message" must not reveal the bug. Reason: in v1 it gave away the cause in 2 runs out of 2.

## 4. Training samples

| # | Prompt | Language | Expected line | Expected category | Model | Line found | Invented bugs | Good hint? | Time |
|---|---|---|---|---|---|---|---|---|---|
| 1 | v1 | JavaScript | 3 | off-by-one | gemini-3.1-flash-lite | 3 | 0 | yes | not measured |
| 1 | v1 | JavaScript | 3 | off-by-one | gemini-3.1-flash-lite | 3 | 0 | yes | 3.072s |
| 3 | v2 | JavaScript | 3 | off-by-one | gemini-3.1-flash-lite | 3 | 0 | yes |  1.433s |
