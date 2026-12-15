# Lantern Twins
[![Bounty Badge](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400) [![Rank Badge](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bangandrii/lantern-twins/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400) [![Reward Badge](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bangandrii/lantern-twins/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

## Introduction
Embark on a captivating twin lantern spot the difference hunt across five hand drawn canvas scenes, testing your observation skills against subtle discrepancies between side-by-side panels.

## How to Play
Two near identical pictures sit side by side. Clicking a difference on either picture marks it on both panels simultaneously. Wrong clicks cost five seconds off the timer, hints glow on both panels to guide you, a magnifier lens enlarges the scene under the pointer for pinpoint precision, and each round is strictly timed.

## Controls
| Action | Input |
| :--- | :--- |
| **Click / Tap** | Mouse click or touch clicking on differences or UI buttons |
| **Move Cursor** | Arrow keys or WASD moving the keyboard cursor across panels |
| **Switch Panels** | Tab switching between panels |
| **Mark Difference** | Enter or Space marking selected difference |
| **Hint** | H for hint |
| **Pause** | P for pause |
| **Restart** | R for restart |
| **Sound** | M for sound |

## The Five Scenes
1. **Lantern Market Dawn** (5 differences) — A bustling morning market waking up under glowing paper lanterns and soft morning mist.
2. **Harbor at Dusk** (6 differences) — A tranquil coastal harbor with gentle waves, bobbing boats, and a lighthouse glowing against the twilight sky.
3. **Forest Tea House** (7 differences) — A serene woodland retreat surrounded by pine trees, stone lantern pathways, and quiet mountain air.
4. **Star Observatory** (8 differences) — A midnight hilltop dome peering through brass telescopes at starry constellations under a crescent moon.
5. **Festival Night** (9 differences) — A joyous nocturnal celebration bursting with brilliant fireworks, festive banners, and luminous lanterns.

## Scoring
- **Base Points**: 100 base points per find.
- **Combo Bonus**: Consecutive correct finds build combo multipliers.
- **Time Bonus**: Remaining time at round completion awards bonus points.
- **Hint Cost**: Each hint deducts 40 points from your score.
- **Wrong Click Penalty**: Every mistake incurs a five second wrong click penalty.
- **Stars**: Earn 1 to 3 stars based on accuracy and speed.

## Running Locally
Play offline with no network requests by serving the game folder with the included serve script under Node 22 (`node serve.ts`).

## Screenshots
- **1-start.jpg**: Initial title and menu screen showcasing the game branding and start options.
- **2-play.jpg**: Active gameplay view highlighting side-by-side twin panels and magnifier.
- **3-action.jpg**: In-game action shot showing found differences marked and combo indicators.
- **4-end.jpg**: Game summary screen displaying final score, stars earned, and completion stats.

## Tech Stack
Built using plain JavaScript modules on a 2D canvas, seeded randomness, synthesized Web Audio sounds, and zero external assets.

## License
Licensed under the MIT License. See the [LICENSE](LICENSE) file for full details.
