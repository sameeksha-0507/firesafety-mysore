import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("firesafe-progress")) || {
        completedLessons: [], quizScore: 0, quizAttempts: 0
      };
    } catch {
      return { completedLessons: [], quizScore: 0, quizAttempts: 0 };
    }
  });

  useEffect(() => {
    localStorage.setItem("firesafe-progress", JSON.stringify(progress));
  }, [progress]);

  const completeLesson = (id) => setProgress((old) => ({
    ...old,
    completedLessons: old.completedLessons.includes(id)
      ? old.completedLessons : [...old.completedLessons, id]
  }));

  const saveScore = (score) => setProgress((old) => ({
    ...old, quizScore: Math.max(old.quizScore, score), quizAttempts: old.quizAttempts + 1
  }));

  return <AppContext.Provider value={{ progress, completeLesson, saveScore }}>
    {children}
  </AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}