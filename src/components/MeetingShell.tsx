import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { MEETINGS_META } from '../data/modulData';
import { PageRoute } from '../types/learning';
import { useProgress } from '../context/ProgressContext';

interface MeetingShellProps {
  meetingId: number;
  onNavigate: (route: PageRoute) => void;
  children: React.ReactNode;
}

export function MeetingShell({ meetingId, onNavigate, children }: MeetingShellProps) {
  const { progress, markMeetingComplete } = useProgress();
  const [showSummary, setShowSummary] = useState(false);

  const meta = MEETINGS_META.find((m) => m.id === meetingId)!;
  const prevMeta = MEETINGS_META.find((m) => m.id === meetingId - 1);
  const nextMeta = MEETINGS_META.find((m) => m.id === meetingId + 1);
  const isCompleted = progress.completedMeetings.includes(meetingId);

  return (
    <div className="space-y-8">
      {/* Header Pertemuan */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-blue-700">
            Pertemuan {meta.id} dari 6 · {meta.duration} · {meta.phaseLabel}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {meta.title}
          </h1>
          <p className="text-sm text-slate-600">Tujuan: {meta.objective}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Beranda
          </button>

          <button
            type="button"
            onClick={() => markMeetingComplete(meetingId)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isCompleted
                ? 'border border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'bg-orange-600 text-white hover:bg-orange-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Pertemuan Selesai' : 'Tandai Selesai'}
          </button>
        </div>
      </div>

      {/* Isi Pertemuan */}
      {children}

      {/* Ringkasan Materi Pertemuan */}
      <section className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 space-y-3">
        <button
          type="button"
          onClick={() => setShowSummary((v) => !v)}
          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-blue-700 shrink-0" />
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Ringkasan Materi Pertemuan {meta.id}
              </h3>
              <p className="text-xs text-slate-600">
                Klik untuk membaca poin-poin inti sebelum melanjutkan ke pertemuan berikutnya.
              </p>
            </div>
          </div>
          {showSummary ? (
            <ChevronUp className="w-5 h-5 text-slate-600 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-600 shrink-0" />
          )}
        </button>

        {showSummary && (
          <ul className="space-y-2 pt-3 border-t border-blue-200/70 text-sm text-slate-800">
            {meta.summaryPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-bold text-blue-700 mt-0.5 tabular-nums">
                  0{i + 1}.
                </span>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Navigasi Sebelumnya & Berikutnya */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
        <div>
          {prevMeta ? (
            <button
              type="button"
              onClick={() => onNavigate(prevMeta.route)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Pertemuan {prevMeta.id}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('apersepsi')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Apersepsi
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isCompleted && (
            <button
              type="button"
              onClick={() => markMeetingComplete(meetingId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-400 bg-emerald-50 text-emerald-900 text-sm font-semibold hover:bg-emerald-100 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Selesaikan Pertemuan {meetingId}
            </button>
          )}

          {nextMeta ? (
            <button
              type="button"
              onClick={() => {
                markMeetingComplete(meetingId);
                onNavigate(nextMeta.route);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 cursor-pointer"
            >
              Lanjut ke Pertemuan {nextMeta.id}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                markMeetingComplete(meetingId);
                onNavigate('evaluasi');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 cursor-pointer"
            >
              Lihat Rekap & Evaluasi Akhir
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
