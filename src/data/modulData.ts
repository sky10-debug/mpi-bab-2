import { GameId, GlossaryItem, QuizQuestion } from '../types/learning';

export const MODUL_IDENTITY = {
  namaMedia: 'Jurnalistik Kreatif',
  subjudul: 'Laboratorium Berita Inovasi',
  mataPelajaran: 'Bahasa Indonesia',
  kelasFase: 'XI / Fase F / Semester Ganjil',
  bab: 'Bab 2: Menyajikan Berita Inovasi yang Menghibur',
  alokasiWaktu: '6 Pertemuan (2 × 45 Menit)',
  modelPembelajaran: 'Pembelajaran Berbasis Proyek (Project-Based Learning)',
  profilLulusan: [
    {
      dimensi: 'Penalaran Kritis',
      deskripsi:
        'Mampu menganalisis informasi berita, membedakan fakta dan opini, serta mengevaluasi validitas sumber.',
    },
    {
      dimensi: 'Kreativitas',
      deskripsi:
        'Mampu menyajikan berita inovasi dengan cara yang orisinal, menarik, dan menghibur.',
    },
    {
      dimensi: 'Kolaborasi',
      deskripsi:
        'Mampu bekerja sama dalam kelompok untuk mengumpulkan informasi, menganalisis, dan menyajikan berita.',
    },
    {
      dimensi: 'Komunikasi',
      deskripsi:
        'Mampu menyampaikan informasi tentang inovasi secara jelas, efektif, dan persuasif secara lisan maupun tulisan.',
    },
  ],
  lintasDisiplin: [
    {
      bidang: 'IPA / Teknologi',
      peran: 'Memahami konsep inovasi, penemuan, dan perkembangan teknologi yang menjadi objek berita.',
    },
    {
      bidang: 'Seni Budaya',
      peran: 'Mengembangkan kreativitas penyajian berita melalui elemen visual atau audio yang menarik.',
    },
    {
      bidang: 'Pendidikan Kewarganegaraan',
      peran: 'Menanamkan nilai integritas, objektivitas, dan tanggung jawab saat menyampaikan informasi ke publik.',
    },
  ],
  tujuanPembelajaran: [
    'Mengenali karakteristik berita inovasi yang menghibur dengan tepat.',
    'Menganalisis unsur-unsur berita (5W+1H) dalam teks berita inovasi secara akurat.',
    'Mengidentifikasi kaidah kebahasaan berita inovasi (kata kerja mental, konjungsi temporal, kalimat langsung/tidak langsung).',
    'Membandingkan kaidah kebahasaan antara berita inovasi yang menghibur dan berita umum lainnya.',
    'Mengumpulkan informasi inovasi lokal dan menyusun draf berita inovasi sesuai struktur dan kaidah kebahasaan.',
    'Menyajikan dan mempresentasikan berita inovasi secara kreatif, percaya diri, menarik, dan menghibur.',
  ],
};

export interface MeetingMeta {
  id: number;
  route: 'pertemuan-1' | 'pertemuan-2' | 'pertemuan-3' | 'pertemuan-4' | 'pertemuan-5' | 'pertemuan-6';
  title: string;
  shortTitle: string;
  duration: string;
  phaseLabel: string;
  objective: string;
  summaryPoints: string[];
}

export const MEETINGS_META: MeetingMeta[] = [
  {
    id: 1,
    route: 'pertemuan-1',
    title: 'Pertemuan 1: Mengenali Berita Inovasi',
    shortTitle: 'Mengenali Berita Inovasi',
    duration: '2 × 45 Menit',
    phaseLabel: 'Memahami Konsep & Karakteristik',
    objective: 'Mengidentifikasi karakteristik berita inovasi yang menghibur serta membedakannya dari berita umum.',
    summaryPoints: [
      'Berita adalah laporan peristiwa atau fakta aktual yang penting dan menarik bagi publik.',
      'Inovasi adalah gagasan, metode, atau karya baru (atau pembaruan) yang memberi nilai tambah dan solusi nyata.',
      'Berita inovasi yang menghibur memadukan akurasi fakta jurnalistik dengan gaya penceritaan yang segar, humanis, dan membangkitkan rasa ingin tahu.',
      'Berbeda dengan berita umum yang cenderung kaku atau berfokus pada konflik/bencana, berita inovasi menonjolkan terobosan, manfaat sosial, dan kisah di balik penemunya.',
    ],
  },
  {
    id: 2,
    route: 'pertemuan-2',
    title: 'Pertemuan 2: Menganalisis Unsur Berita 5W+1H',
    shortTitle: 'Unsur Berita 5W+1H',
    duration: '2 × 45 Menit',
    phaseLabel: 'Mengaplikasi Analisis Unsur',
    objective: 'Menganalisis enam unsur berita (What, Who, When, Where, Why, How) dalam teks berita inovasi secara akurat.',
    summaryPoints: [
      'Every news story stands on 5W+1H (ADIKSIMBA): Apa, Siapa, Kapan, Di mana, Mengapa, dan Bagaimana.',
      'Pada berita inovasi, unsur Mengapa (Why) menjelaskan masalah yang melatarbelakangi lahirnya inovasi.',
      'Unsur Bagaimana (How) menguraikan cara kerja inovasi atau proses kreatif pembuatnya secara mudah dipahami pembaca.',
      'Teras berita (lead) idealnya merangkum unsur inti What, Who, Where, dan When secara ringkas.',
    ],
  },
  {
    id: 3,
    route: 'pertemuan-3',
    title: 'Pertemuan 3: Mengidentifikasi Kaidah Kebahasaan Berita',
    shortTitle: 'Kaidah Kebahasaan Berita',
    duration: '2 × 45 Menit',
    phaseLabel: 'Studi Teks & Analisis Bahasa',
    objective: 'Mengidentifikasi penggunaan kata kerja mental, konjungsi temporal, kalimat langsung, dan kalimat tidak langsung.',
    summaryPoints: [
      'Kata kerja mental menggambarkan respons batin, pikiran, atau perasaan inovator/pembaca (misalnya: mengagumi, berharap, membayangkan, menyimpulkan).',
      'Konjungsi temporal menandai urutan waktu atau proses terciptanya inovasi (misalnya: awalnya, kemudian, setelah itu, akhirnya).',
      'Kalimat langsung mengutip ucapan narasumber secara utuh dengan tanda petik ("...") untuk menghadirkan suara autentik.',
      'Kalimat tidak langsung menyampaikan ulang pernyataan narasumber tanpa tanda petik menggunakan kata penghubung seperti bahwa atau agar.',
    ],
  },
  {
    id: 4,
    route: 'pertemuan-4',
    title: 'Pertemuan 4: Membandingkan Kaidah Kebahasaan',
    shortTitle: 'Membandingkan Kebahasaan',
    duration: '2 × 45 Menit',
    phaseLabel: 'Penalaran Kritis & Perbandingan',
    objective: 'Membandingkan penerapan kaidah kebahasaan antara berita inovasi yang menghibur dan berita umum formal.',
    summaryPoints: [
      'Berita umum formal (hard news) memprioritaskan penyampaian fakta lugas, kalimat padat, dan nada netral yang serius.',
      'Berita inovasi yang menghibur memakai lebih banyak kata kerja mental dan kutipan langsung yang ekspresif agar pembaca ikut merasakan antusiasme penemu.',
      'Konjungsi temporal pada berita inovasi sering dipakai untuk merangkai kisah perjuangan atau uji coba inovasi layaknya cerita.',
      'Pilihan diksi pada berita inovasi menjembatani istilah teknis agar terasa akrab bagi pembaca awam.',
    ],
  },
  {
    id: 5,
    route: 'pertemuan-5',
    title: 'Pertemuan 5: Menyusun Berita Inovasi (Studio Jurnalistik)',
    shortTitle: 'Studio Jurnalistik',
    duration: '2 × 45 Menit',
    phaseLabel: 'Merencanakan, Menulis & Merevisi',
    objective: 'Mengumpulkan data inovasi lokal yang kredibel dan menyusun draf berita minimal 500 kata sesuai struktur.',
    summaryPoints: [
      'Pemilihan topik dimulai dari mengamati inovasi lokal di lingkungan sekitar (UMKM, sekolah, pengelolaan sampah, teknologi tepat guna).',
      'Kredibilitas sumber wajib diperiksa melalui verifikasi fakta, kejelasan otoritas narasumber, dan perbandingan minimal dua sumber.',
      'Struktur berita terdiri dari Judul yang memikat, Teras Berita (Lead), Tubuh Berita, dan Penutup yang berkesan.',
      'Revisi dilakukan dalam 3 tahap scaffolding: perencanaan ide & audiens, penulisan draf awal, dan penyuntingan 5W+1H serta kaidah kebahasaan.',
    ],
  },
  {
    id: 6,
    route: 'pertemuan-6',
    title: 'Pertemuan 6: Menyajikan Berita (Panggung Berita)',
    shortTitle: 'Panggung Berita',
    duration: '2 × 45 Menit',
    phaseLabel: 'Presentasi Karya & Refleksi',
    objective: 'Menyajikan produk berita inovasi kreatif, mempresentasikannya di depan audiens, dan menulis esai reflektif.',
    summaryPoints: [
      'Produk berita dapat disajikan dalam format majalah dinding digital/blog, poster infografis, naskah podcast, video pendek, atau presentasi interaktif.',
      'Presentasi yang menghibur memadukan penguasaan materi, kejelasan vokal, pembuka yang memikat, dan interaksi responsif terhadap pertanyaan.',
      'Penilaian sumatif mencakup Produk (minimal 500 kata), Presentasi, dan Esai Reflektif (200–300 kata).',
      'Refleksi membantu peserta didik mengevaluasi proses belajar, strategi mengatasi kendala riset/penulisan, dan pengalaman paling berkesan.',
    ],
  },
];

export interface InnovationGalleryItem {
  id: string;
  name: string;
  category: 'Robotika' | 'Augmented Reality' | 'Kuliner Unik' | 'Teknologi Sosial';
  shortClue: string;
  functionAnswer: string;
  options: string[];
  correctOptionIndex: number;
  storySnippet: string;
  whyEntertaining: string;
  infographicFacts: string[];
  videoScriptLine: string;
}

export const INNOVATION_GALLERY: InnovationGalleryItem[] = [
  {
    id: 'robot-pembersih',
    name: 'Robot Pembersih Sungai Otonom "Sapu Tirta"',
    category: 'Robotika',
    shortClue: 'Perahu mini bertenaga surya dengan jaring pintar dan sensor ultrasonik yang bekerja menyusuri kanal kota.',
    functionAnswer: 'Menjaring sampah plastik di permukaan sungai secara otomatis dengan tenaga matahari.',
    options: [
      'Menjaring sampah plastik di permukaan sungai secara otomatis dengan tenaga matahari.',
      'Mengukur kedalaman palung laut menggunakan gelombang radio jarak jauh.',
      'Menyiram tanaman hidroponik di atap gedung bertingkat.',
    ],
    correctOptionIndex: 0,
    storySnippet:
      'Siapa sangka limbah kaleng bekas dan panel surya ukuran buku tulis bisa berubah menjadi "pasukan pembersih sungai" yang tak pernah mengeluh lelah?',
    whyEntertaining:
      'Menggunakan analogi jenaka ("pasukan pembersih tak pernah mengeluh") dan sudut pandang karya pelajar yang relevan dengan isu lingkungan.',
    infographicFacts: [
      'Daya tampung jaring: hingga 18 kg sampah per sesi.',
      'Sumber energi: panel surya 50 Wp bebas emisi.',
      'Sensor penghindar rintangan bekerja hingga jarak 2 meter.',
    ],
    videoScriptLine:
      '[VO Presenter]: "Lihat benda kuning yang meluncur tenang di sungai ini—bukan bebek mainan, melainkan robot pembersih bertenaga surya rakitan siswa SMA!"',
  },
  {
    id: 'ar-museum',
    name: 'Kartu Sejarah Augmented Reality (AR) "Jejak Nusantara"',
    category: 'Augmented Reality',
    shortClue: 'Kartu bergambar candi dan pakaian adat yang memunculkan model 3D bergerak saat dipindai kamera ponsel.',
    functionAnswer: 'Menghadirkan visualisasi objek 3D interaktif agar belajar sejarah dan budaya terasa nyata.',
    options: [
      'Menggantikan buku tulis dengan layar proyektor raksasa di laboratorium.',
      'Menghadirkan visualisasi objek 3D interaktif agar belajar sejarah dan budaya terasa nyata.',
      'Mencetak foto instan tanpa tinta menggunakan kertas termal.',
    ],
    correctOptionIndex: 1,
    storySnippet:
      'Cukup arahkan kamera ponsel ke kartu bergambar rumah gadang, seketika atap gonjong 3D muncul melayang di meja belajar lengkap dengan suara narasi interaktif.',
    whyEntertaining:
      'Mengajak pembaca membayangkan pengalaman visual langsung dan menggabungkan budaya tradisional dengan teknologi mutakhir.',
    infographicFacts: [
      'Berjalan ringan di ponsel spesifikasi menengah tanpa internet terus-menerus.',
      'Memuat 24 model arsitektur tradisional Nusantara.',
      'Dilengkapi kuis suara interaktif untuk pelajar.',
    ],
    videoScriptLine:
      '[VO Presenter]: "Membaca buku sejarah sering bikin mengantuk? Coba arahkan ponselmu ke kartu ini dan lihat candi berdiri langsung di telapak tanganmu!"',
  },
  {
    id: 'kuliner-edible',
    name: 'Kemasan Mie & Minuman dari Rumput Laut yang Bisa Dimakan',
    category: 'Kuliner Unik',
    shortClue: 'Bungkus bumbu dan gelas minuman bening rasa netral yang langsung larut atau bisa dikunyah bersama hidangan.',
    functionAnswer: 'Mengurangi sampah plastik sekali pakai melalui kemasan pangan berbahan rumput laut.',
    options: [
      'Membuat makanan bertahan beku selama sepuluh tahun di luar ruangan.',
      'Mengurangi sampah plastik sekali pakai melalui kemasan pangan berbahan rumput laut.',
      'Mengubah air laut asin menjadi sirup manis secara instan.',
    ],
    correctOptionIndex: 1,
    storySnippet:
      'Lupakan gunting saat menyeduh mi instan atau es kopi: setelah dibuka atau disiram air hangat, bungkusnya justru ikut menjadi bagian hidangan yang kaya serat!',
    whyEntertaining:
      'Menghadirkan kejutan sehari-hari (membuka bumbu tanpa gunting) dan solusi kuliner yang unik sekaligus ramah lingkungan.',
    infographicFacts: [
      'Terurai alami di tanah dalam 4–6 minggu jika tidak dimakan.',
      'Memanfaatkan hasil budidaya rumput laut petani pesisir lokal.',
      'Aman dikonsumsi, bebas bahan kimia sintetis, dan kaya serat.',
    ],
    videoScriptLine:
      '[VO Presenter]: "Biasanya bungkus plastik kita buang ke tempat sampah—tapi kali ini, kemasannya bisa langsung kamu seduh dan makan!"',
  },
  {
    id: 'kulkas-tanah-liat',
    name: 'Kulkas Tanpa Listrik dari Tanah Liat "AdiCool"',
    category: 'Teknologi Sosial',
    shortClue: 'Dua pot tanah liat bersusun dengan lapisan pasir basah di antaranya yang menjaga sayuran tetap segar.',
    functionAnswer: 'Mendinginkan buah dan sayuran melalui proses penguapan alami tanpa daya listrik.',
    options: [
      'Mendinginkan buah dan sayuran melalui proses penguapan alami tanpa daya listrik.',
      'Memanggang roti tradisional menggunakan energi panas bumi.',
      'Menjernihkan air hujan menjadi air minum dalam lima detik.',
    ],
    correctOptionIndex: 0,
    storySnippet:
      'Bermodal dua pot gerabah dan pasir basah, lemari pendingin alami ini mampu menurunkan suhu hingga 12 derajat lebih sejuk bagi pedagang sayur di daerah minim listrik.',
    whyEntertaining:
      'Menunjukkan bagaimana sains sederhana di dapur dan warisan gerabah lokal bersatu membantu kehidupan warga.',
    infographicFacts: [
      'Menjaga kesegaran tomat dan bayam dari 2 hari menjadi 7–9 hari.',
      'Biaya pembuatan sangat terjangkau untuk UMKM pasar tradisional.',
      'Memanfaatkan prinsip fisika evaporasi (pendinginan penguapan).',
    ],
    videoScriptLine:
      '[VO Presenter]: "Tanpa kabel, tanpa tagihan listrik! Rahasia kesegaran sayur ini ternyata bersembunyi di balik dua pot tanah liat."',
  },
];

export const WORD_CLOUD_SEED: { word: string; count: number }[] = [
  { word: 'Kreatif', count: 9 },
  { word: 'Teknologi', count: 8 },
  { word: 'Menghibur', count: 7 },
  { word: 'Inspiratif', count: 6 },
  { word: 'Solusi', count: 5 },
  { word: 'Unik', count: 5 },
  { word: 'Masa Depan', count: 4 },
  { word: 'Faktual', count: 4 },
  { word: 'Ramah Lingkungan', count: 3 },
  { word: 'Cerdas', count: 3 },
];

export const PERTEMUAN1_QUIZ: QuizQuestion[] = [
  {
    id: 'p1-q1',
    type: 'pilihan-ganda',
    question: 'Apa ciri utama yang membedakan berita inovasi yang menghibur dengan berita umum biasa?',
    options: [
      'Mengabaikan fakta demi lelucon agar pembaca tertawa',
      'Mengangkat gagasan/temuan baru yang bermanfaat dengan gaya penyajian segar dan memikat',
      'Hanya membahas produk teknologi mahal buatan luar negeri',
      'Tidak perlu mencantumkan narasumber yang jelas',
    ],
    correctAnswer: 'Mengangkat gagasan/temuan baru yang bermanfaat dengan gaya penyajian segar dan memikat',
    explanation:
      'Berita inovasi yang menghibur tetap berpegang pada fakta dan verifikasi jurnalistik, tetapi menonjolkan kebaruan/solusi dengan sudut pandang yang hidup dan membangkitkan rasa ingin tahu.',
  },
  {
    id: 'p1-q2',
    type: 'benar-salah',
    question: 'Benar atau Salah: Inovasi dalam berita harus selalu berupa robot canggih atau perangkat lunak komputer.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Inovasi juga mencakup inovasi sosial, kuliner ramah lingkungan, metode pembelajaran, hingga teknologi tepat guna sederhana yang memberi solusi nyata.',
  },
  {
    id: 'p1-q3',
    type: 'pilihan-ganda',
    question: 'Manakah judul berikut yang paling mencerminkan berita inovasi yang menghibur?',
    options: [
      'Harga Bahan Pokok Mengalami Kenaikan Menjelang Akhir Pekan',
      'Tak Lagi Dibuang, Kulit Pisang Disulap Pelajar Bandung Jadi Baterai Ramah Lingkungan',
      'Rapat Paripurna Membahas Anggaran Perbaikan Jalan Provinsi',
      'Kemacetan Panjang Terjadi di Simpang Tiga Akibat Hujan Deras',
    ],
    correctAnswer: 'Tak Lagi Dibuang, Kulit Pisang Disulap Pelajar Bandung Jadi Baterai Ramah Lingkungan',
    explanation:
      'Judul tersebut memadukan temuan unik (kulit pisang menjadi baterai), nilai manfaat (ramah lingkungan), dan pilihan kata yang memancing rasa penasaran ("disulap").',
  },
  {
    id: 'p1-q4',
    type: 'benar-salah',
    question: 'Benar atau Salah: Unsur "menghibur" dalam berita inovasi berarti penulis boleh mengarang data agar ceritanya dramatis.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Prinsip dasar berita adalah objektivitas dan aktualitas fakta. Gaya menghibur dicapai melalui penceritaan kreatif dan ilustrasi menarik, bukan mengarang fakta.',
  },
  {
    id: 'p1-q5',
    type: 'pilihan-ganda',
    question: 'Mengapa berita inovasi perlu disajikan dengan bahasa yang komunikatif dan tidak terlalu kaku?',
    options: [
      'Agar istilah teknis dan ide baru mudah dipahami serta dinikmati oleh pembaca luas',
      'Karena berita inovasi tidak boleh dibaca oleh kalangan akademisi',
      'Supaya reporter tidak perlu mewawancarai pembuat inovasi',
      'Agar panjang teks menjadi di bawah 100 kata',
    ],
    correctAnswer: 'Agar istilah teknis dan ide baru mudah dipahami serta dinikmati oleh pembaca luas',
    explanation:
      'Bahasa yang komunikatif dan segar menjembatani konsep ilmiah/inovatif yang rumit menjadi bacaan yang akrab, informatif, sekaligus menginspirasi.',
  },
];

export interface DetectiveSegment {
  id: string;
  text: string;
  element?: 'WHAT' | 'WHO' | 'WHEN' | 'WHERE' | 'WHY' | 'HOW';
  note?: string;
}

export const DETECTIVE_ARTICLE = {
  headline: 'Tongkat Pintar Bersensor Ultrasonik Karya Siswa SMK Bintang Harapan Bantu Penyandang Tunanetra Berjalan Lebih Aman',
  subheadline: 'Berawal dari keprihatinan melihat tetangga tersandung di trotoar, tiga pelajar merancang alat bantu ringan berbiaya terjangkau.',
  segments: [
    {
      id: 's1',
      text: 'Tiga siswa kelas XI SMK Bintang Harapan—Raka Pratama, Nadia Putri, dan Bagas Wijaya—',
      element: 'WHO',
      note: 'Menjawab WHO (Siapa): Tiga siswa inovator pembuat alat.',
    },
    {
      id: 's2',
      text: 'berhasil menciptakan "PanduLangkah", sebuah tongkat pintar pendeteksi rintangan berbasis sensor ultrasonik dan getaran halus.',
      element: 'WHAT',
      note: 'Menjawab WHAT (Apa): Inovasi tongkat pintar pendeteksi rintangan bernama PanduLangkah.',
    },
    {
      id: 's3',
      text: ' Karya kreatif ini resmi diperkenalkan kepada komunitas disabilitas',
      element: undefined,
    },
    {
      id: 's4',
      text: 'di Aula Balai Kota Malang',
      element: 'WHERE',
      note: 'Menjawab WHERE (Di mana): Lokasi peluncuran di Aula Balai Kota Malang.',
    },
    {
      id: 's5',
      text: ' pada Sabtu, 14 November 2026.',
      element: 'WHEN',
      note: 'Menjawab WHEN (Kapan): Waktu peluncuran pada Sabtu, 14 November 2026.',
    },
    {
      id: 's6',
      text: ' Gagasan tersebut lahir',
      element: undefined,
    },
    {
      id: 's7',
      text: 'karena mereka prihatin melihat banyak penyandang tunanetra kerap kesulitan menghindari genangan air dan tiang rendah di trotoar yang belum ramah pejalan kaki.',
      element: 'WHY',
      note: 'Menjawab WHY (Mengapa): Latar belakang keprihatinan terhadap kendala trotoar.',
    },
    {
      id: 's8',
      text: ' Alat ini bekerja dengan cara memancarkan gelombang ultrasonik dari bagian bawah gagang; jika terdapat penghalang sejauh satu setengah meter, sensor langsung mengirim sinyal ke motor getar di pegangan tangan disertai bunyi bip lembut sesuai tingkat kedekatan objek.',
      element: 'HOW',
      note: 'Menjawab HOW (Bagaimana): Mekanisme cara kerja sensor gelombang ultrasonik dan getaran.',
    },
  ] as DetectiveSegment[],
};

export const PERTEMUAN2_QUIZ: QuizQuestion[] = [
  {
    id: 'p2-q1',
    type: 'pilihan-ganda',
    question: 'Dalam berita inovasi, unsur "Why" (Mengapa) biasanya menjelaskan hal apa?',
    options: [
      'Harga jual alat inovasi di pasaran',
      'Masalah atau latar belakang kebutuhan yang mendorong lahirnya inovasi',
      'Nama lengkap wartawan yang meliput berita',
      'Tanggal tepat berita tersebut dicetak',
    ],
    correctAnswer: 'Masalah atau latar belakang kebutuhan yang mendorong lahirnya inovasi',
    explanation:
      'Unsur Why menjawab alasan atau persoalan nyata yang melatarbelakangi mengapa inovator menciptakan karya tersebut.',
  },
  {
    id: 'p2-q2',
    type: 'isian-singkat',
    question:
      'Unsur berita yang menguraikan langkah kerja, mekanisme teknologi, atau proses pembuatan inovasi disebut unsur ... (tulis dalam Bahasa Inggris atau Indonesia: How / Bagaimana).',
    correctAnswer: 'how,bagaimana',
    explanation:
      'Unsur How (Bagaimana) menjelaskan proses terciptanya inovasi dan bagaimana inovasi tersebut bekerja membantu pengguna.',
  },
  {
    id: 'p2-q3',
    type: 'benar-salah',
    question:
      'Benar atau Salah: Teras berita (lead) sebaiknya memuat keempat unsur inti seperti What, Who, Where, dan When secara ringkas agar pembaca langsung menangkap pokok informasi.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Teras berita adalah paragraf pembuka yang menjadi etalase berita dan merangkum informasi terpenting secara padat dan menarik.',
  },
  {
    id: 'p2-q4',
    type: 'pilihan-ganda',
    question: 'Perhatikan kutipan: "Uji coba kompor sekam padi ini dilaksanakan di Desa Sukamaju pada awal musim panen." Unsur apa saja yang tampak pada kalimat tersebut?',
    options: [
      'What, Where, dan When',
      'Who, Why, dan How',
      'Why dan How saja',
      'Who dan When saja',
    ],
    correctAnswer: 'What, Where, dan When',
    explanation:
      '"Uji coba kompor sekam padi" = What, "di Desa Sukamaju" = Where, dan "pada awal musim panen" = When.',
  },
];

export interface BerburuKataToken {
  id: string;
  word: string;
  category: 'mental' | 'temporal' | 'none';
  explanation?: string;
}

export const BERBURU_KATA_PARAGRAPH: BerburuKataToken[] = [
  { id: 't1', word: 'Awalnya,', category: 'temporal', explanation: 'Konjungsi temporal yang menandai permulaan urutan waktu.' },
  { id: 't2', word: 'Dina', category: 'none' },
  { id: 't3', word: 'meragukan', category: 'mental', explanation: 'Kata kerja mental yang menggambarkan sikap batin/pikiran meragukan sesuatu.' },
  { id: 't4', word: 'kemampuan', category: 'none' },
  { id: 't5', word: 'mesin', category: 'none' },
  { id: 't6', word: 'pencacah', category: 'none' },
  { id: 't7', word: 'daun', category: 'none' },
  { id: 't8', word: 'buatannya', category: 'none' },
  { id: 't9', word: 'sendiri.', category: 'none' },
  { id: 't10', word: 'Namun,', category: 'none' },
  { id: 't11', word: 'setelah', category: 'temporal', explanation: 'Konjungsi temporal yang menghubungkan peristiwa sesudah kejadian sebelumnya.' },
  { id: 't12', word: 'ia', category: 'none' },
  { id: 't13', word: 'mengamati', category: 'mental', explanation: 'Kata kerja mental/persepsi kognitif saat mencermati hasil kerja alat.' },
  { id: 't14', word: 'hasil', category: 'none' },
  { id: 't15', word: 'kompos', category: 'none' },
  { id: 't16', word: 'yang', category: 'none' },
  { id: 't17', word: 'halus,', category: 'none' },
  { id: 't18', word: 'ia', category: 'none' },
  { id: 't19', word: 'pun', category: 'none' },
  { id: 't20', word: 'meyakini', category: 'mental', explanation: 'Kata kerja mental yang menunjukkan keyakinan dalam pikiran narasumber.' },
  { id: 't21', word: 'manfaatnya.', category: 'none' },
  { id: 't22', word: 'Kemudian,', category: 'temporal', explanation: 'Konjungsi temporal penanda urutan langkah berikutnya.' },
  { id: 't23', word: 'warga', category: 'none' },
  { id: 't24', word: 'sekitar', category: 'none' },
  { id: 't25', word: 'mengagumi', category: 'mental', explanation: 'Kata kerja mental yang menunjukkan respons kekaguman secara batin.' },
  { id: 't26', word: 'alat', category: 'none' },
  { id: 't27', word: 'itu', category: 'none' },
  { id: 't28', word: 'hingga', category: 'temporal', explanation: 'Konjungsi temporal yang menyatakan batas waktu/akhir proses.' },
  { id: 't29', word: 'akhirnya', category: 'temporal', explanation: 'Konjungsi temporal penanda tahap penutup sebuah rangkaian peristiwa.' },
  { id: 't30', word: 'digunakan', category: 'none' },
  { id: 't31', word: 'di', category: 'none' },
  { id: 't32', word: 'bank', category: 'none' },
  { id: 't33', word: 'sampah', category: 'none' },
  { id: 't34', word: 'sekolah.', category: 'none' },
];

export const PERTEMUAN3_QUIZ: QuizQuestion[] = [
  {
    id: 'p3-q1',
    type: 'pilihan-ganda',
    question: 'Manakah kalimat berikut yang menggunakan kata kerja mental?',
    options: [
      'Petani itu memotong batang bambu dengan gergaji.',
      'Tim peneliti berharap inovasi bioplastik ini segera diproduksi massal.',
      'Robot kecil tersebut berjalan mengikuti garis hitam di lantai.',
      'Panitia membagi brosur pameran di gerbang utama.',
    ],
    correctAnswer: 'Tim peneliti berharap inovasi bioplastik ini segera diproduksi massal.',
    explanation:
      'Kata "berharap" adalah kata kerja mental karena menyatakan aktivitas batin/perasaan, bukan tindakan fisik seperti memotong atau berjalan.',
  },
  {
    id: 'p3-q2',
    type: 'pilihan-ganda',
    question: 'Kalimat manakah yang merupakan kalimat tidak langsung yang tepat?',
    options: [
      '"Saya sempat gagal tiga kali sebelum menemukan formula ini," ujar Rafi.',
      'Rafi menjelaskan bahwa ia sempat gagal tiga kali sebelum menemukan formula tersebut.',
      'Rafi berkata, "Jangan pernah takut mencoba hal baru di laboratorium."',
      '"Inovasi ini lahir dari dapur rumah kami," ungkap Ibu Sari.',
    ],
    correctAnswer: 'Rafi menjelaskan bahwa ia sempat gagal tiga kali sebelum menemukan formula tersebut.',
    explanation:
      'Kalimat tidak langsung tidak menggunakan tanda petik, memakai kata penghubung "bahwa", dan menyesuaikan kata ganti orang ("saya" menjadi "ia").',
  },
  {
    id: 'p3-q3',
    type: 'benar-salah',
    question: 'Benar atau Salah: Kata "kemudian", "setelah itu", dan "sejak" termasuk contoh konjungsi temporal.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Konjungsi temporal berfungsi menandai urutan waktu atau kronologi perkembangan suatu inovasi.',
  },
  {
    id: 'p3-q4',
    type: 'isian-singkat',
    question: 'Tanda baca wajib yang mengapit ujaran narasumber dalam kalimat langsung adalah tanda ... (isi satu kata: petik / kutip).',
    correctAnswer: 'petik,kutip',
    explanation:
      'Kalimat langsung selalu diapit tanda petik ganda ("...") untuk menandai kutipan ujaran asli narasumber.',
  },
];

export const COMPARISON_TEXTS = {
  teksInovasi: {
    title: 'Sepatu Penghasil Listrik "LangkahVolt" Sulap Jalan Kaki Jadi Pengisi Daya Ponsel',
    label: 'Teks A · Berita Inovasi yang Menghibur',
    paragraphs: [
      'Bayangkan jika langkah kaki Anda menuju sekolah bukan hanya menyehatkan badan, melainkan juga mengisi penuh baterai ponsel di dalam tas. Ide unik inilah yang berhasil diwujudkan oleh Komunitas Kreasi Muda Surabaya melalui prototipe sepatu "LangkahVolt".',
      'Awalnya, sang penggagas, Dimas Ardianto, merasa kesal ketika ponselnya mati mendadak saat sedang tersesat di jalan. Dari pengalaman itu, ia mulai membayangkan cara mengubah energi gerak pijakan kaki menjadi arus listrik mini. Setelah enam bulan melakukan uji coba di garasi rumah, akhirnya ia menemukan modul piezoelektrik tipis yang nyaman diselipkan di bawah sol sepatu.',
      '"Kami ingin masyarakat merasakan bahwa energi terbarukan tidak selalu mahal dan rumit; cukup melangkah, daya pun terkumpul," ujar Dimas sambil tersenyum saat ditemui di pameran teknologi pelajar, Minggu (12/10). Banyak pengunjung mengagumi kepraktisan sepatu tersebut dan berharap produknya segera dipasarkan secara luas.',
    ],
    highlights: {
      mental: ['membayangkan', 'merasa', 'mengagumi', 'berharap'],
      temporal: ['Awalnya', 'Saat', 'Setelah', 'akhirnya'],
      langsung: ['"Kami ingin masyarakat merasakan bahwa energi terbarukan tidak selalu mahal dan rumit; cukup melangkah, daya pun terkumpul," ujar Dimas sambil tersenyum'],
      tidakLangsung: ['mengajak pembaca membayangkan jika langkah kaki mengisi daya ponsel'],
    },
  },
  teksUmum: {
    title: 'Pemerintah Kota Selesaikan Pembangunan Jalur Pedestrian Sepanjang Dua Kilometer',
    label: 'Teks B · Berita Umum Formal (Hard News)',
    paragraphs: [
      'Pemerintah Kota telah menyelesaikan proyek revitalisasi jalur pedestrian di Jalan Merdeka sepanjang dua kilometer pada Jumat (10/10). Pembangunan tersebut menelan anggaran daerah guna meningkatkan kenyamanan pejalan kaki di kawasan pusat perdagangan.',
      'Kepala Dinas Pekerjaan Umum menyatakan bahwa seluruh fasilitas trotoar kini telah dilengkapi ubin pemandu dan lampu penerangan jalan. Sebelumnya, pengerjaan proyek berlangsung selama empat bulan sejak Juni hingga Oktober dengan pengawasan berkala.',
      'Menurut keterangan resmi dinas terkait, penataan pedagang kaki lima di sepanjang ruas jalan akan dilaksanakan pada awal bulan depan agar fungsi trotoar tetap terjaga sesuai peraturan daerah.',
    ],
    highlights: {
      mental: ['(Minim kata kerja mental — fokus pada tindakan fisik dan administratif seperti menyelesaikan, menyatakan)'],
      temporal: ['pada Jumat', 'Sebelumnya', 'selama empat bulan', 'sejak Juni hingga Oktober', 'pada awal bulan depan'],
      langsung: ['(Tidak menggunakan kalimat langsung untuk menjaga nada laporan resmi yang ringkas)'],
      tidakLangsung: ['Kepala Dinas Pekerjaan Umum menyatakan bahwa seluruh fasilitas trotoar kini telah dilengkapi ubin pemandu...'],
    },
  },
};

export const PERTEMUAN4_QUIZ: QuizQuestion[] = [
  {
    id: 'p4-q1',
    type: 'pilihan-ganda',
    question: 'Berdasarkan perbandingan Teks A dan Teks B, mengapa Teks A lebih banyak memakai kata kerja mental dan kalimat langsung ekspresif?',
    options: [
      'Agar pembaca ikut merasakan emosi, antusiasme, dan sisi manusiawi di balik lahirnya inovasi',
      'Karena berita inovasi tidak membutuhkan fakta lapangan',
      'Supaya panjang paragraf lebih pendek daripada berita umum',
      'Karena berita umum dilarang menggunakan kata kerja sama sekali',
    ],
    correctAnswer: 'Agar pembaca ikut merasakan emosi, antusiasme, dan sisi manusiawi di balik lahirnya inovasi',
    explanation:
      'Kata kerja mental ("membayangkan", "mengagumi") dan kutipan langsung penuh ekspresi membangun kedekatan emosional sehingga berita terasa hangat dan menghibur.',
  },
  {
    id: 'p4-q2',
    type: 'benar-salah',
    question: 'Benar atau Salah: Berita umum formal lebih dominan memakai kalimat tidak langsung dan gaya bahasa lugas untuk menyampaikan pernyataan resmi instansi.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Berita umum (hard news) mengutamakan efisiensi informasi resmi, sehingga kerap merangkum pernyataan pejabat melalui kalimat tidak langsung.',
  },
  {
    id: 'p4-q3',
    type: 'pilihan-ganda',
    question: 'Bagaimana peran konjungsi temporal dalam berita inovasi seperti kisah sepatu "LangkahVolt"?',
    options: [
      'Merangkai proses perjalanan dari munculnya ide, eksperimen, hingga keberhasilan inovasi',
      'Menghitung jumlah biaya produksi di pabrik',
      'Menggantikan seluruh tanda baca titik dan koma',
      'Menunjukkan lokasi geografis pembaca',
    ],
    correctAnswer: 'Merangkai proses perjalanan dari munculnya ide, eksperimen, hingga keberhasilan inovasi',
    explanation:
      'Konjungsi temporal ("awalnya", "setelah", "akhirnya") menciptakan alur cerita penemuan yang hidup dan enak diikuti.',
  },
];

export const STUDIO_TOPIC_SUGGESTIONS = [
  {
    title: 'Alat Pengering Gabah Tenaga Surya Portabel untuk Petani Lokal',
    audience: 'Masyarakat Umum & Pelaku UMKM Tani',
    notes: 'Mengatasi masalah petani saat musim hujan; memakai kolektor panas sederhana dan kipas surya; menghemat waktu pengeringan hingga 40%.',
    sources: 'Wawancara langsung pengrajin/kelompok tani setempat, artikel inovasi pertanian Kementerian Pertanian.',
  },
  {
    title: 'Aplikasi Pelajar Pemantau Bank Sampah Sekolah Berbasis Poin',
    audience: 'Pelajar SMA & Komunitas Lingkungan',
    notes: 'Siswa menyetor botol plastik dan mendapat poin digital yang dapat ditukar alat tulis di koperasi sekolah.',
    sources: 'Wawancara ketua OSIS/tim pengembang aplikasi sekolah, catatan volume sampah bank sampah sekolah.',
  },
  {
    title: 'Inovasi Kuliner UMKM: Keripik Daun Kelor & Kemasan Ramah Lingkungan',
    audience: 'Komunitas Kreatif & Konsumen Muda',
    notes: 'Mengolah tanaman pekarangan bergizi tinggi menjadi camilan renyah kekinian dengan kemasan kertas daur ulang.',
    sources: 'Wawancara pemilik UMKM lokal, data kandungan gizi kelor dari publikasi kesehatan resmi.',
  },
  {
    title: 'Filter Air Sederhana Arang Aktif Tempurung Kelapa untuk Warga Pesisir',
    audience: 'Masyarakat Umum & Pelajar',
    notes: 'Memanfaatkan limbah batok kelapa menjadi karbon aktif penyaring air payau atau keruh menjadi lebih jernih.',
    sources: 'Observasi uji coba laboratorium IPA sekolah, wawancara guru pembimbing riset.',
  },
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Berita',
    category: 'Konsep Berita',
    definition: 'Laporan peristiwa, gagasan, atau fakta aktual yang penting, benar, dan menarik untuk diketahui khalayak luas.',
    example: 'Laporan peluncuran robot pembersih sungai buatan siswa SMA.',
  },
  {
    term: 'Inovasi',
    category: 'Konsep Berita',
    definition: 'Pengenalan hal-hal baru atau pembaruan berupa produk, teknologi, layanan, maupun gagasan sosial yang memberi solusi dan nilai tambah.',
    example: 'Kemasan bumbu mi berbahan rumput laut yang aman dimakan.',
  },
  {
    term: 'Berita Inovasi yang Menghibur',
    category: 'Konsep Berita',
    definition: 'Berita faktual tentang sebuah penemuan atau terobosan baru yang dikemas dengan sudut pandang kreatif, humanis, dan bahasa yang menyegarkan.',
    example: 'Artikel tentang kulkas tanah liat tanpa listrik yang diawali dengan sapaan imajinatif.',
  },
  {
    term: 'Objektivitas',
    category: 'Konsep Berita',
    definition: 'Sikap jujur dan adil jurnalis dalam menyampaikan fakta tanpa memihak atau memanipulasi data.',
    example: 'Menuliskan kelebihan sekaligus keterbatasan prototipe alat berdasarkan hasil uji coba nyata.',
  },
  {
    term: 'Kredibilitas Sumber',
    category: 'Produksi & Penyajian',
    definition: 'Tingkat keandalan dan dapat dipercayanya narasumber atau referensi data yang dikutip dalam berita.',
    example: 'Mengutip keterangan langsung penemu alat serta data uji laboratorium resmi.',
  },
  {
    term: '5W+1H (ADIKSIMBA)',
    category: 'Unsur & Struktur',
    definition: 'Enam unsur pokok kelengkapan berita: What (Apa), Who (Siapa), When (Kapan), Where (Di mana), Why (Mengapa), dan How (Bagaimana).',
    example: 'Setiap paragraf berita inovasi bersama-sama menjawab keenam pertanyaan ini.',
  },
  {
    term: 'Judul (Headline)',
    category: 'Unsur & Struktur',
    definition: 'Kepala berita singkat yang merangkum inti terobosan dan memancing minat pembaca sejak pandangan pertama.',
    example: '"Tak Lagi Dibuang, Kulit Pisang Disulap Jadi Baterai Ramah Lingkungan".',
  },
  {
    term: 'Teras Berita (Lead)',
    category: 'Unsur & Struktur',
    definition: 'Paragraf pembuka berita yang memuat inti peristiwa paling menarik sekaligus merangkum unsur 5W+1H utama.',
    example: 'Paragraf pertama yang mengenalkan siapa penemu dan apa keunikan karyanya.',
  },
  {
    term: 'Tubuh Berita (Body)',
    category: 'Unsur & Struktur',
    definition: 'Bagian utama berita yang menjabarkan rincian latar belakang (Why), cara kerja (How), kronologi, dan kutipan narasumber.',
    example: 'Penjelasan cara sensor ultrasonik bekerja pada tongkat tunanetra.',
  },
  {
    term: 'Penutup Berita (Closing)',
    category: 'Unsur & Struktur',
    definition: 'Bagian akhir berita yang berisi dampak jangka panjang, harapan inovator, atau kalimat reflektif yang meninggalkan kesan kuat.',
    example: 'Harapan tim siswa agar alatnya dapat diproduksi massal bagi masyarakat.',
  },
  {
    term: 'Kata Kerja Mental',
    category: 'Kaidah Kebahasaan',
    definition: 'Verba yang mengekspresikan respons batin, proses berpikir, persepsi, atau perasaan seseorang terhadap suatu hal.',
    example: 'Membayangkan, mengagumi, berharap, menyimpulkan, meragukan.',
  },
  {
    term: 'Konjungsi Temporal',
    category: 'Kaidah Kebahasaan',
    definition: 'Kata penghubung yang menyatakan urutan waktu, kronologi kejadian, atau tahapan proses.',
    example: 'Awalnya, kemudian, setelah itu, selama, hingga, akhirnya.',
  },
  {
    term: 'Kalimat Langsung',
    category: 'Kaidah Kebahasaan',
    definition: 'Kalimat yang menirukan ucapan asli narasumber secara persis dan ditandai oleh tanda petik ganda ("...").',
    example: '"Kami butuh enam bulan menyempurnakan sensor ini," ujar Raka.',
  },
  {
    term: 'Kalimat Tidak Langsung',
    category: 'Kaidah Kebahasaan',
    definition: 'Kalimat yang melaporkan kembali isi pernyataan narasumber tanpa tanda petik dan biasanya menggunakan kata penghubung seperti bahwa.',
    example: 'Raka mengatakan bahwa timnya membutuhkan enam bulan untuk menyempurnakan sensor tersebut.',
  },
  {
    term: 'Infografis',
    category: 'Produksi & Penyajian',
    definition: 'Penyajian informasi berita yang memadukan teks singkat, data angka, dan elemen visual/ikon agar cepat dipahami.',
    example: 'Poster ringkas alur kerja robot pembersih sungai berserta kapasitas sampahnya.',
  },
  {
    term: 'Podcast Berita',
    category: 'Produksi & Penyajian',
    definition: 'Sajian berita berbasis audio yang membawakan cerita inovasi melalui intonasi vokal, efek suara, atau dialog santai.',
    example: 'Rekaman berdurasi 3 menit bergaya obrolan reporter bersama inovator.',
  },
  {
    term: 'Majalah Dinding Digital (Mading Digital)',
    category: 'Produksi & Penyajian',
    definition: 'Media publikasi artikel dan karya visual sekolah dalam format web/blog yang dapat diakses secara daring.',
    example: 'Portal berita inovasi kelas XI yang memuat teks 500 kata beserta ilustrasi.',
  },
  {
    term: 'Esai Reflektif',
    category: 'Produksi & Penyajian',
    definition: 'Tulisan pribadi yang menelaah pengalaman belajar, tantangan yang dihadapi, cara mengatasinya, dan makna yang diperoleh.',
    example: 'Tugas penutup sepanjang 200–300 kata setelah menyajikan berita inovasi.',
  },
];

export const LEARNING_REFERENCES = [
  {
    title: 'Modul Ajar Deep Learning Bahasa Indonesia Kelas XI/Fase F — Bab 2: Menyajikan Berita Inovasi yang Menghibur',
    type: 'Sumber Utama Kurikulum',
    description: 'Landasan capaian pembelajaran (CP No. 32 Tahun 2024), tujuan pembelajaran 6 pertemuan, skenario berdiferensiasi, dan instrumen asesmen.',
  },
  {
    title: 'Kamus Besar Bahasa Indonesia (KBBI) Daring — Badan Pengembangan dan Pembinaan Bahasa',
    type: 'Rujukan Kebahasaan Resmi',
    description: 'Acuan pemilihan kata baku, makna kata kerja mental, serta penulisan istilah serapan teknologi yang tepat.',
  },
  {
    title: 'Ejaan Bahasa Indonesia yang Disempurnakan (EYD Edisi V)',
    type: 'Pedoman Penulisan',
    description: 'Panduan penggunaan tanda petik pada kalimat langsung, penulisan konjungsi, huruf kapital, dan tanda baca jurnalistik.',
  },
  {
    title: 'Buku Siswa Bahasa Indonesia Tingkat Lanjut / Cerdas Cergas Berbahasa dan Bersastra Indonesia Kelas XI (Kemendikbudristek)',
    type: 'Buku Teks Pendamping',
    description: 'Referensi struktur teks berita, analisis unsur ADIKSIMBA (5W+1H), serta praktik penyuntingan teks berita.',
  },
  {
    title: 'Portal Berita Sains, Teknologi & Inovasi Kredibel (BRIN, Kompas Sains, National Geographic Indonesia, Mongabay)',
    type: 'Inspirasi Berita Inovasi',
    description: 'Rujukan untuk melatih kemampuan membedakan sumber terpercaya, memeriksa data riset, dan mengamati gaya feature berita inovasi.',
  },
];

// Data untuk Arena 5 Gim Edukatif
export const GAME_BERITA_BUKAN_ITEMS = [
  {
    id: 'gb-1',
    text: 'Pelajar di Yogyakarta mengolah limbah kulit singkong menjadi plastik pembungkus yang larut dalam air hangat, sekaligus menyelipkan kisah lucu saat adonan gagal di dapur.',
    isInnovationNews: true,
    reason: 'Benar! Mengandung kebaruan solusi ramah lingkungan, fakta terukur, dan gaya cerita yang hangat/menghibur.',
  },
  {
    id: 'gb-2',
    text: 'Harga cabai rawit di Pasar Induk tercatat naik Rp4.000 per kilogram akibat pasokan dari daerah penghasil berkurang.',
    isInnovationNews: false,
    reason: 'Ini adalah berita umum ekonomi sehari-hari, bukan tentang inovasi atau penemuan baru.',
  },
  {
    id: 'gb-3',
    text: 'Komunitas pemuda pesisir membuat lampu mercusuar mini tenaga ombak laut yang membantu nelayan pulang saat malam berkabut.',
    isInnovationNews: true,
    reason: 'Benar! Mengangkat inovasi energi tepat guna yang bermanfaat nyata bagi masyarakat lokal.',
  },
  {
    id: 'gb-4',
    text: 'Katanya air hujan yang dicampur garam bisa membuat baterai ponsel langsung penuh 100% dalam 5 detik! Sebarkan biar semua tahu!',
    isInnovationNews: false,
    reason: 'Bukan berita inovasi! Ini kabar palsu (hoaks) tanpa bukti ilmiah maupun sumber kredibel.',
  },
  {
    id: 'gb-5',
    text: 'Perpustakaan keliling menggunakan sepeda listrik berpanel surya hadir menyapa anak desa dengan fitur audio dongeng interaktif.',
    isInnovationNews: true,
    reason: 'Benar! Memadukan inovasi sosial literasi dan teknologi ramah lingkungan yang menginspirasi.',
  },
  {
    id: 'gb-6',
    text: 'Kemacetan sepanjang tiga kilometer terjadi di Jalan Raya Selatan setelah sebuah truk mengalami pecah ban pada pukul 07.30 WIB.',
    isInnovationNews: false,
    reason: 'Ini berita peristiwa lalu lintas biasa (hard news), tidak membahas inovasi.',
  },
];

export const GAME_PASANGKAN_PAIRS = [
  {
    id: 'pair-1',
    term: 'Kata Kerja Mental',
    definition: 'Kata kerja yang menyatakan pikiran, perasaan, atau respons batin seperti mengagumi dan berharap.',
  },
  {
    id: 'pair-2',
    term: 'Konjungsi Temporal',
    definition: 'Kata hubung penanda urutan waktu atau kronologi seperti awalnya, kemudian, dan akhirnya.',
  },
  {
    id: 'pair-3',
    term: 'Teras Berita (Lead)',
    definition: 'Paragraf pembuka yang merangkum inti informasi terpenting dan menarik perhatian pembaca.',
  },
  {
    id: 'pair-4',
    term: 'Kalimat Langsung',
    definition: 'Kutipan ucapan narasumber secara persis yang selalu diapit tanda petik ganda.',
  },
  {
    id: 'pair-5',
    term: 'Unsur How (Bagaimana)',
    definition: 'Bagian berita yang menjelaskan cara kerja inovasi atau proses pembuatannya.',
  },
  {
    id: 'pair-6',
    term: 'Kredibilitas Sumber',
    definition: 'Tingkat keandalan dan keabsahan narasumber atau data yang digunakan untuk menyusun berita.',
  },
];

export const GAME_TANTANGAN_REPORTER_CHALLENGE = {
  instruction:
    'Susun 5 potongan berita inovasi berikut menjadi urutan struktur berita yang benar: Judul → Teras Berita → Tubuh Berita (Latar & Cara Kerja) → Kutipan Narasumber → Penutup.',
  correctOrder: ['part-judul', 'part-teras', 'part-tubuh1', 'part-tubuh2', 'part-penutup'],
  parts: [
    {
      id: 'part-tubuh2',
      label: 'Kutipan Narasumber',
      text: '"Awalnya saya cuma tidak tahan bau sisa buah di kantin, lalu terpikir mengolahnya menjadi lilin aroma terapi," kata Sinta sambil tertawa ringan.',
    },
    {
      id: 'part-penutup',
      label: 'Penutup Berita',
      text: 'Ke depannya, tim siswa berharap inovasi sederhana ini dapat diadopsi oleh kantin sekolah lain agar limbah organik berkurang sekaligus bernilai ekonomi.',
    },
    {
      id: 'part-judul',
      label: 'Judul Berita',
      text: 'Dari Sisa Kulit Jeruk Kantin, Siswi SMA Ciptakan Lilin Aroma Pengusir Nyamuk yang Ramah Lingkungan',
    },
    {
      id: 'part-tubuh1',
      label: 'Tubuh Berita (Cara Kerja)',
      text: 'Proses pembuatannya cukup sederhana: minyak atsiri dari kulit jeruk diekstrak melalui pemanasan uap ringan, kemudian dicampur dengan lilin kedelai alami agar tidak menghasilkan asap pekat.',
    },
    {
      id: 'part-teras',
      label: 'Teras Berita (Lead)',
      text: 'Siapa sangka tumpukan kulit jeruk di tempat sampah kantin bisa berubah menjadi pengharum ruangan? Sinta Larasati, siswi kelas XI asal Semarang, membuktikannya melalui proyek riset sekolah pada Oktober lalu.',
    },
  ],
};

export const RUBRIC_PRODUK = [
  { id: 'r-prod-1', label: 'Kelengkapan Unsur Berita (5W+1H)', desc: 'Memuat Apa, Siapa, Kapan, Di mana, Mengapa, dan Bagaimana secara lengkap dan akurat.' },
  { id: 'r-prod-2', label: 'Penerapan Kaidah Kebahasaan Berita', desc: 'Tepat menggunakan kata kerja mental, konjungsi temporal, kalimat langsung, dan tidak langsung.' },
  { id: 'r-prod-3', label: 'Struktur Teks Berita yang Jelas & Koheren', desc: 'Tersusun runtut dari Judul, Teras Berita, Tubuh Berita, hingga Penutup (minimal 500 kata).' },
  { id: 'r-prod-4', label: 'Kreativitas dan Orisinalitas Penyajian', desc: 'Format artikel/infografis/podcast/video kreatif, menarik, dan sesuai topik inovasi.' },
  { id: 'r-prod-5', label: 'Daya Hibur Informasi', desc: 'Bahasa segar, memikat rasa ingin tahu, dan menghibur tanpa mengurangi keakuratan fakta.' },
];

export const RUBRIC_PRESENTASI = [
  { id: 'r-pres-1', label: 'Kejelasan dan Kelancaran Penyampaian', desc: 'Artikulasi jelas, tempo teratur, intonasi hidup, dan percaya diri di depan audiens.' },
  { id: 'r-pres-2', label: 'Penguasaan Materi', desc: 'Memahami inovasi yang diangkat beserta data pendukungnya tanpa sekadar membaca penuh.' },
  { id: 'r-pres-3', label: 'Gaya Bahasa yang Menarik dan Menghibur', desc: 'Mampu menjaga perhatian audiens dengan pembukaan memikat dan bahasa komunikatif.' },
  { id: 'r-pres-4', label: 'Respons terhadap Pertanyaan', desc: 'Menjawab pertanyaan teman atau guru dengan logis, sopan, dan berdasar fakta.' },
  { id: 'r-pres-5', label: 'Kerja Sama Tim', desc: 'Pembagian peran penyajian seimbang dan saling mendukung saat sesi presentasi/tanya jawab.' },
];

export const RUBRIC_ESAI = [
  { id: 'r-esai-1', label: 'Kedalaman Refleksi', desc: 'Mengungkap proses belajar, tantangan nyata, solusi yang dilakukan, serta hal paling berkesan (200–300 kata).' },
  { id: 'r-esai-2', label: 'Keterkaitan dengan Tujuan Pembelajaran', desc: 'Mengaitkan pengalaman diri dengan penguasaan materi berita inovasi, 5W+1H, dan kebahasaan.' },
  { id: 'r-esai-3', label: 'Struktur dan Tata Bahasa Esai', desc: 'Paragraf terpadu, ejaan sesuai EYD V, dan alur tulisan mudah dipahami.' },
];

export const BADGE_CATALOG: Record<string, { name: string; desc: string }> = {
  'penjelajah-awal': { name: 'Penjelajah Inovasi', desc: 'Menyelesaikan Apersepsi & Asesmen Diagnostik' },
  'kurator-inovasi': { name: 'Kurator Inovasi', desc: 'Menuntaskan Pertemuan 1 & gim Berita atau Bukan' },
  'mata-elang-5w1h': { name: 'Mata Elang 5W+1H', desc: 'Menuntaskan Detektif Berita pada Pertemuan 2' },
  'pemburu-kaidah': { name: 'Pemburu Kaidah', desc: 'Menaklukkan Berburu Kata pada Pertemuan 3' },
  'analis-kritis': { name: 'Analis Bahasa Kritis', desc: 'Menyelesaikan Perbandingan Kaidah Kebahasaan Pertemuan 4' },
  'editor-studio': { name: 'Editor Studio Jurnalistik', desc: 'Menyusun draf berita di Studio Jurnalistik Pertemuan 5' },
  'bintang-panggung': { name: 'Bintang Panggung Berita', desc: 'Menuntaskan Panggung Berita & Esai Reflektif Pertemuan 6' },
  'master-jurnalis': { name: 'Master Jurnalis Muda', desc: 'Menyelesaikan seluruh 5 Gim Edukatif di Arena Gim' },
};

export const GAME_NAMES: Record<GameId, string> = {
  'detektif-berita': 'Detektif Berita (5W+1H)',
  'berita-atau-bukan': 'Berita Inovasi atau Bukan?',
  'berburu-kata': 'Berburu Kata Kebahasaan',
  'pasangkan-jawaban': 'Pasangkan Jawaban Istilah',
  'tantangan-reporter': 'Tantangan Reporter (Urutkan Struktur)',
};

export interface YouTubeVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  topicTag: string;
  description: string;
}

export const YOUTUBE_LEARNING_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'vid-apersepsi',
    youtubeId: 'rIgRclQM1iQ',
    title: 'Rangkuman Materi Bahasa Indonesia Kelas 11 Bab 2: Menyajikan Berita Inovasi yang Menghibur',
    channel: 'Tama Edukasi',
    topicTag: 'Pengantar Bab 2 · Gambaran Umum',
    description:
      'Ringkasan menyeluruh materi Bab 2 mulai dari informasi aktual, struktur teks berita, hingga persiapan penyajian berita inovasi.',
  },
  {
    id: 'vid-p1-p2',
    youtubeId: '8nrUSVk0K40',
    title: 'Karakteristik Berita Inovasi yang Menghibur dan Unsur-Unsur Berita 5W+1H',
    channel: 'NUR ASTRIANA',
    topicTag: 'Pertemuan 1–2 · Karakteristik & 5W+1H',
    description:
      'Penjelasan karakteristik berita inovasi yang menghibur serta cara menganalisis enam unsur pokok berita (What, Who, Where, When, Why, How).',
  },
  {
    id: 'vid-p3-p4',
    youtubeId: 'VR-5pFr1TBo',
    title: 'Video Pembelajaran Bab 2: Teks Berita Inovasi Kelas XI SMA/MA',
    channel: 'Iqbalthaw',
    topicTag: 'Pertemuan 3–4 · Struktur & Kaidah Kebahasaan',
    description:
      'Membahas konsep berita inovasi, struktur penyusunan, kaidah kebahasaan teks berita, dan latihan membandingkan teks.',
  },
  {
    id: 'vid-p5',
    youtubeId: '3v3VaEPT2MY',
    title: 'Menyajikan Berita Inovasi yang Menghibur (Langkah Penyusunan Berita)',
    channel: 'VINA',
    topicTag: 'Pertemuan 5 · Menulis Draf Berita',
    description:
      'Panduan langkah demi langkah menyusun teks berita inovasi yang faktual, terstruktur, dan komunikatif bagi pembaca.',
  },
  {
    id: 'vid-p6',
    youtubeId: 'eJEOmMVM5Hw',
    title: 'Teks Berita, Struktur, dan Cara Membuat Vlog Berita Kurikulum Merdeka',
    channel: 'AnggaraPM',
    topicTag: 'Pertemuan 6 · Panggung Berita & Vlog',
    description:
      'Panduan praktik menyajikan berita inovasi secara audiovisual dalam bentuk vlog atau video presentasi yang menarik.',
  },
];

