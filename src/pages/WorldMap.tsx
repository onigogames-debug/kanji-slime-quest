
import { useNavigate } from 'react-router-dom';
import SlimeCharacter from '../components/SlimeCharacter';
import { useProgress } from '../hooks/useProgress';
import './WorldMap.css';

const KANKEN_GRADES = [
  { level: 10, name: '10級 (Grade 10)', questions: 100 },
  { level: 9, name: '9級 (Grade 9)', questions: 100 },
  { level: 8, name: '8級 (Grade 8)', questions: 100 },
  { level: 7, name: '7級 (Grade 7)', questions: 100 },
  { level: 6, name: '6級 (Grade 6)', questions: 100 },
  { level: 5, name: '5級 (Grade 5)', questions: 100 },
  { level: 4, name: '4級 (Grade 4)', questions: 100 },
  { level: 3, name: '3級 (Grade 3)', questions: 100 },
  { level: 2.5, name: '準2級 (Pre-2)', questions: 100 },
  { level: 2, name: '2級 (Grade 2)', questions: 100 },
  { level: 1.5, name: '準1級 (Pre-1)', questions: 100 },
  { level: 1, name: '1級 (Grade 1)', questions: 100 },
];

export default function WorldMap() {
  const navigate = useNavigate();
  const { progress, isUnlocked } = useProgress();

  return (
    <div className="world-map-container">
      <header className="hero-section">
        <div className="hero-mascot">
          <SlimeCharacter grade={progress.currentGrade} />
        </div>
        <div className="stylish-title">
          <div className="title-kanji">漢字</div>
          <div className="title-slime">スライムクエスト</div>
        </div>
      </header>
      
      <main className="stages-list">
        {KANKEN_GRADES.map((grade) => {
          const unlocked = isUnlocked(grade.level);
          return (
          <div key={grade.level} className={`stage-card glass-panel ${!unlocked ? 'locked' : ''}`}>
            <div className="stage-info">
              <h2 className="kanji-text">{grade.name} {unlocked ? '' : '🔒'}</h2>
              <p>10 Stages (1,000 Questions)</p>
            </div>
            
            <button 
              className="btn btn-primary compact-btn"
              onClick={() => navigate(`/battle/${grade.level}`)}
              disabled={!unlocked}
            >
              {unlocked ? '挑戦' : '未解放'}
            </button>
          </div>
        )})}
      </main>
    </div>
  );
}
