export interface QuizOption {
  label: string;
  text: string;
}

export interface Question {
  id: string;
  sourceId: string;
  sourceName: string;
  num: number;
  question: string;
  options: QuizOption[];
  correct: number[]; // 0-based indices into options
  note: string;
}

export interface SourceInfo {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  description: string;
  sources: SourceInfo[];
  questions: Question[];
}

export interface QuizDataset {
  subjects: Subject[];
}

export type StudyMode = 'practice' | 'exam' | 'browse';

export type QuestionStatus = 'correct' | 'wrong';

export interface UserProgress {
  answered: Record<string, QuestionStatus>;
  bookmarks: Record<string, boolean>;
}
