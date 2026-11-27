import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Info,
  LayoutList,
  RotateCcw,
  Shuffle,
  Square,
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
type ViewLayout = 'list' | 'single';

interface DisplayOption {
  originalIndex: number;
  displayLabel: string;
  text: string;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const LIST_PAGE_SIZE = 100;

function getDisplayOptions(
  question: Question,
  shouldShuffle: boolean
): DisplayOption[] {
  const base = question.options.map((opt, idx) => ({
    originalIndex: idx,
    displayLabel: opt.label || LETTERS[idx] || String(idx + 1),
    text: opt.text,
  }));
  if (!shouldShuffle) return base;
  return shuffleArray(base).map((item, idx) => ({
    ...item,
    displayLabel: LETTERS[idx] || String(idx + 1),
  }));
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  subject,
  progress,
  onAnswer,
  onToggleBookmark,
}) => {
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [layout, setLayout] = useState<ViewLayout>('list');
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(false);
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(false);
  const [revealAllAnswers, setRevealAllAnswers] = useState<boolean>(false);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);

  // Single-question state
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // List-mode pagination
  const [listPage, setListPage] = useState<number>(1);
  const [showAllInList, setShowAllInList] = useState<boolean>(false);

  // Per-question selections & submitted state (keyed by question.id)
  const [selections, setSelections] = useState<Record<string, number[]>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});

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

  // Reset pagination & local session state on filter/subject/shuffle change
  useEffect(() => {
    setCurrentIndex(0);
    setListPage(1);
    setSelections({});
    setSubmittedMap({});
  }, [subject.id, sourceFilter, statusFilter, shuffleQuestions, shuffleSeed]);

  // Memoize displayed options per question when shuffleOptions or seed changes
  const optionsByQuestionId = useMemo(() => {
    const map: Record<string, DisplayOption[]> = {};
    for (const q of filteredQuestions) {
      map[q.id] = getDisplayOptions(q, shuffleOptions);
    }
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredQuestions, shuffleOptions, shuffleSeed]);

  const checkResult = (q: Question, pickedOriginal: number[]) => {
    if (q.correct.length === 0) {
      setSubmittedMap((prev) => ({ ...prev, [q.id]: true }));
      return;
    }
    const sortedPicked = [...pickedOriginal].sort((a, b) => a - b);
    const sortedCorrect = [...q.correct].sort((a, b) => a - b);
    const isRight =
      sortedPicked.length === sortedCorrect.length &&
      sortedPicked.every((v, i) => v === sortedCorrect[i]);
    onAnswer(q.id, isRight);
    setSubmittedMap((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleOptionClick = (q: Question, originalIdx: number) => {
    if (submittedMap[q.id]) return;
    const hasAnswerKey = q.correct.length > 0;
    const isMulti = q.correct.length > 1;

    if (!hasAnswerKey) {
      setSelections((prev) => ({ ...prev, [q.id]: [originalIdx] }));
      setSubmittedMap((prev) => ({ ...prev, [q.id]: true }));
      return;
    }

    if (isMulti) {
      setSelections((prev) => {
        const cur = prev[q.id] || [];
        const next = cur.includes(originalIdx)
          ? cur.filter((i) => i !== originalIdx)
          : [...cur, originalIdx];
        return { ...prev, [q.id]: next };
      });
    } else {
      const next = [originalIdx];
      setSelections((prev) => ({ ...prev, [q.id]: next }));
      checkResult(q, next);
    }
  };

  const currentQuestion: Question | undefined = filteredQuestions[currentIndex];
  const currentOptions = currentQuestion ? optionsByQuestionId[currentQuestion.id] || [] : [];

  // Keyboard shortcuts only in single mode
  useEffect(() => {
    if (layout !== 'single' || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'ArrowRight' && currentIndex < filteredQuestions.length - 1) {
        setCurrentIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((i) => i - 1);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentOptions[idx]) {
          handleOptionClick(currentQuestion, currentOptions[idx].originalIndex);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout, currentIndex, filteredQuestions.length, currentQuestion, currentOptions, submittedMap]);

  const totalListPages = Math.max(1, Math.ceil(filteredQuestions.length / LIST_PAGE_SIZE));
  const listQuestions = showAllInList
    ? filteredQuestions
    : filteredQuestions.slice((listPage - 1) * LIST_PAGE_SIZE, listPage * LIST_PAGE_SIZE);

  const renderQuestionCard = (q: Question, displayNum: number) => {
    const opts = optionsByQuestionId[q.id] || [];
    const selectedIndices = selections[q.id] || [];
    const isSubmitted = !!submittedMap[q.id] || revealAllAnswers;
    const hasAnswerKey = q.correct.length > 0;
    const isMulti = q.correct.length > 1;

    return (
      <div
        key={q.id}
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Câu {displayNum} / {filteredQuestions.length}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
              {q.sourceName} • #{q.num}
            </span>
            {isMulti && (
              <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                Chọn nhiều ĐA
              </span>
            )}
            {!hasAnswerKey && (
              <span className="rounded-md bg-rose-100 px-2.5 py-1 text-xs font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                Chưa có ĐA chuẩn
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(q.id)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              progress.bookmarks[q.id]
                ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={progress.bookmarks[q.id] ? 'currentColor' : 'none'}
            />
            {progress.bookmarks[q.id] ? 'Đã lưu' : 'Đánh dấu'}
          </button>
        </div>

        <h2 className="mb-3.5 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
          {q.question}
        </h2>

        <div className="space-y-2">
          {opts.map((opt) => {
            const isSelected = selectedIndices.includes(opt.originalIndex);
            const isCorrectOpt = q.correct.includes(opt.originalIndex);

            let cardStyle =
              'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-indigo-600';
            if (isSubmitted) {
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
                key={`${q.id}-${opt.originalIndex}`}
                type="button"
                disabled={isSubmitted}
                onClick={() => handleOptionClick(q, opt.originalIndex)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${cardStyle}`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold sm:h-7 sm:w-7 ${
                    isSubmitted && hasAnswerKey && isCorrectOpt
                      ? 'bg-emerald-600 text-white'
                      : isSubmitted && isSelected && hasAnswerKey && !isCorrectOpt
                        ? 'bg-rose-600 text-white'
                        : isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                  }`}
                >
                  {opt.displayLabel}
                </span>
                <span className="flex-1 pt-0.5 text-sm leading-relaxed">
                  {opt.text}
                </span>
                {isSubmitted && hasAnswerKey && isCorrectOpt && (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                )}
                {isSubmitted && isSelected && hasAnswerKey && !isCorrectOpt && (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
              </button>
            );
          })}
        </div>

        {isMulti && !isSubmitted && (
          <div className="mt-3">
            <button
              type="button"
              disabled={selectedIndices.length === 0}
              onClick={() => checkResult(q, selectedIndices)}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              Kiểm tra đáp án
            </button>
          </div>
        )}

        {isSubmitted && q.note && (
          <div className="mt-3 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 sm:text-sm dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <span className="font-semibold">Ghi chú: </span>
              {q.note}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Filter & Controls Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="min-w-[180px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none sm:flex-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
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
            Trộn ĐA
          </button>

          <button
            type="button"
            onClick={() => setRevealAllAnswers((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
              revealAllAnswers
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {revealAllAnswers ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            {revealAllAnswers ? 'Đang hiện ĐA' : 'Hiện ĐA'}
          </button>

          <button
            type="button"
            onClick={() => setLayout((l) => (l === 'list' ? 'single' : 'list'))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            {layout === 'list' ? (
              <>
                <Square className="h-4 w-4" />
                Từng câu
              </>
            ) : (
              <>
                <LayoutList className="h-4 w-4" />
                Danh sách
              </>
            )}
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
      ) : layout === 'list' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>
              Hiển thị {listQuestions.length} / {filteredQuestions.length} câu hỏi
              {!showAllInList && totalListPages > 1 ? ` (Trang ${listPage}/${totalListPages})` : ''}
            </span>
            {filteredQuestions.length > LIST_PAGE_SIZE && (
              <button
                type="button"
                onClick={() => setShowAllInList((v) => !v)}
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {showAllInList ? `Chia trang (${LIST_PAGE_SIZE} câu/trang)` : 'Hiện toàn bộ một lượt'}
              </button>
            )}
          </div>

          {listQuestions.map((q, idx) =>
            renderQuestionCard(
              q,
              showAllInList ? idx + 1 : (listPage - 1) * LIST_PAGE_SIZE + idx + 1
            )
          )}

          {!showAllInList && totalListPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                disabled={listPage <= 1}
                onClick={() => {
                  setListPage((p) => p - 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium disabled:opacity-40 dark:border-slate-700"
              >
                Trang trước
              </button>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {listPage} / {totalListPages}
              </span>
              <button
                type="button"
                disabled={listPage >= totalListPages}
                onClick={() => {
                  setListPage((p) => p + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium disabled:opacity-40 dark:border-slate-700"
              >
                Trang sau
              </button>
            </div>
          )}
        </div>
      ) : (
        currentQuestion && (
          <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
            <div className="space-y-4">
              {renderQuestionCard(currentQuestion, currentIndex + 1)}

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => i - 1)}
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
                  onClick={() => setCurrentIndex((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
                >
                  Câu tiếp
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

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
                      onClick={() => setCurrentIndex(idx)}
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
