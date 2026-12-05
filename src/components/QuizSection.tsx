import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QuizQuestion } from '../types/learning';
import { useProgress } from '../context/ProgressContext';

interface QuizSectionProps {
  quizId: string;
  title: string;
  questions: QuizQuestion[];
  onPassed?: (score: number) => void;
}

export function QuizSection({ quizId, title, questions, onPassed }: QuizSectionProps) {
  const { progress, saveQuizScore } = useProgress();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const previousBest = progress.quizScores[quizId];

  const isAnswerCorrect = (q: QuizQuestion, userAns: string | undefined) => {
    if (!userAns) return false;
    const normalized = userAns.trim().toLowerCase();
    if (q.type === 'isian-singkat') {
      const accepted = q.correctAnswer.split(',').map((s) => s.trim().toLowerCase());
      return accepted.some((keyword) => normalized.includes(keyword));
    }
    return normalized === q.correctAnswer.trim().toLowerCase();
  };

  const correctCount = questions.filter((q) => isAnswerCorrect(q, answers[q.id])).length;
  const currentScore = Math.round((correctCount / questions.length) * 100);
  const allAnswered = questions.every((q) => (answers[q.id] || '').trim().length > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitted(true);
    saveQuizScore(quizId, currentScore);
    if (onPassed) onPassed(currentScore);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-xl font-bold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-600">
            Jawab seluruh pertanyaan lalu periksa hasil dan pembahasannya secara otomatis.
          </p>
        </div>
        {typeof previousBest === 'number' && (
          <div className="text-sm font-semibold text-blue-800 tabular-nums whitespace-nowrap">
            Skor Terbaik: {previousBest}/100
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((q, idx) => {
          const userVal = answers[q.id] || '';
          const correct = isAnswerCorrect(q, userVal);

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  {idx + 1}. {q.question}
                </p>
                <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                  {q.type === 'pilihan-ganda'
                    ? 'Pilihan Ganda'
                    : q.type === 'benar-salah'
                    ? 'Benar / Salah'
                    : 'Isian Singkat'}
                </span>
              </div>

              {q.type === 'isian-singkat' ? (
                <div>
                  <input
                    type="text"
                    value={userVal}
                    disabled={submitted}
                    onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                    placeholder="Ketik jawaban singkatmu di sini..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-100"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options?.map((opt) => {
                    const selected = userVal === opt;
                    let optionStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-blue-400';
                    if (submitted) {
                      if (opt === q.correctAnswer) {
                        optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
                      } else if (selected && opt !== q.correctAnswer) {
                        optionStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                      } else {
                        optionStyle = 'border-slate-200 bg-white text-slate-500 opacity-75';
                      }
                    } else if (selected) {
                      optionStyle = 'border-blue-600 bg-blue-50 text-blue-900 font-semibold';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers({ ...answers, [q.id]: opt })}
                        className={`text-left rounded-lg border px-4 py-3 text-sm transition-colors cursor-pointer disabled:cursor-default ${optionStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {submitted && (
                <div
                  className={`rounded-lg p-3.5 text-sm flex items-start gap-2.5 ${
                    correct
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                      : 'bg-amber-50 text-amber-950 border border-amber-200'
                  }`}
                >
                  {correct ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {correct
                        ? 'Jawaban Benar!'
                        : `Belum tepat. Jawaban yang diharapkan: ${
                            q.type === 'isian-singkat'
                              ? q.correctAnswer.split(',')[0]
                              : q.correctAnswer
                          }`}
                    </p>
                    <p className="text-slate-700 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {!submitted ? (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-slate-500">
              {allAnswered
                ? 'Semua soal sudah terisi. Klik tombol periksa untuk melihat nilai.'
                : `Terjawab ${Object.values(answers).filter((v) => v.trim()).length} dari ${questions.length} soal.`}
            </p>
            <button
              type="submit"
              disabled={!allAnswered}
              className="px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 transition-colors cursor-pointer whitespace-nowrap"
            >
              Periksa Jawaban
            </button>
          </div>
        ) : (
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-blue-900">
                Hasil Latihan Formatif: <span className="tabular-nums text-lg">{currentScore}/100</span> ({correctCount} dari {questions.length} benar)
              </p>
              <p className="text-xs text-slate-600">
                {currentScore >= 75
                  ? 'Hebat! Pemahamanmu pada materi ini sudah sangat baik.'
                  : 'Jangan menyerah! Baca kembali pembahasan di atas dan coba ulangi kuis.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-300 bg-white text-blue-800 text-sm font-semibold hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi Kuis
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
