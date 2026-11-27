import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { Question, Subject, UserProgress } from '../types/quiz';
import { shuffleArray } from '../utils/storage';

interface PracticeViewProps {
  subject: Subject;
  progress: UserProgress;
  onAnswer: (questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
}

type StatusFilter = 'all' | 'unanswered' | 'wrong' | 'bookmarked';

interface DisplayOption {
  originalIndex: number;
  displayLabel: string;
  text: string;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export const PracticeView: React.FC<PracticeViewProps> = ({
  subject,
  progress,
  onAnswer,
  onToggleBookmark,
}) => {
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(false);
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(false);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const filteredQuestions = useMemo(() => {
    let list = subject.questions.filter((q) => {
      if (sourceFilter !== 'all' && q.sourceId !== sourceFilter) return false;
      const st = progress.answered[q.id];
      if (statusFilter === 'unanswered' && st !== undefined) return false;
      if (statusFilter === 'wrong' && st !== 'wrong') return false;
      if (statusFilter === 'bookmarked' && !progress.bookmarks[q.id]) return false;
      return true;
    });
    if (shuffleQuestions) {
      list = shuffleArray(list);
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject.id, sourceFilter, statusFilter, shuffleQuestions, shuffleSeed]);

  // Reset index when filter changes
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedIndices([]);
    setSubmitted(false);
  }, [subject.id, sourceFilter, statusFilter, shuffleQuestions, shuffleSeed]);

  const currentQuestion: Question | undefined = filteredQuestions[currentIndex];

  const displayOptions: DisplayOption[] = useMemo(() => {
    if (!currentQuestion) return [];
    const base = currentQuestion.options.map((opt, idx) => ({
      originalIndex: idx,
      displayLabel: opt.label || LETTERS[idx] || String(idx + 1),
      text: opt.text,
    }));
    if (!shuffleOptions) return base;
    const shuffled = shuffleArray(base);
    return shuffled.map((item, idx) => ({
      ...item,
      displayLabel: LETTERS[idx] || String(idx + 1),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion?.id, shuffleOptions, shuffleSeed]);

  const isMulti = (currentQuestion?.correct.length ?? 0) > 1;
  const hasAnswerKey = (currentQuestion?.correct.length ?? 0) > 0;

  const checkResult = (pickedOriginal: number[]) => {
    if (!currentQuestion || !hasAnswerKey) return;
    const sortedPicked = [...pickedOriginal].sort((a, b) => a - b);
    const sortedCorrect = [...currentQuestion.correct].sort((a, b) => a - b);
    const isRight =
      sortedPicked.length === sortedCorrect.length &&
      sortedPicked.every((v, i) => v === sortedCorrect[i]);
    onAnswer(currentQuestion.id, isRight);
    setSubmitted(true);
  };

  const handleOptionClick = (originalIdx: number) => {
    if (submitted || !currentQuestion) return;
    if (!hasAnswerKey) {
      setSelectedIndices([originalIdx]);
      setSubmitted(true);
      return;
    }
    if (isMulti) {
      setSelectedIndices((prev) =>
        prev.includes(originalIdx) ? prev.filter((i) => i !== originalIdx) : [...prev, originalIdx]
      );
    } else {
      const next = [originalIdx];
      setSelectedIndices(next);
      checkResult(next);
    }
  };

  const goTo = (idx: number) => {
    if (idx < 0 || idx >= filteredQuestions.length) return;
    setCurrentIndex(idx);
    setSelectedIndices([]);
    setSubmitted(false);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'ArrowRight') {
        goTo(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goTo(currentIndex - 1);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (displayOptions[idx]) {
          handleOptionClick(displayOptions[idx].originalIndex);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, filteredQuestions.length, displayOptions, submitted]);

  return (
    <div className="space-y-4">
      {/* Filter & Controls Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">Tất cả nguồn ({subject.questions.length} câu)</option>
            {subject.sources.map((s) => {
              const cnt = subject.questions.filter((q) => q.sourceId === s.id).length;
              return (
                <option key={s.id} value={s.id}>
                  {s.name} ({cnt})
                </option>
              );
            })}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="unanswered">Chưa làm</option>
            <option value="wrong">Đã làm sai</option>
            <option value="bookmarked">Đã đánh dấu</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setShuffleQuestions((v) => !v);
              setShuffleSeed((s) => s + 1);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
              shuffleQuestions
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Shuffle className="h-4 w-4" />
            Trộn câu
          </button>

          <button
            type="button"
            onClick={() => {
              setShuffleOptions((v) => !v);
              setShuffleSeed((s) => s + 1);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
              shuffleOptions
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            Trộn đáp án
          </button>
        </div>
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-base font-medium text-slate-600 dark:text-slate-300">
            Không có câu hỏi nào phù hợp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setSourceFilter('all');
              setStatusFilter('all');
            }}
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        currentQuestion && (
          <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
            {/* Main Question Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    Câu {currentIndex + 1} / {filteredQuestions.length}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                    {currentQuestion.sourceName} • #{currentQuestion.num}
                  </span>
                  {isMulti && (
                    <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Chọn nhiều đáp án
                    </span>
                  )}
                  {!hasAnswerKey && (
                    <span className="rounded-md bg-rose-100 px-2.5 py-1 text-xs font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                      Chưa có đáp án chuẩn
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(currentQuestion.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    progress.bookmarks[currentQuestion.id]
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  <Bookmark
                    className="h-3.5 w-3.5"
                    fill={progress.bookmarks[currentQuestion.id] ? 'currentColor' : 'none'}
                  />
                  {progress.bookmarks[currentQuestion.id] ? 'Đã lưu' : 'Đánh dấu'}
                </button>
              </div>

              <h2 className="mb-5 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg dark:text-slate-100">
                {currentQuestion.question}
              </h2>

              <div className="space-y-2.5">
                {displayOptions.map((opt) => {
                  const isSelected = selectedIndices.includes(opt.originalIndex);
                  const isCorrectOpt = currentQuestion.correct.includes(opt.originalIndex);

                  let cardStyle =
                    'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-indigo-600';
                  if (submitted) {
                    if (hasAnswerKey && isCorrectOpt) {
                      cardStyle =
                        'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100';
                    } else if (isSelected && hasAnswerKey && !isCorrectOpt) {
                      cardStyle =
                        'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100';
                    } else {
                      cardStyle =
                        'border-slate-200 bg-slate-50/60 opacity-75 dark:border-slate-800 dark:bg-slate-900';
                    }
                  } else if (isSelected) {
                    cardStyle =
                      'border-indigo-600 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/60';
                  }

                  return (
                    <button
                      key={`${currentQuestion.id}-${opt.originalIndex}`}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleOptionClick(opt.originalIndex)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${cardStyle}`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          submitted && hasAnswerKey && isCorrectOpt
                            ? 'bg-emerald-600 text-white'
                            : submitted && isSelected && hasAnswerKey && !isCorrectOpt
                              ? 'bg-rose-600 text-white'
                              : isSelected
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {opt.displayLabel}
                      </span>
                      <span className="flex-1 pt-0.5 text-sm leading-relaxed sm:text-base">
                        {opt.text}
                      </span>
                      {submitted && hasAnswerKey && isCorrectOpt && (
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {submitted && isSelected && hasAnswerKey && !isCorrectOpt && (
                        <XCircle className="mt-1 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isMulti && !submitted && (
                <div className="mt-4">
                  <button
                    type="button"
                    disabled={selectedIndices.length === 0}
                    onClick={() => checkResult(selectedIndices)}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                  >
                    Kiểm tra đáp án
                  </button>
                </div>
              )}

              {submitted && currentQuestion.note && (
                <div className="mt-4 flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <span className="font-semibold">Ghi chú / Giải thích: </span>
                    {currentQuestion.note}
                  </div>
                </div>
              )}

              {/* Prev / Next Navigation */}
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => goTo(currentIndex - 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Câu trước
                </button>

                <span className="hidden text-xs text-slate-400 sm:inline">
                  Phím tắt: 1-4 chọn đáp án • ← / → chuyển câu
                </span>

                <button
                  type="button"
                  disabled={currentIndex >= filteredQuestions.length - 1}
                  onClick={() => goTo(currentIndex + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
                >
                  Câu tiếp
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Question Palette */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Danh sách câu ({filteredQuestions.length})
                </h3>
              </div>
              <div className="grid max-h-[380px] grid-cols-6 gap-1.5 overflow-y-auto pr-1">
                {filteredQuestions.map((q, idx) => {
                  const st = progress.answered[q.id];
                  const isCur = idx === currentIndex;
                  let cls =
                    'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300';
                  if (st === 'correct') {
                    cls =
                      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300';
                  } else if (st === 'wrong') {
                    cls = 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300';
                  }
                  if (isCur) {
                    cls += ' ring-2 ring-indigo-600 dark:ring-indigo-400';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      className={`h-8 rounded-md text-xs font-semibold transition ${cls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};
