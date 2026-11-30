import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Landmark,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  Trash2,
} from 'lucide-react';
import rawData from './data/quizzes.json';
import { TDTT_ORAL_QUESTIONS } from './data/tdttOral';
import { QuizDataset, StudyMode, UserProgress } from './types/quiz';
import { loadDarkMode, loadProgress, saveDarkMode, saveProgress } from './utils/storage';
import { PracticeView } from './components/PracticeView';
import { ExamView } from './components/ExamView';
import { BrowseView } from './components/BrowseView';
import { OralReviewView } from './components/OralReviewView';

const dataset = rawData as QuizDataset;

export default function App() {
  const [subjectId, setSubjectId] = useState<string>(dataset.subjects[0].id);
  const [mode, setMode] = useState<StudyMode>('practice');
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [isDark, setIsDark] = useState<boolean>(() => loadDarkMode());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    saveDarkMode(isDark);
  }, [isDark]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeSubject = useMemo(
    () => dataset.subjects.find((s) => s.id === subjectId) ?? dataset.subjects[0],
    [subjectId]
  );

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let bookmarked = 0;
    for (const q of activeSubject.questions) {
      const st = progress.answered[q.id];
      if (st === 'correct') correct++;
      else if (st === 'wrong') wrong++;
      if (progress.bookmarks[q.id]) bookmarked++;
    }
    const done = correct + wrong;
    const acc = done > 0 ? Math.round((correct / done) * 100) : 0;
    return { total: activeSubject.questions.length, done, correct, wrong, bookmarked, acc };
  }, [activeSubject, progress]);

  const handleAnswer = (questionId: string, isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      answered: { ...prev.answered, [questionId]: isCorrect ? 'correct' : 'wrong' },
    }));
  };

  const handleRecordAnswers = (results: Array<{ id: string; isCorrect: boolean }>) => {
    setProgress((prev) => {
      const next = { ...prev.answered };
      for (const r of results) {
        next[r.id] = r.isCorrect ? 'correct' : 'wrong';
      }
      return { ...prev, answered: next };
    });
  };

  const handleToggleBookmark = (questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      bookmarks: { ...prev.bookmarks, [questionId]: !prev.bookmarks[questionId] },
    }));
  };

  const handleResetSubjectProgress = () => {
    if (!window.confirm(`Xóa toàn bộ tiến độ làm bài của môn "${activeSubject.name}"?`)) return;
    setProgress((prev) => {
      const nextAnswered = { ...prev.answered };
      const nextBookmarks = { ...prev.bookmarks };
      for (const q of activeSubject.questions) {
        delete nextAnswered[q.id];
        delete nextBookmarks[q.id];
      }
      return { answered: nextAnswered, bookmarks: nextBookmarks };
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold leading-tight sm:text-base">
                Ôn Tập Trắc Nghiệm
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                NVBHXH, KSNB &amp; Tín dụng thanh toán
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetSubjectProgress}
              title="Đặt lại tiến độ môn hiện tại"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Đặt lại</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label="Đổi giao diện sáng/tối"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5">
        {/* Subject Switcher */}
        <div className="grid gap-3 sm:grid-cols-3">
          {dataset.subjects.map((subj) => {
            const isActive = subj.id === subjectId;
            const Icon = subj.id === 'nvbhxh' ? BookOpen : ShieldCheck;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSubjectId(subj.id)}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                  isActive
                    ? 'border-indigo-600 bg-white shadow-md ring-1 ring-indigo-600 dark:border-indigo-500 dark:bg-slate-900 dark:ring-indigo-500'
                    : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="truncate font-bold text-slate-900 dark:text-slate-100">
                      {subj.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {subj.questions.length} câu
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                    {subj.description}
                  </p>
                </div>
              </button>
            );
          })}

          {/* 3rd Subject: Tín dụng và Thanh toán (Vấn đáp) */}
          <button
            type="button"
            onClick={() => setSubjectId('tdtt')}
            className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
              subjectId === 'tdtt'
                ? 'border-indigo-600 bg-white shadow-md ring-1 ring-indigo-600 dark:border-indigo-500 dark:bg-slate-900 dark:ring-indigo-500'
                : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900'
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                subjectId === 'tdtt'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Landmark className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="truncate font-bold text-slate-900 dark:text-slate-100">
                  Tín dụng và Thanh toán
                </h2>
                <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  Vấn đáp ({TDTT_ORAL_QUESTIONS.length})
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                Tóm tắt kiến thức 4 chương và câu hỏi vấn đáp kèm ý chính trả lời.
              </p>
            </div>
          </button>
        </div>

        {subjectId === 'tdtt' ? (
          <OralReviewView />
        ) : (
          <>
            {/* Stats & Mode Tabs */}
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'practice' as StudyMode, label: 'Luyện tập', icon: BookOpen },
                  { id: 'exam' as StudyMode, label: 'Thi thử', icon: ClipboardCheck },
                  { id: 'browse' as StudyMode, label: 'Tra cứu & Đáp án', icon: Search },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMode(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                        active
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 px-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>
                  Đã làm: <strong className="text-slate-900 dark:text-slate-100">{stats.done}/{stats.total}</strong>
                </span>
                <span>
                  Đúng: <strong className="text-emerald-600 dark:text-emerald-400">{stats.correct}</strong>
                </span>
                <span>
                  Sai: <strong className="text-rose-600 dark:text-rose-400">{stats.wrong}</strong>
                </span>
                <span>
                  Chính xác: <strong className="text-indigo-600 dark:text-indigo-400">{stats.acc}%</strong>
                </span>
              </div>
            </div>

            {/* Active View */}
            {mode === 'practice' && (
              <PracticeView
                subject={activeSubject}
                progress={progress}
                onAnswer={handleAnswer}
                onToggleBookmark={handleToggleBookmark}
              />
            )}
            {mode === 'exam' && (
              <ExamView subject={activeSubject} onRecordAnswers={handleRecordAnswers} />
            )}
            {mode === 'browse' && <BrowseView subject={activeSubject} />}
          </>
        )}
      </main>
    </div>
  );
}
