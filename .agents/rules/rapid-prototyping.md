---
trigger: always_on
description: Rapid prototyping rules for this Three.js arena-shooter project.
---

# Rapid Prototyping

Optimize for playable functionality per iteration, not polish or architectural sophistication.

- Inspect existing code before editing; reuse working systems.
- For clear, low-risk tasks, implement immediately instead of producing a long plan.
- Build the smallest complete gameplay slice, including basic feedback.
- Prefer existing JavaScript/Vite/Three.js and avoid new dependencies unless necessary.
- Do not rewrite unrelated systems or silently remove existing behavior.
- Batch tightly related subtasks; run build/checks after changes and fix regressions.
- Be honest about what was tested: a successful build is not proof of runtime behavior.
- Keep `CURRENT_STATE.md` and `ROADMAP.md` accurate.
- End with a short report and a sensible next step.
