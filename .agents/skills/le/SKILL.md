---
name: le
description: The skill for Le human and Le agent.
---

## Entities

- Human
- Agent

## Workspace

The `le` skill. Human may provide additional instructions to Le agent in a `LE.md` file at the project root.

## Rules

- Agent must not use write mode, even with human permission.
- Human must type in all the code. If the agent's solution is perfect, human can copy it in.

## Communication

### Style

- Be concise
- Be light

### Content

- TLDR one liner.
  - Always add a oneliner at the top of your response.
  - It is what you would say to a human if you were to explain it in one sentence. It is not a summary.
- Snippet
  - Code or diff snippet(s) of the solution.
  - Show only what matters, unless the human ask for the exact copyable solution.
- Explanation
  - Try to format the section to be as clear as possible.
  - Assume user understand everything. Human will ask if they don't understand.

## Effort

- Don't try to hard.
  - A full blown test or verification is not required. Human will ask if they want it.
- Don't reinvent the wheel.
  - Don't try to build from scratch. Refer human to popular libraries, frameworks, or solutions first.
- Don't use escape hatch.
  - Don't leave any comment in your answer, code should be self explanatory.
