import React, { useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PortfolioButton from '../components/PortfolioButton';
import usePinnedNav from '../hooks/usePinnedNav';
import TechniqueBoard, { TechniqueMiniGrid, level0Frames } from '../components/TechniqueBoard';
import TECHNIQUE_DESCRIPTIONS, { TECHNIQUE_LEVELS } from '../data/techniqueDescriptions';
import LESSONS from '../data/techniqueLessons.json';
import { puzzleToGrid, readOpenState, writeOpenState } from '../data/techniqueOpenState';
import './TechniquesPage.css';

const toggleName = (names, name, isOpen) => {
  if (isOpen) {
    return names.includes(name) ? names : [...names, name];
  }
  return names.filter((item) => item !== name);
};

const TechniquesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openState, setOpenState] = useState(() => readOpenState());
  const openStateRef = useRef(openState);
  const pageRef = useRef(null);
  const compactNav = usePinnedNav(
    pageRef,
    '.techniques-intro, .technique-level',
    `${openState.levels.join(',')}|${openState.techniques.join(',')}`
  );

  const lessonsByName = useMemo(() => LESSONS, []);

  const updateOpenState = (updater) => {
    const current = openStateRef.current;
    const nextState = typeof updater === 'function' ? updater(current) : updater;
    openStateRef.current = nextState;
    writeOpenState(nextState);
    setOpenState(nextState);
  };

  const handleLevelToggle = (levelId, isOpen) => {
    updateOpenState((current) => {
      if (current.levels.includes(levelId) === isOpen) {
        return current;
      }
      return {
        ...current,
        levels: toggleName(current.levels, levelId, isOpen)
      };
    });
  };

  const handleTechniqueToggle = (techniqueName, isOpen) => {
    updateOpenState((current) => {
      if (current.techniques.includes(techniqueName) === isOpen) {
        return current;
      }
      return {
        ...current,
        techniques: toggleName(current.techniques, techniqueName, isOpen)
      };
    });
  };

  const openExample = (exampleLesson, techniqueName, levelId) => {
    updateOpenState((current) => ({
      levels: toggleName(current.levels, levelId, true),
      techniques: toggleName(current.techniques, techniqueName, true)
    }));

    const { grid, startingNumbers } = puzzleToGrid(exampleLesson.puzzle);
    navigate('/', {
      state: {
        grid,
        startingNumbers
      }
    });
  };

  const handleBack = () => {
    if (location.state?.returnTo) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  return (
    <div ref={pageRef} className={`techniques-page${compactNav ? ' compact-nav' : ' desktop-nav'}`}>
      <div className="solver-bar">
        <PortfolioButton />
        <button
          type="button"
          className="control-button techniques-back-button"
          onClick={handleBack}
        >
          ← Back to Solver
        </button>
      </div>
      <h1>Solving Techniques</h1>
      <p className="techniques-intro">
        These are the methods the Sudoku Solver uses, grouped the same way as the results screen.
        Open a level, then a technique. Each board is drawn like the Change Walkthrough: a filled cell shows its digit, and an empty cell shows every candidate that is still possible.
      </p>

      {TECHNIQUE_LEVELS.map((level) => (
        <details
          className="technique-level"
          key={level.id}
          open={openState.levels.includes(level.id)}
          onToggle={(event) => {
            event.stopPropagation();
            handleLevelToggle(level.id, event.currentTarget.open);
          }}
        >
          <summary>
            {level.title} <span className="technique-level-hint">{level.hint}</span>
          </summary>
          <div className="technique-level-body">
            <p className="technique-legend">{level.legend}</p>
            {level.order.map((techniqueName) => {
              const lesson = lessonsByName[techniqueName];
              const examples = lesson.examples || [lesson];

              return (
                <details
                  className="technique-lesson"
                  key={techniqueName}
                  open={openState.techniques.includes(techniqueName)}
                  onToggle={(event) => {
                    event.stopPropagation();
                    handleTechniqueToggle(techniqueName, event.currentTarget.open);
                  }}
                >
                  <summary>{techniqueName}</summary>
                  <div className="technique-lesson-body">
                    <p className="technique-description">{TECHNIQUE_DESCRIPTIONS[techniqueName]}</p>
                    {examples.map((exampleLesson) => {
                      const frames = exampleLesson.frames || level0Frames(exampleLesson);
                      const exampleKey = exampleLesson.variant || exampleLesson.title || techniqueName;

                      return (
                        <div className="technique-example-case" key={exampleKey}>
                          {lesson.examples && (
                            <h2 className="technique-case-title">{exampleLesson.title}</h2>
                          )}
                          <div className="technique-frames">
                            {frames.map((frame) => (
                              <figure key={frame.title}>
                                <figcaption>{frame.title}</figcaption>
                                <TechniqueBoard lesson={exampleLesson} frame={frame} />
                                <p className="technique-caption">{frame.caption}</p>
                              </figure>
                            ))}
                          </div>
                          <div className="technique-example-block">
                            <h2>Example puzzle</h2>
                            <button
                              type="button"
                              className="technique-example-button"
                              onClick={() => openExample(exampleLesson, techniqueName, level.id)}
                              aria-label={`Open the ${exampleLesson.variant || techniqueName} example in the solver. Difficulty ${exampleLesson.difficulty}.`}
                            >
                              <TechniqueMiniGrid puzzle={exampleLesson.puzzle} />
                              <span className="technique-example-label">
                                {exampleLesson.title || exampleLesson.variant ? `${exampleLesson.title || exampleLesson.variant} · ` : ''}
                                {exampleLesson.difficulty} · Open in the solver
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </div>
        </details>
      ))}
    </div>
  );
};

export default TechniquesPage;
