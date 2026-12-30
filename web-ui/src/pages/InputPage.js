import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SudokuGrid from '../components/SudokuGrid';
import ControlPanel from '../components/ControlPanel';
import PortfolioButton from '../components/PortfolioButton';
// import { solvePuzzle } from '../services/SolverService'; // API call
// import { solvePuzzle } from '../components/Solver'; // original solver logic
import { solvePuzzle as solvePuzzle_v2 } from '../components/Solver_v2'; // improved solver logic
import './InputPage.css';

const LoadingOverlay = () => (
  <div className="loading-overlay">
    <div className="loading-spinner"></div>
    <div className="loading-text">Solving puzzle...</div>
  </div>
);

const MetricsDisplay = ({ difficulty, solveTime, solved }) => (
  <div className="metrics-display">
    {solved ? (
      <>
        <div className="metric">
          <span className="metric-label">Difficulty</span>
          <span className="metric-value">{difficulty}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Solve Time</span>
          <span className="metric-value">{solveTime ? `${solveTime.toFixed(2)} ms` : '-'}</span>
        </div>
      </>
    ) : (
      <div className="metric unsolvable">
        <span className="metric-value">This puzzle is not solvable</span>
      </div>
    )}
  </div>
);

const InputPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Initialize state with location state if available
  const [grid, setGrid] = useState(() => {
    return location.state?.grid || Array(9).fill().map(() => Array(9).fill(''));
  });
  
  const [puzzleString, setPuzzleString] = useState(() => {
    return location.state?.grid ? 
      grid.map(row => row.map(cell => cell === '' ? '0' : cell).join('')).join('') :
      '0'.repeat(81);
  });
  
  const [startingNumbers, setStartingNumbers] = useState(() => {
    return location.state?.startingNumbers || Array(9).fill().map(() => Array(9).fill(false));
  });
  
  const [isSolved, setIsSolved] = useState(() => {
    return location.state?.isSolved || false;
  });
  
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [solutionData, setSolutionData] = useState(() => {
    return location.state?.solutionData || null;
  });
  const [metrics, setMetrics] = useState(() => {
    return location.state?.solutionData ? {
      difficulty: location.state.solutionData.metrics.difficulty,
      solveTime: location.state.solutionData.metrics.solveTime,
      solved: location.state.solutionData.metrics.solved
    } : {
      difficulty: null,
      solveTime: null,
      solved: false
    };
  });

  const [solutionString, setSolutionString] = useState('');
  const [puzzleStringError, setPuzzleStringError] = useState('');
  const [copiedField, setCopiedField] = useState(null);
  const copyPopupTimeoutRef = useRef(null);
  const [compactNav, setCompactNav] = useState(() => (
    typeof window !== 'undefined' ? window.innerWidth < 1100 : true
  ));
  const titleRef = useRef(null);
  const gridWrapRef = useRef(null);

  // Store the original puzzle string
  const [originalPuzzleString, setOriginalPuzzleString] = useState(() => {
    if (location.state?.solutionData?.originalGrid) {
      return location.state.solutionData.originalGrid.map(row => 
        row.map(cell => cell === '' ? '0' : cell).join('')
      ).join('');
    }
    return location.state?.grid ? 
      grid.map(row => row.map(cell => cell === '' ? '0' : cell).join('')).join('') :
      '0'.repeat(81);
  });

  // Helper function to check if array has duplicates (ignoring empty cells)
  const hasDuplicates = (arr) => {
    const numbers = arr.filter(val => val !== '');
    return new Set(numbers).size !== numbers.length;
  };

  // Check for duplicates in row
  const hasRowDuplicates = (rowIndex) => {
    return hasDuplicates(grid[rowIndex]);
  };

  // Check for duplicates in column
  const hasColumnDuplicates = (colIndex) => {
    const column = grid.map(row => row[colIndex]);
    return hasDuplicates(column);
  };

  // Check for duplicates in 3x3 group
  const hasGroupDuplicates = (groupRow, groupCol) => {
    const numbers = [];
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const value = grid[groupRow * 3 + i][groupCol * 3 + j];
        if (value !== '') {
          numbers.push(value);
        }
      }
    }
    return new Set(numbers).size !== numbers.length;
  };

  // Count total given digits
  const countGivenDigits = () => {
    return grid.flat().filter(cell => cell !== '').length;
  };

  // Validate entire puzzle
  const validatePuzzle = () => {
    // Check for minimum 17 digits
    if (countGivenDigits() < 17) {
      setError('Invalid puzzle: Must have at least 17 given digits');
      return false;
    }

    // Check rows for duplicates
    for (let i = 0; i < 9; i++) {
      if (hasRowDuplicates(i)) {
        setError(`Invalid puzzle: Row ${i + 1} has duplicate numbers`);
        return false;
      }
    }

    // Check columns for duplicates
    for (let i = 0; i < 9; i++) {
      if (hasColumnDuplicates(i)) {
        setError(`Invalid puzzle: Column ${i + 1} has duplicate numbers`);
        return false;
      }
    }

    // Check 3x3 groups for duplicates
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (hasGroupDuplicates(i, j)) {
          setError(`Invalid puzzle: Group ${3*i + j + 1} has duplicate numbers`);
          return false;
        }
      }
    }

    setError(null);
    return true;
  };

  const handleCellChange = (row, col, value) => {
    const newGrid = grid.map(r => [...r]);
    newGrid[row][col] = value;
    setGrid(newGrid);

    const newStartingNumbers = startingNumbers.map(r => [...r]);
    newStartingNumbers[row][col] = value !== '';
    setStartingNumbers(newStartingNumbers);

    // Clear any existing error when user makes changes
    setError(null);
  };

  const handleReset = () => {
    // Reset all states at once to prevent circular updates
    const emptyGrid = Array(9).fill().map(() => Array(9).fill(''));
    const emptyStartingNumbers = Array(9).fill().map(() => Array(9).fill(false));
    const emptyString = '0'.repeat(81);
    
    setGrid(emptyGrid);
    setStartingNumbers(emptyStartingNumbers);
    setPuzzleString(emptyString);
    setOriginalPuzzleString(emptyString);
    setSolutionString('');
    setIsSolved(false);
    setError(null);
    setSolutionData(null);
    setMetrics({
      difficulty: null,
      solveTime: null,
      solved: false
    });
  };

  const handleSolve = async () => {
    if (!validatePuzzle()) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const puzzleInput = grid.map(row => 
        row.map(cell => cell === '' ? '0' : cell).join('')
      ).join('');

      // Add a small delay to allow the loading state to render
      await new Promise(resolve => setTimeout(resolve, 0));

      const response_v2 = solvePuzzle_v2(puzzleInput);
        
      console.log("Solving puzzle: ", puzzleInput);
      console.log("Solved: ", response_v2.metrics.solved);
      console.log("Difficulty: ", response_v2.metrics.difficulty);
      console.log(`Solver: Puzzle solved in ${response_v2.metrics.solveTime.toFixed(2)} milliseconds`);
      console.log("response: ", response_v2);
      
      // Convert solution string to grid by splitting into chunks of 9
      const solutionGrid = [];
      for (let i = 0; i < 9; i++) {
        const row = response_v2.solution.slice(i * 9, (i + 1) * 9).split('');
        solutionGrid.push(row);
      }
      
      // Create deep copy of original grid and starting numbers before setting solution
      const originalGridCopy = grid.map(row => [...row]);
      const originalStartingNumbers = startingNumbers.map(row => [...row]);
      
      setGrid(solutionGrid);
      setIsSolved(true);
      
      // Update metrics
      setMetrics({
        difficulty: response_v2.metrics.difficulty,
        solveTime: response_v2.metrics.solveTime,
        solved: response_v2.metrics.solved
      });
      
      // Store solution data for later use
      setSolutionData({
        originalGrid: originalGridCopy,
        startingNumbers: originalStartingNumbers, // Use the preserved starting numbers
        solution: solutionGrid,
        metrics: response_v2.metrics,
        changes: response_v2.changes
      });
    } catch (error) {
      console.error('Error solving puzzle:', error);
      setError('Unable to solve this puzzle. Please check if it is valid.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewResults = () => {
    if (solutionData) {
      navigate('/results', { state: solutionData });
    }
  };

  const handleViewChanges = () => {
    if (solutionData) {
      navigate('/changes', { state: solutionData });
    }
  };

  const solveScreenState = () => ({
    grid,
    startingNumbers,
    isSolved,
    solutionData
  });

  const handleViewTechniques = () => {
    const returnState = solveScreenState();
    navigate('.', { replace: true, state: returnState });
    navigate('/techniques', {
      state: {
        returnTo: '/',
        returnState
      }
    });
  };

  // Convert grid to string
  const gridToString = (grid) => {
    return grid.map(row => row.map(cell => cell === '' ? '0' : cell).join('')).join('');
  };

  // Convert string to grid
  const stringToGrid = (str) => {
    const newGrid = Array(9).fill().map(() => Array(9).fill(''));
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        const value = str[i * 9 + j];
        newGrid[i][j] = value === '0' ? '' : value;
      }
    }
    return newGrid;
  };

  // Update grid when string changes
  useEffect(() => {
    if (puzzleString.length === 81 && !isSolved) {  // Only update if not solved
      const newGrid = stringToGrid(puzzleString);
      setGrid(newGrid);
      
      // Update starting numbers
      const newStartingNumbers = newGrid.map(row => 
        row.map(cell => cell !== '')
      );
      setStartingNumbers(newStartingNumbers);
    }
  }, [puzzleString, isSolved]);  // Add isSolved to dependencies

  // Update string when grid changes
  useEffect(() => {
    if (!isSolved) {  // Only update if not solved
      const newString = gridToString(grid);
      setPuzzleString(newString);
    }
  }, [grid, isSolved]);  // Remove puzzleString from dependencies

  // Update original puzzle string when grid changes before solving
  useEffect(() => {
    if (!isSolved) {
      const newString = gridToString(grid);
      setOriginalPuzzleString(newString);
    }
  }, [grid, isSolved]);  // Remove originalPuzzleString from dependencies

  const handleStringChange = (e) => {
    const value = e.target.value.replace(/\s+/g, '');
    setPuzzleStringError('');
    
    // Only allow digits 0-9
    if (!/^[0-9]*$/.test(value)) {
      setPuzzleStringError('Only numbers 0-9 are allowed');
      return;
    }

    // Check length
    if (value.length > 81) {
      setPuzzleStringError('Maximum length is 81 characters');
      return;
    }

    // Pad with zeros if less than 81 characters
    const paddedValue = value.padEnd(81, '0');
    setPuzzleString(paddedValue);
  };

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      if (copyPopupTimeoutRef.current) {
        clearTimeout(copyPopupTimeoutRef.current);
      }
      copyPopupTimeoutRef.current = setTimeout(() => {
        setCopiedField(null);
        copyPopupTimeoutRef.current = null;
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  useEffect(() => {
    return () => {
      if (copyPopupTimeoutRef.current) {
        clearTimeout(copyPopupTimeoutRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    const measureDesktopButton = (text, tagName) => {
      const probe = document.createElement(tagName);
      probe.className = 'control-button portfolio-button';
      probe.textContent = text;
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.left = '-9999px';
      probe.style.top = '0';
      probe.style.padding = '10px 20px';
      probe.style.fontSize = '16px';
      probe.style.fontWeight = '700';
      probe.style.whiteSpace = 'nowrap';
      probe.style.display = 'inline-flex';
      document.body.appendChild(probe);
      const width = probe.getBoundingClientRect().width;
      const height = probe.getBoundingClientRect().height;
      document.body.removeChild(probe);
      return { width, height };
    };

      const rectsOverlap = (a, b) => (
        a.left < b.right + 12 && a.right > b.left - 12 && a.top < b.bottom + 12 && a.bottom > b.top - 12
      );

    const updateNavLayout = () => {
      const title = titleRef.current;
      const grid = gridWrapRef.current?.querySelector('.sudoku-grid');
      if (!title || !grid) {
        return;
      }

      const portfolio = measureDesktopButton("← Back to Ethan's Portfolio", 'a');
      const techniques = measureDesktopButton('Solving Techniques', 'button');
      const portfolioRect = {
        left: 20,
        top: 20,
        right: 20 + portfolio.width,
        bottom: 20 + portfolio.height
      };
      const techniquesRect = {
        left: 20,
        top: 72,
        right: 20 + techniques.width,
        bottom: 72 + techniques.height
      };

      const viewportWidth = window.innerWidth;
      const titleWidth = title.getBoundingClientRect().width;
      const desktopGridWidth = Math.min(433, Math.max(0, viewportWidth - 40));
      const titleHeight = title.getBoundingClientRect().height;
      const gridHeight = desktopGridWidth;
      const desktopTitleTop = 40;
      const desktopGridTop = desktopTitleTop + titleHeight + 12;
      const titleRect = {
        left: (viewportWidth - titleWidth) / 2,
        top: desktopTitleTop,
        right: (viewportWidth + titleWidth) / 2,
        bottom: desktopTitleTop + titleHeight
      };
      const gridRect = {
        left: (viewportWidth - desktopGridWidth) / 2,
        top: desktopGridTop,
        right: (viewportWidth + desktopGridWidth) / 2,
        bottom: desktopGridTop + gridHeight
      };

      const stringWidth = Math.min(
        Math.max(0, viewportWidth - 40),
        document.querySelector('.string-inputs-container')?.getBoundingClientRect().width || 0
      );
      const desktopStringTop = desktopGridTop + gridHeight + 120;
      const stringRect = {
        left: (viewportWidth - stringWidth) / 2,
        top: desktopStringTop,
        right: (viewportWidth + stringWidth) / 2,
        bottom: desktopStringTop + 80
      };

      const coversBody = [portfolioRect, techniquesRect].some((buttonRect) => (
        rectsOverlap(buttonRect, titleRect) ||
        rectsOverlap(buttonRect, gridRect) ||
        rectsOverlap(buttonRect, stringRect)
      ));
      setCompactNav(coversBody);
    };

    updateNavLayout();
    window.addEventListener('resize', updateNavLayout);
    return () => window.removeEventListener('resize', updateNavLayout);
  }, [isSolved]);

  // Update solution string when puzzle is solved
  useEffect(() => {
    if (isSolved && solutionData) {
      // Convert the solution grid to a string
      const solutionString = solutionData.solution.map(row => row.join('')).join('');
      setSolutionString(solutionString);
    }
  }, [isSolved, solutionData]);

  const preventStringNewline = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };

  const handleStringPaste = (e) => {
    if (isSolved || isLoading) {
      return;
    }

    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\s+/g, '');
    const field = e.target;
    const start = field.selectionStart ?? 0;
    const end = field.selectionEnd ?? 0;
    const current = originalPuzzleString;
    const replacingAll = start === 0 && end === current.length;
    const span = Math.max(end - start, pasted.length);
    const nextValue = (replacingAll || pasted.length === 81)
      ? pasted
      : `${current.slice(0, start)}${pasted.padEnd(span, '0')}${current.slice(start + span)}`.slice(0, 81);

    handleStringChange({
      target: { value: nextValue }
    });
  };

  const handleStringFocus = (e) => {
    e.target.select();
  };

  const handlePasteFromClipboard = async () => {
    if (isSolved || isLoading) {
      return;
    }

    try {
      const pasted = await navigator.clipboard.readText();
      handleStringChange({
        target: { value: pasted }
      });
    } catch (err) {
      console.error('Failed to paste text: ', err);
      setPuzzleStringError('Unable to paste from the clipboard');
    }
  };

  return (
    <div className={`input-page${compactNav ? ' compact-nav' : ' desktop-nav'}`}>
      <div className="solver-nav">
        <PortfolioButton />
        <button
          type="button"
          className="control-button techniques-nav-button"
          onClick={handleViewTechniques}
        >
          <span className="techniques-label-desktop">Solving Techniques</span>
          <span className="techniques-label-mobile">Techniques</span>
        </button>
      </div>
      <h1 ref={titleRef}>Sudoku Solver</h1>
      {error && <div className="error-message">{error}</div>}
      <div className={`content ${isLoading ? 'disabled' : ''}`}>
        {isSolved && (
          <MetricsDisplay 
            difficulty={metrics.difficulty}
            solveTime={metrics.solveTime}
            solved={metrics.solved}
          />
        )}
        <div className="solver-grid-wrap" ref={gridWrapRef}>
          <SudokuGrid 
            grid={grid}
            onCellChange={handleCellChange}
            startingNumbers={startingNumbers}
            isReadOnly={isSolved || isLoading}
          />
        </div>
        <ControlPanel 
          onReset={handleReset}
          onSolve={handleSolve}
          onViewResults={handleViewResults}
          onViewChanges={handleViewChanges}
          isSolved={isSolved}
          disabled={isLoading}
        />
        <div className="string-inputs-container">
          <div className="string-input-group">
            <div className="string-input-label">Starting Puzzle String</div>
            <div className="string-input-wrapper">
              <input
                type="text"
                value={originalPuzzleString}
                onChange={handleStringChange}
                onKeyDown={preventStringNewline}
                onPaste={handleStringPaste}
                onFocus={handleStringFocus}
                className="puzzle-string-input"
                placeholder="Enter 81 digits (0-9)"
                title="Use this value to enter puzzles faster"
                maxLength={81}
                readOnly={isSolved}
                disabled={isLoading}
                spellCheck={false}
              />
              <button
                type="button"
                className="copy-button paste-button"
                onClick={handlePasteFromClipboard}
                title="Paste a puzzle from the clipboard"
                disabled={isSolved || isLoading}
              >
                Paste
              </button>
              <div className="copy-button-wrap">
                <button
                  className="copy-button"
                  onClick={() => copyToClipboard(originalPuzzleString, 'starting')}
                  title="Copy to clipboard"
                >
                  Copy
                </button>
                {copiedField === 'starting' && (
                  <div className="copy-success-popup" role="status">Successfully copied</div>
                )}
              </div>
            </div>
            {puzzleStringError && (
              <div className="string-input-error">{puzzleStringError}</div>
            )}
          </div>
          
          {isSolved && (
            <div className="string-input-group">
              <div className="string-input-label">Solved Puzzle String</div>
              <div className="string-input-wrapper">
                <input
                  type="text"
                  value={solutionString}
                  className="puzzle-string-input"
                  readOnly
                  title="Use this value to capture the solution of this puzzle"
                  spellCheck={false}
                />
                <div className="copy-button-wrap">
                  <button
                    className="copy-button"
                    onClick={() => copyToClipboard(solutionString, 'solved')}
                    title="Copy to clipboard"
                  >
                    Copy
                  </button>
                  {copiedField === 'solved' && (
                    <div className="copy-success-popup" role="status">Successfully copied</div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {isLoading && <LoadingOverlay />}
    </div>
  );
};

export default InputPage; 