import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, Info, Search } from 'lucide-react';
import { Subject } from '../types/quiz';

interface BrowseViewProps {
  subject: Subject;
}

const PAGE_SIZE = 30;

export const BrowseView: React.FC<BrowseViewProps> = ({ subject }) => {
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [showAnswers, setShowAnswers] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
    setSourceFilter('all');
    setQuery('');
  }, [subject.id]);

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return subject.questions.filter((q) => {
      if (sourceFilter !== 'all' && q.sourceId !== sourceFilter) return false;
      if (!qLower) return true;
      if (q.question.toLowerCase().includes(qLower)) return true;
      return q.options.some((o) => o.text.toLowerCase().includes(qLower));
    });
  }, [subject.questions, sourceFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Tìm kiếm từ khóa trong câu hỏi hoặc đáp án..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        <select
          value={sourceFilter}
          onChange={(e) => {
            setSourceFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <option value="all">Tất cả nguồn ({subject.questions.length})</option>
          {subject.sources.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setShowAnswers((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
            showAnswers
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {showAnswers ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {showAnswers ? 'Đang hiện ĐA' : 'Đang ẩn ĐA'}
        </button>
      </div>

      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
        Tìm thấy {filtered.length} câu hỏi • Trang {page}/{totalPages}
      </div>

      <div className="space-y-3">
        {paged.map((q) => (
          <div
            key={q.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-1.5 flex items-center gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {q.sourceName} • Câu {q.num}
              </span>
            </div>
            <p className="mb-2.5 font-semibold text-slate-900 dark:text-slate-100">
              {q.question}
            </p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {q.options.map((o, idx) => {
                const isCorr = showAnswers && q.correct.includes(idx);
                return (
                  <div
                    key={idx}
                    className={`rounded-lg border px-3 py-2 text-sm ${
                      isCorr
                        ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'border-slate-100 bg-slate-50/70 text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300'
                    }`}
                  >
                    <span className="font-bold">{o.label}.</span> {o.text}
                  </div>
                );
              })}
            </div>
            {showAnswers && q.note && (
              <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{q.note}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium disabled:opacity-40 dark:border-slate-700"
          >
            Trước
          </button>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium disabled:opacity-40 dark:border-slate-700"
          >
            Sau
          </button>
        </div>
      )}
    </div>
  );
};
