const STORAGE_KEY = 'sudoku-techniques-open';

export const emptyOpenState = () => ({
  levels: [],
  techniques: []
});

export const readOpenState = () => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return emptyOpenState();
    }
    const parsed = JSON.parse(raw);
    return {
      levels: Array.isArray(parsed.levels) ? parsed.levels : [],
      techniques: Array.isArray(parsed.techniques) ? parsed.techniques : []
    };
  } catch (error) {
    return emptyOpenState();
  }
};

export const writeOpenState = (openState) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
      levels: openState.levels || [],
      techniques: openState.techniques || []
    }));
  } catch (error) {
    // Storage can be blocked or full. The page should still open the example.
  }
};

export const puzzleToGrid = (puzzle) => {
  const padded = String(puzzle || '').padEnd(81, '0').slice(0, 81);
  const grid = [];
  const startingNumbers = [];

  for (let row = 0; row < 9; row += 1) {
    const gridRow = [];
    const startingRow = [];
    for (let column = 0; column < 9; column += 1) {
      const digit = padded[row * 9 + column];
      const given = digit !== '0';
      gridRow.push(given ? digit : '');
      startingRow.push(given);
    }
    grid.push(gridRow);
    startingNumbers.push(startingRow);
  }

  return { grid, startingNumbers, puzzleString: padded };
};
