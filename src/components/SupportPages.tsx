import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  HelpCircle,
  Layers,
  Library,
  Search,
} from 'lucide-react';
import { PageRoute } from '../types/learning';
import {
  GLOSSARY_ITEMS,
  LEARNING_REFERENCES,
  MEETINGS_META,
} from '../data/modulData';
import { OctaviaGuide } from './OctaviaGuide';

export function GlossaryPage({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('Semua');

  const categories = [
    'Semua',
    'Konsep Berita',
    'Unsur & Struktur',
    'Kaidah Kebahasaan',
    'Produksi & Penyajian',
  ];

  const filtered = GLOSSARY_ITEMS.filter((item) => {
    const matchCat = category === 'Semua' || item.category === category;
    const matchQuery =
      item.term.toLowerCase().includes(query.toLowerCase()) ||
      item.definition.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Kamus Mini Bahasa Indonesia Bab 2</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <BookMarked className="w-7 h-7 text-orange-600" />
            Glosarium Istilah Jurnalistik
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Beranda
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari istilah (misalnya: kata kerja mental, teras berita, 5W+1H)..."
            className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div key={item.term} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
            <div className="text-xs font-semibold text-orange-700">{item.category}</div>
            <h2 className="font-display text-lg font-bold text-slate-900">{item.term}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{item.definition}</p>
            <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 border border-slate-100">
              <strong>Contoh:</strong> {item.example}
            </p>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Istilah yang kamu cari tidak ditemukan. Coba kata kunci lain!
          </div>
        )}
      </div>
    </div>
  );
}

export function RingkasanPage({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-orange-700">Intisari Pembelajaran 6 Pertemuan</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <Layers className="w-7 h-7 text-blue-700" />
            Ringkasan Materi Bab 2
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Beranda
        </button>
      </div>

      <div className="space-y-4">
        {MEETINGS_META.map((m) => (
          <div key={m.id} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-blue-700">
                  Pertemuan {m.id} · {m.duration}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900">{m.shortTitle}</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(m.route)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-800 text-xs font-semibold hover:bg-blue-100 cursor-pointer"
              >
                Buka Materi
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {m.summaryPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-orange-600 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PetunjukPage({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Panduan Siswa & Guru</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <HelpCircle className="w-7 h-7 text-orange-600" />
            Petunjuk Penggunaan Media
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Ke Beranda Belajar
        </button>
      </div>

      <OctaviaGuide
        mood="sapa"
        title="Cara Menggunakan Laboratorium Berita Inovasi"
        message="Media ini dapat langsung kamu gunakan tanpa perlu login atau mendaftar akun. Seluruh jawaban latihan, draf tulisan di Studio Jurnalistik, serta esai reflektif tersimpan otomatis di peramban perangkatmu!"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-slate-900">1. Alur Belajar Urut</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Mulailah dari menu <strong>Apersepsi & Asesmen Diagnostik</strong> untuk latihan fokus
            dan pemetaan awal, lalu ikuti <strong>Pertemuan 1 sampai Pertemuan 6</strong> secara
            berurutan menggunakan tombol navigasi di bagian bawah tiap halaman.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-slate-900">2. Arena 5 Gim & Kuis</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Setiap gim dan kuis memeriksa jawabanmu secara otomatis dan langsung menampilkan
            pembahasan. Kamu dapat mengulang kuis maupun gim kapan saja untuk meraih skor optimal
            dan mengumpulkan seluruh lencana digital.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-slate-900">3. Studio Jurnalistik & Panggung Berita</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Pada Pertemuan 5, susun draf berita inovasimu (target ≥ 500 kata) dan unduh hasilnya
            sebagai file <code>.txt</code>. Pada Pertemuan 6, latih presentasimu dengan timer &
            kartu isyarat serta tulis esai reflektif 200–300 kata.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-slate-900">4. Evaluasi & Penilaian Guru</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Buka menu <strong>Evaluasi</strong> untuk melihat rangkuman skor latihan dan daftar materi
            yang perlu diulang. Guru dapat menggunakan Panel Rubrik Sumatif di bagian bawah halaman
            Evaluasi untuk menilai Produk, Presentasi, dan Esai Reflektif.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ReferensiPage({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-orange-700">Rujukan Kurikulum & Kebahasaan</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <Library className="w-7 h-7 text-blue-700" />
            Sumber Belajar & Referensi
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Beranda
        </button>
      </div>

      <div className="space-y-3">
        {LEARNING_REFERENCES.map((ref, idx) => (
          <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
            <p className="text-xs font-semibold text-blue-700">{ref.type}</p>
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
              {ref.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{ref.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
