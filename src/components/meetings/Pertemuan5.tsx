import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  Eye,
  FileEdit,
  Lightbulb,
  Newspaper,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import { PageRoute } from '../../types/learning';
import { STUDIO_TOPIC_SUGGESTIONS } from '../../data/modulData';
import { useProgress } from '../../context/ProgressContext';
import { MeetingShell } from '../MeetingShell';
import { OctaviaGuide } from '../OctaviaGuide';
import { YouTubeLearningPlayer } from '../YouTubeLearningPlayer';

const MENTAL_VERBS_LIST = [
  'membayangkan',
  'mengagumi',
  'berharap',
  'meyakini',
  'merasakan',
  'menyimpulkan',
  'memikirkan',
  'meragukan',
  'mengapresiasi',
  'prihatin',
  'antusias',
  'terinspirasi',
];

const TEMPORAL_LIST = [
  'awalnya',
  'kemudian',
  'setelah',
  'sebelum',
  'selama',
  'hingga',
  'akhirnya',
  'ketika',
  'sejak',
  'saat',
  'lalu',
  'selanjutnya',
];

export function Pertemuan5({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const { progress, updateStudioDraft, awardBadge, countWords } = useProgress();
  const draft = progress.studioDraft;

  const [activeStage, setActiveStage] = useState<1 | 2 | 3>(1);
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullArticleText = `${draft.title}\n\n${draft.lead}\n\n${draft.body}\n\n${draft.closing}`;
  const totalWords = countWords(
    `${draft.title} ${draft.lead} ${draft.body} ${draft.closing}`
  );
  const wordProgressPct = Math.min(100, Math.round((totalWords / 500) * 100));

  // Pemeriksa Kaidah Kebahasaan Lokal Otomatis (tanpa API eksternal)
  const linguisticAudit = useMemo(() => {
    const lower = fullArticleText.toLowerCase();
    const foundMental = MENTAL_VERBS_LIST.filter((w) => lower.includes(w));
    const foundTemporal = TEMPORAL_LIST.filter((w) => lower.includes(w));
    const hasQuotes = /["“”].+?["“”]/.test(fullArticleText);
    const hasIndirect = /\b(bahwa|agar|menjelaskan|menyatakan|mengungkapkan)\b/i.test(
      fullArticleText
    );
    return {
      foundMental,
      foundTemporal,
      hasQuotes,
      hasIndirect,
    };
  }, [fullArticleText]);

  const applyTopicSuggestion = (idx: number) => {
    const item = STUDIO_TOPIC_SUGGESTIONS[idx];
    updateStudioDraft({
      topic: item.title,
      audience: item.audience,
      researchNotes: item.notes,
      sources: item.sources,
    });
  };

  const handleCopyArticle = async () => {
    try {
      await navigator.clipboard.writeText(fullArticleText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback tidak tersedia di semua sandbox
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob(
      [
        `TOPIK: ${draft.topic || '-'}\nTARGET AUDIENS: ${draft.audience}\nFORMAT PRODUK: ${draft.format}\nSUMBER: ${draft.sources || '-'}\n\n====================================\n\n${fullArticleText}`,
      ],
      { type: 'text/plain;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'draf-berita-inovasi.txt';
    a.click();
    URL.revokeObjectURL(url);
    awardBadge('editor-studio', 50);
  };

  return (
    <MeetingShell meetingId={5} onNavigate={onNavigate}>
      <OctaviaGuide
        mood="menulis"
        title="Pertemuan 5 · Studio Jurnalistik"
        message="Selamat datang di Studio Jurnalistik! Di sini kamu akan bekerja layaknya reporter sungguhan melalui 3 tahap: Merencanakan & Riset Kredibel, Menulis Draf Terstruktur (target tugas akhir minimal 500 kata), serta Merevisi dengan Audit Kaidah Kebahasaan."
        tip="Semua tulisanmu tersimpan otomatis di peramban. Gunakan pemeriksa kaidah kebahasaan di Tahap 3 sebelum beralih ke Panggung Berita!"
      />

      {/* Video Pembelajaran Pertemuan 5 */}
      <YouTubeLearningPlayer
        defaultVideoId="vid-p5"
        heading="Video Panduan: Menyusun Berita Inovasi yang Menghibur"
        subtitle="Tonton panduan langkah penyusunan berita inovasi sebelum memulai riset dan menulis draf di Studio Jurnalistik."
      />

      {/* Ringkasan Materi Teknik Riset, Kredibilitas & Struktur Berita */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
            <Lightbulb className="w-4 h-4 text-orange-600" />
            1. Menentukan Topik & Riset
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Amati inovasi lokal di sekolah, UMKM, atau lingkungan sekitar. Gali data melalui
            pengamatan langsung, wawancara singkat inovator, atau artikel riset tepercaya.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
            <ShieldCheck className="w-4 h-4 text-orange-600" />
            2. Cek Kredibilitas Sumber
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Pastikan narasumber berkompeten, data terverifikasi minimal dari dua sumber, bedakan
            fakta dengan opini pribadi, dan hindari judul sensasional tanpa bukti.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
            <Newspaper className="w-4 h-4 text-orange-600" />
            3. Struktur 4 Bagian Berita
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            <strong>Judul</strong> (memikat) → <strong>Teras Berita</strong> (inti 5W+1H) →{' '}
            <strong>Tubuh Berita</strong> (cara kerja & kutipan) → <strong>Penutup</strong> (dampak
            & harapan).
          </p>
        </div>
      </section>

      {/* STUDIO JURNALISTIK INTERAKTIF */}
      <section className="rounded-2xl border border-blue-200 bg-white p-5 sm:p-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold text-orange-700">
              Simulasi Ruang Redaksi · Scaffolding 3 Tahap
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900">STUDIO JURNALISTIK</h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-slate-500 block">Total Kata Draf (Target ≥ 500 kata)</span>
              <span
                className={`font-mono text-lg font-bold tabular-nums ${
                  totalWords >= 500 ? 'text-emerald-700' : 'text-blue-800'
                }`}
              >
                {totalWords} / 500 kata ({wordProgressPct}%)
              </span>
            </div>
            <div className="w-28 h-2.5 rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full transition-all ${
                  totalWords >= 500 ? 'bg-emerald-600' : 'bg-orange-600'
                }`}
                style={{ width: `${wordProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Step Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-xl bg-slate-100">
          <button
            type="button"
            onClick={() => setActiveStage(1)}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeStage === 1 ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <SearchCheck className="w-4 h-4" />
            Tahap 1: Rencana & Riset
          </button>
          <button
            type="button"
            onClick={() => setActiveStage(2)}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeStage === 2 ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileEdit className="w-4 h-4" />
            Tahap 2: Tulis Draf Berita
          </button>
          <button
            type="button"
            onClick={() => setActiveStage(3)}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeStage === 3 ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            Tahap 3: Revisi & Pratinjau
          </button>
        </div>

        {/* TAHAP 1: MERENCANAKAN & RISET */}
        {activeStage === 1 && (
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700">
                Inspirasi Topik Inovasi Lokal (opsional, klik untuk mengisi otomatis sebagai contoh awal):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {STUDIO_TOPIC_SUGGESTIONS.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => applyTopicSuggestion(idx)}
                    className="text-left rounded-xl border border-slate-200 bg-slate-50 p-3 hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-bold text-blue-800">{s.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Audiens: {s.audience}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-800 block">
                  Topik Inovasi Pilihanmu
                </label>
                <input
                  type="text"
                  value={draft.topic}
                  onChange={(e) => updateStudioDraft({ topic: e.target.value })}
                  placeholder="Tulis topik inovasi lokal atau teknologi unik..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-800 block">
                  Target Audiens Pembaca
                </label>
                <input
                  type="text"
                  value={draft.audience}
                  onChange={(e) => updateStudioDraft({ audience: e.target.value })}
                  placeholder="Contoh: Pelajar SMA, Guru, & Komunitas Kreatif"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-800 block">
                Format Produk Penyajian (Diferensiasi Produk)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {(
                  [
                    'Artikel Mading Digital / Blog',
                    'Infografis',
                    'Naskah Podcast',
                    'Naskah Video Pendek',
                  ] as const
                ).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => updateStudioDraft({ format: fmt })}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                      draft.format === fmt
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-800 block">
                  Catatan Fakta & Hasil Riset (5W+1H)
                </label>
                <textarea
                  rows={4}
                  value={draft.researchNotes}
                  onChange={(e) => updateStudioDraft({ researchNotes: e.target.value })}
                  placeholder="Catat siapa inovatornya, kapan & di mana dibuat, masalah yang dipecahkan, serta cara kerjanya..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-800 block">
                  Daftar Narasumber & Referensi Kredibel
                </label>
                <textarea
                  rows={4}
                  value={draft.sources}
                  onChange={(e) => updateStudioDraft({ sources: e.target.value })}
                  placeholder="Contoh: 1) Wawancara dengan Ibu Rina (Pemilik UMKM), 2) Data pengujian laboratorium sekolah..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <p className="text-xs font-bold text-slate-800">
                Daftar Periksa Kredibilitas Sumber:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                {[
                  { key: 'verifiedFact', label: 'Data bersumber dari pengamatan/uji coba nyata' },
                  { key: 'clearSource', label: 'Identitas dan keahlian narasumber jelas' },
                  { key: 'twoSources', label: 'Diverifikasi minimal dari dua rujukan berbeda' },
                  { key: 'noClickbaitHoax', label: 'Bebas klaim berlebihan atau informasi palsu' },
                ].map((chk) => {
                  const k = chk.key as keyof typeof draft.credibilityChecks;
                  return (
                    <label key={chk.key} className="flex items-center gap-2.5 cursor-pointer text-slate-700">
                      <input
                        type="checkbox"
                        checked={draft.credibilityChecks[k]}
                        onChange={(e) =>
                          updateStudioDraft({
                            credibilityChecks: {
                              ...draft.credibilityChecks,
                              [k]: e.target.checked,
                            },
                          })
                        }
                        className="w-4 h-4 accent-blue-700 rounded"
                      />
                      <span>{chk.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveStage(2)}
                className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 cursor-pointer"
              >
                Lanjut ke Tahap 2: Tulis Draf Berita
              </button>
            </div>
          </div>
        )}

        {/* TAHAP 2: MENULIS DRAF TERSTRUKTUR */}
        {activeStage === 2 && (
          <div className="space-y-5">
            <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 text-xs sm:text-sm text-slate-800">
              <strong>Panduan Octavia:</strong> Susun berita ke dalam 4 bagian struktur di bawah
              ini. Untuk memenuhi tugas proyek Modul Bab 2, usahakan total kata mencapai{' '}
              <strong>minimal 500 kata</strong> dengan menyertakan kata kerja mental, konjungsi
              temporal, kalimat langsung, dan kalimat tidak langsung!
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-900">
                    1. Judul Berita (Headline)
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {countWords(draft.title)} kata
                  </span>
                </div>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => updateStudioDraft({ title: e.target.value })}
                  placeholder="Buat judul yang segar, faktual, dan memancing rasa penasaran pembaca..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-900">
                    2. Teras Berita (Lead) — Rangkuman 5W+1H yang Memikat
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {countWords(draft.lead)} kata
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={draft.lead}
                  onChange={(e) => updateStudioDraft({ lead: e.target.value })}
                  placeholder="Awali dengan pembuka menarik (pertanyaan imajinatif atau fakta unik), lalu kenalkan siapa pencipta, apa inovasinya, kapan, dan di mana..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-900">
                    3. Tubuh Berita (Body) — Latar Belakang (Why), Cara Kerja (How), & Kutipan
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {countWords(draft.body)} kata
                  </span>
                </div>
                <textarea
                  rows={10}
                  value={draft.body}
                  onChange={(e) => updateStudioDraft({ body: e.target.value })}
                  placeholder='Uraikan kisah proses pembuatan memakai konjungsi temporal ("awalnya", "kemudian", "akhirnya"), sisipkan kata kerja mental ("mengagumi", "berharap"), dan masukkan kutipan langsung ("...") maupun tidak langsung dari narasumber...'
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-900">
                    4. Penutup Berita (Closing) — Dampak & Harapan Masa Depan
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {countWords(draft.closing)} kata
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={draft.closing}
                  onChange={(e) => updateStudioDraft({ closing: e.target.value })}
                  placeholder="Tutup dengan dampak sosial/lingkungan yang diharapkan dan kalimat penutup yang menginspirasi pembaca..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveStage(1)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Kembali ke Tahap 1
              </button>
              <button
                type="button"
                onClick={() => {
                  if (totalWords >= 50) awardBadge('editor-studio', 50);
                  setActiveStage(3);
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 cursor-pointer"
              >
                Lanjut ke Tahap 3: Revisi & Audit
              </button>
            </div>
          </div>
        )}

        {/* TAHAP 3: REVISI & AUDIT MANDIRI */}
        {activeStage === 3 && (
          <div className="space-y-6">
            {/* Pemeriksa Otomatis Lokal */}
            <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-5 space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Hasil Pemindaian Draf Berita (Audit Cepat)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="rounded-lg bg-white border border-slate-200 p-3 space-y-1">
                  <span className="font-semibold text-slate-500 block">Panjang Teks</span>
                  <span
                    className={`font-bold text-sm tabular-nums ${
                      totalWords >= 500 ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {totalWords} kata {totalWords >= 500 ? '(Memenuhi ≥500)' : '(Target ≥500)'}
                  </span>
                </div>
                <div className="rounded-lg bg-white border border-slate-200 p-3 space-y-1">
                  <span className="font-semibold text-slate-500 block">Kata Kerja Mental</span>
                  <span className="font-bold text-blue-800 block">
                    {linguisticAudit.foundMental.length > 0
                      ? `Terdeteksi: ${linguisticAudit.foundMental.slice(0, 3).join(', ')}`
                      : 'Belum terdeteksi contoh umum'}
                  </span>
                </div>
                <div className="rounded-lg bg-white border border-slate-200 p-3 space-y-1">
                  <span className="font-semibold text-slate-500 block">Konjungsi Temporal</span>
                  <span className="font-bold text-orange-700 block">
                    {linguisticAudit.foundTemporal.length > 0
                      ? `Terdeteksi: ${linguisticAudit.foundTemporal.slice(0, 3).join(', ')}`
                      : 'Belum terdeteksi'}
                  </span>
                </div>
                <div className="rounded-lg bg-white border border-slate-200 p-3 space-y-1">
                  <span className="font-semibold text-slate-500 block">Kutipan Narasumber</span>
                  <span className="font-bold text-slate-800 block">
                    {linguisticAudit.hasQuotes ? 'Ada kalimat langsung' : 'Tambah tanda petik ("...")'}
                    {' · '}
                    {linguisticAudit.hasIndirect ? 'Ada tidak langsung' : 'Tambah "bahwa"'}
                  </span>
                </div>
              </div>
            </div>

            {/* Daftar Periksa 5W+1H & Revisi Kebahasaan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">1. Periksa Kelengkapan 5W+1H</p>
                {[
                  { key: 'what', label: 'What — Apa inovasi yang diberitakan sudah jelas?' },
                  { key: 'who', label: 'Who — Siapa pencipta/narasumber tertulis lengkap?' },
                  { key: 'when', label: 'When — Kapan inovasi dibuat/diuji tercantum?' },
                  { key: 'where', label: 'Where — Di mana lokasi inovasi berada?' },
                  { key: 'why', label: 'Why — Mengapa inovasi ini dibutuhkan?' },
                  { key: 'how', label: 'How — Bagaimana cara kerja alat/gagasannya?' },
                ].map((item) => {
                  const k = item.key as keyof typeof draft.checklist5W1H;
                  return (
                    <label key={item.key} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.checklist5W1H[k]}
                        onChange={(e) =>
                          updateStudioDraft({
                            checklist5W1H: { ...draft.checklist5W1H, [k]: e.target.checked },
                          })
                        }
                        className="w-4 h-4 mt-0.5 accent-blue-700"
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">2. Daftar Periksa Revisi Bahasa</p>
                {[
                  { key: 'mentalVerb', label: 'Sudah menyertakan kata kerja mental yang tepat' },
                  { key: 'temporalConjunction', label: 'Alur kronologi memakai konjungsi temporal' },
                  { key: 'directIndirectSpeech', label: 'Terdapat kalimat langsung dan tidak langsung' },
                  { key: 'entertainingTone', label: 'Gaya penceritaan terasa segar, hangat & menghibur' },
                  { key: 'eydSpelling', label: 'Ejaan, huruf kapital, dan tanda petik sesuai EYD V' },
                ].map((item) => {
                  const k = item.key as keyof typeof draft.revisionChecks;
                  return (
                    <label key={item.key} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.revisionChecks[k]}
                        onChange={(e) =>
                          updateStudioDraft({
                            revisionChecks: { ...draft.revisionChecks, [k]: e.target.checked },
                          })
                        }
                        className="w-4 h-4 mt-0.5 accent-orange-600"
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Aksi Ekspor & Pratinjau */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveStage(2)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Edit Draf Lagi
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreview((v) => !v)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-300 bg-blue-50 text-blue-900 text-sm font-semibold hover:bg-blue-100 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  {showPreview ? 'Tutup Pratinjau Koran' : 'Pratinjau Koran Digital'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyArticle}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Tersalin!' : 'Salin Teks'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Unduh Draf (.txt)
                </button>
              </div>
            </div>

            {showPreview && (
              <article className="rounded-2xl border-2 border-slate-800 bg-white p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3 text-xs font-mono text-slate-600">
                  <span>KORAN DIGITAL · JURNALISTIK KREATIF</span>
                  <span>{draft.format} · {totalWords} kata</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  {draft.title || '(Judul berita belum diisi)'}
                </h3>
                <p className="text-xs text-slate-500">
                  Topik: {draft.topic || '-'} · Target Pembaca: {draft.audience || '-'}
                </p>
                <p className="text-base font-medium text-slate-900 leading-relaxed">
                  {draft.lead || '(Teras berita belum diisi)'}
                </p>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                  {draft.body || '(Tubuh berita belum diisi)'}
                </div>
                <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed pt-2 border-t border-slate-200">
                  {draft.closing || '(Penutup berita belum diisi)'}
                </p>
                {draft.sources && (
                  <p className="text-xs text-slate-500 pt-2">
                    <strong>Sumber & Referensi Liputan:</strong> {draft.sources}
                  </p>
                )}
              </article>
            )}
          </div>
        )}
      </section>
    </MeetingShell>
  );
}
