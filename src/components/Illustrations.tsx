import React from 'react';

export type OctaviaMood = 'sapa' | 'semangat' | 'detektif' | 'menulis' | 'panggung';

export function OctaviaAvatar({
  mood = 'sapa',
  size = 88,
}: {
  mood?: OctaviaMood;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ilustrasi Octavia, reporter muda pemandu belajar"
      className="shrink-0"
    >
      <circle cx="60" cy="60" r="56" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="49" fill="#DBEAFE" opacity="0.45" />

      {/* Rambut belakang */}
      <path
        d="M32 54C32 34 44 22 60 22C76 22 88 34 88 54V74C88 79 83 82 78 82H42C37 82 32 79 32 74V54Z"
        fill="#1E293B"
      />

      {/* Bahu & Jaket Reporter Biru */}
      <path
        d="M24 106C26 86 41 78 60 78C79 78 94 86 96 106H24Z"
        fill="#1D4ED8"
      />
      {/* Kerah & kemeja putih */}
      <path d="M48 78L60 95L72 78H48Z" fill="#FFFFFF" />
      {/* Rompi/aksen oranye reporter */}
      <path d="M40 81L48 78L49 106H34L40 81Z" fill="#F97316" />
      <path d="M80 81L72 78L71 106H86L80 81Z" fill="#F97316" />

      {/* Kartu Pers */}
      <rect x="70" y="88" width="13" height="16" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="73" y="91" width="7" height="3" rx="1" fill="#F97316" />
      <line x1="73" y1="97" x2="80" y2="97" stroke="#64748B" strokeWidth="1.4" />
      <line x1="73" y1="100" x2="78" y2="100" stroke="#64748B" strokeWidth="1.4" />

      {/* Leher & Wajah */}
      <rect x="53" y="68" width="14" height="14" rx="5" fill="#FDBA74" />
      <circle cx="60" cy="52" r="21" fill="#FED7AA" />

      {/* Poni & Headband Kamera/Jurnalis */}
      <path
        d="M38 48C40 32 50 25 62 25C74 25 82 34 83 47C76 38 66 36 57 38C49 40 43 43 38 48Z"
        fill="#1E293B"
      />
      <path d="M39 39C48 31 72 31 81 39" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />

      {/* Kacamata modern ringan (untuk mood detektif) */}
      {mood === 'detektif' && (
        <g>
          <circle cx="51" cy="52" r="6.5" stroke="#0F172A" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.3" />
          <circle cx="69" cy="52" r="6.5" stroke="#0F172A" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.3" />
          <line x1="57.5" y1="52" x2="62.5" y2="52" stroke="#0F172A" strokeWidth="2" />
        </g>
      )}

      {/* Mata */}
      <circle cx="51" cy="52" r="2.6" fill="#0F172A" />
      <circle cx="69" cy="52" r="2.6" fill="#0F172A" />
      <circle cx="52" cy="51" r="0.9" fill="#FFFFFF" />
      <circle cx="70" cy="51" r="0.9" fill="#FFFFFF" />

      {/* Pipi & Senyum */}
      <circle cx="44" cy="57" r="3" fill="#FB923C" opacity="0.35" />
      <circle cx="76" cy="57" r="3" fill="#FB923C" opacity="0.35" />
      {mood === 'semangat' || mood === 'panggung' ? (
        <path d="M52 60C55 65 65 65 68 60Z" fill="#EA580C" />
      ) : (
        <path d="M53 60C56 64 64 64 67 60" stroke="#9A3412" strokeWidth="2.3" strokeLinecap="round" />
      )}

      {/* Aksesori per mood */}
      {mood === 'sapa' || mood === 'panggung' ? (
        <g>
          {/* Mikrofon reporter */}
          <rect x="25" y="74" width="6" height="22" rx="3" fill="#0F172A" transform="rotate(-18 25 74)" />
          <circle cx="25" cy="70" r="7" fill="#F97316" stroke="#0F172A" strokeWidth="2" />
          <path d="M21 69H29" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ) : null}

      {mood === 'detektif' ? (
        <g>
          {/* Kaca pembesar */}
          <circle cx="93" cy="75" r="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="3" />
          <line x1="100" y1="82" x2="108" y2="92" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <path d="M89 72C91 70 94 70 96 72" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : null}

      {mood === 'menulis' ? (
        <g>
          {/* Tablet & Pena */}
          <rect x="82" y="76" width="22" height="26" rx="3" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <line x1="86" y1="82" x2="99" y2="82" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="86" y1="88" x2="99" y2="88" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="86" y1="94" x2="95" y2="94" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : null}

      {mood === 'semangat' ? (
        <g>
          {/* Kamera mini */}
          <rect x="82" y="78" width="24" height="17" rx="4" fill="#0F172A" />
          <circle cx="94" cy="86.5" r="5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.8" />
          <rect x="88" y="74" width="8" height="4" rx="1.5" fill="#F97316" />
        </g>
      ) : null}
    </svg>
  );
}

export function HeroJournalismIllustration() {
  return (
    <svg
      viewBox="0 0 560 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="Ilustrasi laboratorium berita inovasi dengan kamera, mikrofon, koran digital, dan robot asisten"
    >
      {/* Latar Grid Halus */}
      <rect width="560" height="400" rx="24" fill="#EFF6FF" />
      <circle cx="450" cy="85" r="95" fill="#DBEAFE" opacity="0.7" />
      <circle cx="110" cy="315" r="75" fill="#FFEDD5" opacity="0.75" />

      {/* Koran Digital Besar di Belakang */}
      <rect x="190" y="42" width="290" height="220" rx="16" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2.5" />
      <rect x="190" y="42" width="290" height="36" rx="16" fill="#1D4ED8" />
      <rect x="190" y="62" width="290" height="16" fill="#1D4ED8" />
      <circle cx="212" cy="60" r="5" fill="#F97316" />
      <rect x="226" y="55" width="120" height="10" rx="4" fill="#FFFFFF" opacity="0.9" />
      <rect x="212" y="94" width="140" height="14" rx="4" fill="#0F172A" />
      <rect x="212" y="116" width="118" height="8" rx="3" fill="#94A3B8" />
      <rect x="212" y="132" width="134" height="8" rx="3" fill="#CBD5E1" />
      <rect x="212" y="148" width="124" height="8" rx="3" fill="#CBD5E1" />
      <rect x="212" y="172" width="246" height="66" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="226" y="186" width="76" height="38" rx="6" fill="#FFEDD5" />
      <circle cx="264" cy="205" r="12" fill="#F97316" />
      <rect x="316" y="188" width="124" height="9" rx="3" fill="#1E3A5F" />
      <rect x="316" y="205" width="110" height="7" rx="3" fill="#94A3B8" />
      <rect x="316" y="218" width="90" height="7" rx="3" fill="#94A3B8" />

      {/* Kotak Ilustrasi Berita di Koran */}
      <rect x="372" y="94" width="86" height="64" rx="10" fill="#DBEAFE" />
      <path d="M385 142L404 118L420 135L432 122L446 142H385Z" fill="#2563EB" />
      <circle cx="436" cy="110" r="6" fill="#F97316" />

      {/* Meja Studio */}
      <rect x="42" y="294" width="476" height="22" rx="11" fill="#1E3A5F" />
      <rect x="74" y="316" width="16" height="58" rx="4" fill="#0F172A" />
      <rect x="470" y="316" width="16" height="58" rx="4" fill="#0F172A" />

      {/* Karakter Reporter Octavia di Meja */}
      <g transform="translate(86, 134)">
        <path d="M24 160C26 122 50 106 80 106C110 106 134 122 136 160H24Z" fill="#1D4ED8" />
        <path d="M62 106L80 132L98 106H62Z" fill="#FFFFFF" />
        <path d="M46 112L62 106L63 160H38L46 112Z" fill="#F97316" />
        <path d="M114 112L98 106L97 160H122L114 112Z" fill="#F97316" />
        <circle cx="80" cy="64" r="34" fill="#FED7AA" />
        <path d="M42 60C44 30 62 20 82 20C102 20 116 34 118 58C105 43 90 40 74 44C60 47 51 52 42 60Z" fill="#1E293B" />
        <path d="M46 43C62 32 98 32 114 43" stroke="#F97316" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="66" cy="66" r="4" fill="#0F172A" />
        <circle cx="94" cy="66" r="4" fill="#0F172A" />
        <circle cx="67.5" cy="64.5" r="1.4" fill="#FFFFFF" />
        <circle cx="95.5" cy="64.5" r="1.4" fill="#FFFFFF" />
        <path d="M68 79C73 86 87 86 92 79" stroke="#9A3412" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Mikrofon Meja Studio */}
      <rect x="260" y="254" width="12" height="40" rx="5" fill="#334155" />
      <rect x="246" y="286" width="40" height="8" rx="4" fill="#0F172A" />
      <rect x="251" y="218" width="30" height="42" rx="15" fill="#F97316" stroke="#0F172A" strokeWidth="2.5" />
      <line x1="257" y1="231" x2="275" y2="231" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <line x1="257" y1="239" x2="275" y2="239" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <line x1="257" y1="247" x2="275" y2="247" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

      {/* Robot Asisten Mini di Kanan Meja */}
      <g transform="translate(382, 200)">
        <line x1="48" y1="8" x2="48" y2="24" stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="48" cy="6" r="6" fill="#F97316" />
        <rect x="18" y="24" width="60" height="42" rx="14" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
        <rect x="28" y="34" width="40" height="22" rx="8" fill="#0F172A" />
        <circle cx="40" cy="45" r="4.5" fill="#38BDF8" />
        <circle cx="56" cy="45" r="4.5" fill="#38BDF8" />
        <rect x="24" y="68" width="48" height="26" rx="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.5" />
        <rect x="38" y="76" width="20" height="10" rx="4" fill="#F97316" />
      </g>

      {/* Kamera Melayang di Kiri */}
      <g transform="translate(46, 98)">
        <rect x="8" y="16" width="66" height="46" rx="12" fill="#0F172A" />
        <rect x="24" y="6" width="24" height="10" rx="4" fill="#F97316" />
        <circle cx="41" cy="39" r="14" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="41" cy="39" r="6" fill="#93C5FD" />
        <circle cx="62" cy="26" r="3" fill="#FB923C" />
      </g>
    </svg>
  );
}

export function InnovationIllustration({ id }: { id: string }) {
  if (id === 'robot-pembersih') {
    return (
      <svg viewBox="0 0 320 200" fill="none" className="w-full h-44 rounded-xl bg-sky-50">
        <rect width="320" height="200" rx="12" fill="#EFF6FF" />
        <path d="M0 135C45 125 90 145 140 135C190 125 245 145 320 132V200H0V135Z" fill="#BAE6FD" />
        <path d="M0 156C65 148 115 166 175 156C235 146 275 164 320 154V200H0V156Z" fill="#38BDF8" opacity="0.5" />
        {/* Badan Perahu Robot */}
        <path d="M88 128L108 152H224L244 128H88Z" fill="#F97316" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="115" y="102" width="96" height="26" rx="8" fill="#1D4ED8" />
        {/* Panel Surya */}
        <rect x="126" y="76" width="74" height="26" rx="4" fill="#0F172A" stroke="#93C5FD" strokeWidth="2" />
        <line x1="150" y1="76" x2="150" y2="102" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="175" y1="76" x2="175" y2="102" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="126" y1="89" x2="200" y2="89" stroke="#38BDF8" strokeWidth="1.5" />
        {/* Jaring Sampah & Sensor */}
        <circle cx="102" cy="115" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <circle cx="102" cy="115" r="3" fill="#38BDF8" />
        <path d="M54 134H88V152H62L54 134Z" fill="#FFFFFF" fillOpacity="0.65" stroke="#1E3A5F" strokeWidth="2" strokeDasharray="3 3" />
        <circle cx="272" cy="46" r="18" fill="#FDBA74" />
      </svg>
    );
  }

  if (id === 'ar-museum') {
    return (
      <svg viewBox="0 0 320 200" fill="none" className="w-full h-44 rounded-xl bg-blue-50">
        <rect width="320" height="200" rx="12" fill="#EFF6FF" />
        {/* Kartu Sejarah */}
        <rect x="64" y="132" width="192" height="44" rx="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.5" />
        <rect x="82" y="146" width="60" height="16" rx="4" fill="#FFEDD5" />
        <rect x="152" y="148" width="84" height="6" rx="3" fill="#94A3B8" />
        <rect x="152" y="159" width="56" height="5" rx="2.5" fill="#CBD5E1" />
        {/* Proyeksi Hologram Candi 3D */}
        <path d="M110 132L135 94H185L210 132" fill="#DBEAFE" opacity="0.7" />
        <rect x="130" y="78" width="60" height="16" rx="3" fill="#1D4ED8" />
        <rect x="140" y="60" width="40" height="18" rx="3" fill="#2563EB" />
        <path d="M148 60L160 36L172 60H148Z" fill="#F97316" />
        {/* Gelombang AR */}
        <circle cx="160" cy="64" r="48" stroke="#F97316" strokeWidth="1.5" strokeDasharray="5 5" />
        <rect x="234" y="42" width="48" height="74" rx="8" fill="#0F172A" />
        <rect x="239" y="50" width="38" height="56" rx="4" fill="#38BDF8" opacity="0.85" />
        <circle cx="258" cy="111" r="2.5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (id === 'kuliner-edible') {
    return (
      <svg viewBox="0 0 320 200" fill="none" className="w-full h-44 rounded-xl bg-orange-50">
        <rect width="320" height="200" rx="12" fill="#FFF7ED" />
        {/* Mangkuk Ramen / Mi Hangat */}
        <path d="M72 114H208C204 150 176 172 140 172C104 172 76 150 72 114Z" fill="#1D4ED8" />
        <ellipse cx="140" cy="114" rx="68" ry="14" fill="#FED7AA" stroke="#1E3A5F" strokeWidth="2.5" />
        <path d="M98 112C112 104 128 118 142 110C156 102 172 116 184 110" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
        {/* Gelas Kemasan Rumput Laut */}
        <path d="M224 88H276L268 164H232L224 88Z" fill="#DBEAFE" fillOpacity="0.85" stroke="#1D4ED8" strokeWidth="2.5" />
        <ellipse cx="250" cy="88" rx="26" ry="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
        {/* Daun Rumput Laut */}
        <path d="M52 80C44 60 58 40 54 24" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        <path d="M68 84C76 64 66 46 72 30" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
        <path d="M126 74C126 62 134 58 134 46" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" />
        <path d="M148 70C148 58 156 54 156 42" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 200" fill="none" className="w-full h-44 rounded-xl bg-blue-50">
      <rect width="320" height="200" rx="12" fill="#F8FAFC" />
      {/* Pot Luar Tanah Liat */}
      <path d="M88 76H232L214 170H106L88 76Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
      {/* Pot Dalam */}
      <path d="M110 82H210L198 154H122L110 82Z" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      {/* Sayur & Buah Segar di Dalam */}
      <circle cx="144" cy="84" r="14" fill="#EF4444" />
      <circle cx="174" cy="84" r="15" fill="#10B981" />
      <circle cx="158" cy="76" r="12" fill="#F97316" />
      {/* Tutup Kain Basah */}
      <path d="M98 76C124 62 196 62 222 76" stroke="#1D4ED8" strokeWidth="6" strokeLinecap="round" />
      {/* Panah Penguapan Sejuk */}
      <path d="M140 48V30M160 44V24M180 48V30" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
