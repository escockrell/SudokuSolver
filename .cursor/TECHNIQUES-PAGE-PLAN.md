# Sudoku techniques page — master plan

Read this file at the start of every session. Update the progress section before you stop. Do not rebuild finished work.

This is a preview only. Do not change the React app in `C:\Users\ecock\source\repos\SudokuSolver\web-ui`, and do not change the live solver page, until a later session is explicitly asked to.

## What we are building

One self-contained file: [techniques-mockup.html](techniques-mockup.html), next to this plan.

The page teaches the solver’s techniques, then lets a visitor open an example in a solve screen with that puzzle already filled in. The solve screen is inside the same HTML file. The built app cannot receive a puzzle from the URL; [InputPage.js](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\pages\InputPage.js) only restores a grid from in-memory navigation state.

Look and feel follow the solver: purple-to-red gradient, white titles, glass buttons.

```mermaid
flowchart LR
  techniques[Techniques page]
  solve[Solve screen]
  techniques -->|"click example puzzle"| solve
  solve -->|"Back to techniques"| techniques
```

## Page structure

Techniques are grouped into Level 0 through Level 4, matching [ResultsPage.js](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\pages\ResultsPage.js).

Both the level and the technique start collapsed. Opening a level shows that level’s technique names. Opening a technique shows the lesson.

- Level 0: One in a Row, One in a Column, One in a Group, One in a Cell
- Level 1: Phantom, Naked Pair, Hidden Pair
- Level 2: Naked Triple, Hidden Triple, Naked Quad, X Wing, Y Wing
- Level 3: XY Chain, Rectangle, Swordfish, Jellyfish
- Level 4: Guess and Check, Brute Force

Row, column, and group variants stay on one technique. An example label can name the variant, such as `Naked Pair - Row`.

Levels that are not built yet still appear as collapsed headings with the technique names and a one-line note that the lesson is not in the mockup yet. Do not invent screenshots for them.

An expanded technique contains, in this order:

1. A short description of the technique, written from how [Solver_v2.js](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\components\Solver_v2.js) actually uses it.
2. One or more boards in chronological order. Simple techniques get the before-and-after pair below. A technique with several logical beats gets one board per beat, each with a caption that states what that step shows.
3. The example puzzle or puzzles. Clicking one opens the solve screen with that starting puzzle in the grid and in the 81-digit string. Reset clears the grid. Solve is visible and does not run the solver.

## What a screenshot is

These are drawn boards, not image files. None of the technique screenshots exist in the site or in the automation folder. Each board must look like the Change Walkthrough grid:

- Source of the layout: [ChangesCell.js](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\components\ChangesCell.js), [ChangesCell.css](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\components\ChangesCell.css), and the `.changes-grid` rules in [ChangesPage.css](C:\Users\ecock\source\repos\SudokuSolver\web-ui\src\pages\ChangesPage.css).
- A filled cell shows one large digit. A given is bold `#2c3e50`. An empty cell shows candidates 1–9 in a 3×3 grid, 10px, color `#666`. Candidates that are not possible use `visibility: hidden` so the slots stay aligned.
- Cells are 40×40, white, 1px `#ccc` borders, with a 2px black border around the grid and on every third row and column.
- The walkthrough’s own highlight is yellow `#fff7b2`: the whole cell (`.changes-cell.highlighted`) or one candidate (`.possible-number.highlighted`, bold).
- Teaching markup goes beyond that yellow highlight. Outline the unit being scanned (the row, column, or box) so the reader can see where the logic applies. A caption under the board, in the walkthrough’s description style, says what the marks mean.

The change log in `Solver_v2.js` only stores the cell that was filled or the candidates that were removed. A lesson board needs the full candidate grid at that moment. Capture it with a one-off local script that imports a temporary copy of `Solver_v2.js` and records `intPuzzle` plus every cell’s `options` immediately before the first use of that technique. Do not edit the solver source.

## Level 0 lessons

Build these four first. Each is a placement, not an elimination. Two boards are enough:

1. **Before.** Full candidate grid at the moment just before this technique places a digit. Outline the scanned unit. Highlight the key candidate.
2. **After.** The same board with that digit placed and the cell highlighted yellow, which is what a main change looks like on the walkthrough. Candidates that the placement removes are gone.

| Technique | What the before board must show |
| --- | --- |
| One in a Row | That digit is a candidate in only one cell of the outlined row. Highlight that pencil mark. |
| One in a Column | Same idea, outlined column. |
| One in a Group | Same idea, outlined 3×3 box. The solver calls a box a group. |
| One in a Cell | The outlined cell has exactly one candidate left. Highlight that pencil mark. The other eight slots in the cell are hidden. |

Use the solver’s own sentence as the after caption. Examples already in the code:

- One in a Row: “The number N is only possible in row R, column C.”
- One in a Column: “The number N is only possible in column C, row R.”
- One in a Group: “The number N is only possible in row R, column C in group G.”
- One in a Cell: “The number N is the only possible option for row R, column C.”

Prefer a puzzle whose first use of that technique happens early, so the board is still readable. The clickable example is still the original 81-digit puzzle, not the mid-solve grid.

## Example puzzle files

Read only the smaller workbooks in `C:\Users\ecock\OneDrive\Desktop\C# Programs\SudokuSolverAutomation`:

- `sudoku_intermediate.xlsx` (about 15 MB)
- `sudoku_hard.xlsx` (about 11 MB)
- `sudoku_expert.xlsx` (about 29 MB)
- `sudoku_impossible.xlsx` (about 5 MB)
- `sudoku_bruteforce.xlsx` (tiny; Level 4 later)

Skip `sudoku.xlsx` and `sudoku_2.xlsx` through `sudoku_9.xlsx` (100–245 MB). Each sheet has `Unsolved Puzzle`, `Difficulty`, a count column per technique, and `Methods Used`. For Level 0, any normal puzzle uses these methods; pick one clear example per technique from the smallest file that shows it cleanly. `sudoku_intermediate.xlsx` is the right place to start.

## Solve screen

Match the input page closely enough to judge the handoff: title, filled grid, starting-puzzle string, Reset, and Solve. **Back to techniques** returns to the catalog without throwing away which sections the reader had open, if that is practical; otherwise returning to the collapsed catalog is acceptable.

## Progress

- [x] Reviewed the solver, the Change Walkthrough grid, and the automation workbooks
- [x] Locked the collapsed level/technique layout and the screenshot rules
- [x] Capture Level 0 puzzle strings and before/after candidate grids
- [x] Write `techniques-mockup.html` with all five levels collapsed, and real lessons for Level 0 only
- [x] Open the mockup in the browser: expand Level 0, check each technique’s two boards, click each example, confirm the solve screen is populated, then go back
- [x] Level 1 lessons (Phantom, Naked Pair, Hidden Pair)
- [x] Level 2 lessons (Naked Triple, Hidden Triple, Naked Quad, X Wing, Y Wing)
- [x] Level 3 lessons (XY Chain, Rectangle, Swordfish, Jellyfish)
- [x] Level 4 lessons (Guess and Check, Brute Force)

## Session notes

**2026-12-18.** Planning only. No mockup file yet.

**2026-12-18, later.** Level 0 mockup is in [techniques-mockup.html](techniques-mockup.html). Lessons come from `sudoku_intermediate.xlsx`, snapshotted with a temporary copy of `Solver_v2.js` (the solver source was not edited).

| Technique | Sheet row | Moment | What the boards show |
| --- | --- | --- | --- |
| One in a Row | 202 | First placement | 4 is the only candidate for that digit in row 2, column 2 |
| One in a Column | 153 | After 7 placements | 7 is the only candidate for that digit in column 4, row 9 |
| One in a Group | 158 | After 16 placements | 9 is the only candidate for that digit in group 1, row 2, column 2 |
| One in a Cell | 149 | First placement | Row 1, column 6 has only 7 left. Difficulty Easy |

Checked in the browser: all four lessons open with both boards, each example fills the solve screen with that puzzle’s grid and 81-digit string, Back returns to the open lesson, Reset clears the grid, and Solve only shows the preview note.

**2026-12-18, Level 1.** Phantom, Naked Pair, and Hidden Pair are in the mockup. Each lesson has three boards: the pattern, the candidates that get removed, and the board after the elimination. Examples are row variants from `sudoku_intermediate.xlsx`.

| Technique | Sheet row | What the boards show |
| --- | --- | --- |
| Phantom - Row | 6 | In group 7, 3 is only possible in row 7, columns 1 and 2, so it is removed from the rest of that row |
| Naked Pair - Row | 621 | Cells (8,1) and (8,4) contain only 2 and 9, so those digits leave the other cells in row 8 |
| Hidden Pair - Row | 506 | 5 and 6 appear only in cells (3,4) and (3,9), so the other candidates in those cells are removed |

Checked in the browser: all three lessons show three boards, the eliminated candidates are gone on the last board, and the Phantom and Hidden Pair examples open the solve screen with the matching puzzle.

**2026-12-19, Level 2.** Naked Triple, Hidden Triple, Naked Quad, X Wing, and Y Wing are in the mockup. Each lesson has three boards: the pattern, the candidates that get removed, and the board after the elimination. Examples come from `sudoku_hard.xlsx`.

| Technique | Sheet row | What the boards show |
| --- | --- | --- |
| Naked Triple - Row | 16 | Cells (4,2), (4,3), and (4,4) contain only 6, 7, and 8 |
| Hidden Triple - Row | 165 | 3, 8, and 9 appear only in cells (4,5), (4,7), and (4,9) |
| Naked Quad - Row | 125 | Cells (4,1), (4,2), (4,3), and (4,8) contain only 5, 7, 8, and 9 |
| X Wing - Row | 18 | 9 forms a rectangle on rows 1 and 8, columns 6 and 7 |
| Y Wing - Row + Column | 85 | Pivot at (8,8) with wings at (8,4) and (1,8) |

Checked in the browser: all five lessons show three boards, the eliminated candidates are gone on the last board, and the X Wing and Y Wing examples open the solve screen with the matching puzzle.

**2026-12-19, Level 3.** XY Chain, Rectangle, Swordfish, and Jellyfish are in the mockup. Each lesson has three boards: the pattern, the candidates that get removed, and the board after the elimination. Examples come from `sudoku_expert.xlsx`.

| Technique | Sheet row | What the boards show |
| --- | --- | --- |
| XY Chain | 194 | Path (5,7) -> (4,8) -> (4,7) -> (7,7) -> (7,3) -> (9,1), both ends can be 9 |
| Rectangle | 194 and 5 | True rectangle: T-cells at (5,3), (5,7), (9,3), (9,7). Pseudo-rectangle: T-cells at (1,3), (1,4), (5,3), with the open corner at (5,4) |
| Swordfish - Row | 230 | 4 in rows 3, 4, and 5 is confined to columns 3, 6, and 7 |
| Jellyfish - Row | 22133 | 4 in rows 1, 4, 7, and 8 is confined to columns 4, 6, 8, and 9 |

Checked in the browser: all four lessons show three boards, the eliminated candidates are gone on the last board, and the Swordfish example opens the solve screen with the matching puzzle.

**2026-12-19, Rectangle.** The Rectangle lesson highlights the T-cell corners and the candidates in each box that determine those T-cells. It includes two examples: a true rectangle and a pseudo-rectangle. Each example opens its own starting puzzle.

**2026-12-19, Level 4.** Guess and Check and Brute Force are in the mockup. Guess and Check has three cases: a contradiction, a guess that solves the puzzle, and a guess that forces the same digit. Brute Force shows the stuck board, the solution digits that remain, and the board after the other candidates are removed. Guess and Check examples come from `sudoku_impossible.xlsx`. The Brute Force example comes from `sudoku_bruteforce.xlsx`.

Checked in the browser: both lessons open, the Guess and Check cases each show three boards, and the Contradiction and Brute Force examples open the solve screen with the matching puzzle. All five levels now have lessons.
