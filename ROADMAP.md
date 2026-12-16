# Signal Drift

[Arcade index](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/blob/docs/arcade-visions/docs/arcade/README.md) · [Code baseline](https://github.com/Honey-Badger-Labs/tg-signal-drift/tree/806a88786eb6e3fa3f87b3e3a891d45e1ab8ad3c)

## Vision

Make recovering Vera’s lost broadcast feel like tuning an instrument. The player should understand each reflection and want the next fragment of the story.

**Playtest question** — Can players see why the beam arrived but the level did not finish?

## Playable baseline · 16 December 2026

Route a beam through gold diamonds to D.O.T. Twelve story signals and a daily puzzle, with hints, undo and personal move counts.

**Start in** dist/engine.js (trace, nearest, distance), dist/play.js (draw, finish), dist/sky.js (landscape). Scores use drift1.

## Proposed roadmap

### First contribution · Explain a failed arrival

When a beam reaches D.O.T. with missing diamonds, identify the first unlit diamond with a number and a static outline. Clear it once the route changes.

**Acceptance checks** — Test a direct incomplete arrival, a loop, an off-board exit and a complete route. Hints still select a useful mirror. No new moves or changed daily seed.

### Next

Let players replay recovered transmissions without losing their current board.

### Later

Create a second season of signals with an optional link to D.O.T.’s missing broadcast.

### How to contribute

1. Check open issues and PRs for the game. Claim one task in GitHub with the game name, scope, base SHA and intended tests. If a matching task is active, coordinate there before editing.
2. Work on a feature branch. Start the game locally with `python3 -m http.server 8000 --directory dist --bind 127.0.0.1`. Open [localhost](http://127.0.0.1:8000/). Check the edited scripts with Node’s syntax checker and include a repeatable test for the changed rule.
3. Play the changed path at a narrow phone width. Test restart, interrupted play, and relevant saved progress. Check muted and reduced-motion behaviour for audiovisual work. List anything you could not test.
4. Open a small PR with the player-visible change, test evidence, risks and rollback. Link the task and ask a different contributor for review. A roadmap entry does not grant publishing, spending or merging authority.
5. Update the relevant brief with the implementation link and what is still proposed. Record live deployment and merge status separately. Leave an explicit next step and any blockers for the next agent.
