# Three.js Fast Development Kit

## Install
Copy the contents of this folder into the root of your game repository. Merge with existing files; do not overwrite project-specific instructions without reviewing them.

## First run
1. Open the game repository root in VS Code.
2. Ensure Git is initialized and make a checkpoint commit or backup before the first agent run.
3. Open `AGENTS.md`, `ROADMAP.md`, and `CURRENT_STATE.md`.
4. Start a new Copilot Agent or Antigravity conversation.
5. Send the bootstrap request below.

## Bootstrap request
"Read AGENTS.md, ROADMAP.md, and CURRENT_STATE.md. Inspect the repository and package.json. Do not implement gameplay features yet. Verify the current project structure, actual run/build/test commands, and which listed features really exist. Update CURRENT_STATE.md with concise, factual findings and correct any stale roadmap assumptions. Do not refactor or change application code. Report discrepancies and the recommended next small playable feature."

## Daily use
- Small task: ask the agent directly, or use `.github/prompts/implement-feature.prompt.md` in Copilot.
- Larger feature: ask the agent to inspect dependencies and implement the smallest complete playable slice, then verify it.
- After each substantial successful change: inspect the diff and create your own Git checkpoint.

## Important
The instructions guide the agent; they do not guarantee correctness. Review diffs, run the game, and keep backups. Do not allow unattended destructive commands.
