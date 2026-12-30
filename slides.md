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