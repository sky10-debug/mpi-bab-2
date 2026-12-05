import React, { useState } from 'react';
import { ArrowLeft, Gamepad2, Trophy } from 'lucide-react';
import { GameId, PageRoute } from '../types/learning';
import { GAME_NAMES } from '../data/modulData';
import { useProgress } from '../context/ProgressContext';
import { OctaviaGuide } from './OctaviaGuide';
import {
  GameBeritaAtauBukan,
  GameBerburuKata,
  GameDetektifBerita,
  GamePasangkanJawaban,
  GameTantanganReporter,
} from './games/AllGames';

const GAME_LIST: { id: GameId; short: string; topic: string }[] = [
  { id: 'detektif-berita', short: '1. Detektif Berita', topic: 'Unsur 5W+1H' },
  { id: 'berita-atau-bukan', short: '2. Berita atau Bukan?', topic: 'Karakteristik Inovasi' },
  { id: 'berburu-kata', short: '3. Berburu Kata', topic: 'Kaidah Kebahasaan' },
  { id: 'pasangkan-jawaban', short: '4. Pasangkan Jawaban', topic: 'Istilah Jurnalistik' },
  { id: 'tantangan-reporter', short: '5. Tantangan Reporter', topic: 'Urutan Struktur' },
];

export function GamesArenaPage({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const { progress } = useProgress();
  const [activeGame, setActiveGame] = useState<GameId>('detektif-berita');

  const playedCount = (Object.values(progress.gameScores) as number[]).filter((s) => s > 0).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-orange-700">
            Gamifikasi Edukatif · 5 Permainan Interaktif
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <Gamepad2 className="w-7 h-7 text-blue-700" />
            Arena Gim Jurnalistik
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
        title="Tantangan Arena Gim"
        message="Belajar jurnalistik tidak harus membosankan! Taklukkan kelima permainan edukatif di bawah ini untuk menguji ketelitianmu mengenali berita inovasi, unsur 5W+1H, kaidah kebahasaan, istilah penting, hingga menyusun struktur berita."
        tip={`Kamu sudah memainkan ${playedCount} dari 5 gim (${progress.xp} XP). Selesaikan semua gim untuk membuka lencana Master Jurnalis Muda!`}
      />

      {/* Indikator Pencapaian & Selector 5 Gim */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {GAME_LIST.map((g) => {
          const score = progress.gameScores[g.id];
          const isSelected = activeGame === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGame(g.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400'
              }`}
            >
              <div>
                <span
                  className={`text-xs font-medium block ${
                    isSelected ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {g.topic}
                </span>
                <span className="font-display font-bold text-sm block mt-0.5">{g.short}</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-current/15">
                <span className="inline-flex items-center gap-1 tabular-nums font-semibold">
                  <Trophy className="w-3.5 h-3.5" />
                  Skor: {score}/100
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Area Gim Aktif */}
      <section aria-label={GAME_NAMES[activeGame]}>
        {activeGame === 'detektif-berita' && <GameDetektifBerita />}
        {activeGame === 'berita-atau-bukan' && <GameBeritaAtauBukan />}
        {activeGame === 'berburu-kata' && <GameBerburuKata />}
        {activeGame === 'pasangkan-jawaban' && <GamePasangkanJawaban />}
        {activeGame === 'tantangan-reporter' && <GameTantanganReporter />}
      </section>
    </div>
  );
}
