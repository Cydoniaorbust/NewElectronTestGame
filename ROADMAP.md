# Game Roadmap

## Direction
A compact 3D arena shooter inspired by MechWarrior. Build a playable core quickly, then add depth incrementally. The current prototype uses soldiers/models as temporary controllable units; do not force a mech redesign before the core loop works.

## Priorities
### P0 — Core combat (next)
- [ ] Basic firing input and weapon feedback
- [ ] Hit detection against existing targets
- [ ] Health/damage
- [ ] Target defeat and simple reset/respawn behavior

### P1 — Playable encounter
- [ ] Basic enemy behavior: detect, approach/position, attack
- [ ] Player damage and defeat state
- [ ] Minimal combat HUD
- [ ] Clear win/lose or encounter-complete condition

### P2 — Arena loop
- [ ] Arena boundaries and useful cover/obstacles
- [ ] Spawn points and enemy waves
- [ ] Restart and simple score/reward loop

### P3 — Mech identity
- [ ] Heavier movement feel: acceleration, deceleration, turning
- [ ] Weapon variants
- [ ] Heat/ammo/reload as appropriate
- [ ] Basic mech stats/loadout

### P4 — Content and presentation
- [ ] More enemy types and behaviors
- [ ] More arenas
- [ ] Better models/animations/effects/audio
- [ ] Balance and quality improvements

## Rules for prioritization
- Prefer the next feature that makes the game more playable or creates a new gameplay interaction.
- Do not polish placeholder art while core gameplay is absent.
- Reorder freely when implementation dependencies or discoveries justify it.
- Keep tasks small enough to implement and verify in one focused agent run.
- Mark an item complete only after checking the actual implementation.
