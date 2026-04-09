import { useState, useEffect } from 'react';

const PROGRESS_KEY = 'kanji-slime-quest-progress';

interface UserProgress {
  clearedGrades: number[];
  currentGrade: number;
}

const DEFAULT_PROGRESS: UserProgress = {
  clearedGrades: [],
  currentGrade: 10, // Start at Grade 10
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse progress', e);
      }
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const completeGrade = (grade: number) => {
    setProgress(prev => {
      const newCleared = [...new Set([...prev.clearedGrades, grade])];
      // Determine next grade (e.g., after 10 comes 9)
      const nextGrade = grade > 1 ? grade - 1 : 1; 
      // If we just cleared our current max grade, update currentGrade
      const currentGrade = prev.currentGrade === grade ? nextGrade : prev.currentGrade;
      
      return {
        clearedGrades: newCleared,
        currentGrade
      };
    });
  };

  const isUnlocked = (gradeLevel: number) => {
    return gradeLevel >= progress.currentGrade;
  };

  return {
    progress,
    completeGrade,
    isUnlocked
  };
}
