import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { generateQuestionsForStage } from '../data/kanjiData';
import SlimeCharacter from '../components/SlimeCharacter';
import { useProgress } from '../hooks/useProgress';
import './BattleSystem.css';

export default function BattleSystem() {
  const { grade } = useParams<{ grade: string }>();
  const navigate = useNavigate();
  
  // Directly calculate questions (sync operation)
  const questions = useMemo(() => {
    return grade ? generateQuestionsForStage(Number(grade), 100) : [];
  }, [grade]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<'playing' | 'result'>('playing');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const { completeGrade } = useProgress();

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return; // Prevent double clicking
    
    setSelectedAnswer(index);
    const isCorrect = index === questions[currentIndex].correctAnswerIndex;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    // Brief delay for feedback
    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        if (grade) completeGrade(Number(grade));
        setStatus('result');
      }
    }, 400);
  };

  if (status === 'result') {
    return (
      <div className="battle-container">
        <div className="result-card glass-panel flex-col-center">
          <h2 className="title-glow">Stage Clear!</h2>
          <p className="score-text">Score: {score} / {questions.length}</p>
          <div className="slime-wrapper animate-bounce-soft">
            <SlimeCharacter />
          </div>
          <button className="btn btn-primary mt-6" onClick={() => navigate('/')}>
            ワールドマップへ (To World Map)
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="battle-container">
      <div className="battle-header glass-panel">
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
        <div className="header-info">
          <span>Grade {grade} Stage</span>
          <span>{currentIndex + 1} / {questions.length}</span>
        </div>
      </div>

      <div className="battle-arena">
        <div className="enemy-area">
          <SlimeCharacter grade={grade ? Number(grade) : 10} />
        </div>
        
        <div className="question-card glass-panel">
          <h2 className="kanji-text big-kanji">{currentQuestion.kanji}</h2>
          <p className="question-text">{currentQuestion.question}</p>
        </div>
      </div>

      <div className="options-grid">
        {currentQuestion.options.map((option, idx) => {
          let btnClass = "btn option-btn glass-panel";
          if (selectedAnswer !== null) {
            if (idx === currentQuestion.correctAnswerIndex) {
              btnClass += " correct";
            } else if (idx === selectedAnswer && idx !== currentQuestion.correctAnswerIndex) {
              btnClass += " incorrect";
            }
          }

          return (
            <button 
              key={idx}
              className={btnClass}
              onClick={() => handleAnswer(idx)}
              disabled={selectedAnswer !== null}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
