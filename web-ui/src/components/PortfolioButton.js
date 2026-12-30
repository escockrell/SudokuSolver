import React from 'react';
import './PortfolioButton.css';

const PortfolioButton = () => {
  return (
    <a 
      href="/"
      className="control-button portfolio-button"
    >
      <span className="portfolio-label-desktop">← Back to Ethan's Portfolio</span>
      <span className="portfolio-label-mobile">← Portfolio</span>
    </a>
  );
};

export default PortfolioButton;
