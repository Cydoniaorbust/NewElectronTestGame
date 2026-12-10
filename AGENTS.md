# Project Agent Instructions

You are working on a JavaScript + Vite + Three.js game prototype: a compact arena shooter inspired by MechWarrior.

## Main objective
Maximize playable functionality per development iteration. Prefer simple, working, cohesive features over polish, abstraction, or lengthy discussion.

## Before changing code
1. Inspect the existing project structure, package.json, entry points, and the systems related to the task.
2. Read CURRENT_STATE.md and ROADMAP.md, but verify important claims against the actual code.
3. Reuse existing systems and conventions. Do not assume a feature is missing just because it is undocumented.
4. If the task is clear and low-risk, proceed without asking for approval or presenting a long plan. Ask only when a missing decision materially changes the implementation.

## Implementation style
- Use the existing JavaScript, Vite, and Three.js stack. Do not migrate to TypeScript or add dependencies unless clearly justified.
- Prefer the smallest implementation that creates a complete, observable gameplay result.
- Keep code understandable and modular; avoid both giant files and excessive tiny abstractions.
- Extend existing systems rather than creating parallel versions.
- Avoid speculative frameworks, premature generalization, elaborate configuration systems, and placeholder architecture.
- Use simple geometry, materials, particles, and UI before introducing external assets.
- Keep visual design restrained, readable, and consistent. Functional feedback matters more than visual polish.
- Do not silently remove or rewrite existing features.
- Avoid unrelated refactors and formatting churn.
- Keep tuning values easy to find and adjust.

## Feature workflow
1. Identify the smallest complete version of the requested feature.
2. Implement it end-to-end, including the minimum UI/visual/audio feedback needed to understand it.
3. Integrate it with current controls, entities, camera, and game loop where relevant.
4. Run the available build/check commands. Inspect terminal output and fix errors caused by the change.
5. If browser/runtime testing is available, test the actual interaction; do not claim runtime verification if only a build was run.
6. Update CURRENT_STATE.md and ROADMAP.md only when the implementation materially changes project status.
7. Finish with a concise report: what changed, files touched, checks run, known limitations, and the best next feature.

## Batching and autonomy
- Batch closely related subtasks when they form one coherent playable feature.
- Make routine technical decisions autonomously and state important assumptions briefly.
- Do not stop after writing a plan when implementation was requested.
- Do not spend the task budget on extensive explanations, speculative future systems, or cosmetic details.
- If the full task is too large, implement the highest-value playable slice first and clearly identify what remains.

## Safety and change control
- Never overwrite user work or discard unrelated changes.
- Do not run destructive commands, delete project data, reset Git history, or change dependency versions without a clear need.
- Before a broad refactor, inspect the impact and preserve current behavior.
- Do not commit or push unless explicitly requested.
- If Git is available, recommend or use a checkpoint before risky, broad changes; do not create commits without permission.

## Definition of done
A feature is done when:
- Its core interaction works in the existing game.
- It is integrated rather than isolated demo code.
- The project still builds (or any pre-existing failure is clearly distinguished).
- The user can understand how to test it.
- Remaining limitations are stated honestly.
