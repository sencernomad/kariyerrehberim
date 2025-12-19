export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  relatedResourceId?: string;
}

export interface QuizModule {
  id: number;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  category: string;
  questions: Question[];
  isLocked: boolean;
  completedAt?: Date;
  score?: number;
  totalQuestions: number;
}

export interface QuizProgress {
  moduleId: number;
  score: number;
  completedAt: Date;
  answers: {
    questionId: string;
    selectedAnswer: number;
    isCorrect: boolean;
  }[];
}

