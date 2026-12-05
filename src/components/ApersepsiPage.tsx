import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Send,
  Wind,
} from 'lucide-react';
import { PageRoute } from '../types/learning';
import { INNOVATION_GALLERY, WORD_CLOUD_SEED } from '../data/modulData';
import { useProgress } from '../context/ProgressContext';
import { OctaviaGuide } from './OctaviaGuide';
import { InnovationIllustration } from './Illustrations';
import { YouTubeLearningPlayer } from './YouTubeLearningPlayer';

interface ApersepsiPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ApersepsiPage({ onNavigate }: ApersepsiPageProps) {
  const { progress, updateDiagnostic } = useProgress();

  // Mindful breathing timer (60 seconds)
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathSeconds, setBreathSeconds] = useState(60);

  useEffect(() => {
    if (!breathingActive) return;
    if (breathSeconds <= 0) {
      setBreathingActive(false);
      return;
    }
    const timer = window.setInterval(() => {
      setBreathSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [breathingActive, breathSeconds]);

  const breathPhase =
    breathSeconds === 0
      ? 'Selesai! Pikiranmu siap fokus belajar.'
      : breathSeconds % 12 >= 8
      ? 'Tarik napas perlahan melalui hidung...'
      : breathSeconds % 12 >= 4
      ? 'Tahan sejenak dengan tenang...'
      : 'Hembuskan napas perlahan...';

  // Tebak inovasi
  const [selectedGuesses, setSelectedGuesses] = useState<Record<string, number>>({});
  const [guessFeedback, setGuessFeedback] = useState<Record<string, boolean>>({});

  const handleGuess = (itemId: string, idx: number, correctIdx: number) => {
    setSelectedGuesses((prev) => ({ ...prev, [itemId]: idx }));
    const isCorrect = idx === correctIdx;
    setGuessFeedback((prev) => ({ ...prev, [itemId]: isCorrect }));
    if (isCorrect) {
      updateDiagnostic({
        guessedInnovations: {
          ...progress.diagnostic.guessedInnovations,
          [itemId]: true,
        },
      });
    }
  };

  // Diagnostic form state
  const [answerBerita, setAnswerBerita] = useState(progress.diagnostic.answerBerita);
  const [answerInovasi, setAnswerInovasi] = useState(progress.diagnostic.answerInovasi);
  const [interestArea, setInterestArea] = useState(progress.diagnostic.interestArea);
  const [oneWord, setOneWord] = useState(progress.diagnostic.oneWord);
  const [diagSubmitted, setDiagSubmitted] = useState(progress.diagnostic.completed);

  const handleDiagnosticSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerBerita.trim() || !answerInovasi.trim() || !oneWord.trim()) return;
    updateDiagnostic({
      completed: true,
      answerBerita: answerBerita.trim(),
      answerInovasi: answerInovasi.trim(),
      interestArea: interestArea || 'Teknologi',
      oneWord: oneWord.trim(),
    });
    setDiagSubmitted(true);
  };

  // Gabungkan word cloud seed dengan kata pilihan siswa
  const wordCloudItems = React.useMemo(() => {
    const map = new Map<string, number>();
    WORD_CLOUD_SEED.forEach((item) => map.set(item.word, item.count));
    const userWord = oneWord.trim();
    if (diagSubmitted && userWord) {
      const normalized = userWord.charAt(0).toUpperCase() + userWord.slice(1);
      map.set(normalized, (map.get(normalized) || 0) + 6);
    }
    return Array.from(map.entries()).map(([word, count]) => ({
      word,
      count,
      isUser:
        diagSubmitted &&
        userWord.toLowerCase() === word.toLowerCase(),
    }));
  }, [diagSubmitted, oneWord]);

  const guessedCount = Object.keys(progress.diagnostic.guessedInnovations).length;

  return (
    <div className="space-y-8">
      {/* Header Halaman */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-orange-700">
            Kegiatan Pendahuluan · Mindful, Joyful & Meaningful Learning
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Apersepsi & Asesmen Diagnostik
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
        title="Misi Pembuka Bab 2"
        message="Pernahkah kamu melihat inovasi yang membuat kehidupan manusia lebih mudah? Sebelum menjadi reporter berita inovasi, yuk tenangkan fokus sejenak, tebak inovasi unik di galeri, dan bagikan satu katamu di papan interaktif!"
      />

      {/* Bagian 1: Latihan Pernapasan Mindful Learning */}
      <section className="rounded-2xl border border-blue-200 bg-white p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <Wind className="w-4 h-4" />
            <span>Latihan Fokus Awal (Mindful Learning · 1 Menit)</span>
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Hadir Sepenuhnya Sebelum Liputan Dimulai
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ikuti panduan pernapasan singkat ini selama 60 detik agar pikiranmu lebih jernih saat
            mengamati berbagai temuan kreatif di sekitar kita.
          </p>
          <p className="text-sm font-semibold text-blue-800 pt-1">{breathPhase}</p>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <div
            className={`w-24 h-24 rounded-full border-4 flex flex-col items-center justify-center transition-transform duration-1000 ${
              breathingActive
                ? breathSeconds % 12 >= 8
                  ? 'scale-110 border-blue-600 bg-blue-50'
                  : breathSeconds % 12 >= 4
                  ? 'scale-105 border-orange-500 bg-orange-50'
                  : 'scale-95 border-blue-400 bg-slate-50'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
              {breathSeconds}s
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setBreathingActive((v) => !v)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 cursor-pointer whitespace-nowrap"
            >
              {breathingActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {breathingActive ? 'Jeda' : breathSeconds === 0 ? 'Selesai' : 'Mulai Napas'}
            </button>
            <button
              type="button"
              onClick={() => {
                setBreathingActive(false);
                setBreathSeconds(60);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Timer
            </button>
          </div>
        </div>
      </section>

      {/* Video Pengantar Pembelajaran */}
      <YouTubeLearningPlayer
        defaultVideoId="vid-apersepsi"
        heading="Video Pengantar Bab 2: Menyajikan Berita Inovasi yang Menghibur"
        subtitle="Simak ringkasan awal Bab 2 melalui video pembelajaran YouTube berikut sebelum menebak galeri inovasi."
      />

      {/* Bagian 2: Galeri Inovasi & Aktivitas Tebak Nama & Fungsi */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Galeri Pengait: Tebak Nama & Fungsi Inovasi
            </h2>
            <p className="text-sm text-slate-600">
              Amati ilustrasi keempat inovasi berikut, lalu pilih fungsi utama yang paling tepat.
            </p>
          </div>
          <span className="text-sm font-semibold text-blue-800 tabular-nums">
            Tertebak Tepat: {guessedCount}/{INNOVATION_GALLERY.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {INNOVATION_GALLERY.map((item) => {
            const chosen = selectedGuesses[item.id];
            const isCorrect = guessFeedback[item.id] === true;
            const alreadySaved = progress.diagnostic.guessedInnovations[item.id];

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <InnovationIllustration id={item.id} />

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-orange-700">{item.category}</span>
                    {(isCorrect || alreadySaved) && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Terjawab Tepat
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-600">{item.shortClue}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-800">
                    Menurutmu, apa fungsi utama inovasi ini?
                  </p>
                  <div className="space-y-2">
                    {item.options.map((opt, idx) => {
                      const picked = chosen === idx;
                      const right = idx === item.correctOptionIndex;

                      let btnClass =
                        'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400';
                      if (picked && right) {
                        btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
                      } else if (picked && !right) {
                        btnClass = 'border-rose-400 bg-rose-50 text-rose-900';
                      } else if (alreadySaved && right) {
                        btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleGuess(item.id, idx, item.correctOptionIndex)}
                          className={`w-full text-left rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm transition-colors cursor-pointer ${btnClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {chosen !== undefined && (
                    <p
                      className={`text-xs pt-1 font-medium ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect
                        ? `Tepat sekali! Mengapa menarik? ${item.whyEntertaining}`
                        : 'Kurang tepat. Cermati petunjuk pada ilustrasi dan deskripsinya, lalu coba pilih lagi!'}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bagian 3: Asesmen Diagnostik & Papan Kata Ala Mentimeter */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleDiagnosticSubmit}
          className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div>
            <p className="text-xs font-semibold text-blue-700">Asesmen Awal (Diagnostik)</p>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Cek Pemahaman Awal & Minat Inovasi
            </h2>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-800 block">
              1. Apa yang kamu pahami tentang berita?
            </label>
            <textarea
              rows={2}
              required
              value={answerBerita}
              onChange={(e) => setAnswerBerita(e.target.value)}
              placeholder="Contoh: Berita adalah laporan kejadian nyata dan terbaru untuk memberi informasi..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-800 block">
              2. Sebutkan satu inovasi yang kamu ketahui dan mengapa itu menarik!
            </label>
            <textarea
              rows={2}
              required
              value={answerInovasi}
              onChange={(e) => setAnswerInovasi(e.target.value)}
              placeholder="Contoh: Sepeda listrik panel surya karena hemat energi dan membantu warga..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-800 block">
              3. Bidang inovasi apa yang paling menarik minatmu? (untuk pengelompokan proyek)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['Teknologi', 'Pertanian', 'Kesehatan', 'Sosial & Kuliner'] as const).map(
                (area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setInterestArea(area)}
                    className={`rounded-lg border px-3 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      interestArea === area
                        ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                    }`}
                  >
                    {area}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-800 block">
              4. Papan Kata Interaktif: Tuliskan SATU kata yang muncul di benakmu saat mendengar
              istilah &ldquo;berita inovasi&rdquo;!
            </label>
            <input
              type="text"
              required
              maxLength={28}
              value={oneWord}
              onChange={(e) => setOneWord(e.target.value)}
              placeholder="Contoh: Canggih / Menginspirasi / Solutif"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {diagSubmitted ? 'Perbarui Jawaban Diagnostik' : 'Kirim ke Papan Jawaban'}
          </button>
        </form>

        {/* Papan Simulasi Mentimeter & Rangkuman */}
        <div className="lg:col-span-6 rounded-2xl border border-blue-200 bg-white p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Papan Kata Kelas (Simulasi Mentimeter)
              </h2>
              <span className="text-xs font-semibold text-blue-700 tabular-nums">
                {diagSubmitted ? 'Jawabanmu Terekam' : 'Menunggu Input'}
              </span>
            </div>
            <p className="text-sm text-slate-600">
              Berikut gabungan kata kunci yang muncul di benak peserta didik saat mendengar
              &ldquo;berita inovasi&rdquo;.
            </p>

            {/* Word Cloud Visual */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 min-h-[210px] flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
              {wordCloudItems.map((item) => {
                const sizeClass =
                  item.count >= 8
                    ? 'text-2xl sm:text-3xl font-extrabold text-blue-800'
                    : item.count >= 6
                    ? 'text-xl sm:text-2xl font-bold text-orange-600'
                    : item.count >= 4
                    ? 'text-base sm:text-lg font-semibold text-blue-700'
                    : 'text-sm font-medium text-slate-600';

                return (
                  <span
                    key={item.word}
                    className={`transition-transform ${sizeClass} ${
                      item.isUser
                        ? 'underline decoration-orange-500 decoration-2 underline-offset-4 text-orange-700'
                        : ''
                    }`}
                  >
                    {item.word}
                    {item.isUser ? ' (Katamu!)' : ''}
                  </span>
                );
              })}
            </div>
          </div>

          {diagSubmitted ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2 text-sm text-slate-800">
              <p className="font-bold text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Rangkuman Diagnostik Awalmu
              </p>
              <p>
                <strong>Pemahaman berita:</strong> &ldquo;{answerBerita}&rdquo;
              </p>
              <p>
                <strong>Inovasi pilihan:</strong> &ldquo;{answerInovasi}&rdquo; (Minat:{' '}
                {interestArea || 'Teknologi'})
              </p>
              <p className="text-xs text-slate-600 pt-1">
                Octavia mencatat minatmu di bidang <strong>{interestArea || 'Teknologi'}</strong>.
                Modal awalmu sudah bagus—yuk masuk ke Pertemuan 1 untuk membedah karakteristik
                berita inovasi yang menghibur!
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-blue-50/50 p-4 text-sm text-slate-700">
              Isi formulir asesmen awal di samping lalu klik <strong>Kirim ke Papan Jawaban</strong>{' '}
              untuk melihat katamu muncul di papan dan membuka lencana{' '}
              <strong>Penjelajah Inovasi</strong>.
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Beranda
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pertemuan-1')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 cursor-pointer"
            >
              Lanjut ke Pertemuan 1
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
