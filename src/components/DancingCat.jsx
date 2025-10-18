import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import './DancingCat.css';

function DancingCat() {
  const [isDancing, setIsDancing] = useState(true);

  const toggleDance = () => {
    setIsDancing(!isDancing);
  };

  return (
    <div className="dancing-cat-container">
      <div className="content-wrapper">
        <h1 className="title">🎵 Dancing Cat 🎵</h1>
        
        <div className={`cat-wrapper ${isDancing ? 'dancing' : 'stopped'}`}>
          <img 
            src={catImage} 
            alt="Dancing Cat" 
            className="cat-image"
          />
        </div>

        <button 
          onClick={toggleDance}
          className="control-button"
        >
          {isDancing ? '⏸️ Stop Dancing' : '▶️ Start Dancing'}
        </button>

        <p className="subtitle">
          {isDancing ? 'The cat is grooving!' : 'The cat is resting...'}
        </p>
      </div>
    </div>
  );
}

export default DancingCat;
