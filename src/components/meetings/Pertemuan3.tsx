import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { PageRoute } from '../../types/learning';
import { PERTEMUAN3_QUIZ } from '../../data/modulData';
import { MeetingShell } from '../MeetingShell';
import { OctaviaGuide } from '../OctaviaGuide';
import { GameBerburuKata } from '../games/AllGames';
import { QuizSection } from '../QuizSection';
import { YouTubeLearningPlayer } from '../YouTubeLearningPlayer';

const LANGUAGE_RULES = [
  {
    id: 'mental',
    title: 'Kata Kerja Mental',
    definition:
      'Verba yang mengekspresikan respons batin, proses berpikir, persepsi, atau perasaan seseorang terhadap suatu kejadian atau gagasan.',
    functionText:
      'Menghidupkan sisi emosional inovator dan mengajak pembaca ikut merasakan rasa kagum, heran, atau optimisme.',
    example: '"Banyak pengunjung mengagumi sepatu penghasil listrik itu dan berharap segera diproduksi massal."',
    explanation:
      'Kata "mengagumi" dan "berharap" bukan tindakan fisik yang tampak oleh mata, melainkan aktivitas batin dan perasaan.',
    keywords: ['mengagumi', 'berharap', 'membayangkan', 'meyakini', 'meragukan', 'menyimpulkan'],
  },
  {
    id: 'temporal',
    title: 'Konjungsi Temporal',
    definition:
      'Kata hubung yang menandai urutan waktu, kronologi peristiwa, atau tahapan uji coba inovasi.',
    functionText:
      'Merangkai alur kisah dari munculnya masalah, proses eksperimen, hingga keberhasilan inovasi agar enak diikuti.',
    example: '"Awalnya ia gagal tiga kali; setelah mengganti bahan baku, akhirnya prototipe bekerja stabil."',
    explanation:
      'Kata "awalnya", "setelah", dan "akhirnya" mengikat tahapan waktu secara logis.',
    keywords: ['awalnya', 'kemudian', 'setelah itu', 'sebelum', 'selama', 'hingga', 'akhirnya'],
  },
  {
    id: 'langsung',
    title: 'Kalimat Langsung',
    definition:
      'Kalimat yang mengutip ucapan asli narasumber atau inovator secara persis, ditandai tanda petik ganda ("...").',
    functionText:
      'Memberikan keaslian suara, ekspresi humor/semangat narasumber, dan bukti wawancara nyata.',
    example: '"Kami sempat dikira membuat mainan bebek di sungai!" ujar Bagas sambil tertawa.',
    explanation:
      'Tanda petik mengapit ucapan persis Bagas, diikuti keterangan penutur di belakangnya.',
    keywords: ['tanda petik ("...")', 'kata kerja pengiring: ujar, kata, tutur, seru'],
  },
  {
    id: 'tidak-langsung',
    title: 'Kalimat Tidak Langsung',
    definition:
      'Kalimat yang melaporkan kembali isi pernyataan narasumber tanpa tanda petik dan biasanya menggunakan kata tugas seperti bahwa atau agar.',
    functionText:
      'Menyampaikan inti keterangan atau data teknis narasumber secara ringkas dan mengalir.',
    example: 'Bagas menjelaskan bahwa timnya memanfaatkan panel surya bekas lampu taman.',
    explanation:
      'Ucapan diubah menjadi klausa isi yang diawali kata "bahwa" serta penyesuaian kata ganti ("kami" → "timnya").',
    keywords: ['bahwa', 'agar', 'untuk', 'perubahan kata ganti (saya → ia)'],
  },
  {
    id: 'pendukung',
    title: 'Unsur Kebahasaan Pendukung',
    definition:
      'Penggunaan kata baku yang komunikatif, keterangan waktu/tempat yang akurat, serta istilah teknologi/sains yang dijelaskan secara sederhana.',
    functionText:
      'Menjaga kualitas bahasa Indonesia yang baik sekaligus memastikan istilah ilmiah tetap menghibur dan mudah dimengerti pembaca.',
    example: '"Modul piezoelektrik—komponen pengubah tekanan pijakan menjadi listrik mini—diselipkan di sol sepatu."',
    explanation:
      'Istilah teknis tetap akurat, tetapi langsung diberi penjelasan singkat yang ramah bagi pembaca awam.',
    keywords: ['keterangan waktu & tempat', 'kata baku EYD V', 'penjelasan istilah populer'],
  },
];

const SENTENCE_CLASSIFICATION = [
  {
    id: 'sc-1',
    sentence: '"Jangan takut gagal saat merakit alat di bengkel sekolah," pesan Ibu Rina kepada tim riset.',
    type: 'Kalimat Langsung',
    note: 'Memakai tanda petik ganda ("...") yang mengutip ucapan persis Ibu Rina.',
  },
  {
    id: 'sc-2',
    sentence: 'Ketua tim menyatakan bahwa kompor biomassa tersebut mampu menghemat kayu bakar hingga 50 persen.',
    type: 'Kalimat Tidak Langsung',
    note: 'Tidak memakai tanda petik dan memakai kata penghubung "bahwa".',
  },
  {
    id: 'sc-3',
    sentence: 'Raka menuturkan, "Awalnya sensor ini selalu berbunyi saat mendeteksi bayangan daun."',
    type: 'Kalimat Langsung',
    note: 'Mengutip langsung kalimat pembicara dengan tanda koma dan tanda petik.',
  },
  {
    id: 'sc-4',
    sentence: 'Peneliti muda itu berharap agar pemerintah daerah mendukung pengujian alat penyaring air di pesisir.',
    type: 'Kalimat Tidak Langsung',
    note: 'Melaporkan harapan narasumber tanpa tanda petik dengan kata penghubung "agar".',
  },
];

export function Pertemuan3({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [activeRuleIdx, setActiveRuleIdx] = useState(0);
  const [sentenceChoices, setSentenceChoices] = useState<Record<string, string>>({});
  const [sentenceChecked, setSentenceChecked] = useState(false);

  const activeRule = LANGUAGE_RULES[activeRuleIdx];
  const sentenceCorrect = SENTENCE_CLASSIFICATION.filter(
    (s) => sentenceChoices[s.id] === s.type
  ).length;

  return (
    <MeetingShell meetingId={3} onNavigate={onNavigate}>
      <OctaviaGuide
        mood="menulis"
        title="Pertemuan 3 · Kaidah Kebahasaan Berita Inovasi"
        message="Mengapa ada berita yang terasa kaku, sementara berita lainnya terasa hidup dan seru dibaca? Rahasianya ada pada kaidah kebahasaan! Yuk pelajari kata kerja mental, konjungsi temporal, kalimat langsung, dan kalimat tidak langsung."
      />

      {/* Video Pembelajaran Pertemuan 3 */}
      <YouTubeLearningPlayer
        defaultVideoId="vid-p3-p4"
        heading="Video Pembelajaran: Struktur & Kaidah Kebahasaan Berita Inovasi"
        subtitle="Simak penjelasan video YouTube mengenai struktur dan unsur kebahasaan berita inovasi kelas XI sebelum berburu kata."
      />

      {/* Infografis & Kartu Konsep Kaidah Kebahasaan */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Peta Konsep Kaidah Kebahasaan Berita Inovasi
          </h2>
          <p className="text-sm text-slate-600">
            Pilih masing-masing kaidah untuk melihat pengertian, fungsi, contoh kalimat, dan
            penjelasannya.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {LANGUAGE_RULES.map((rule, idx) => (
            <button
              key={rule.id}
              type="button"
              onClick={() => setActiveRuleIdx(idx)}
              className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeRuleIdx === idx
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400'
              }`}
            >
              {idx + 1}. {rule.title}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">{activeRule.title}</h3>
            <div className="space-y-1">
              <p className="text-xs font-bold text-blue-800">Pengertian</p>
              <p className="text-sm text-slate-800 leading-relaxed">{activeRule.definition}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-orange-700">Fungsi dalam Berita Inovasi</p>
              <p className="text-sm text-slate-800 leading-relaxed">{activeRule.functionText}</p>
            </div>
            <div className="pt-2">
              <p className="text-xs font-bold text-slate-600 mb-1.5">Penanda / Contoh Kata Kunci:</p>
              <p className="text-xs font-mono text-blue-900 bg-white border border-blue-100 rounded-lg px-3 py-2">
                {activeRule.keywords.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 flex flex-col justify-center">
            <p className="text-xs font-bold text-orange-700">Contoh Kalimat & Penjelasan</p>
            <p className="text-sm sm:text-base font-medium text-slate-900 italic leading-relaxed bg-orange-50/70 rounded-lg p-3 border border-orange-100">
              {activeRule.example}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              <strong>Analisis:</strong> {activeRule.explanation}
            </p>
          </div>
        </div>
      </section>

      {/* Gim Berburu Kata */}
      <GameBerburuKata />

      {/* Latihan Mengategorikan Kalimat Langsung vs Tidak Langsung */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Latihan Membedakan Kalimat Langsung & Tidak Langsung
          </h2>
          <p className="text-sm text-slate-600">
            Kategorikan setiap kutipan wawancara berikut ke dalam Kalimat Langsung atau Kalimat Tidak
            Langsung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SENTENCE_CLASSIFICATION.map((item) => {
            const picked = sentenceChoices[item.id];
            const isRight = picked === item.type;
            return (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <p className="text-sm text-slate-900 leading-relaxed">{item.sentence}</p>
                <div className="grid grid-cols-2 gap-2">
                  {(['Kalimat Langsung', 'Kalimat Tidak Langsung'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={sentenceChecked}
                      onClick={() => setSentenceChoices((p) => ({ ...p, [item.id]: opt }))}
                      className={`py-2 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                        sentenceChecked
                          ? opt === item.type
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                            : picked === opt
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-200 bg-white text-slate-400'
                          : picked === opt
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {sentenceChecked && (
                  <p className={`text-xs ${isRight ? 'text-emerald-700' : 'text-rose-700'}`}>
                    <strong>{isRight ? 'Benar!' : `Seharusnya ${item.type}.`}</strong> {item.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          {sentenceChecked ? (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-blue-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Skor Kategori Kalimat: {sentenceCorrect}/{SENTENCE_CLASSIFICATION.length} benar
            </span>
          ) : (
            <span className="text-xs text-slate-500">
              Terpilih {Object.keys(sentenceChoices).length}/{SENTENCE_CLASSIFICATION.length}
            </span>
          )}

          {!sentenceChecked ? (
            <button
              type="button"
              disabled={Object.keys(sentenceChoices).length < SENTENCE_CLASSIFICATION.length}
              onClick={() => setSentenceChecked(true)}
              className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
            >
              Periksa Kategorisasi
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSentenceChoices({});
                setSentenceChecked(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Ulangi
            </button>
          )}
        </div>
      </section>

      {/* Kuis Evaluasi Pertemuan 3 */}
      <QuizSection
        quizId="p3"
        title="Kuis Formatif Pertemuan 3: Kaidah Kebahasaan"
        questions={PERTEMUAN3_QUIZ}
      />
    </MeetingShell>
  );
}
