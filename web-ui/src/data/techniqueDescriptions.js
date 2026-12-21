const TECHNIQUE_DESCRIPTIONS = {
  'One in a Row': 'If a digit is still possible in only one cell of a row, that cell has to be that digit. The solver scans each row, finds that single remaining spot, and places the digit.',
  'One in a Column': 'The same scan, read down a column. If a digit is still possible in only one cell of a column, the solver places it there.',
  'One in a Group': 'The solver calls each 3×3 box a group. If a digit is possible in only one cell of a box, that cell is that digit.',
  'One in a Cell': 'Once the row, column, and box scans have nothing left to place, a cell may still have only one candidate. The solver places that digit. The same digit can still be possible in other cells of the row.',
  Phantom: 'If a digit inside a box can only sit along one row or one column, it cannot appear anywhere else on that line. The solver calls this a phantom. The same idea also runs the other way: a digit locked into one box along a row or column is removed from the rest of that box.',
  'Naked Pair': 'When two cells in the same row, column, or box contain exactly the same two candidates, those two digits must fill those two cells. The solver removes both digits from every other cell in that unit.',
  'Hidden Pair': 'When two digits appear in exactly the same two cells of a row, column, or box, and nowhere else in that unit, they form a hidden pair. Every other candidate in those two cells is removed.',
  'Naked Triple': 'Three cells in the same row, column, or box can form a naked triple when, together, they contain only three digits. Each cell may show two or three of those digits. The solver removes those three digits from every other cell in that unit.',
  'Hidden Triple': 'When three digits appear only in the same three cells of a row, column, or box, they form a hidden triple. Every other candidate in those three cells is removed.',
  'Naked Quad': 'Four cells in the same row, column, or box can form a naked quad when, together, they contain only four digits. The solver removes those four digits from every other cell in that unit.',
  'X Wing': 'If a digit is possible in only two cells of each of two rows, and those cells line up in the same two columns, the digit must occupy one cell in each row. The solver removes that digit from the other cells in those two columns. The same pattern can be read down two columns.',
  'Y Wing': 'A Y Wing uses three cells that each have two candidates: a pivot and two wings. The pivot sees one wing and the other wing. The two wings share a digit that the pivot does not need to hold. Any cell that sees both wings cannot be that shared digit.',
  'XY Chain': 'An XY Chain is a path of cells that each have two candidates. Each cell shares a row, column, or box with the next, and the shared candidate alternates along the path. If both ends of the chain can be the same digit, any cell that sees both ends cannot be that digit.',
  Rectangle: 'The solver looks at one digit across four boxes. In a box, the candidates for that digit determine a T-cell: the corner where their row and column meet. Four T-cells make a true rectangle. Three T-cells make a pseudo-rectangle, and the missing corner is the fourth box. In both cases the digit is removed from the corner cells the solver marks.',
  Swordfish: 'A Swordfish is an X Wing with three rows instead of two. If a digit in three rows is confined to the same three columns, the solver removes that digit from the other cells in those columns. The pattern can also be read down three columns.',
  Jellyfish: 'A Jellyfish is the same idea with four rows and four columns. If a digit in four rows is confined to the same four columns, the solver removes that digit from the other cells in those columns. The pattern can also be read down four columns.',
  'Guess and Check': 'When the earlier methods stall, the solver tries the candidates in one cell. A guess that makes the puzzle impossible is removed. A guess that solves the puzzle becomes the cell\'s only candidate. If every guess forces the same digit into another cell, that cell keeps only that digit.',
  'Brute Force': 'If guess and check still cannot finish, the solver searches until it finds a solution. It then removes every candidate that disagrees with that solution, and the earlier methods solve the puzzle from there.'
};

export const TECHNIQUE_LEVELS = [
  {
    id: 'level-0',
    title: 'Level 0',
    hint: 'Placing a digit',
    legend: 'The blue outline is the row, column, or box being scanned. A yellow pencil mark is the digit that technique uses. A yellow cell is that digit after it is placed. Bold numbers are clues from the puzzle.',
    order: ['One in a Row', 'One in a Column', 'One in a Group', 'One in a Cell']
  },
  {
    id: 'level-1',
    title: 'Level 1',
    hint: 'Candidate elimination',
    legend: 'The blue outline is the row, column, or box this step uses. Yellow pencil marks are the digits that matter in that step. Bold numbers are clues from the puzzle.',
    order: ['Phantom', 'Naked Pair', 'Hidden Pair']
  },
  {
    id: 'level-2',
    title: 'Level 2',
    hint: 'Larger sets and wings',
    legend: 'The blue outline is the row, column, or box this step uses. Yellow pencil marks are the digits that matter in that step. Bold numbers are clues from the puzzle.',
    order: ['Naked Triple', 'Hidden Triple', 'Naked Quad', 'X Wing', 'Y Wing']
  },
  {
    id: 'level-3',
    title: 'Level 3',
    hint: 'Chains and fish',
    legend: 'The blue outline is the row, column, box, or cell this step uses. Yellow pencil marks are the digits that matter in that step. Bold numbers are clues from the puzzle.',
    order: ['XY Chain', 'Rectangle', 'Swordfish', 'Jellyfish']
  },
  {
    id: 'level-4',
    title: 'Level 4',
    hint: 'Guessing',
    legend: 'The blue outline is the cell this step uses. Yellow pencil marks are the digits that matter in that step. A yellow cell is the cell being examined. Bold numbers are clues from the puzzle.',
    order: ['Guess and Check', 'Brute Force']
  }
];

export default TECHNIQUE_DESCRIPTIONS;
