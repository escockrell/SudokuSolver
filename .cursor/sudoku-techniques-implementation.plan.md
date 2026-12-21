---
name: Sudoku techniques implementation
overview: Add the approved techniques lessons to the SudokuSolver React app on a new branch, with example puzzles opening the real solve screen. The live website build stays unchanged until a later step.
todos:
  - id: create-branch
    content: Create and check out a new SudokuSolver branch from create-website-client-side-solve
    status: completed
  - id: port-lessons
    content: Copy the mockup lesson data, descriptions, and board markup into the React app
    status: completed
  - id: build-page
    content: Add the techniques route, collapsed level and technique lessons, and candidate boards
    status: completed
  - id: wire-solve
    content: Open example puzzles on the solve screen with the puzzle filled in, and link back to the techniques page
    status: completed
  - id: verify-app
    content: Run the React app and check lessons, highlights, and example puzzle handoff
    status: completed
  - id: back-buttons
    content: Match Back buttons to the portfolio button and add a techniques-page Back button
    status: completed
  - id: verify-back
    content: Check Back button look and return behavior in the running app
    status: completed
  - id: portfolio-font
    content: Make the techniques-page portfolio button use the Input page font
    status: completed
  - id: remove-back-to-techniques
    content: Remove the solve-screen Back to techniques button and keep Solving Techniques
    status: completed
  - id: group-wording
    content: Change techniques-page wording from box to group
    status: completed
  - id: variant-examples
    content: Add a real example for each multi-variant technique
    status: completed
---

# Implement the techniques page in the SudokuSolver React app

Ethan approved this plan on 2026-12-20 and asked to start implementing. Leave the work uncommitted. Do not push, open a pull request, or produce the live-site production build.

## Current progress

- Implementation finished on 2026-12-20.
- Branch `cursor/techniques-page` is checked out from `create-website-client-side-solve` in `C:\Users\ecock\source\repos\SudokuSolver`. Commit `c7b9c1f` (`Add a solving techniques page with example puzzles`) is pushed to `origin/cursor/techniques-page`. No pull request was opened.
- The React app now has `#/techniques`, lesson data copied from the mockup, candidate boards, example-puzzle handoff to the solve screen, and restore of the open level and technique when returning from an example.
- Checked locally with `npm start` in `web-ui` and headless Chrome: every level and technique opened, boards and highlights rendered, Rectangle showed both cases, every example filled the solve screen, Solve finished the One in a Row and Brute Force examples, and Back to techniques restored Level 0 and One in a Row.
- Still later: copy the production build into the live website. That step has not started. Do not run `npm run build` or copy files into `escockrell.github.io/sudoku-solver` until Ethan asks.
- Local check server: `http://localhost:3000/sudoku-solver/#/techniques`.
- 2026-12-21: Ethan asked for Back button changes on `cursor/techniques-page`. Back buttons should match Back to Ethan's Portfolio. Solving Techniques should have a Back button that returns to the previous solver screen. Portfolio still leaves the solver. Work stays uncommitted. No PR and no live-site update.
- Back button changes are in the working tree and uncommitted. `← Back` on the techniques page returns to the solve screen that opened it, including the puzzle that was showing. `← Back to techniques` uses the same look as Back to Ethan's Portfolio.
- Checked in the running app at `http://localhost:3000/sudoku-solver/`: Back buttons matched the portfolio button, Back restored a typed puzzle and an example puzzle, and the portfolio link still pointed at `/`.
- 2026-12-21: Ethan said Back to Ethan's Portfolio on Solving Techniques used a different font than the Input page. The Input page button computes to Times New Roman. The techniques page was inheriting Segoe UI. The techniques-page portfolio button now uses Times New Roman. Checked both pages in the running app: both portfolio buttons compute to Times New Roman at 16px. Work stays uncommitted. Do not push, open a PR, or update the live site.
- 2026-12-21: Ethan noticed Back to techniques and Solving Techniques can appear together and do the same thing. Back to techniques is removed. The solve screen keeps Solving Techniques and Back to Ethan's Portfolio. The techniques page keeps Back, which returns to the previous solve screen, and Back to Ethan's Portfolio. Checked in the running app on the fresh solve screen and after opening the One in a Row example: Back to techniques is gone, Solving Techniques still opens the lessons, and techniques-page Back restores the example puzzle. Work stays uncommitted. Do not push, open a PR, or update the live site.
- 2026-12-21: Ethan asked to change techniques-page wording from box to group, and to add an example for each multi-variant technique. Descriptions, legends, and lesson captions now say group. Multi-variant techniques now have one example per variant: Phantom, Naked Pair, Hidden Pair, Naked Triple, Hidden Triple, and Naked Quad each have Row, Column, and Group; X Wing, Swordfish, and Jellyfish each have Row and Column; Y Wing has Row + Column, Row + Group, and Column + Group. Rectangle still has true rectangle and pseudo-rectangle. Guess and Check still has its three cases. Each new example came from the automation workbooks and the solver snapshots. Checked in the running app: opened lessons no longer show the word box, every listed variant title is present, and Phantom Column and Jellyfish Column open the solve screen with the matching puzzle.
- 2026-12-21: Ethan said the work is done. The mockup and plans were moved into `SudokuSolver/.cursor`: `techniques-mockup.html`, `TECHNIQUES-PAGE-PLAN.md`, and `sudoku-techniques-implementation.plan.md`. The SudokuSolver work is being committed on `cursor/techniques-page`, pushed, and opened as a pull request against `create-website-client-side-solve`. The live website is not being updated.

## Approved choices

1. Base branch: `create-website-client-side-solve`.
2. Branch name: `cursor/techniques-page`.
3. Returning from an example restores the open level and technique.
4. Ethan later asked to commit and push so the work can be pulled on another machine. Commit `c7b9c1f` is on `origin/cursor/techniques-page`. Do not open a pull request unless Ethan asks.
5. Stop after the React app works locally. Do not produce the production build in this step.

The approved lessons are in [techniques-mockup.html](C:\Users\ecock\source\repos\escockrell.github.io\sudoku-solver\techniques-mockup.html). Progress notes are in [TECHNIQUES-PAGE-PLAN.md](C:\Users\ecock\source\repos\escockrell.github.io\sudoku-solver\TECHNIQUES-PAGE-PLAN.md). The React source is [SudokuSolver/web-ui](C:\Users\ecock\source\repos\SudokuSolver\web-ui). The live site serves the production build from [sudoku-solver](C:\Users\ecock\source\repos\escockrell.github.io\sudoku-solver): `index.html` plus hashed files under `static/`.

This step changes only the SudokuSolver repo. Copying a production build into the website repo is a later step.

## Current React app

[App.js](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\App.js) uses `HashRouter` and three routes:

- `/` renders [InputPage.js](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\pages\InputPage.js), the solve screen
- `/results` renders the results breakdown
- `/changes` renders the Change Walkthrough

[package.json](C:\Users\ecock\source\repos\SudokuSolver\web-ui\package.json) sets `"homepage": "/sudoku-solver"`, so a new hash route becomes `/sudoku-solver/#/techniques` on the live site.

The solve screen restores a puzzle only from in-memory navigation state, and only when the page first mounts:

- `location.state.grid` is a 9×9 array, with blanks as `''`
- `location.state.startingNumbers` marks the given digits
- If `startingNumbers` is missing, every cell is treated as not given, so the clues would not stay bold
- The Starting Puzzle String is built from that grid
- There is no puzzle query string

[ResultsPage.js](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\pages\ResultsPage.js) already returns to `/` with that state. The techniques page should use the same handoff. Navigating from `#/techniques` to `#/` remounts the solve screen, so the initial state load is enough.

[ChangesCell.js](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\components\ChangesCell.js) draws a 40×40 walkthrough cell: a large digit when filled, or candidates 1–9 with impossible digits hidden and selected digits highlighted yellow. It does not draw the blue unit outline or the yellow T-cell used in the mockup. Leave that component as the walkthrough uses it.

The SudokuSolver repo is currently on `create-website-client-side-solve`, tracking `origin/create-website-client-side-solve`, with a clean working tree. `main` also exists. The live site is the client-side solver, so the new branch should start from `create-website-client-side-solve` unless Ethan chooses otherwise.

## Where the page lives

Add route `/techniques` in `App.js`.

New files:

- `web-ui/src/pages/TechniquesPage.js`
- `web-ui/src/pages/TechniquesPage.css`
- `web-ui/src/data/techniqueLessons.json`
- `web-ui/src/data/techniqueDescriptions.js`
- `web-ui/src/components/TechniqueBoard.js`
- `web-ui/src/components/TechniqueBoard.css`

The page follows the mockup:

- Title **Solving Techniques**, the same intro, and the portfolio button already used on the solve screen
- Levels 0–4 collapsed by default
- Each technique collapsed until opened
- An open technique shows the description, the chronological boards, and the example puzzle buttons
- Level 0 boards are the before-and-after pair
- Later techniques use the stored frames, including both Rectangle examples and all three Guess and Check cases
- Look follows the solver: purple-to-red background, white titles, glass buttons, and the Change Walkthrough grid from [ChangesPage.css](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\pages\ChangesPage.css) and [ChangesCell.css](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\components\ChangesCell.css)

`TechniqueBoard` draws one frame from the lesson data: givens in bold, every remaining candidate, yellow candidate marks, blue outlines for the row, column, box, or cell in that step, and yellow T-cells for Rectangle.

On the solve screen, add a **Solving Techniques** link. When the puzzle was opened from a lesson, also show **Back to techniques**.

```mermaid
flowchart LR
  inputPage[Solve screen]
  techniquesPage[Techniques page]
  inputPage -->|"Solving Techniques"| techniquesPage
  techniquesPage -->|"click example puzzle"| inputPage
  inputPage -->|"Back to techniques"| techniquesPage
```

## How an example puzzle opens the solve screen

Each lesson already stores the starting puzzle as an 81-digit string. Clicking the example converts that string to the solve screen’s grid and navigates to `/` with:

- `grid`: the 9×9 starting puzzle, blanks as `''`
- `startingNumbers`: true for each given digit
- `fromTechniques`: true

The solve screen then shows that puzzle in the grid and in Starting Puzzle String. Solve, Reset, New Puzzle, View Results, and View Changes keep working as they do now. The mockup’s preview solve screen is not copied; the real solver runs.

**Back to techniques** returns to `#/techniques`. The mockup kept the lesson the reader had open. The React page should do the same if that state is easy to keep; otherwise returning to the collapsed catalog is acceptable.

## How screenshots and lesson content move over

The mockup boards are drawn grids, not image files. Do not add screenshot images.

Copy the mockup’s lesson JSON into `techniqueLessons.json` without regenerating puzzles. That data already contains the verified candidate grids, captions, outlines, marks, T-cells, and starting puzzles for Levels 0–4.

Copy the mockup descriptions into `techniqueDescriptions.js`.

Keep the same lesson shapes:

- Level 0 lessons store `before` and `after`
- Later single lessons store `frames`
- Rectangle and Guess and Check store an `examples` list, each with its own puzzle and frames

The React board renderer reads those fields. It does not rerun `Solver_v2.js` to rebuild the lessons.

The mockup file and the website repo stay as they are during this step.

## New branch

In `C:\Users\ecock\source\repos\SudokuSolver`, create and check out `cursor/techniques-page` from `create-website-client-side-solve`.

Leave the working tree uncommitted unless Ethan asks for a commit. Do not open a pull request in this step.

## Later step: production build into the live website

After the React page is checked, a later step will:

1. Run `npm run build` in `SudokuSolver/web-ui`
2. Replace the built files in `escockrell.github.io/sudoku-solver` (`index.html` and `static/`)
3. Leave the mockup and plan files in that folder unless Ethan wants them removed
4. Update the portfolio page only if Ethan wants a new techniques screenshot or link

Do not run that build or copy those files during the React implementation.

## Check

Run the React app and confirm:

- Every level expands, and each technique shows its boards and highlights
- Rectangle shows the true rectangle and the pseudo-rectangle, with T-cells and the candidates in those boxes
- Each example opens the solve screen with the correct starting puzzle, and Solve still solves it
- Back to techniques returns to the lessons

## Decisions

These were open when the plan was written. Ethan approved the plan on 2026-12-20 with the choices in **Approved choices** above.

1. **Base branch.** `create-website-client-side-solve`, because that is the client-side solver the live site uses.
2. **Branch name.** `cursor/techniques-page`.
3. **Returning from an example.** Restore the open level and technique, matching the mockup.
4. **Commit and pull request.** Leave the SudokuSolver changes uncommitted unless Ethan asks to commit, push, or open a pull request.
5. **Live site timing.** Stop after the React app works locally. The production build for the website copy is a later step.
