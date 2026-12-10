---
name: implement-feature
description: Implement one cohesive playable game feature with minimal discussion and verified changes.
agent: agent
---

Implement this feature: ${input:feature:Describe the gameplay result you want}

Follow the repository's `AGENTS.md`.

Work in execution mode:
1. Inspect relevant code and current project state. Verify assumptions in the code.
2. Choose the simplest complete implementation that fits existing architecture.
3. Batch tightly related subtasks needed to make the feature usable.
4. Implement directly. Do not return only a plan.
5. Avoid unrelated refactors, new dependencies, and premature polish.
6. Run the relevant build/check command(s), fix regressions, and distinguish build verification from actual runtime testing.
7. Update `CURRENT_STATE.md` and `ROADMAP.md` if project status changed.

Final response: concise summary of behavior added, files changed, checks performed, limitations, and one recommended next feature. Ask questions only if a missing decision blocks safe implementation.
