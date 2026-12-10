# Current Project State

> This is a working snapshot, not an unquestionable source of truth. Agents must inspect the code before relying on it and update this file after meaningful changes.

## Known project setup
- JavaScript
- Vite
- Three.js

## Known implemented features
- [x] 3D Three.js scene
- [x] Three soldier characters with model animation
- [x] Selectable character control
- [x] WASD movement
- [x] Shift to run
- [x] Mouse camera control with pointer capture
- [x] Mouse wheel zoom
- [x] Auto-aim toward the nearest target within 5 world units
- [x] T toggles auto-aim
- [x] Configurable grid and lighting
- [x] Control panel for movement mode and animation stop

## Not yet confirmed / known missing
- [ ] Weapon firing
- [ ] Hit detection and damage
- [ ] Health system
- [ ] Defeat/death state
- [ ] Enemy AI
- [ ] Complete combat loop

## Project structure
Not yet inventoried. Inspect the repository and fill in the important entry points and module locations.

## Commands
Not yet verified. Read package.json and record the actual commands:
- Install:
- Development:
- Build:
- Tests/lint (if present):

## Current focus
Implement the first complete combat interaction: fire, hit a target, apply damage, and visibly communicate the result. Preserve existing controls, camera, target selection, and animation behavior.
