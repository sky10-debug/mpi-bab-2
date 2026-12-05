import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { PageRoute } from '../../types/learning';
import { PERTEMUAN2_QUIZ } from '../../data/modulData';
import { MeetingShell } from '../MeetingShell';
import { OctaviaGuide } from '../OctaviaGuide';
import { GameDetektifBerita } from '../games/AllGames';
import { QuizSection } from '../QuizSection';
import { YouTubeLearningPlayer } from '../YouTubeLearningPlayer';

const W5H1_CARDS = [
  {
    key: 'What (Apa)',
    question: 'Apa inovasi atau peristiwa yang diberitakan?',
    roleInInnovation: 'Menjelaskan nama karya, bentuk terobosan, dan keunggulan utamanya.',
    example: '"PanduLangkah", tongkat pintar pendeteksi rintangan bagi penyandang tunanetra.',
  },
  {
    key: 'Who (Siapa)',
    question: 'Siapa pencipta, tokoh, atau pihak yang terlibat?',
    roleInInnovation: 'Mengenalkan inovator (pelajar, warga, peneliti) beserta penerima manfaatnya.',
    example: 'Tiga siswa SMK Bintang Harapan: Raka, Nadia, dan Bagas.',
  },
  {
    key: 'When (Kapan)',
    question: 'Kapan inovasi diluncurkan, diuji, atau mulai digunakan?',
    roleInInnovation: 'Memberikan kepastian aktualitas waktu peristiwa atau masa riset.',
    example: 'Sabtu, 14 November 2026.',
  },
  {
    key: 'Where (Di mana)',
    question: 'Di mana inovasi dibuat atau diperkenalkan?',
    roleInInnovation: 'Menunjukkan konteks lokal atau lokasi kegiatan berlangsung.',
    example: 'Aula Balai Kota Malang.',
  },
  {
    key: 'Why (Mengapa)',
    question: 'Mengapa inovasi ini diciptakan?',
    roleInInnovation: 'Mengungkap masalah nyata atau empati yang mendorong lahirnya ide.',
    example: 'Prihatin melihat penyandang tunanetra kesulitan menghindari genangan di trotoar.',
  },
  {
    key: 'How (Bagaimana)',
    question: 'Bagaimana cara kerja atau proses pembuatannya?',
    roleInInnovation: 'Menguraikan mekanisme alat secara sederhana dan menarik agar mudah dipahami.',
    example: 'Sensor ultrasonik memancarkan gelombang dan menggetarkan gagang saat ada objek 1,5 m.',
  },
];

const QA_MATCH_ITEMS = [
  {
    id: 'qa-1',
    prompt: 'Pertanyaan: Siapakah inovator yang mengembangkan PanduLangkah?',
    options: [
      'Raka Pratama, Nadia Putri, dan Bagas Wijaya (siswa SMK Bintang Harapan)',
      'Dinas Perhubungan Kota Malang bersama kontraktor jalan',
      'Komunitas pesepeda listrik Surabaya',
    ],
    correct: 'Raka Pratama, Nadia Putri, dan Bagas Wijaya (siswa SMK Bintang Harapan)',
  },
  {
    id: 'qa-2',
    prompt: 'Pertanyaan: Mengapa alat tersebut penting dibuat?',
    options: [
      'Untuk menghias aula balai kota saat pameran akhir tahun',
      'Membantu penyandang tunanetra menghindari genangan air dan rintangan rendah di trotoar',
      'Menggantikan seluruh lampu penerangan jalan di kota',
    ],
    correct: 'Membantu penyandang tunanetra menghindari genangan air dan rintangan rendah di trotoar',
  },
  {
    id: 'qa-3',
    prompt: 'Pertanyaan: Bagaimana cara alat memberi tahu pengguna saat ada penghalang?',
    options: [
      'Mengirimkan pesan singkat ke ponsel petugas',
      'Mengirim sinyal ke motor getar di pegangan tangan disertai bunyi bip lembut',
      'Menyalakan lampu sorot merah berkedip ke langit',
    ],
    correct: 'Mengirim sinyal ke motor getar di pegangan tangan disertai bunyi bip lembut',
  },
];

export function Pertemuan2({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [selectedCard, setSelectedCard] = useState(0);
  const [qaAnswers, setQaAnswers] = useState<Record<string, string>>({});
  const [qaChecked, setQaChecked] = useState(false);

  const activeInfo = W5H1_CARDS[selectedCard];
  const qaCorrectCount = QA_MATCH_ITEMS.filter((i) => qaAnswers[i.id] === i.correct).length;

  return (
    <MeetingShell meetingId={2} onNavigate={onNavigate}>
      <OctaviaGuide
        mood="detektif"
        title="Pertemuan 2 · Detektif Unsur 5W+1H"
        message="Sekarang kenakan topi detektifmu! Sebuah berita inovasi yang menghibur tetap harus berdiri di atas enam tiang fakta: What, Who, When, Where, Why, dan How (ADIKSIMBA). Yuk klik diagram 5W+1H dan pecahkan kasus di teks berita!"
      />

      {/* Video Pembelajaran Pertemuan 2 */}
      <YouTubeLearningPlayer
        defaultVideoId="vid-p1-p2"
        heading="Video Pembelajaran: Unsur-Unsur Berita 5W+1H"
        subtitle="Tonton penjelasan visual mengenai penggalian unsur What, Who, Where, When, Why, dan How pada teks berita inovasi."
      />

      {/* Materi Visual Interaktif 5W+1H */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Eksplorasi Visual Unsur Berita 5W+1H (ADIKSIMBA)
          </h2>
          <p className="text-sm text-slate-600">
            Klik setiap tombol unsur untuk melihat fungsi spesifiknya dalam berita inovasi.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {W5H1_CARDS.map((card, idx) => (
            <button
              key={card.key}
              type="button"
              onClick={() => setSelectedCard(idx)}
              className={`rounded-xl border px-3 py-3 text-left transition-colors cursor-pointer ${
                selectedCard === idx
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400'
              }`}
            >
              <span className="font-display font-bold text-sm block">{card.key}</span>
              <span
                className={`text-xs block mt-0.5 ${
                  selectedCard === idx ? 'text-blue-100' : 'text-slate-500'
                }`}
              >
                Klik untuk detail
              </span>
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-orange-700">Pertanyaan Kunci</span>
            <p className="font-display font-bold text-slate-900 text-base">{activeInfo.question}</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-blue-800">Peran dalam Berita Inovasi</span>
            <p className="text-sm text-slate-700 leading-relaxed">{activeInfo.roleInInnovation}</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-700">Contoh dalam Teks</span>
            <p className="text-sm text-slate-800 italic leading-relaxed">{activeInfo.example}</p>
          </div>
        </div>
      </section>

      {/* Gim Detektif Berita: Menandai Unsur 5W+1H langsung pada teks */}
      <GameDetektifBerita />

      {/* Aktivitas Mencocokkan Pertanyaan dengan Jawaban 5W+1H */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Latihan Mencocokkan Pertanyaan & Jawaban 5W+1H
          </h2>
          <p className="text-sm text-slate-600">
            Berdasarkan teks berita &ldquo;PanduLangkah&rdquo; di atas, pasangkan pertanyaan dengan
            jawaban faktual yang tepat.
          </p>
        </div>

        <div className="space-y-4">
          {QA_MATCH_ITEMS.map((item) => {
            const picked = qaAnswers[item.id];
            const isRight = picked === item.correct;
            return (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">{item.prompt}</p>
                <div className="space-y-2">
                  {item.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={qaChecked}
                      onClick={() => setQaAnswers((p) => ({ ...p, [item.id]: opt }))}
                      className={`w-full text-left rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer ${
                        qaChecked
                          ? opt === item.correct
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium'
                            : picked === opt
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-200 bg-white text-slate-500'
                          : picked === opt
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {qaChecked && (
                  <p className={`text-xs font-semibold ${isRight ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {isRight ? 'Cocok! Jawaban sesuai fakta teks.' : `Jawaban tepat: ${item.correct}`}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          {qaChecked ? (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-blue-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Skor Pencocokan: {qaCorrectCount}/{QA_MATCH_ITEMS.length} benar
            </span>
          ) : (
            <span className="text-xs text-slate-500">
              Terjawab {Object.keys(qaAnswers).length}/{QA_MATCH_ITEMS.length}
            </span>
          )}

          {!qaChecked ? (
            <button
              type="button"
              disabled={Object.keys(qaAnswers).length < QA_MATCH_ITEMS.length}
              onClick={() => setQaChecked(true)}
              className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
            >
              Periksa Pencocokan
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQaAnswers({});
                setQaChecked(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Ulangi
            </button>
          )}
        </div>
      </section>

      {/* Kuis Evaluasi Pertemuan 2 */}
      <QuizSection
        quizId="p2"
        title="Kuis Formatif Pertemuan 2: Unsur Berita 5W+1H"
        questions={PERTEMUAN2_QUIZ}
      />
    </MeetingShell>
  );
}
