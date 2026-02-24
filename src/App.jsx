import { useState } from 'react';
import { skillList } from './data';
import './App.css';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < skillList.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const currentSkill = skillList[currentIndex];

  return (
    <div className="card">
      <h1 className="title">10 Things that Require Zero Talent</h1>
      <h3 className="author">by Liandrei Lumba</h3>

      <img 
        src={currentSkill.url} 
        alt={currentSkill.alt} 
        className="skill-image"
      />
      
      <h2 className="skill-title">{currentSkill.thing}</h2>
      <p className="skill-detail">{currentSkill.detail}</p>

      <div className="navigation">
        <button onClick={handleBack} disabled={currentIndex === 0}>
          BACK
        </button>
        <button onClick={handleNext} disabled={currentIndex === skillList.length - 1}>
          NEXT
        </button>
      </div>
    </div>
  );
}

export default App;