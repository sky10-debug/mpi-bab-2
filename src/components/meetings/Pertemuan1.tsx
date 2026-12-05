import React, { useState } from 'react';
import { CheckCircle2, FileText, Film, LayoutGrid, RotateCcw } from 'lucide-react';
import { PageRoute } from '../../types/learning';
import { INNOVATION_GALLERY, PERTEMUAN1_QUIZ } from '../../data/modulData';
import { MeetingShell } from '../MeetingShell';
import { OctaviaGuide } from '../OctaviaGuide';
import { InnovationIllustration } from '../Illustrations';
import { GameBeritaAtauBukan } from '../games/AllGames';
import { QuizSection } from '../QuizSection';
import { YouTubeLearningPlayer } from '../YouTubeLearningPlayer';

const CHARACTERISTIC_GROUPING = [
  {
    id: 'cg-1',
    quote: '"Bermodal dua pot gerabah dan pasir basah, lemari pendingin alami ini menjaga sayuran segar hingga seminggu tanpa listrik."',
    answer: 'Berdampak Sosial & Solutif',
  },
  {
    id: 'cg-2',
    quote: '"Lupakan gunting saat menyeduh mi: bungkus bumbunya bisa ikut kamu makan karena terbuat dari rumput laut!"',
    answer: 'Bahasa Segar & Menghibur',
  },
  {
    id: 'cg-3',
    quote: '"Berdasarkan uji coba laboratorium sekolah selama 30 hari, filter tempurung kelapa menurunkan kekeruhan air sebesar 78%."',
    answer: 'Faktual & Terverifikasi',
  },
  {
    id: 'cg-4',
    quote: '"Perahu robot kuning bertenaga matahari ini bergerak sendiri menyusuri sungai untuk memungut botol plastik."',
    answer: 'Unik & Mengandung Kebaruan',
  },
];

const CHAR_CATEGORIES = [
  'Unik & Mengandung Kebaruan',
  'Berdampak Sosial & Solutif',
  'Bahasa Segar & Menghibur',
  'Faktual & Terverifikasi',
];

export function Pertemuan1({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [galleryFormat, setGalleryFormat] = useState<'teks' | 'infografis' | 'video'>('teks');
  const [groupChoices, setGroupChoices] = useState<Record<string, string>>({});
  const [groupChecked, setGroupChecked] = useState(false);

  const allGrouped = CHARACTERISTIC_GROUPING.every((c) => groupChoices[c.id]);
  const groupScore = CHARACTERISTIC_GROUPING.filter(
    (c) => groupChoices[c.id] === c.answer
  ).length;

  return (
    <MeetingShell meetingId={1} onNavigate={onNavigate}>
      <OctaviaGuide
        mood="sapa"
        title="Pertemuan 1 · Mengenali Berita Inovasi"
        message="Halo jurnalis muda! Di pertemuan pertama ini, kita akan membedah apa itu berita inovasi yang menghibur. Berbeda dari berita biasa yang sering terasa kaku, berita inovasi mengajak pembaca terinspirasi sekaligus tersenyum kagum pada karya kreatif di sekitar kita!"
        tip="Pilih mode tampilan Teks, Infografis, atau Skrip Video di galeri sesuai gaya belajarmu, lalu selesaikan gim dan kuis di bawah."
      />

      {/* Materi Konsep Inti */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Pengertian Berita & Inovasi
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-blue-800">Berita</strong> adalah laporan faktual mengenai suatu
            peristiwa, gagasan, atau temuan aktual yang penting dan menarik untuk diketahui publik.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-orange-700">Inovasi</strong> adalah pembaruan atau penciptaan
            produk, teknologi, layanan, maupun gagasan sosial yang menawarkan solusi baru serta nilai
            tambah bagi kehidupan masyarakat.
          </p>
          <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-sm text-slate-800">
            <strong>Berita Inovasi yang Menghibur</strong> memadukan akurasi fakta jurnalistik
            dengan cara bercerita yang ringan, humanis, kreatif, dan memancing rasa ingin tahu tanpa
            mengurangi kebenaran data.
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Karakteristik Berita Inovasi yang Menghibur
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li>
              <strong className="text-blue-800">1. Mengandung Kebaruan & Solusi:</strong> Mengangkat
              ide segar, teknologi tepat guna, atau inovasi lokal yang memecahkan masalah nyata.
            </li>
            <li>
              <strong className="text-blue-800">2. Tetap Faktual & Kredibel:</strong> Data berasal
              dari pengamatan, uji coba, atau wawancara langsung dengan inovator.
            </li>
            <li>
              <strong className="text-blue-800">3. Sudut Pandang Humanis (Human Interest):</strong>{' '}
              Menyorot kisah perjuangan, kegagalan lucu, hingga momen keberhasilan penemu.
            </li>
            <li>
              <strong className="text-blue-800">4. Bahasa Komunikatif & Menghibur:</strong>{' '}
              Memakai analogi akrab agar konsep ilmiah terasa seru dan mudah dipahami pembaca SMA.
            </li>
          </ul>
        </div>
      </section>

      {/* Video Pembelajaran Pertemuan 1 */}
      <YouTubeLearningPlayer
        defaultVideoId="vid-p1-p2"
        heading="Video Pembelajaran: Karakteristik Berita Inovasi yang Menghibur"
        subtitle="Putar video pembelajaran YouTube berikut untuk memperdalam pemahaman tentang ciri berita inovasi dan unsur 5W+1H."
      />

      {/* Tabel Perbedaan Berita Inovasi vs Berita Umum */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Perbedaan Berita Inovasi dan Berita Umum
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-800">
                <th className="py-3 px-4 font-bold">Aspek Pembanding</th>
                <th className="py-3 px-4 font-bold text-blue-800">Berita Inovasi yang Menghibur</th>
                <th className="py-3 px-4 font-bold text-slate-700">Berita Umum (Hard News)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-3 px-4 font-semibold">Fokus Utama</td>
                <td className="py-3 px-4">Penemuan baru, solusi kreatif, dan dampaknya.</td>
                <td className="py-3 px-4">Peristiwa harian, kebijakan resmi, lalu lintas, atau konflik.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold">Gaya Bahasa</td>
                <td className="py-3 px-4">Lugas namun segar, imajinatif, menggunakan analogi akrab.</td>
                <td className="py-3 px-4">Formal, sangat ringkas, dan bernada laporan netral.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold">Efek bagi Pembaca</td>
                <td className="py-3 px-4">Terinformasi, terhibur, dan terinspirasi mencoba/berkarya.</td>
                <td className="py-3 px-4">Mengetahui informasi atau peringatan peristiwa terbaru.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold">Contoh Kehidupan Sehari-hari</td>
                <td className="py-3 px-4">Pelajar mengolah kulit pisang jadi baterai ramah lingkungan.</td>
                <td className="py-3 px-4">Laporan perbaikan jalan protokol akibat hujan deras.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Aktivitas 1: Galeri Inovasi Multi-Format (Diferensiasi Konten) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Aktivitas 1: Galeri Contoh Berita Inovasi (Pilih Format Belajarmu)
            </h2>
            <p className="text-sm text-slate-600">
              Amati contoh inovasi dalam format Teks Berita, Infografis Fakta, atau Naskah Video.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 self-start">
            <button
              type="button"
              onClick={() => setGalleryFormat('teks')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                galleryFormat === 'teks'
                  ? 'bg-white text-blue-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Teks Berita
            </button>
            <button
              type="button"
              onClick={() => setGalleryFormat('infografis')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                galleryFormat === 'infografis'
                  ? 'bg-white text-blue-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Infografis
            </button>
            <button
              type="button"
              onClick={() => setGalleryFormat('video')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                galleryFormat === 'video'
                  ? 'bg-white text-blue-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Skrip Video
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {INNOVATION_GALLERY.map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <InnovationIllustration id={item.id} />
              <div className="text-xs font-semibold text-orange-700">{item.category}</div>
              <h3 className="font-display text-lg font-bold text-slate-900">{item.name}</h3>

              {galleryFormat === 'teks' && (
                <div className="space-y-2 text-sm text-slate-700">
                  <p className="italic">&ldquo;{item.storySnippet}&rdquo;</p>
                  <p className="text-xs text-slate-600">
                    <strong>Daya hibur:</strong> {item.whyEntertaining}
                  </p>
                </div>
              )}

              {galleryFormat === 'infografis' && (
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {item.infographicFacts.map((f, i) => (
                    <li key={i} className="rounded-lg bg-white border border-slate-200 px-3 py-2">
                      <strong className="text-blue-700 mr-1.5">Fakta #{i + 1}:</strong>
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              {galleryFormat === 'video' && (
                <div className="rounded-lg bg-slate-900 text-slate-100 p-3.5 text-xs sm:text-sm space-y-1.5">
                  <span className="font-mono text-orange-400 text-xs block">
                    Simulasi Cuplikan Video Berita
                  </span>
                  <p>{item.videoScriptLine}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Aktivitas 2: Gim Berita Inovasi atau Bukan */}
      <GameBeritaAtauBukan />

      {/* Aktivitas 3: Mengelompokkan Karakteristik Berita */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Aktivitas 3: Kelompokkan Kutipan Berdasarkan Karakteristiknya
          </h2>
          <p className="text-sm text-slate-600">
            Tentukan karakteristik berita inovasi yang paling menonjol pada setiap kutipan berikut.
          </p>
        </div>

        <div className="space-y-4">
          {CHARACTERISTIC_GROUPING.map((item, i) => {
            const picked = groupChoices[item.id] || '';
            const isCorrect = picked === item.answer;
            return (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <p className="text-sm font-medium text-slate-900">
                  {i + 1}. {item.quote}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {CHAR_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      disabled={groupChecked}
                      onClick={() => setGroupChoices((p) => ({ ...p, [item.id]: cat }))}
                      className={`text-left px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        groupChecked
                          ? cat === item.answer
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                            : picked === cat
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-200 bg-white text-slate-400'
                          : picked === cat
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                {groupChecked && (
                  <p className={`text-xs font-semibold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {isCorrect
                      ? 'Benar! Kutipan tersebut mencerminkan karakteristik tersebut.'
                      : `Kurang tepat. Jawaban yang sesuai: ${item.answer}.`}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          {groupChecked ? (
            <div className="flex items-center gap-3 text-sm font-bold text-blue-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>
                Skor Pengelompokan: {groupScore}/{CHARACTERISTIC_GROUPING.length} benar
              </span>
            </div>
          ) : (
            <span className="text-xs text-slate-500">
              Terpilih {Object.keys(groupChoices).length}/{CHARACTERISTIC_GROUPING.length}
            </span>
          )}

          {!groupChecked ? (
            <button
              type="button"
              disabled={!allGrouped}
              onClick={() => setGroupChecked(true)}
              className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
            >
              Periksa Pengelompokan
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setGroupChoices({});
                setGroupChecked(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Ulangi
            </button>
          )}
        </div>
      </section>

      {/* Kuis Singkat Pertemuan 1 */}
      <QuizSection
        quizId="p1"
        title="Kuis Formatif Pertemuan 1: Mengenali Berita Inovasi"
        questions={PERTEMUAN1_QUIZ}
      />
    </MeetingShell>
  );
}
