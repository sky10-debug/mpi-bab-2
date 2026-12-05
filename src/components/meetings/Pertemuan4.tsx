import React, { useState } from 'react';
import { CheckCircle2, Eye, GitBranch } from 'lucide-react';
import { PageRoute } from '../../types/learning';
import { COMPARISON_TEXTS, PERTEMUAN4_QUIZ } from '../../data/modulData';
import { useProgress } from '../../context/ProgressContext';
import { MeetingShell } from '../MeetingShell';
import { OctaviaGuide } from '../OctaviaGuide';
import { QuizSection } from '../QuizSection';
import { YouTubeLearningPlayer } from '../YouTubeLearningPlayer';

const COMPARISON_ROWS = [
  {
    key: 'mental',
    aspect: 'Kata Kerja Mental',
    expertInovasi: 'Dominan muncul (membayangkan, merasa, mengagumi, berharap) untuk membangun empati pembaca.',
    expertUmum: 'Sangat jarang; lebih banyak memakai kata kerja tindakan/administratif (menyelesaikan, menyatakan).',
  },
  {
    key: 'temporal',
    aspect: 'Konjungsi Temporal',
    expertInovasi: 'Merangkai kisah perjuangan eksperimen (awalnya, setelah, akhirnya) seperti alur cerita.',
    expertUmum: 'Dipakai seperlunya untuk kronologi jadwal proyek (sebelumnya, sejak Juni hingga Oktober).',
  },
  {
    key: 'kutipan',
    aspect: 'Kalimat Langsung & Tidak Langsung',
    expertInovasi: 'Menonjolkan kutipan langsung yang hidup sambil tersenyum agar terasa akrab dan menghibur.',
    expertUmum: 'Dominan kalimat tidak langsung ("Kepala Dinas menyatakan bahwa...") demi efisiensi laporan resmi.',
  },
  {
    key: 'gaya',
    aspect: 'Gaya Bahasa & Daya Hibur',
    expertInovasi: 'Mengajak pembaca berimajinasi sejak kalimat pertama ("Bayangkan jika langkah kaki Anda...").',
    expertUmum: 'Lugas, formal, netral, langsung menyampaikan fakta utama secara padat.',
  },
];

export function Pertemuan4({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const { progress, updateComparisonNotes } = useProgress();
  const [notes, setNotes] = useState(progress.comparisonNotes);
  const [showExpertHighlights, setShowExpertHighlights] = useState(false);

  const handleTableChange = (rowKey: string, col: 'inovasi' | 'umum', val: string) => {
    const updated = {
      ...notes,
      tableAnswers: {
        ...notes.tableAnswers,
        [rowKey]: {
          ...notes.tableAnswers[rowKey],
          [col]: val,
        },
      },
    };
    setNotes(updated);
    updateComparisonNotes(updated);
  };

  const handleMindMapChange = (
    field: 'ciriInovasi' | 'ciriUmum' | 'kesimpulan',
    val: string
  ) => {
    const updated = {
      ...notes,
      mindMapNodes: {
        ...notes.mindMapNodes,
        [field]: val,
      },
    };
    setNotes(updated);
    updateComparisonNotes(updated);
  };

  const handleRevealComparison = () => {
    const updated = { ...notes, checked: true };
    setNotes(updated);
    updateComparisonNotes(updated);
  };

  return (
    <MeetingShell meetingId={4} onNavigate={onNavigate}>
      <OctaviaGuide
        mood="detektif"
        title="Pertemuan 4 · Membandingkan Kaidah Kebahasaan"
        message="Sekarang mari bandingkan dua berita yang sama-sama nyata, tetapi berbeda gaya penyajiannya! Amati bagaimana Teks A (Berita Inovasi) dan Teks B (Berita Umum) menggunakan kata kerja mental, konjungsi temporal, serta kalimat langsung secara berbeda."
      />

      {/* Video Pembelajaran Pertemuan 4 */}
      <YouTubeLearningPlayer
        defaultVideoId="vid-p3-p4"
        heading="Video Pendalaman: Memahami Teks Berita Inovasi & Kebahasaannya"
        subtitle="Putar video YouTube berikut sebagai penguat sebelum membandingkan Teks A dan Teks B di bawah."
      />

      {/* Side-by-Side Reader */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Aktivitas 1: Bandingkan Dua Teks Berita
            </h2>
            <p className="text-sm text-slate-600">
              Baca kedua teks secara berdampingan, lalu aktifkan sorotan temuan kaidah bila perlu.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowExpertHighlights((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-blue-300 bg-blue-50 text-blue-900 text-xs sm:text-sm font-semibold hover:bg-blue-100 cursor-pointer whitespace-nowrap self-start"
          >
            <Eye className="w-4 h-4" />
            {showExpertHighlights ? 'Sembunyikan Bedah Kaidah' : 'Tampilkan Bedah Kaidah'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Teks A */}
          <article className="rounded-2xl border border-blue-200 bg-white p-5 sm:p-6 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-xs font-bold text-orange-700">{COMPARISON_TEXTS.teksInovasi.label}</p>
              <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                {COMPARISON_TEXTS.teksInovasi.title}
              </h3>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {COMPARISON_TEXTS.teksInovasi.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {showExpertHighlights && (
              <div className="mt-4 pt-3 border-t border-blue-100 text-xs space-y-1.5 text-slate-700 bg-blue-50/70 rounded-xl p-3.5">
                <p>
                  <strong className="text-blue-800">Kata Kerja Mental:</strong>{' '}
                  {COMPARISON_TEXTS.teksInovasi.highlights.mental.join(', ')}
                </p>
                <p>
                  <strong className="text-orange-700">Konjungsi Temporal:</strong>{' '}
                  {COMPARISON_TEXTS.teksInovasi.highlights.temporal.join(', ')}
                </p>
                <p>
                  <strong className="text-slate-900">Kalimat Langsung:</strong>{' '}
                  {COMPARISON_TEXTS.teksInovasi.highlights.langsung.join(', ')}
                </p>
              </div>
            )}
          </article>

          {/* Teks B */}
          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500">{COMPARISON_TEXTS.teksUmum.label}</p>
              <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                {COMPARISON_TEXTS.teksUmum.title}
              </h3>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {COMPARISON_TEXTS.teksUmum.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {showExpertHighlights && (
              <div className="mt-4 pt-3 border-t border-slate-200 text-xs space-y-1.5 text-slate-700 bg-slate-50 rounded-xl p-3.5">
                <p>
                  <strong className="text-blue-800">Kata Kerja Mental:</strong>{' '}
                  {COMPARISON_TEXTS.teksUmum.highlights.mental.join(', ')}
                </p>
                <p>
                  <strong className="text-orange-700">Konjungsi Temporal:</strong>{' '}
                  {COMPARISON_TEXTS.teksUmum.highlights.temporal.join(', ')}
                </p>
                <p>
                  <strong className="text-slate-900">Kalimat Tidak Langsung:</strong>{' '}
                  {COMPARISON_TEXTS.teksUmum.highlights.tidakLangsung.join(', ')}
                </p>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* Tabel Perbandingan Interaktif */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Aktivitas 2: Tabel Perbandingan Interaktif
          </h2>
          <p className="text-sm text-slate-600">
            Tuliskan hasil pengamatanmu di tabel berikut, lalu bandingkan dengan pembahasan kunci
            analisis.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="py-3 px-4 font-bold text-slate-800 w-44">Aspek Kaidah</th>
                <th className="py-3 px-4 font-bold text-blue-800">Teks A (Berita Inovasi)</th>
                <th className="py-3 px-4 font-bold text-slate-700">Teks B (Berita Umum)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.key} className="align-top">
                  <td className="py-3 px-4 font-semibold text-slate-900">{row.aspect}</td>
                  <td className="py-3 px-4 space-y-2">
                    <textarea
                      rows={2}
                      value={notes.tableAnswers[row.key]?.inovasi || ''}
                      onChange={(e) => handleTableChange(row.key, 'inovasi', e.target.value)}
                      placeholder="Tulis temuanmu pada Teks A..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {notes.checked && (
                      <p className="text-xs text-blue-900 bg-blue-50 rounded-lg p-2.5 border border-blue-100">
                        <strong>Kunci Analisis:</strong> {row.expertInovasi}
                      </p>
                    )}
                  </td>
                  <td className="py-3 px-4 space-y-2">
                    <textarea
                      rows={2}
                      value={notes.tableAnswers[row.key]?.umum || ''}
                      onChange={(e) => handleTableChange(row.key, 'umum', e.target.value)}
                      placeholder="Tulis temuanmu pada Teks B..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {notes.checked && (
                      <p className="text-xs text-slate-800 bg-slate-100 rounded-lg p-2.5 border border-slate-200">
                        <strong>Kunci Analisis:</strong> {row.expertUmum}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="text-xs text-slate-500">
            Catatanmu otomatis tersimpan di peramban selama sesi belajar.
          </span>
          <button
            type="button"
            onClick={handleRevealComparison}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            {notes.checked ? 'Pembahasan Ditampilkan' : 'Bandingkan dengan Kunci Analisis'}
          </button>
        </div>
      </section>

      {/* Peta Konsep / Mind Map Analisis */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <GitBranch className="w-5 h-5 text-orange-600 shrink-0" />
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Aktivitas 3: Peta Konsep (Mind Map) Kesimpulan Analisis
            </h2>
            <p className="text-sm text-slate-600">
              Rumuskan kesimpulanmu tentang mengapa kaidah kebahasaan membuat berita inovasi lebih
              menghibur.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-2">
            <label className="text-xs font-bold text-blue-900 block">
              Cabang 1 · Ciri Bahasa Berita Inovasi
            </label>
            <textarea
              rows={3}
              value={notes.mindMapNodes.ciriInovasi}
              onChange={(e) => handleMindMapChange('ciriInovasi', e.target.value)}
              placeholder="Contoh: Menggunakan kata kerja mental & kutipan langsung ekspresif..."
              className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 space-y-2">
            <label className="text-xs font-bold text-orange-900 block">
              Cabang Utama · Kesimpulan Keduanya
            </label>
            <textarea
              rows={3}
              value={notes.mindMapNodes.kesimpulan}
              onChange={(e) => handleMindMapChange('kesimpulan', e.target.value)}
              placeholder="Contoh: Keduanya tetap faktual, namun berita inovasi membungkus fakta dengan alur kisah yang menghibur..."
              className="w-full rounded-lg border border-orange-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <label className="text-xs font-bold text-slate-800 block">
              Cabang 2 · Ciri Bahasa Berita Umum
            </label>
            <textarea
              rows={3}
              value={notes.mindMapNodes.ciriUmum}
              onChange={(e) => handleMindMapChange('ciriUmum', e.target.value)}
              placeholder="Contoh: Dominan kalimat tidak langsung, formal, dan ringkas..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>
      </section>

      {/* Kuis Pertemuan 4 */}
      <QuizSection
        quizId="p4"
        title="Kuis Formatif Pertemuan 4: Perbandingan Kebahasaan"
        questions={PERTEMUAN4_QUIZ}
      />
    </MeetingShell>
  );
}
