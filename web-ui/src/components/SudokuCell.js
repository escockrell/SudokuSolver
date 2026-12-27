import React, { forwardRef } from 'react';
import './SudokuCell.css';

const SudokuCell = forwardRef(({ 
  value, 
  isStartingNumber, 
  isReadOnly,
  onChange, 
  row, 
  col, 
  onNavigate 
}, ref) => {
  const handleKeyDown = (e) => {
    if (isReadOnly) return;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        e.preventDefault();
        onNavigate(row - 1, col);
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        e.preventDefault();
        onNavigate(row + 1, col);
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        e.preventDefault();
        onNavigate(row, col - 1);
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        e.preventDefault();
        onNavigate(row, col + 1);
        break;
      case 'Backspace':
      case 'Delete':
        e.preventDefault();
        onChange('');
        break;
      default:
        if (/^[1-9]$/.test(e.key)) {
          e.preventDefault();
          onChange(e.key);
        }
        break;
    }
  };

  const handleChange = (e) => {
    if (isReadOnly) return;

    const typed = e.nativeEvent?.data;
    if (typed && /^[1-9]$/.test(typed)) {
      onChange(typed);
      return;
    }

    const digits = e.target.value.replace(/[^1-9]/g, '');
    if (!digits) {
      onChange('');
      return;
    }

    if (value && digits.length > 1) {
      const replacement = [...digits].find((digit) => digit !== value);
      onChange(replacement || digits.slice(-1));
      return;
    }

    onChange(digits.slice(-1));
  };

  const handleFocus = (e) => {
    e.target.select();
  };

  return (
    <input
      ref={ref}
      type="text"
      inputMode="numeric"
      pattern="[1-9]*"
      autoComplete="off"
      enterKeyHint="done"
      className={`sudoku-cell ${isStartingNumber ? 'starting-number' : ''} ${isReadOnly ? 'read-only' : ''}`}
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      maxLength={2}
      readOnly={isReadOnly}
      aria-label={`Row ${row + 1}, column ${col + 1}`}
    />
  );
});

export default SudokuCell;
