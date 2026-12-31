# Slides – daily notes

## Day 1 – Dec 29

**What I did**
- Connected a Node.js script to the Gemini API.
- Wrote a prompt that returns the bugs as JSON: line, explanation, hint, fix, category.
- Checked the AI answer before using it.
- Tested 4 code samples: 3 JavaScript, 1 Python. One of them has no bug.

**Problems and solutions**
- Gemini 3.8 Flash took 21.9 s, then returned a 503 error. I switched to Flash-Lite (1.65 s on the same test).
- The summary message gave away the cause of the bug, so the hint was useless. I added a rule to the prompt (v2).
- The AI confused "syntax" with "undefined variable". I added a definition for each category (v3).
- I tried a v4, but it gave a wrong category, so I went back to v3.

**Best moment for the demo**
- Python sample: the error appears on line 6, but the AI found the real cause on line 5 (missing return).

**What I learned**
- One test is not enough: the AI does not always give the same answer.

## Day 2 – Dec 30

**What I did**
- Built the Express server with a `POST /api/analyze` route.
- Added input checks (empty code, wrong language, code too long) and a clear message when the AI fails.
- Wrote 8 training samples and a script that tests them all.
- Compared two Gemini models on these samples.
- Built the React interface: code editor, language menu, error field, dark/light mode.
- Connected the interface to the server and showed each bug with "Show hint" and "Show fix" buttons.

**Results (8 training samples, 1 run per model)**
- Gemini 3.5 Flash-Lite: 8/8 correct, no invented bugs, median time 1.3 s.
- Gemini 3.8 Flash: 6 answers out of 8, all correct, median time 6.3 s, longest time 85.6 s.

**Problems and solutions**
- Gemini 3.8 Flash was slow and limited to 5 requests per minute on the free tier. I kept Flash-Lite.
- My language check refused every language, because I used `||` instead of `&&`. I turned this bug into a training sample.
- I read `data` before creating it, so the error never appeared on the page. I moved the line up.
- The AI was sometimes busy (error 503). The user now sees a message instead of a crash.

**Best moment for the demo**
- One sample has 2 bugs, but only one crashes the code. The AI found both.

**What I learned**
- React: a state keeps a value, and the page updates when it changes.
- With one component per bug, each card opens its own hint and fix.
- The AI can find the right bug but explain it badly (sample 6).