# Project instructions

## Project

This is a Node.js quiz-club website practice project. It displays the latest quiz scores and provides an archive and player-result pages.

## Important files

- `app.js`: HTTP server, routes, and page output.
- `stats.js`: score, medal, winner, pass-count, and average calculations.
- `scores.json`: scores for the latest quiz.
- `uitslagen.csv`: results read by the archive.
- `tests/test.js`: tests for the score calculations.
- `package.json`: project metadata and dependencies.
- `.env.example`: template for the local `SITE_CODE` configuration.

## Commands

Run these commands from the project root in PowerShell. Create `.env` from `.env.example` if needed, and set a non-empty `SITE_CODE` before starting the website:

```powershell
node --env-file=.env app.js
```

Run the tests with:

```powershell
node tests/test.js
```

Do not use `npm start`: `package.json` points it to `start.js`, which is not present in the project.

## Quiz rules

- Each of two rounds scores from 0 to 20 points; a missing or `null` round counts as 0.
- Total score is the sum of both rounds.
- A player passes at 20 points or more.
- Medals: gold from 35, silver from 30, and bronze from 25 points.
- The highest total wins. For a tie, the higher round-two score wins; if that is also tied, the first player in `scores.json` wins.
- The average is the sum of player totals divided by the number of players.

## Change safety

- Check the existing source code and documentation before making changes; follow their current behavior and rules.
- Do not remove or weaken existing tests just to hide a failure. Change tests only when there is a clear reason, and preserve coverage of the intended behavior.
- Never commit `.env` or `node_modules/`.
