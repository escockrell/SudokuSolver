import React from 'react';
import './TechniqueBoard.css';

const unitCovers = (unit, row, column) => {
  if (unit.unit === 'row') return row === unit.index;
  if (unit.unit === 'column') return column === unit.index;
  if (unit.unit === 'group') {
    const startRow = Math.floor(unit.index / 3) * 3;
    const startColumn = (unit.index % 3) * 3;
    return row >= startRow && row < startRow + 3 && column >= startColumn && column < startColumn + 3;
  }
  return row === unit.row && column === unit.column;
};

const edgesFor = (unit, row, column) => {
  if (!unitCovers(unit, row, column)) return [];
  if (unit.unit === 'row') {
    const edges = ['top', 'bottom'];
    if (column === 0) edges.push('left');
    if (column === 8) edges.push('right');
    return edges;
  }
  if (unit.unit === 'column') {
    const edges = ['left', 'right'];
    if (row === 0) edges.push('top');
    if (row === 8) edges.push('bottom');
    return edges;
  }
  if (unit.unit === 'group') {
    const startRow = Math.floor(unit.index / 3) * 3;
    const startColumn = (unit.index % 3) * 3;
    const edges = [];
    if (row === startRow) edges.push('top');
    if (row === startRow + 2) edges.push('bottom');
    if (column === startColumn) edges.push('left');
    if (column === startColumn + 2) edges.push('right');
    return edges;
  }
  return ['top', 'bottom', 'left', 'right'];
};

const outlineStyle = (edges) => {
  const shadows = [];
  if (edges.includes('top')) shadows.push('inset 0 3px 0 #1d4ed8');
  if (edges.includes('bottom')) shadows.push('inset 0 -3px 0 #1d4ed8');
  if (edges.includes('left')) shadows.push('inset 3px 0 0 #1d4ed8');
  if (edges.includes('right')) shadows.push('inset -3px 0 0 #1d4ed8');
  return shadows.length ? { boxShadow: shadows.join(', ') } : undefined;
};

export const level0Frames = (lesson) => {
  const unit = lesson.detail.unit === 'cell'
    ? { unit: 'cell', row: lesson.detail.row, column: lesson.detail.column }
    : { unit: lesson.detail.unit, index: lesson.detail.index };
  const target = { row: lesson.detail.row, column: lesson.detail.column };

  return [
    {
      title: 'Step 1. Before the placement',
      caption: lesson.beforeCaption,
      values: lesson.before.values,
      options: lesson.before.options,
      units: [unit],
      marks: [{ ...target, number: lesson.detail.number }]
    },
    {
      title: 'Step 2. Digit placed',
      caption: lesson.afterCaption,
      values: lesson.after.values,
      options: lesson.after.options,
      units: [unit],
      cells: [target]
    }
  ];
};

const TechniqueBoard = ({ lesson, frame }) => {
  const units = frame.units || [];
  const highlightedMarks = frame.marks || [];
  const highlightedCells = frame.cells || [];

  return (
    <div className="technique-grid" role="img" aria-label={frame.title}>
      {Array.from({ length: 9 }, (_, row) => (
        <div className="technique-grid-row" key={row}>
          {Array.from({ length: 9 }, (_, column) => {
            const index = row * 9 + column;
            const covering = units.filter((unit) => unitCovers(unit, row, column));
            const edges = [...new Set(covering.flatMap((unit) => edgesFor(unit, row, column)))];
            const value = frame.values[index];
            const cellHighlighted = highlightedCells.some((item) => item.row === row && item.column === column);
            const classNames = ['technique-cell'];
            if (covering.length) classNames.push('unit');
            if (cellHighlighted) classNames.push('highlighted');
            if (lesson.givens[index]) classNames.push('starting-number');

            return (
              <div className={classNames.join(' ')} style={outlineStyle(edges)} key={column}>
                {value ? (
                  <div className="technique-cell-value">{value}</div>
                ) : (
                  <div className="technique-possible-numbers">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => {
                      const available = frame.options[index] || [];
                      const marked = highlightedMarks.some(
                        (item) => item.row === row && item.column === column && item.number === number
                      );
                      const markClass = ['technique-possible-number'];
                      if (!available.includes(number)) markClass.push('hidden');
                      if (marked) markClass.push('highlighted');
                      return (
                        <div className={markClass.join(' ')} key={number}>
                          {number}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const TechniqueMiniGrid = ({ puzzle }) => (
  <div className="technique-mini-grid" aria-hidden="true">
    {Array.from({ length: 9 }, (_, row) => (
      <div className="technique-grid-row" key={row}>
        {Array.from({ length: 9 }, (_, column) => {
          const digit = puzzle[row * 9 + column];
          return (
            <div className="technique-mini-cell" key={column}>
              {digit === '0' ? '' : digit}
            </div>
          );
        })}
      </div>
    ))}
  </div>
);

export default TechniqueBoard;
