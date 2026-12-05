import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, HelpCircle, Newspaper } from 'lucide-react';
import { PageRoute } from '../types/learning';
import { MODUL_IDENTITY } from '../data/modulData';
import { HeroJournalismIllustration, OctaviaAvatar } from './Illustrations';
import { useProgress } from '../context/ProgressContext';

interface CoverPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function CoverPage({ onNavigate }: CoverPageProps) {
  const { setVisitedCover, progress } = useProgress();

  const handleStart = () => {
    setVisitedCover();
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Header minimal sampul */}
      <header className="max-w-6xl w-full mx-auto px-5 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center shrink-0">
            <Newspaper className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display font-bold text-lg text-slate-900 block leading-tight">
              {MODUL_IDENTITY.namaMedia}
            </span>
            <span className="text-xs text-slate-600 block">{MODUL_IDENTITY.subjudul}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('petunjuk')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:border-blue-400 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap"
        >
          <HelpCircle className="w-4 h-4 text-orange-600" />
          Petunjuk Penggunaan
        </button>
      </header>

      {/* Konten Utama Hero Sampul */}
      <main className="max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-1">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <p className="text-xs sm:text-sm font-semibold text-blue-700 tracking-wide">
            {MODUL_IDENTITY.mataPelajaran} · Kelas {MODUL_IDENTITY.kelasFase} · {MODUL_IDENTITY.alokasiWaktu}
          </p>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-[1.12] text-balance">
            Menyajikan Berita Inovasi yang Menghibur
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            Selamat datang di Laboratorium Berita Inovasi. Bersama Octavia, kamu akan menjelajahi dunia
            jurnalistik kreatif—mulai dari menganalisis unsur 5W+1H, memburu kaidah kebahasaan,
            hingga menerbitkan karya berita inovasimu sendiri.
          </p>

          {/* Kartu Sapaan Singkat Octavia */}
          <div className="rounded-2xl border border-blue-200 bg-white p-4 flex items-center gap-4 max-w-xl">
            <OctaviaAvatar mood="sapa" size={64} />
            <div className="text-sm text-slate-700 leading-snug">
              <p className="font-semibold text-slate-900">Hai, aku Octavia!</p>
              <p>
                Reporter muda yang siap menemanimu selama 6 pertemuan. Siap berburu fakta inovasi
                seru hari ini?
              </p>
            </div>
          </div>

          {/* Tombol Aksi Utama */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-600 text-white font-semibold text-base hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap shadow-sm"
            >
              {progress.completedMeetings.length > 0 ? 'Lanjutkan Belajar' : 'MULAI BELAJAR'}
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('petunjuk')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-900 font-semibold text-base hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-5 h-5 text-blue-700" />
              PETUNJUK PENGGUNAAN
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="rounded-3xl border border-blue-200 bg-white p-3 sm:p-4 shadow-sm">
            <HeroJournalismIllustration />
          </div>
        </motion.div>
      </main>

      {/* Footer ringkas */}
      <footer className="max-w-6xl w-full mx-auto px-5 sm:px-8 py-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <span>Bab 2 · Menyajikan Berita Inovasi yang Menghibur · SMA Kelas XI</span>
        <span>Media Pembelajaran Interaktif · Bahasa Indonesia Fase F</span>
      </footer>
    </div>
  );
}
