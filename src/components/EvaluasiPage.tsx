import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
} from 'lucide-react';
import { GameId, PageRoute } from '../types/learning';
import {
  GAME_NAMES,
  MEETINGS_META,
  RUBRIC_ESAI,
  RUBRIC_PRESENTASI,
  RUBRIC_PRODUK,
} from '../data/modulData';
import { useProgress } from '../context/ProgressContext';
import { OctaviaGuide } from './OctaviaGuide';

const SCORE_LEVELS = [
  { val: 1, label: '1 · Perlu Bimbingan' },
  { val: 2, label: '2 · Cukup' },
  { val: 3, label: '3 · Baik' },
  { val: 4, label: '4 · Sangat Baik' },
];

export function EvaluasiPage({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const { progress, updateTeacherRubric, resetAllProgress, countWords } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const quizMeta = [
    { id: 'p1', label: 'Kuis Pertemuan 1 (Mengenali Berita Inovasi)', route: 'pertemuan-1' as PageRoute },
    { id: 'p2', label: 'Kuis Pertemuan 2 (Unsur 5W+1H)', route: 'pertemuan-2' as PageRoute },
    { id: 'p3', label: 'Kuis Pertemuan 3 (Kaidah Kebahasaan)', route: 'pertemuan-3' as PageRoute },
    { id: 'p4', label: 'Kuis Pertemuan 4 (Perbandingan Kebahasaan)', route: 'pertemuan-4' as PageRoute },
  ];

  const draftWords = countWords(
    `${progress.studioDraft.title} ${progress.studioDraft.lead} ${progress.studioDraft.body} ${progress.studioDraft.closing}`
  );
  const essayWords = countWords(progress.reflectiveEssay);

  // Tentukan materi yang perlu dipelajari kembali
  const reviewRecommendations = quizMeta.filter(
    (q) => (progress.quizScores[q.id] ?? 0) < 75
  );

  // Hitung skor rubrik guru
  const calcRubricPercent = (
    items: { id: string }[],
    scores: Record<string, number>
  ) => {
    const total = items.reduce((acc, item) => acc + (scores[item.id] || 0), 0);
    const max = items.length * 4;
    return max > 0 ? Math.round((total / max) * 100) : 0;
  };

  const prodScore = calcRubricPercent(RUBRIC_PRODUK, progress.teacherRubric.productScores);
  const presScore = calcRubricPercent(RUBRIC_PRESENTASI, progress.teacherRubric.presentationScores);
  const essayRubricScore = calcRubricPercent(RUBRIC_ESAI, progress.teacherRubric.essayScores);

  const setRubricScore = (
    section: 'productScores' | 'presentationScores' | 'essayScores',
    criterionId: string,
    val: number
  ) => {
    updateTeacherRubric({
      [section]: {
        ...progress.teacherRubric[section],
        [criterionId]: val,
      },
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Asesmen Diagnostik, Formatif & Sumatif · Rekap Hasil Belajar
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <ClipboardCheck className="w-7 h-7 text-orange-600" />
            Evaluasi & Rekap Progres Belajar
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>
      </div>

      <OctaviaGuide
        mood="semangat"
        title="Rekap Perjalanan Belajarmu"
        message="Di halaman ini kamu dapat memantau seluruh hasil latihan formatif, skor gim, progres draf berita, esai reflektif, serta rekomendasi topik yang sebaiknya kamu tinjau ulang. Untuk asesmen sumatif, tersedia ruang khusus bagi guru untuk menilai produk dan presentasimu!"
      />

      {/* Catatan Penting: Skor Latihan Bukan Nilai Resmi Guru */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:p-5 flex items-start gap-3 text-sm text-amber-950">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">Keterangan Penilaian Resmi</p>
          <p className="leading-relaxed">
            Skor kuis formatif dan gim yang dihitung otomatis oleh sistem merupakan{' '}
            <strong>umpan balik latihan mandiri</strong> untuk mengukur pemahamanmu—bukan nilai
            resmi rapor. Nilai sumatif akhir ditetapkan secara langsung oleh guru mata pelajaran
            menggunakan rubrik produk, presentasi, dan esai reflektif di bagian bawah halaman ini.
          </p>
        </div>
      </div>

      {/* Ringkasan Progres 3 Jenis Asesmen */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Kiri: Asesmen Diagnostik & Formatif */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <h2 className="font-display text-xl font-bold text-slate-900">
            1. Rekap Diagnostik & Latihan Formatif
          </h2>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">Asesmen Diagnostik Awal</span>
              <span
                className={`text-xs font-bold ${
                  progress.diagnostic.completed ? 'text-emerald-700' : 'text-slate-500'
                }`}
              >
                {progress.diagnostic.completed ? 'Selesai' : 'Belum Dikerjakan'}
              </span>
            </div>
            {progress.diagnostic.completed && (
              <p className="text-xs text-slate-600">
                Kata kunci: <strong>{progress.diagnostic.oneWord}</strong> · Minat:{' '}
                <strong>{progress.diagnostic.interestArea || '-'}</strong>
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold text-slate-600">Skor Kuis Formatif Pertemuan</p>
            {quizMeta.map((q) => {
              const score = progress.quizScores[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 px-4 py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <span className="text-slate-800 font-medium">{q.label}</span>
                  <span className="font-mono font-bold tabular-nums text-blue-800 shrink-0">
                    {typeof score === 'number' ? `${score}/100` : 'Belum'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold text-slate-600">Skor Terbaik 5 Gim Edukatif</p>
            {(Object.keys(GAME_NAMES) as GameId[]).map((gId) => (
              <div
                key={gId}
                className="rounded-xl border border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3 text-sm"
              >
                <span className="text-slate-800">{GAME_NAMES[gId]}</span>
                <span className="font-mono font-bold tabular-nums text-orange-700 shrink-0">
                  {progress.gameScores[gId]}/100
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Kanan: Progres Pertemuan, Proyek & Rekomendasi Belajar Kembali */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              2. Progres Tugas Proyek & Pertemuan
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <span className="text-xs text-slate-500 block">Pertemuan Selesai</span>
                <span className="font-display text-xl font-bold text-slate-900 tabular-nums">
                  {progress.completedMeetings.length} / {MEETINGS_META.length}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <span className="text-xs text-slate-500 block">Total Kata Draf Studio</span>
                <span className="font-display text-xl font-bold text-blue-800 tabular-nums">
                  {draftWords} / 500 kata
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <span className="text-xs text-slate-500 block">Esai Reflektif</span>
                <span className="font-display text-xl font-bold text-orange-700 tabular-nums">
                  {essayWords} kata (target 200–300)
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <span className="text-xs text-slate-500 block">Format Produk Dipilih</span>
                <span className="font-semibold text-sm text-slate-900 block mt-0.5">
                  {progress.studioDraft.format}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-white p-5 sm:p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              3. Materi yang Perlu Dipelajari Kembali
            </h2>
            {reviewRecommendations.length === 0 ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Seluruh kuis formatif Pertemuan 1–4 sudah mencapai skor ≥ 75! Pertahankan
                  ketelitianmu saat menyusun karya akhir.
                </span>
              </div>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs text-slate-600">
                  Materi berikut memiliki skor latihan di bawah 75 atau belum dikerjakan:
                </p>
                {reviewRecommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-xl border border-orange-200 bg-orange-50/60 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">{rec.label}</p>
                      <p className="text-xs text-slate-600 tabular-nums">
                        Skor saat ini:{' '}
                        {typeof progress.quizScores[rec.id] === 'number'
                          ? `${progress.quizScores[rec.id]}/100`
                          : 'Belum dikerjakan'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(rec.route)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer shrink-0"
                    >
                      Pelajari Lagi
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PANEL PENILAIAN GURU (ASESMEN SUMATIF) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold text-blue-700">
              Ruang Penilaian Guru / Penilai Proyek (Asesmen Sumatif)
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Rubrik Penilaian Produk, Presentasi & Esai Reflektif
            </h2>
          </div>

          <div className="w-full sm:w-64">
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              Nama Guru / Penilai
            </label>
            <input
              type="text"
              value={progress.teacherRubric.evaluatorName}
              onChange={(e) => updateTeacherRubric({ evaluatorName: e.target.value })}
              placeholder="Diisi oleh Guru Bahasa Indonesia"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* 1. Rubrik Produk */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-slate-900">
              A. Rubrik Penilaian Produk Berita Inovasi
            </h3>
            <span className="font-mono text-sm font-bold text-blue-800 tabular-nums">
              Skor Rubrik: {prodScore}/100
            </span>
          </div>
          <div className="space-y-2.5">
            {RUBRIC_PRODUK.map((item) => {
              const current = progress.teacherRubric.productScores[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5 max-w-xl">
                    <p className="text-sm font-bold text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-600">{item.desc}</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
                    {SCORE_LEVELS.map((lvl) => (
                      <button
                        key={lvl.val}
                        type="button"
                        onClick={() => setRubricScore('productScores', item.id, lvl.val)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                          current === lvl.val
                            ? 'border-blue-700 bg-blue-700 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Rubrik Presentasi */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-slate-900">
              B. Rubrik Penilaian Presentasi
            </h3>
            <span className="font-mono text-sm font-bold text-orange-700 tabular-nums">
              Skor Rubrik: {presScore}/100
            </span>
          </div>
          <div className="space-y-2.5">
            {RUBRIC_PRESENTASI.map((item) => {
              const current = progress.teacherRubric.presentationScores[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5 max-w-xl">
                    <p className="text-sm font-bold text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-600">{item.desc}</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
                    {SCORE_LEVELS.map((lvl) => (
                      <button
                        key={lvl.val}
                        type="button"
                        onClick={() => setRubricScore('presentationScores', item.id, lvl.val)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                          current === lvl.val
                            ? 'border-orange-600 bg-orange-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-orange-400'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Rubrik Esai Reflektif */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-slate-900">
              C. Rubrik Penilaian Esai Reflektif
            </h3>
            <span className="font-mono text-sm font-bold text-blue-800 tabular-nums">
              Skor Rubrik: {essayRubricScore}/100
            </span>
          </div>
          <div className="space-y-2.5">
            {RUBRIC_ESAI.map((item) => {
              const current = progress.teacherRubric.essayScores[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5 max-w-xl">
                    <p className="text-sm font-bold text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-600">{item.desc}</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
                    {SCORE_LEVELS.map((lvl) => (
                      <button
                        key={lvl.val}
                        type="button"
                        onClick={() => setRubricScore('essayScores', item.id, lvl.val)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                          current === lvl.val
                            ? 'border-blue-700 bg-blue-700 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Umpan Balik Resmi Guru */}
        <div className="space-y-2 pt-2">
          <label className="text-sm font-bold text-slate-900 block">
            Catatan & Umpan Balik Konstruktif Guru
          </label>
          <textarea
            rows={3}
            value={progress.teacherRubric.teacherFeedback}
            onChange={(e) => updateTeacherRubric({ teacherFeedback: e.target.value })}
            placeholder="Ruang bagi guru untuk menuliskan apresiasi kekuatan karya dan saran pengembangan peserta didik..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </section>

      {/* Reset Progres Sesi */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-xs sm:text-sm text-slate-600">
          Ingin memulai sesi pembelajaran dari awal di perangkat ini? Kamu dapat menghapus data
          progres lokal yang tersimpan di peramban.
        </div>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Progres Belajar
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
              className="px-3.5 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
            >
              Ya, Hapus Progres
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold cursor-pointer"
            >
              Batal
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
