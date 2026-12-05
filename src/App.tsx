import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from './types/learning';
import { MEETINGS_META } from './data/modulData';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { CoverPage } from './components/CoverPage';
import { DashboardPage } from './components/DashboardPage';
import { ApersepsiPage } from './components/ApersepsiPage';
import { Pertemuan1 } from './components/meetings/Pertemuan1';
import { Pertemuan2 } from './components/meetings/Pertemuan2';
import { Pertemuan3 } from './components/meetings/Pertemuan3';
import { Pertemuan4 } from './components/meetings/Pertemuan4';
import { Pertemuan5 } from './components/meetings/Pertemuan5';
import { Pertemuan6 } from './components/meetings/Pertemuan6';
import { GamesArenaPage } from './components/GamesArenaPage';
import { EvaluasiPage } from './components/EvaluasiPage';
import {
  GlossaryPage,
  PetunjukPage,
  ReferensiPage,
  RingkasanPage,
} from './components/SupportPages';

function AppShell() {
  const { progress } = useProgress();
  const [route, setRoute] = useState<PageRoute>('cover');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Halaman Pembuka (Cover) tampil penuh
  if (route === 'cover') {
    return <CoverPage onNavigate={navigate} />;
  }

  const isMeetingRoute = route.startsWith('pertemuan-');
  const activeMeetingNum = isMeetingRoute ? Number(route.split('-')[1]) : 1;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar 3 Zona */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zona 1: Brand Title tunggal */}
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="font-display text-lg font-extrabold tracking-tight text-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Jurnalistik Kreatif
          </button>

          {/* Zona 2: 5 Nav Links ringkas single-line */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className={`whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors ${
                route === 'dashboard'
                  ? 'text-blue-800 font-semibold underline underline-offset-8 decoration-2 decoration-orange-500'
                  : 'hover:text-slate-900'
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigate('apersepsi')}
              className={`whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors ${
                route === 'apersepsi'
                  ? 'text-blue-800 font-semibold underline underline-offset-8 decoration-2 decoration-orange-500'
                  : 'hover:text-slate-900'
              }`}
            >
              Apersepsi
            </button>
            <button
              type="button"
              onClick={() => navigate(`pertemuan-${activeMeetingNum}` as PageRoute)}
              className={`whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors ${
                isMeetingRoute
                  ? 'text-blue-800 font-semibold underline underline-offset-8 decoration-2 decoration-orange-500'
                  : 'hover:text-slate-900'
              }`}
            >
              6 Pertemuan
            </button>
            <button
              type="button"
              onClick={() => navigate('arena-gim')}
              className={`whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors ${
                route === 'arena-gim'
                  ? 'text-blue-800 font-semibold underline underline-offset-8 decoration-2 decoration-orange-500'
                  : 'hover:text-slate-900'
              }`}
            >
              Arena Gim
            </button>
            <button
              type="button"
              onClick={() => navigate('evaluasi')}
              className={`whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors ${
                route === 'evaluasi'
                  ? 'text-blue-800 font-semibold underline underline-offset-8 decoration-2 decoration-orange-500'
                  : 'hover:text-slate-900'
              }`}
            >
              Evaluasi
            </button>
          </nav>

          {/* Zona 3: 1 Primary CTA + Menu Mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('pertemuan-5')}
              className="hidden sm:inline-flex px-4 py-2 rounded-lg bg-orange-600 text-white text-xs font-semibold hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Studio Berita
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Buka menu navigasi"
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Drawer Navigasi Mobile/Tablet */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { route: 'dashboard' as PageRoute, label: 'Beranda' },
                { route: 'apersepsi' as PageRoute, label: 'Apersepsi' },
                { route: 'arena-gim' as PageRoute, label: 'Arena 5 Gim' },
                { route: 'evaluasi' as PageRoute, label: 'Evaluasi & Rekap' },
                { route: 'glosarium' as PageRoute, label: 'Glosarium' },
                { route: 'ringkasan' as PageRoute, label: 'Ringkasan' },
                { route: 'petunjuk' as PageRoute, label: 'Petunjuk' },
                { route: 'referensi' as PageRoute, label: 'Referensi' },
              ].map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className={`text-left px-3 py-2 rounded-lg font-medium cursor-pointer ${
                    route === item.route
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-500 mb-2">Pilih Pertemuan:</p>
              <div className="grid grid-cols-3 gap-1.5">
                {MEETINGS_META.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => navigate(m.route)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                      route === m.route
                        ? 'bg-orange-600 text-white'
                        : 'bg-blue-50 text-blue-900'
                    }`}
                  >
                    Pertemuan {m.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Bar Pemilih Cepat Pertemuan saat berada di halaman pertemuan */}
      {isMeetingRoute && (
        <div className="bg-blue-950 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto">
            <span className="text-xs text-blue-200 font-medium whitespace-nowrap shrink-0 mr-1">
              Navigasi Pertemuan:
            </span>
            {MEETINGS_META.map((m) => {
              const active = route === m.route;
              const done = progress.completedMeetings.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => navigate(m.route)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-orange-500 text-white'
                      : done
                      ? 'bg-blue-800/80 text-emerald-200 hover:bg-blue-800'
                      : 'bg-blue-900/60 text-blue-100 hover:bg-blue-800'
                  }`}
                >
                  P{m.id}: {m.shortTitle} {done ? '✓' : ''}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Konten Utama */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {route === 'dashboard' && <DashboardPage onNavigate={navigate} />}
            {route === 'apersepsi' && <ApersepsiPage onNavigate={navigate} />}
            {route === 'pertemuan-1' && <Pertemuan1 onNavigate={navigate} />}
            {route === 'pertemuan-2' && <Pertemuan2 onNavigate={navigate} />}
            {route === 'pertemuan-3' && <Pertemuan3 onNavigate={navigate} />}
            {route === 'pertemuan-4' && <Pertemuan4 onNavigate={navigate} />}
            {route === 'pertemuan-5' && <Pertemuan5 onNavigate={navigate} />}
            {route === 'pertemuan-6' && <Pertemuan6 onNavigate={navigate} />}
            {route === 'arena-gim' && <GamesArenaPage onNavigate={navigate} />}
            {route === 'evaluasi' && <EvaluasiPage onNavigate={navigate} />}
            {route === 'glosarium' && <GlossaryPage onNavigate={navigate} />}
            {route === 'ringkasan' && <RingkasanPage onNavigate={navigate} />}
            {route === 'petunjuk' && <PetunjukPage onNavigate={navigate} />}
            {route === 'referensi' && <ReferensiPage onNavigate={navigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Bersih dengan Akses Fitur Tambahan */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            <strong className="text-slate-900">Jurnalistik Kreatif</strong> · Laboratorium Berita
            Inovasi · Bahasa Indonesia Kelas XI/Fase F
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-medium">
            <button
              type="button"
              onClick={() => navigate('cover')}
              className="hover:text-blue-700 cursor-pointer"
            >
              Halaman Sampul
            </button>
            <button
              type="button"
              onClick={() => navigate('glosarium')}
              className="hover:text-blue-700 cursor-pointer"
            >
              Glosarium
            </button>
            <button
              type="button"
              onClick={() => navigate('ringkasan')}
              className="hover:text-blue-700 cursor-pointer"
            >
              Ringkasan Materi
            </button>
            <button
              type="button"
              onClick={() => navigate('petunjuk')}
              className="hover:text-blue-700 cursor-pointer"
            >
              Petunjuk Media
            </button>
            <button
              type="button"
              onClick={() => navigate('referensi')}
              className="hover:text-blue-700 cursor-pointer"
            >
              Sumber Belajar
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}
