import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Gamepad2,
  HelpCircle,
  Layers,
  Library,
  PenTool,
  Presentation,
  Sparkles,
} from 'lucide-react';
import { PageRoute } from '../types/learning';
import {
  BADGE_CATALOG,
  MEETINGS_META,
  MODUL_IDENTITY,
} from '../data/modulData';
import { useProgress } from '../context/ProgressContext';
import { OctaviaGuide } from './OctaviaGuide';
import { YouTubeLearningPlayer } from './YouTubeLearningPlayer';

interface DashboardPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { progress } = useProgress();
  const [showModuleDetail, setShowModuleDetail] = useState(false);

  const completedCount = progress.completedMeetings.length;
  const progressPercent = Math.round((completedCount / 6) * 100);

  const quizValues = Object.values(progress.quizScores) as number[];
  const avgQuizScore =
    quizValues.length > 0
      ? Math.round(quizValues.reduce((a, b) => a + b, 0) / quizValues.length)
      : 0;

  const gameValues = (Object.values(progress.gameScores) as number[]).filter((v) => v > 0);
  const avgGameScore =
    gameValues.length > 0
      ? Math.round(gameValues.reduce((a, b) => a + b, 0) / gameValues.length)
      : 0;

  // Tentukan langkah lanjutan otomatis
  const getNextRoute = (): { route: PageRoute; label: string } => {
    if (!progress.diagnostic.completed) {
      return { route: 'apersepsi', label: 'Mulai Apersepsi & Diagnostik' };
    }
    for (const m of MEETINGS_META) {
      if (!progress.completedMeetings.includes(m.id)) {
        return { route: m.route, label: `Lanjutkan ke Pertemuan ${m.id}` };
      }
    }
    return { route: 'evaluasi', label: 'Lihat Rekap & Asesmen Sumatif' };
  };

  const nextAction = getNextRoute();

  const octaviaMessage =
    completedCount === 0
      ? 'Selamat datang di Laboratorium Berita Inovasi! Sebelum masuk ke Pertemuan 1, yuk ikuti kegiatan Apersepsi untuk membangkitkan rasa ingin tahu dan memetakan pemahaman awalmu.'
      : completedCount < 6
      ? `Keren! Kamu sudah menuntaskan ${completedCount} dari 6 pertemuan dengan ${progress.xp} XP. Mari lanjutkan petualangan jurnalistikmu ke tahap berikutnya!`
      : 'Luar biasa! Keenam pertemuan telah kamu selesaikan. Kamu bisa meninjau ulang hasil karya di Studio Jurnalistik, berlatih di Panggung Berita, atau memeriksa rekap evaluasimu.';

  return (
    <div className="space-y-8">
      {/* Sambutan Octavia + CTA Melanjutkan */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-blue-700">
              {MODUL_IDENTITY.mataPelajaran} · Kelas {MODUL_IDENTITY.kelasFase}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              Beranda Belajar: {MODUL_IDENTITY.bab}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Media pembelajaran interaktif berbasis proyek untuk melatih penalaran kritis,
              kreativitas, kolaborasi, dan komunikasi dalam menyajikan berita inovasi yang faktual
              sekaligus menghibur.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(nextAction.route)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-600 text-white font-semibold text-sm hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              {nextAction.label}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <OctaviaGuide
          mood={completedCount >= 4 ? 'semangat' : 'sapa'}
          title="Pemandu Virtual · Laboratorium Berita Inovasi"
          message={octaviaMessage}
          tip="Setiap pertemuan berisi materi visual, aktivitas interaktif, dan latihan otomatis. Progres belajarmu tersimpan otomatis di peramban ini."
        />

        {/* Strip KPI Progres & Skor */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
            <span className="text-xs font-medium text-slate-500 block">Progres Pertemuan</span>
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {progressPercent}%
              </span>
              <span className="text-xs text-slate-600 tabular-nums">{completedCount}/6 selesai</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
            <span className="text-xs font-medium text-slate-500 block">Rata-rata Kuis Formatif</span>
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl font-bold text-blue-800 tabular-nums">
                {quizValues.length > 0 ? avgQuizScore : '-'}
              </span>
              <span className="text-xs text-slate-600 tabular-nums">
                {quizValues.length}/4 kuis dikerjakan
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
            <span className="text-xs font-medium text-slate-500 block">Skor Arena Gim</span>
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl font-bold text-orange-600 tabular-nums">
                {gameValues.length > 0 ? avgGameScore : '-'}
              </span>
              <span className="text-xs text-slate-600 tabular-nums">
                {gameValues.length}/5 gim dimainkan
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
            <span className="text-xs font-medium text-slate-500 block">Poin & Lencana</span>
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {progress.xp} XP
              </span>
              <span className="text-xs text-slate-600 tabular-nums">
                {progress.badges.length}/{Object.keys(BADGE_CATALOG).length} lencana
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Kartu Apersepsi & Tujuan Pembelajaran */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-orange-200 bg-orange-50/60 p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-orange-800">
              <span>Langkah Pembuka · Mindful & Joyful</span>
              <span>{progress.diagnostic.completed ? 'Selesai' : 'Direkomendasikan'}</span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Apersepsi & Asesmen Diagnostik
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Mulai dengan latihan fokus singkat, jelajahi galeri robot pembersih, AR, dan kuliner
              unik, lalu kirimkan satu katamu di papan kata interaktif ala Mentimeter!
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('apersepsi')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            {progress.diagnostic.completed ? 'Buka Ulang Apersepsi' : 'Masuk ke Apersepsi'}
          </button>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-slate-900">Tujuan Pembelajaran</h2>
            <button
              type="button"
              onClick={() => setShowModuleDetail((v) => !v)}
              className="text-xs font-semibold text-blue-700 hover:text-blue-900 underline cursor-pointer"
            >
              {showModuleDetail ? 'Tutup Info Kurikulum' : 'Lihat CP & Profil Lulusan'}
            </button>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
            {MODUL_IDENTITY.tujuanPembelajaran.map((tujuan, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 p-3"
              >
                <span className="w-6 h-6 rounded-md bg-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {i + 1}
                </span>
                <span className="leading-snug">{tujuan}</span>
              </li>
            ))}
          </ol>

          {showModuleDetail && (
            <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
              <div className="space-y-1.5">
                <p className="font-bold text-slate-900">Dimensi Profil Lulusan</p>
                {MODUL_IDENTITY.profilLulusan.map((p) => (
                  <p key={p.dimensi}>
                    <strong className="text-blue-800">{p.dimensi}:</strong> {p.deskripsi}
                  </p>
                ))}
              </div>
              <div className="space-y-1.5">
                <p className="font-bold text-slate-900">Lintas Disiplin Ilmu (CP 32/2024)</p>
                {MODUL_IDENTITY.lintasDisiplin.map((l) => (
                  <p key={l.bidang}>
                    <strong className="text-orange-700">{l.bidang}:</strong> {l.peran}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Pusat Video Pembelajaran YouTube Siap Putar */}
      <YouTubeLearningPlayer
        defaultVideoId="vid-apersepsi"
        showPlaylist={true}
        heading="Video Pembelajaran YouTube Bab 2 (Siap Putar)"
        subtitle="Pilih materi video di daftar sebelah kanan untuk langsung memutar penjelasan Bab 2: Menyajikan Berita Inovasi yang Menghibur."
      />

      {/* Enam Menu Pertemuan Berurutan */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Alur 6 Pertemuan Pembelajaran
            </h2>
            <p className="text-sm text-slate-600">
              Disusun sistematis dari pengenalan konsep berita inovasi hingga penyajian karya nyata.
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums">
            Total alokasi: 6 × (2 × 45 menit)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MEETINGS_META.map((m) => {
            const isDone = progress.completedMeetings.includes(m.id);
            const isNext =
              !isDone &&
              (m.id === 1 || progress.completedMeetings.includes(m.id - 1));

            return (
              <div
                key={m.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors bg-white ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : isNext
                    ? 'border-blue-400'
                    : 'border-slate-200'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-blue-700 tabular-nums">
                      Pertemuan {m.id} · {m.duration}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isDone
                          ? 'text-emerald-700'
                          : isNext
                          ? 'text-orange-700'
                          : 'text-slate-500'
                      }`}
                    >
                      {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {isDone ? 'Selesai' : isNext ? 'Aktif' : 'Terbuka'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                    {m.shortTitle}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">{m.phaseLabel}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{m.objective}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(m.route)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    isDone
                      ? 'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50'
                      : isNext
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'border border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                >
                  {isDone ? 'Tinjau Kembali' : 'Buka Pertemuan'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lencana Pencapaian & Akses Fitur Tambahan */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-orange-600" />
              Penghargaan Digital
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {progress.badges.length} dari {Object.keys(BADGE_CATALOG).length} terbuka
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.entries(BADGE_CATALOG).map(([id, info]) => {
              const unlocked = progress.badges.includes(id);
              return (
                <div
                  key={id}
                  className={`rounded-xl border p-3.5 flex items-start gap-3 ${
                    unlocked
                      ? 'border-orange-200 bg-orange-50/70'
                      : 'border-slate-200 bg-slate-50 opacity-65'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      unlocked ? 'bg-orange-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{info.name}</p>
                    <p className="text-xs text-slate-600 leading-snug">{info.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Alat Bantu & Ruang Karya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('arena-gim')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <Gamepad2 className="w-5 h-5 text-orange-600 shrink-0" />
              <div>
                <span className="text-sm font-bold text-slate-900 block">Arena 5 Gim</span>
                <span className="text-xs text-slate-500">Permainan edukatif</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('pertemuan-5')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <PenTool className="w-5 h-5 text-blue-700 shrink-0" />
              <div>
                <span className="text-sm font-bold text-slate-900 block">Studio Jurnalistik</span>
                <span className="text-xs text-slate-500">Tulis draf berita</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('pertemuan-6')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <Presentation className="w-5 h-5 text-orange-600 shrink-0" />
              <div>
                <span className="text-sm font-bold text-slate-900 block">Panggung Berita</span>
                <span className="text-xs text-slate-500">Presentasi & refleksi</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('evaluasi')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-5 h-5 text-blue-700 shrink-0" />
              <div>
                <span className="text-sm font-bold text-slate-900 block">Rekap & Rubrik</span>
                <span className="text-xs text-slate-500">Asesmen sumatif</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('glosarium')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <BookMarked className="w-5 h-5 text-blue-700 shrink-0" />
              <div>
                <span className="text-sm font-bold text-slate-900 block">Glosarium</span>
                <span className="text-xs text-slate-500">18 istilah jurnalistik</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('ringkasan')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <Layers className="w-5 h-5 text-orange-600 shrink-0" />
              <div>
                <span className="text-sm font-bold text-slate-900 block">Ringkasan Materi</span>
                <span className="text-xs text-slate-500">Intisari Bab 2</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('petunjuk')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-5 h-5 text-blue-700 shrink-0" />
              <div>
                <span className="text-sm font-bold text-slate-900 block">Petunjuk Media</span>
                <span className="text-xs text-slate-500">Panduan penggunaan</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('referensi')}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <Library className="w-5 h-5 text-orange-600 shrink-0" />
              <div>
                <span className="text-sm font-bold text-slate-900 block">Sumber Belajar</span>
                <span className="text-xs text-slate-500">Daftar referensi</span>
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
