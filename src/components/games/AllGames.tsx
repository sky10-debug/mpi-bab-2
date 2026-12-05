import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Link2,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  BERBURU_KATA_PARAGRAPH,
  DETECTIVE_ARTICLE,
  GAME_BERITA_BUKAN_ITEMS,
  GAME_PASANGKAN_PAIRS,
  GAME_TANTANGAN_REPORTER_CHALLENGE,
} from '../../data/modulData';
import { useProgress } from '../../context/ProgressContext';

/* ==========================================================================
   GIM 1: DETEKTIF BERITA (Identifikasi 5W+1H dalam Teks Berita Inovasi)
   ========================================================================== */
const W5H1_ELEMENTS = [
  { key: 'WHAT', label: 'What (Apa)', color: 'bg-blue-100 text-blue-900 border-blue-400' },
  { key: 'WHO', label: 'Who (Siapa)', color: 'bg-orange-100 text-orange-900 border-orange-400' },
  { key: 'WHEN', label: 'When (Kapan)', color: 'bg-emerald-100 text-emerald-900 border-emerald-400' },
  { key: 'WHERE', label: 'Where (Di mana)', color: 'bg-amber-100 text-amber-950 border-amber-400' },
  { key: 'WHY', label: 'Why (Mengapa)', color: 'bg-indigo-100 text-indigo-900 border-indigo-400' },
  { key: 'HOW', label: 'How (Bagaimana)', color: 'bg-cyan-100 text-cyan-900 border-cyan-400' },
] as const;

type ElementKey = (typeof W5H1_ELEMENTS)[number]['key'];

export function GameDetektifBerita() {
  const { saveGameScore, progress } = useProgress();
  const [activeElement, setActiveElement] = useState<ElementKey>('WHAT');
  const [assignments, setAssignments] = useState<Record<ElementKey, string | null>>({
    WHAT: null,
    WHO: null,
    WHEN: null,
    WHERE: null,
    WHY: null,
    HOW: null,
  });
  const [checked, setChecked] = useState(false);

  const handleSegmentClick = (segId: string) => {
    if (checked) return;
    setAssignments((prev) => ({
      ...prev,
      [activeElement]: prev[activeElement] === segId ? null : segId,
    }));
  };

  const targetSegments = DETECTIVE_ARTICLE.segments.filter((s) => s.element);
  const correctCount = W5H1_ELEMENTS.filter((el) => {
    const chosenSegId = assignments[el.key];
    const targetSeg = targetSegments.find((s) => s.element === el.key);
    return targetSeg && chosenSegId === targetSeg.id;
  }).length;

  const score = Math.round((correctCount / 6) * 100);
  const allAssigned = W5H1_ELEMENTS.every((el) => assignments[el.key] !== null);

  const handleCheck = () => {
    setChecked(true);
    saveGameScore('detektif-berita', score);
  };

  const handleReset = () => {
    setAssignments({
      WHAT: null,
      WHO: null,
      WHEN: null,
      WHERE: null,
      WHY: null,
      HOW: null,
    });
    setChecked(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
            <Search className="w-5 h-5 text-orange-600" />
            Gim 1: Detektif Berita (5W+1H)
          </h3>
          <p className="text-sm text-slate-600">
            Pilih satu unsur 5W+1H di bawah, lalu klik potongan kalimat yang sesuai pada teks berita.
          </p>
        </div>
        <span className="text-xs font-semibold text-blue-800 tabular-nums whitespace-nowrap">
          Skor Terbaik: {progress.gameScores['detektif-berita']}/100
        </span>
      </div>

      {/* Pemilih Unsur */}
      <div className="flex flex-wrap gap-2">
        {W5H1_ELEMENTS.map((el) => {
          const isSelected = activeElement === el.key;
          const isFilled = assignments[el.key] !== null;
          return (
            <button
              key={el.key}
              type="button"
              onClick={() => setActiveElement(el.key)}
              className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'ring-2 ring-blue-700 ' + el.color
                  : isFilled
                  ? el.color
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
              }`}
            >
              {el.label} {isFilled ? '✓' : ''}
            </button>
          );
        })}
      </div>

      {/* Teks Berita Interaktif */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
        <h4 className="font-display text-lg font-bold text-slate-900 leading-snug">
          {DETECTIVE_ARTICLE.headline}
        </h4>
        <p className="text-xs sm:text-sm text-slate-600 italic">{DETECTIVE_ARTICLE.subheadline}</p>

        <div className="pt-2 text-sm sm:text-base leading-loose text-slate-800">
          {DETECTIVE_ARTICLE.segments.map((seg) => {
            const assignedEl = (Object.keys(assignments) as ElementKey[]).find(
              (k) => assignments[k] === seg.id
            );
            const elMeta = W5H1_ELEMENTS.find((e) => e.key === assignedEl);

            let highlightClass = 'hover:bg-blue-100/70 rounded px-1 py-0.5 transition-colors';
            if (checked && seg.element) {
              const matched = assignments[seg.element] === seg.id;
              highlightClass = matched
                ? 'bg-emerald-100 border-b-2 border-emerald-600 text-emerald-950 rounded px-1 py-0.5'
                : 'bg-amber-100 border-b-2 border-amber-500 text-slate-900 rounded px-1 py-0.5';
            } else if (elMeta) {
              highlightClass = `${elMeta.color} border rounded px-1.5 py-0.5 font-medium`;
            }

            return (
              <button
                key={seg.id}
                type="button"
                onClick={() => handleSegmentClick(seg.id)}
                className={`inline text-left cursor-pointer ${highlightClass}`}
              >
                {seg.text}
                {elMeta && !checked && (
                  <span className="ml-1 text-[11px] font-mono font-bold">[{elMeta.key}]</span>
                )}
                {checked && seg.element && (
                  <span className="ml-1 text-[11px] font-mono font-bold text-blue-800">
                    [Kunci: {seg.element}]
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Aksi & Hasil */}
      {!checked ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Ditandai: {(Object.values(assignments) as (string | null)[]).filter(Boolean).length}/6 unsur
          </span>
          <button
            type="button"
            disabled={!allAssigned}
            onClick={handleCheck}
            className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
          >
            Periksa Analisis 5W+1H
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-bold text-blue-900">
                Skor Detektif Berita: <span className="tabular-nums">{score}/100</span> ({correctCount}/6 unsur tepat)
              </p>
              <p className="text-xs text-slate-700">
                {score === 100
                  ? 'Hebat! Seluruh unsur 5W+1H berhasil kamu temukan dengan akurat.'
                  : 'Perhatikan kunci jawaban berwarna kuning/hijau pada teks dan pembahasannya di bawah ini.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-300 bg-white text-blue-800 text-sm font-semibold hover:bg-blue-100 cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Main Lagi
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {targetSegments.map((seg) => (
              <div key={seg.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="font-bold text-blue-800">{seg.element}:</span>{' '}
                <span className="text-slate-700">{seg.note}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   GIM 2: BERITA INOVASI ATAU BUKAN?
   ========================================================================== */
export function GameBeritaAtauBukan() {
  const { saveGameScore, progress } = useProgress();
  const [choices, setChoices] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState(false);

  const allAnswered = GAME_BERITA_BUKAN_ITEMS.every((item) => choices[item.id] !== undefined);
  const correctCount = GAME_BERITA_BUKAN_ITEMS.filter(
    (item) => choices[item.id] === item.isInnovationNews
  ).length;
  const score = Math.round((correctCount / GAME_BERITA_BUKAN_ITEMS.length) * 100);

  const handleSubmit = () => {
    setChecked(true);
    saveGameScore('berita-atau-bukan', score);
  };

  const handleReset = () => {
    setChoices({});
    setChecked(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            Gim 2: Berita Inovasi atau Bukan?
          </h3>
          <p className="text-sm text-slate-600">
            Klasifikasikan setiap cuplikan teks: apakah termasuk Berita Inovasi yang Menghibur
            atau Bukan (berita umum / hoaks).
          </p>
        </div>
        <span className="text-xs font-semibold text-blue-800 tabular-nums whitespace-nowrap">
          Skor Terbaik: {progress.gameScores['berita-atau-bukan']}/100
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GAME_BERITA_BUKAN_ITEMS.map((item, idx) => {
          const picked = choices[item.id];
          const isRight = picked === item.isInnovationNews;

          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3"
            >
              <p className="text-sm text-slate-800 leading-relaxed">
                <strong className="text-blue-800">Kartu #{idx + 1}:</strong> &ldquo;{item.text}&rdquo;
              </p>

              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={checked}
                    onClick={() => setChoices((p) => ({ ...p, [item.id]: true }))}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                      picked === true
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                    }`}
                  >
                    Berita Inovasi
                  </button>
                  <button
                    type="button"
                    disabled={checked}
                    onClick={() => setChoices((p) => ({ ...p, [item.id]: false }))}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                      picked === false
                        ? 'border-orange-600 bg-orange-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-orange-400'
                    }`}
                  >
                    Bukan Inovasi
                  </button>
                </div>

                {checked && (
                  <div
                    className={`rounded-lg p-2.5 text-xs flex items-start gap-2 ${
                      isRight
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                        : 'bg-rose-50 text-rose-900 border border-rose-200'
                    }`}
                  >
                    {isRight ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <span>{item.reason}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {!checked ? (
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500 tabular-nums">
            Terjawab {Object.keys(choices).length}/{GAME_BERITA_BUKAN_ITEMS.length} kartu
          </span>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
          >
            Periksa Klasifikasi
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm font-bold text-blue-900">
            Skor Kamu: <span className="tabular-nums">{score}/100</span> ({correctCount}/
            {GAME_BERITA_BUKAN_ITEMS.length} tepat)
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-300 bg-white text-blue-800 text-sm font-semibold hover:bg-blue-100 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Ulangi Gim
          </button>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   GIM 3: BERBURU KATA (Kata Kerja Mental & Konjungsi Temporal)
   ========================================================================== */
export function GameBerburuKata() {
  const { saveGameScore, progress } = useProgress();
  const [brush, setBrush] = useState<'mental' | 'temporal'>('mental');
  const [marked, setMarked] = useState<Record<string, 'mental' | 'temporal'>>({});
  const [checked, setChecked] = useState(false);

  const toggleWord = (id: string) => {
    if (checked) return;
    setMarked((prev) => {
      if (prev[id] === brush) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: brush };
    });
  };

  const targetTokens = BERBURU_KATA_PARAGRAPH.filter((t) => t.category !== 'none');
  const falsePositives = Object.entries(marked).filter(([id]) => {
    const token = BERBURU_KATA_PARAGRAPH.find((t) => t.id === id);
    return token?.category === 'none';
  }).length;

  const correctTargets = targetTokens.filter((t) => marked[t.id] === t.category).length;
  const rawScore = Math.max(
    0,
    Math.round(((correctTargets - falsePositives * 0.5) / targetTokens.length) * 100)
  );

  const handleCheck = () => {
    setChecked(true);
    saveGameScore('berburu-kata', rawScore);
  };

  const handleReset = () => {
    setMarked({});
    setChecked(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            Gim 3: Berburu Kata Kebahasaan
          </h3>
          <p className="text-sm text-slate-600">
            Pilih jenis kuas di bawah, lalu klik kata di dalam paragraf yang termasuk Kata Kerja
            Mental (biru) atau Konjungsi Temporal (oranye).
          </p>
        </div>
        <span className="text-xs font-semibold text-blue-800 tabular-nums whitespace-nowrap">
          Skor Terbaik: {progress.gameScores['berburu-kata']}/100
        </span>
      </div>

      {/* Pemilih Kuas */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setBrush('mental')}
          className={`px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer ${
            brush === 'mental'
              ? 'border-blue-700 bg-blue-700 text-white'
              : 'border-blue-200 bg-blue-50 text-blue-900'
          }`}
        >
          Kuas Kata Kerja Mental (4 target)
        </button>
        <button
          type="button"
          onClick={() => setBrush('temporal')}
          className={`px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer ${
            brush === 'temporal'
              ? 'border-orange-600 bg-orange-600 text-white'
              : 'border-orange-200 bg-orange-50 text-orange-900'
          }`}
        >
          Kuas Konjungsi Temporal (5 target)
        </button>
      </div>

      {/* Paragraf Interaktif */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 leading-loose text-base text-slate-900 flex flex-wrap gap-x-1.5 gap-y-2">
        {BERBURU_KATA_PARAGRAPH.map((token) => {
          const userMark = marked[token.id];
          let cls = 'px-1.5 py-0.5 rounded transition-colors cursor-pointer hover:bg-slate-200';

          if (!checked) {
            if (userMark === 'mental') cls = 'px-1.5 py-0.5 rounded bg-blue-600 text-white font-semibold cursor-pointer';
            if (userMark === 'temporal') cls = 'px-1.5 py-0.5 rounded bg-orange-600 text-white font-semibold cursor-pointer';
          } else {
            if (token.category !== 'none' && userMark === token.category) {
              cls = 'px-1.5 py-0.5 rounded bg-emerald-100 border border-emerald-500 text-emerald-950 font-semibold';
            } else if (token.category !== 'none' && userMark !== token.category) {
              cls = 'px-1.5 py-0.5 rounded bg-amber-100 border border-amber-500 text-amber-950 font-semibold underline';
            } else if (token.category === 'none' && userMark) {
              cls = 'px-1.5 py-0.5 rounded bg-rose-100 border border-rose-400 text-rose-900 line-through';
            } else {
              cls = 'px-1 py-0.5 text-slate-600';
            }
          }

          return (
            <button
              key={token.id}
              type="button"
              onClick={() => toggleWord(token.id)}
              className={cls}
            >
              {token.word}
            </button>
          );
        })}
      </div>

      {!checked ? (
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500 tabular-nums">
            Kata ditandai: {Object.keys(marked).length}
          </span>
          <button
            type="button"
            disabled={Object.keys(marked).length === 0}
            onClick={handleCheck}
            className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
          >
            Periksa Perburuan Kata
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-blue-900">
                Skor Berburu Kata: <span className="tabular-nums">{rawScore}/100</span> (
                {correctTargets}/{targetTokens.length} target ditemukan tepat)
              </p>
              <p className="text-xs text-slate-700">
                Hijau = ditemukan tepat · Kuning bergaris bawah = target terlewat · Coret merah = bukan target.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-300 bg-white text-blue-800 text-sm font-semibold hover:bg-blue-100 cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Berburu Lagi
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {targetTokens.map((t) => (
              <div key={t.id} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <strong className={t.category === 'mental' ? 'text-blue-800' : 'text-orange-700'}>
                  {t.word.replace(',', '')} ({t.category === 'mental' ? 'Kata Kerja Mental' : 'Konjungsi Temporal'}):
                </strong>{' '}
                <span className="text-slate-700">{t.explanation}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   GIM 4: PASANGKAN JAWABAN (Istilah & Pengertian)
   ========================================================================== */
export function GamePasangkanJawaban() {
  const { saveGameScore, progress } = useProgress();
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({}); // termId -> defId
  const [checked, setChecked] = useState(false);

  const shuffledDefs = useMemo(() => {
    return [...GAME_PASANGKAN_PAIRS].sort((a, b) => a.definition.localeCompare(b.definition));
  }, []);

  const handleSelectDef = (defId: string) => {
    if (checked || !selectedTermId) return;
    setMatches((prev) => ({
      ...prev,
      [selectedTermId]: defId,
    }));
    setSelectedTermId(null);
  };

  const correctCount = GAME_PASANGKAN_PAIRS.filter((p) => matches[p.id] === p.id).length;
  const score = Math.round((correctCount / GAME_PASANGKAN_PAIRS.length) * 100);
  const allMatched = GAME_PASANGKAN_PAIRS.every((p) => matches[p.id]);

  const handleCheck = () => {
    setChecked(true);
    saveGameScore('pasangkan-jawaban', score);
  };

  const handleReset = () => {
    setMatches({});
    setSelectedTermId(null);
    setChecked(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
            <Link2 className="w-5 h-5 text-blue-700" />
            Gim 4: Pasangkan Jawaban
          </h3>
          <p className="text-sm text-slate-600">
            Klik satu istilah di kolom kiri, lalu klik pengertian yang tepat di kolom kanan untuk
            memasangkannya.
          </p>
        </div>
        <span className="text-xs font-semibold text-blue-800 tabular-nums whitespace-nowrap">
          Skor Terbaik: {progress.gameScores['pasangkan-jawaban']}/100
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Kolom Istilah */}
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-slate-500">1. Pilih Istilah</p>
          {GAME_PASANGKAN_PAIRS.map((pair, idx) => {
            const isSelected = selectedTermId === pair.id;
            const matchedDefId = matches[pair.id];
            const matchedDefNum = matchedDefId
              ? shuffledDefs.findIndex((d) => d.id === matchedDefId) + 1
              : null;
            const isCorrect = checked && matchedDefId === pair.id;

            return (
              <button
                key={pair.id}
                type="button"
                disabled={checked}
                onClick={() => setSelectedTermId(pair.id)}
                className={`w-full text-left rounded-xl border p-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  checked
                    ? isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                      : 'border-rose-400 bg-rose-50 text-rose-950'
                    : isSelected
                    ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-400'
                    : matchedDefId
                    ? 'border-blue-400 bg-blue-50/70'
                    : 'border-slate-200 bg-slate-50 hover:border-blue-300'
                }`}
              >
                <span className="text-sm font-bold text-slate-900">
                  {idx + 1}. {pair.term}
                </span>
                {matchedDefNum && (
                  <span className="text-xs font-mono font-bold text-blue-800 whitespace-nowrap">
                    → Pengertian {String.fromCharCode(64 + matchedDefNum)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Kolom Pengertian */}
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-slate-500">
            2. Klik Pengertian Pasangan{' '}
            {selectedTermId ? '(Sedang memilih pasangan!)' : ''}
          </p>
          {shuffledDefs.map((defItem, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const assignedBy = GAME_PASANGKAN_PAIRS.find((p) => matches[p.id] === defItem.id);

            return (
              <button
                key={defItem.id}
                type="button"
                disabled={checked || !selectedTermId}
                onClick={() => handleSelectDef(defItem.id)}
                className={`w-full text-left rounded-xl border p-3.5 text-sm transition-colors ${
                  selectedTermId
                    ? 'border-blue-300 bg-white hover:bg-blue-50 cursor-pointer'
                    : assignedBy
                    ? 'border-blue-200 bg-blue-50/40 text-slate-800'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span>
                    <strong className="font-mono text-blue-800 mr-1.5">{letter}.</strong>
                    {defItem.definition}
                  </span>
                  {assignedBy && (
                    <span className="text-xs font-semibold text-orange-700 shrink-0">
                      [{assignedBy.term}]
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {!checked ? (
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500 tabular-nums">
            Terpasang {Object.keys(matches).length}/{GAME_PASANGKAN_PAIRS.length} pasangan
          </span>
          <button
            type="button"
            disabled={!allMatched}
            onClick={handleCheck}
            className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
          >
            Periksa Pasangan
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm font-bold text-blue-900">
              Skor Pasangkan Jawaban: <span className="tabular-nums">{score}/100</span> (
              {correctCount}/{GAME_PASANGKAN_PAIRS.length} benar)
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-300 bg-white text-blue-800 text-sm font-semibold hover:bg-blue-100 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi Pasangkan
            </button>
          </div>
          {score < 100 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs">
              <p className="font-bold text-slate-900">Pembahasan Pasangan yang Benar:</p>
              {GAME_PASANGKAN_PAIRS.map((p) => (
                <p key={p.id} className="text-slate-700">
                  <strong>{p.term}:</strong> {p.definition}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   GIM 5: TANTANGAN REPORTER (Susun Struktur Berita Secara Berurutan)
   ========================================================================== */
export function GameTantanganReporter() {
  const { saveGameScore, progress } = useProgress();
  const [orderedParts, setOrderedParts] = useState(GAME_TANTANGAN_REPORTER_CHALLENGE.parts);
  const [checked, setChecked] = useState(false);

  const moveItem = (index: number, direction: -1 | 1) => {
    if (checked) return;
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= orderedParts.length) return;
    const copy = [...orderedParts];
    const [removed] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, removed);
    setOrderedParts(copy);
  };

  const correctPositions = orderedParts.filter(
    (part, i) => part.id === GAME_TANTANGAN_REPORTER_CHALLENGE.correctOrder[i]
  ).length;
  const score = Math.round(
    (correctPositions / GAME_TANTANGAN_REPORTER_CHALLENGE.correctOrder.length) * 100
  );

  const handleCheck = () => {
    setChecked(true);
    saveGameScore('tantangan-reporter', score);
  };

  const handleReset = () => {
    setOrderedParts(GAME_TANTANGAN_REPORTER_CHALLENGE.parts);
    setChecked(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-600" />
            Gim 5: Tantangan Reporter (Susun Struktur Berita)
          </h3>
          <p className="text-sm text-slate-600">
            {GAME_TANTANGAN_REPORTER_CHALLENGE.instruction}
          </p>
        </div>
        <span className="text-xs font-semibold text-blue-800 tabular-nums whitespace-nowrap">
          Skor Terbaik: {progress.gameScores['tantangan-reporter']}/100
        </span>
      </div>

      <div className="space-y-3">
        {orderedParts.map((part, idx) => {
          const isRightPos =
            checked && part.id === GAME_TANTANGAN_REPORTER_CHALLENGE.correctOrder[idx];

          return (
            <div
              key={part.id}
              className={`rounded-xl border p-4 flex items-center justify-between gap-4 ${
                checked
                  ? isRightPos
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-rose-400 bg-rose-50'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-800">
                  <span className="font-mono tabular-nums">Urutan #{idx + 1}</span>
                  {checked && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className={isRightPos ? 'text-emerald-700' : 'text-rose-700'}>
                        {part.label} ({isRightPos ? 'Posisi Tepat' : 'Perlu Digeser'})
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">{part.text}</p>
              </div>

              {!checked && (
                <div className="flex flex-col gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    aria-label="Geser ke atas"
                    className="p-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-blue-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === orderedParts.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    aria-label="Geser ke bawah"
                    className="p-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-blue-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!checked ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleCheck}
            className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 cursor-pointer"
          >
            Periksa Urutan Struktur
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-blue-900">
              Skor Tantangan Reporter: <span className="tabular-nums">{score}/100</span> (
              {correctPositions}/5 posisi tepat)
            </p>
            <p className="text-xs text-slate-700">
              Urutan ideal: Judul Berita → Teras Berita (Lead) → Tubuh Berita (Cara Kerja) →
              Kutipan Narasumber → Penutup Berita.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-300 bg-white text-blue-800 text-sm font-semibold hover:bg-blue-100 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Susun Ulang
          </button>
        </div>
      )}
    </div>
  );
}
