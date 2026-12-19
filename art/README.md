# Character art

Five cartoon hero races: Orc, Human, Elf, Dragonkin, Gnoll.

- `avatar.js` draws every hero. `avatarSvg(race, fat, muscle)` takes two dials from 0 to 1, so the body can change smoothly as the player trains (less fat with cardio and weight loss, more muscle with strength).
- `characters/` holds ready-made pictures of each race in three looks: `start` (level 1), `lean` (cardio / weight loss) and `strong` (strength).
- `preview.html` opens in any browser to try the races and both dials.
