import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Image as ImageIcon,
  Mic,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  Video,
} from 'lucide-react';
import { PageRoute } from '../../types/learning';
import { RUBRIC_PRESENTASI, RUBRIC_PRODUK } from '../../data/modulData';
import { useProgress } from '../../context/ProgressContext';
import { MeetingShell } from '../MeetingShell';
import { OctaviaGuide } from '../OctaviaGuide';
import { YouTubeLearningPlayer } from '../YouTubeLearningPlayer';

const FORMAT_GUIDES = [
  {
    id: 'blog',
    label: 'Mading Digital / Blog',
    icon: FileText,
    exampleTitle: 'Contoh Produk: Artikel Mading Digital Interaktif',
    steps: [
      'Gunakan judul memikat dengan subjudul pengantar yang menjelaskan manfaat inovasi.',
      'Bagi teks (minimal 500 kata) menjadi paragraf pendek 3–4 baris agar nyaman dibaca di layar.',
      'Sematkan ilustrasi proses kerja alat dan kotak kutipan narasumber yang menonjol.',
    ],
  },
  {
    id: 'video',
    label: 'Video Berita',
    icon: Video,
    exampleTitle: 'Contoh Produk: Video Berita Pendek (60–90 Detik)',
    steps: [
      'Hook 5 detik pertama: buka dengan pertanyaan mengejutkan atau demonstrasi langsung inovasi.',
      'Bagian inti: jelaskan 5W+1H dengan suara narator (voice over) yang ceria dan teks poin singkat di layar.',
      'Penutup: tampilkan kutipan singkat inovator lalu ajakan inspiratif kepada penonton.',
    ],
  },
  {
    id: 'podcast',
    label: 'Podcast',
    icon: Mic,
    exampleTitle: 'Contoh Produk: Podcast Berita Inovasi (2–3 Menit)',
    steps: [
      'Siapkan naskah pembuka akrab dengan musik latar ringan selama 5 detik.',
      'Gunakan gaya bertutur seperti bercerita kepada sahabat; tekankan intonasi pada kata kerja mental.',
      'Sisipkan segmen tanya jawab singkat seolah-olah sedang mewawancarai penemu di studio.',
    ],
  },
  {
    id: 'infografis',
    label: 'Poster Infografis',
    icon: ImageIcon,
    exampleTitle: 'Contoh Produk: Poster Infografis Berita Inovasi',
    steps: [
      'Letakkan judul besar dan ilustrasi utama inovasi di bagian paling atas.',
      'Ubah data riset (How & Why) menjadi alur langkah bernomor 1-2-3 beserta angka fakta singkat.',
      'Sertakan naskah berita lengkap minimal 500 kata sebagai artikel pendamping pameran.',
    ],
  },
  {
    id: 'presentasi',
    label: 'Presentasi Interaktif',
    icon: Presentation,
    exampleTitle: 'Contoh Produk: Slide Presentasi Interaktif (Canva / Slides)',
    steps: [
      'Batasi maksimal 6–8 salindia: Sampul, Masalah (Why), Terobosan (What & How), Fakta Unik, Kutipan, Penutup.',
      'Hindari menyalin seluruh teks 500 kata ke layar; tampilkan kata kunci dan visual saja.',
      'Siapkan 1 pertanyaan pancingan untuk melibatkan audiens di awal atau akhir presentasi.',
    ],
  },
];

const CHECKLIST_PRODUK = [
  'Teks berita inovasi berjumlah minimal 500 kata.',
  'Memuat enam unsur berita 5W+1H secara lengkap dan faktual.',
  'Menerapkan kata kerja mental, konjungsi temporal, kalimat langsung & tidak langsung.',
  'Produk disajikan rapi (Mading digital/blog, infografis, naskah podcast, atau video).',
  'Mencantumkan sumber informasi atau narasumber yang kredibel.',
];

const CHECKLIST_KELENGKAPAN = [
  'Judul menarik, singkat, dan mewakili inti inovasi.',
  'Teras berita (lead) mampu memancing rasa ingin tahu pembaca.',
  'Tubuh berita menjelaskan latar belakang serta cara kerja inovasi secara menghibur.',
  'Penutup berisi dampak positif dan harapan yang mengesankan.',
  'Ejaan dan tanda baca sudah disunting sesuai pedoman EYD V.',
];

export function Pertemuan6({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const {
    progress,
    updatePanggungChecklist,
    updateReflectiveEssay,
    awardBadge,
    countWords,
  } = useProgress();

  const [selectedGuideId, setSelectedGuideId] = useState('blog');
  const [essaySavedNote, setEssaySavedNote] = useState(false);

  // Timer & Teleprompter Latihan Presentasi
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const activeGuide = FORMAT_GUIDES.find((g) => g.id === selectedGuideId)!;
  const essayWords = countWords(progress.reflectiveEssay);
  const essayInRange = essayWords >= 200 && essayWords <= 300;

  const toggleProdukCheck = (idx: number) => {
    const key = `p-${idx}`;
    updatePanggungChecklist({
      ...progress.panggungChecklist,
      produkSiap: {
        ...progress.panggungChecklist.produkSiap,
        [key]: !progress.panggungChecklist.produkSiap[key],
      },
    });
  };

  const toggleKelengkapanCheck = (idx: number) => {
    const key = `k-${idx}`;
    updatePanggungChecklist({
      ...progress.panggungChecklist,
      kelengkapanBerita: {
        ...progress.panggungChecklist.kelengkapanBerita,
        [key]: !progress.panggungChecklist.kelengkapanBerita[key],
      },
    });
  };

  const handleSaveEssay = (e: React.FormEvent) => {
    e.preventDefault();
    setEssaySavedNote(true);
    if (essayWords >= 150) {
      awardBadge('bintang-panggung', 80);
    }
    setTimeout(() => setEssaySavedNote(false), 3000);
  };

  const cueText =
    progress.studioDraft.title || progress.studioDraft.lead
      ? `${progress.studioDraft.title}\n\n${progress.studioDraft.lead}\n\n${progress.studioDraft.body}\n\n${progress.studioDraft.closing}`
      : 'Belum ada draf dari Studio Jurnalistik. Kamu tetap dapat berlatih membaca teks contoh ini: "Selamat pagi teman-teman! Pernahkah kalian membayangkan langkah kaki menuju sekolah bisa mengisi penuh baterai ponsel? Hari ini saya akan membawakan berita inovasi sepatu LangkahVolt karya pelajar Surabaya..."';

  return (
    <MeetingShell meetingId={6} onNavigate={onNavigate}>
      <OctaviaGuide
        mood="panggung"
        title="Pertemuan 6 · PANGGUNG BERITA"
        message="Waktunya naik ke Panggung Berita! Di sini kamu menyiapkan format penyajian terbaik, berlatih presentasi percaya diri dengan kartu isyarat dan timer, mengecek rubrik penilaian, serta menuliskan esai reflektif 200–300 kata."
      />

      {/* Video Pembelajaran Pertemuan 6 */}
      <YouTubeLearningPlayer
        defaultVideoId="vid-p6"
        heading="Video Panduan: Menyajikan Berita & Membuat Vlog Berita Inovasi"
        subtitle="Pelajari teknik penyajian berita secara lisan maupun audiovisual melalui video pembelajaran YouTube berikut."
      />

      {/* Panduan Format Produk Kreatif */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div>
          <p className="text-xs font-bold text-orange-700">Panggung Berita · Pilihan Format Penyajian</p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Panduan Membuat Produk Berita Inovasi Kreatif
          </h2>
          <p className="text-sm text-slate-600">
            Pilih format produk yang paling sesuai dengan minat kelompokmu untuk dipresentasikan.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FORMAT_GUIDES.map((g) => {
            const Icon = g.icon;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGuideId(g.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap ${
                  selectedGuideId === g.id
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                {g.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5 space-y-3">
          <h3 className="font-display text-lg font-bold text-slate-900">
            {activeGuide.exampleTitle}
          </h3>
          <ol className="space-y-2 text-sm text-slate-800">
            {activeGuide.steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-md bg-orange-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Panduan Presentasi & Simulasi Kartu Isyarat + Timer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Panduan Presentasi Berita di Depan Kelas
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li>
              <strong className="text-blue-800">1. Pembukaan Memikat:</strong> Sapa audiens dengan
              fakta unik atau pertanyaan pemantik, bukan sekadar membaca salam datar.
            </li>
            <li>
              <strong className="text-blue-800">2. Intonasi & Kejelasan Vokal:</strong> Tekankan
              ekspresi saat membacakan kutipan langsung narasumber.
            </li>
            <li>
              <strong className="text-blue-800">3. Penguasaan Data:</strong> Kuasai unsur 5W+1H
              sehingga kontak mata tetap terjaga dengan teman sekelas.
            </li>
            <li>
              <strong className="text-blue-800">4. Sesi Tanya Jawab:</strong> Dengarkan pertanyaan
              hingga tuntas, jawab lugas berdasar riset, dan bagi peran antaranggota tim.
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-blue-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-600" />
                Latihan Presenter & Kartu Isyarat (Cue Card)
              </h2>
              <p className="text-xs text-slate-600">
                Uji kelancaran dan durasi presentasimu (rekomendasi: 3–5 menit per kelompok).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-lg font-bold text-blue-800 tabular-nums px-3 py-1 rounded-lg bg-blue-50 border border-blue-200">
                {formatClock(secondsElapsed)}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {timerRunning ? 'Jeda' : 'Mulai'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsElapsed(0);
                }}
                aria-label="Reset timer latihan"
                className="p-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-4 max-h-56 overflow-y-auto text-sm leading-relaxed whitespace-pre-line">
            {cueText}
          </div>
        </div>
      </section>

      {/* Checklist Kesiapan Produk & Kelengkapan Berita */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Checklist Kesiapan Produk
          </h3>
          <div className="space-y-2.5">
            {CHECKLIST_PRODUK.map((label, idx) => (
              <label key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!progress.panggungChecklist.produkSiap[`p-${idx}`]}
                  onChange={() => toggleProdukCheck(idx)}
                  className="w-4 h-4 mt-0.5 accent-blue-700"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Checklist Kelengkapan Berita
          </h3>
          <div className="space-y-2.5">
            {CHECKLIST_KELENGKAPAN.map((label, idx) => (
              <label key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!progress.panggungChecklist.kelengkapanBerita[`k-${idx}`]}
                  onChange={() => toggleKelengkapanCheck(idx)}
                  className="w-4 h-4 mt-0.5 accent-orange-600"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Ringkasan Kriteria Rubrik Produk & Presentasi */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Kriteria Penilaian Produk & Presentasi (Sesuai Modul)
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('evaluasi')}
            className="text-xs font-semibold text-blue-700 hover:text-blue-900 underline cursor-pointer"
          >
            Buka Panel Penilaian Guru Lengkap →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <p className="font-bold text-blue-800">Rubrik Produk Berita</p>
            {RUBRIC_PRODUK.map((r) => (
              <p key={r.id} className="text-xs sm:text-sm text-slate-700">
                <strong>{r.label}:</strong> {r.desc}
              </p>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <p className="font-bold text-orange-700">Rubrik Presentasi</p>
            {RUBRIC_PRESENTASI.map((r) => (
              <p key={r.id} className="text-xs sm:text-sm text-slate-700">
                <strong>{r.label}:</strong> {r.desc}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Form Esai Reflektif 200-300 Kata */}
      <section className="rounded-2xl border border-orange-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-orange-600" />
              Tugas Tertulis: Esai Reflektif Pembelajaran (200–300 Kata)
            </h3>
            <p className="text-sm text-slate-600">
              Refleksikan proses belajarmu dalam menyajikan berita inovasi: apa yang dipelajari,
              tantangan & cara mengatasinya, serta pengalaman paling berkesan.
            </p>
          </div>
          <span
            className={`font-mono text-sm font-bold tabular-nums px-3 py-1 rounded-lg border whitespace-nowrap ${
              essayInRange
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {essayWords} / 200–300 kata
          </span>
        </div>

        <form onSubmit={handleSaveEssay} className="space-y-3">
          <textarea
            rows={8}
            value={progress.reflectiveEssay}
            onChange={(e) => updateReflectiveEssay(e.target.value)}
            placeholder="Tuliskan esai reflektifmu di sini (200–300 kata). Ceritakan bagaimana kamu menemukan topik inovasi, menyusun 5W+1H, menerapkan kaidah kebahasaan, mengatasi kendala riset/penulisan, dan hal paling berkesan..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-600">
              {essayWords === 0
                ? 'Mulai menulis esai reflektifmu; tersimpan otomatis setiap ketikan.'
                : essayWords < 200
                ? `Kurang ${200 - essayWords} kata lagi untuk mencapai rentang minimal 200 kata.`
                : essayWords <= 300
                ? 'Panjang esai sudah ideal (200–300 kata)!'
                : `Melebihi ${essayWords - 300} kata dari batas anjuran 300 kata, kamu bisa meringkasnya sedikit.`}
            </p>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              {essaySavedNote ? 'Esai Tersimpan!' : 'Simpan Esai Reflektif'}
            </button>
          </div>
        </form>
      </section>
    </MeetingShell>
  );
}
