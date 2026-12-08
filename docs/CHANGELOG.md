# Changelog

## Crate clearance hotfix (2026-12-08)
- Center the crate collision body at 12x16 px (2 px horizontal inset per side) to allow entry into 16 px recessed pressure-plate slots without changing the sprite, drag, maximum speed or reset behavior.
- Verified constructor, geometric clearance, plate overlap and reset in a Node mock; pending actual Phaser playtest on desktop and Android.

## Campaign and pixel feedback (experimental)
- Fix title restart, dialogue input consumption, crate group defaults and resize reload.
- Pause Arcade physics during conversations; avoid gate closing on player/crates.
- Add bounded monochrome particles for jumps, landing, footsteps, pickups, checkpoints and impacts; respect reduced motion for new effects.
- Extend campaign to ten chapters using existing map grammar. New maps are prototypes, not playtested.
- Pending: timer and symbol puzzles, independent puzzle IDs, persistent saves, room reset, full responsive HUD, hazard clock synchronization, expanded character frames, sound and full campaign playtest.
- Third-party uploaded art not integrated pending license review.

## Game feel & physics hotfix
- Normal Arcade crate separation, full-tile crate hitbox and capped lateral push.
- Relative descending contact for stomps, stronger rebound and 120 ms grace.
- Distance-based dust and airborne duration filter; effects age during dialogue and transitions.
- Fixed direction pads with pointer ownership, slide switching and cleanup on cancellation/blur.
- Push and blink frames; grounded checks include dynamic bodies.
- Pending: real device/campaign regression, optional joystick, persistent save, room reset, further animation and puzzle work.
