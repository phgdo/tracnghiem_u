import React, { useEffect, useMemo, useState } from 'react';
import {
  BookText,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  MessageSquareQuote,
  Search,
  Shuffle,
} from 'lucide-react';
import { TDTT_ORAL_QUESTIONS, TDTT_SUMMARY_CHAPTERS } from '../data/tdttOral';
import { shuffleArray } from '../utils/storage';

type OralTab = 'questions' | 'summary';
type MasteryFilter = 'all' | 'unmastered' | 'mastered';

const ORAL_MASTERY_KEY = 'tracnghiem_tdtt_mastered_v1';

function loadMastered(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(ORAL_MASTERY_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export const OralReviewView: React.FC = () => {
  const [tab, setTab] = useState<OralTab>('questions');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [query, setQuery] = useState<string>('');
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>('all');
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [isShuffled, setIsShuffled] = useState<boolean>(false);

  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [revealAll, setRevealAll] = useState<boolean>(false);
  const [mastered, setMastered] = useState<Record<string, boolean>>(() => loadMastered());

  useEffect(() => {
    try {
      localStorage.setItem(ORAL_MASTERY_KEY, JSON.stringify(mastered));
    } catch {
      // ignore
    }
  }, [mastered]);

  const filteredChapters = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return TDTT_SUMMARY_CHAPTERS.filter(
      (c) => chapterFilter === 'all' || c.id === chapterFilter
    )
      .map((c) => {
        if (!qLower) return c;
        const matchedSections = c.sections.filter(
          (s) =>
            s.title.toLowerCase().includes(qLower) ||
            s.points.some((p) => p.toLowerCase().includes(qLower))
        );
        return { ...c, sections: matchedSections };
      })
      .filter((c) => c.sections.length > 0);
  }, [chapterFilter, query]);

  const filteredQuestions = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const list = TDTT_ORAL_QUESTIONS.filter((item) => {
      if (chapterFilter !== 'all' && item.chapterId !== chapterFilter) return false;
      if (masteryFilter === 'mastered' && !mastered[item.id]) return false;
      if (masteryFilter === 'unmastered' && mastered[item.id]) return false;
      if (!qLower) return true;
      return (
        item.question.toLowerCase().includes(qLower) ||
        item.keyPoints.some((kp) => kp.toLowerCase().includes(qLower))
      );
    });
    return isShuffled ? shuffleArray(list) : list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterFilter, query, masteryFilter, mastered, isShuffled, shuffleSeed]);

  const toggleReveal = (id: string) => {
    setRevealedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMastered = (id: string) => {
    setMastered((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const masteredCount = TDTT_ORAL_QUESTIONS.filter((q) => mastered[q.id]).length;

  return (
    <div className="space-y-4">
      {/* Sub-mode tabs & stats */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTab('questions')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              tab === 'questions'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <MessageSquareQuote className="h-4 w-4" />
            Câu hỏi vấn đáp ({TDTT_ORAL_QUESTIONS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('summary')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              tab === 'summary'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <BookText className="h-4 w-4" />
            Tóm tắt kiến thức
          </button>
        </div>

        <div className="px-1 text-xs font-medium text-slate-600 dark:text-slate-400">
          Đã thuộc:{' '}
          <strong className="text-emerald-600 dark:text-emerald-400">
            {masteredCount}/{TDTT_ORAL_QUESTIONS.length}
          </strong>{' '}
          câu vấn đáp
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[200px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm từ khóa trong câu hỏi hoặc tóm tắt..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">Tất cả 4 chương</option>
            {TDTT_SUMMARY_CHAPTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>

          {tab === 'questions' && (
            <>
              <select
                value={masteryFilter}
                onChange={(e) => setMasteryFilter(e.target.value as MasteryFilter)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="unmastered">Chưa thuộc</option>
                <option value="mastered">Đã thuộc</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  setIsShuffled((v) => !v);
                  setShuffleSeed((s) => s + 1);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                  isShuffled
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Shuffle className="h-4 w-4" />
                Trộn câu
              </button>

              <button
                type="button"
                onClick={() => setRevealAll((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                  revealAll
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {revealAll ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                {revealAll ? 'Ẩn tất cả ĐA' : 'Hiện tất cả ĐA'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Summary Tab */}
      {tab === 'summary' && (
        <div className="space-y-5">
          {filteredChapters.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              Không tìm thấy nội dung phù hợp.
            </div>
          ) : (
            filteredChapters.map((chapter) => (
              <section
                key={chapter.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <h2 className="mb-4 border-b border-slate-100 pb-3 text-base font-bold text-indigo-700 sm:text-lg dark:border-slate-800 dark:text-indigo-400">
                  {chapter.title}
                </h2>
                <div className="space-y-4">
                  {chapter.sections.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-xl bg-slate-50 p-3.5 sm:p-4 dark:bg-slate-800/50"
                    >
                      <h3 className="mb-2 text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
                        {sec.title}
                      </h3>
                      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {sec.points.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      )}

      {/* Oral Questions Tab */}
      {tab === 'questions' && (
        <div className="space-y-3.5">
          {filteredQuestions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              Không có câu hỏi nào phù hợp với bộ lọc hiện tại.
            </div>
          ) : (
            filteredQuestions.map((item, idx) => {
              const isOpen = revealAll || !!revealedMap[item.id];
              const isDone = !!mastered[item.id];

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border p-4 shadow-sm transition sm:p-5 ${
                    isDone
                      ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-900/50 dark:bg-emerald-950/10'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        Câu {idx + 1} / {filteredQuestions.length}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {item.chapterName}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleMastered(item.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        isDone
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isDone ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                    </button>
                  </div>

                  <h3 className="text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                    {item.question}
                  </h3>

                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-950"
                    >
                      {isOpen ? (
                        <>
                          <ChevronUp className="h-3.5 w-3.5" />
                          Ẩn đáp án
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-3.5 w-3.5" />
                          Xem đáp án (ý chính)
                        </>
                      )}
                    </button>

                    {isOpen && (
                      <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                        <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-400">
                          Các ý chính cần trả lời
                        </p>
                        <ul className="list-disc space-y-1 pl-4 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          {item.keyPoints.map((kp, kIdx) => (
                            <li key={kIdx}>{kp}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
