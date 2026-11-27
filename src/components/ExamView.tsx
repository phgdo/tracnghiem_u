import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, Play, RotateCcw, XCircle } from 'lucide-react';
import { Question, Subject } from '../types/quiz';
import { shuffleArray } from '../utils/storage';

interface ExamViewProps {
  subject: Subject;
  onRecordAnswers: (results: Array<{ id: string; isCorrect: boolean }>) => void;
}

type ExamPhase = 'setup' | 'running' | 'result';

export const ExamView: React.FC<ExamViewProps> = ({ subject, onRecordAnswers }) => {
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [questionCount, setQuestionCount] = useState<number>(40);
  const [durationMins, setDurationMins] = useState<number>(30);

  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  const availablePool = useMemo(() => {
    return subject.questions.filter(
      (q) => q.correct.length > 0 && (selectedSource === 'all' || q.sourceId === selectedSource)
    );
  }, [subject.questions, selectedSource]);

  useEffect(() => {
    setPhase('setup');
    setSelectedSource('all');
  }, [subject.id]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const startExam = () => {
    const count = Math.min(questionCount, availablePool.length);
    const picked = shuffleArray(availablePool).slice(0, count);
    setExamQuestions(picked);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(durationMins * 60);
    setPhase('running');
  };

  const finishExam = () => {
    const results = examQuestions.map((q) => {
      const picked = [...(answers[q.id] || [])].sort((a, b) => a - b);
      const corr = [...q.correct].sort((a, b) => a - b);
      const isCorrect =
        picked.length === corr.length && picked.every((v, i) => v === corr[i]);
      return { id: q.id, isCorrect };
    });
    onRecordAnswers(results);
    setPhase('result');
  };

  const toggleOption = (q: Question, optIdx: number) => {
    const isMulti = q.correct.length > 1;
    setAnswers((prev) => {
      const cur = prev[q.id] || [];
      if (!isMulti) {
        return { ...prev, [q.id]: [optIdx] };
      }
      return {
        ...prev,
        [q.id]: cur.includes(optIdx) ? cur.filter((i) => i !== optIdx) : [...cur, optIdx],
      };
    });
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Cấu hình bài thi thử — {subject.shortName}
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Hệ thống sẽ lấy ngẫu nhiên các câu hỏi có đáp án chuẩn để tạo đề thi.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Nguồn câu hỏi
            </label>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="all">
                Tất cả ({subject.questions.filter((q) => q.correct.length > 0).length} câu có ĐA)
              </option>
              {subject.sources.map((s) => {
                const cnt = subject.questions.filter(
                  (q) => q.sourceId === s.id && q.correct.length > 0
                ).length;
                return (
                  <option key={s.id} value={s.id}>
                    {s.name} ({cnt} câu)
                  </option>
                );
              })}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Số câu hỏi (tối đa {availablePool.length})
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {[20, 30, 40, 50, 60, 100].map((n) => (
                  <option key={n} value={n}>
                    {n} câu
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Thời gian làm bài
              </label>
              <select
                value={durationMins}
                onChange={(e) => setDurationMins(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {[15, 20, 30, 45, 60].map((m) => (
                  <option key={m} value={m}>
                    {m} phút
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            disabled={availablePool.length === 0}
            onClick={startExam}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            Bắt đầu làm bài ({Math.min(questionCount, availablePool.length)} câu)
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'running') {
    const q = examQuestions[currentIdx];
    const picked = answers[q.id] || [];
    const answeredCount = examQuestions.filter((item) => (answers[item.id]?.length ?? 0) > 0).length;

    return (
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Câu {currentIdx + 1} / {examQuestions.length}
            </span>
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-sm font-bold ${
                secondsLeft < 60
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatTime(secondsLeft)}
            </div>
          </div>

          <h2 className="mb-5 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg dark:text-slate-100">
            {q.question}
          </h2>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isSel = picked.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleOption(q, idx)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                    isSel
                      ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/60'
                      : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800/50'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isSel
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="flex-1 pt-0.5 text-sm leading-relaxed sm:text-base">
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => i - 1)}
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              Câu trước
            </button>
            <div className="flex gap-2">
              {currentIdx < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Câu tiếp
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishExam}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Nộp bài
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Đã làm: {answeredCount}/{examQuestions.length}
            </span>
          </div>
          <div className="grid max-h-[320px] grid-cols-5 gap-1.5 overflow-y-auto pr-1">
            {examQuestions.map((item, idx) => {
              const done = (answers[item.id]?.length ?? 0) > 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-8 rounded-md text-xs font-semibold ${
                    done
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  } ${idx === currentIdx ? 'ring-2 ring-amber-500' : ''}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={finishExam}
            className="mt-4 w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Nộp bài ngay
          </button>
        </div>
      </div>
    );
  }

  // Result phase
  const score = examQuestions.reduce((acc, q) => {
    const picked = [...(answers[q.id] || [])].sort((a, b) => a - b);
    const corr = [...q.correct].sort((a, b) => a - b);
    const ok = picked.length === corr.length && picked.every((v, i) => v === corr[i]);
    return acc + (ok ? 1 : 0);
  }, 0);
  const pct = examQuestions.length > 0 ? Math.round((score / examQuestions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <Award className="mx-auto h-12 w-12 text-indigo-600 dark:text-indigo-400" />
        <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Kết quả: {score} / {examQuestions.length} ({pct}%)
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Điểm hệ 10: {((score / Math.max(1, examQuestions.length)) * 10).toFixed(2)} điểm
        </p>
        <button
          type="button"
          onClick={() => setPhase('setup')}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <RotateCcw className="h-4 w-4" />
          Làm đề thi khác
        </button>
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
          Chi tiết bài làm
        </h3>
        {examQuestions.map((q, idx) => {
          const picked = answers[q.id] || [];
          const sortedPicked = [...picked].sort((a, b) => a - b);
          const sortedCorr = [...q.correct].sort((a, b) => a - b);
          const isOk =
            sortedPicked.length === sortedCorr.length &&
            sortedPicked.every((v, i) => v === sortedCorr[i]);

          return (
            <div
              key={q.id}
              className={`rounded-xl border p-4 ${
                isOk
                  ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                  : 'border-rose-200 bg-rose-50/40 dark:border-rose-900/50 dark:bg-rose-950/20'
              }`}
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  Câu {idx + 1}: {q.question}
                </p>
                {isOk ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                )}
              </div>
              <div className="space-y-1 text-sm">
                {q.options.map((o, oIdx) => {
                  const isCorr = q.correct.includes(oIdx);
                  const isSel = picked.includes(oIdx);
                  return (
                    <div
                      key={oIdx}
                      className={`rounded-md px-2.5 py-1 ${
                        isCorr
                          ? 'bg-emerald-100 font-semibold text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                          : isSel
                            ? 'bg-rose-100 text-rose-900 dark:bg-rose-900/50 dark:text-rose-200'
                            : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {o.label}. {o.text}
                      {isSel && !isCorr && ' (Bạn chọn)'}
                      {isCorr && ' ✓'}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
