export type PageRoute =
  | 'cover'
  | 'dashboard'
  | 'apersepsi'
  | 'pertemuan-1'
  | 'pertemuan-2'
  | 'pertemuan-3'
  | 'pertemuan-4'
  | 'pertemuan-5'
  | 'pertemuan-6'
  | 'arena-gim'
  | 'evaluasi'
  | 'glosarium'
  | 'ringkasan'
  | 'petunjuk'
  | 'referensi';

export type GameId =
  | 'detektif-berita'
  | 'berita-atau-bukan'
  | 'berburu-kata'
  | 'pasangkan-jawaban'
  | 'tantangan-reporter';

export interface DiagnosticState {
  completed: boolean;
  guessedInnovations: Record<string, boolean>;
  answerBerita: string;
  answerInovasi: string;
  interestArea: 'Teknologi' | 'Pertanian' | 'Kesehatan' | 'Sosial & Kuliner' | '';
  oneWord: string;
}

export interface StudioDraft {
  topic: string;
  audience: string;
  format: 'Artikel Mading Digital / Blog' | 'Infografis' | 'Naskah Podcast' | 'Naskah Video Pendek';
  researchNotes: string;
  sources: string;
  credibilityChecks: {
    verifiedFact: boolean;
    clearSource: boolean;
    twoSources: boolean;
    noClickbaitHoax: boolean;
  };
  title: string;
  lead: string;
  body: string;
  closing: string;
  checklist5W1H: {
    what: boolean;
    who: boolean;
    when: boolean;
    where: boolean;
    why: boolean;
    how: boolean;
  };
  revisionChecks: {
    mentalVerb: boolean;
    temporalConjunction: boolean;
    directIndirectSpeech: boolean;
    entertainingTone: boolean;
    eydSpelling: boolean;
  };
}

export interface PanggungChecklist {
  produkSiap: Record<string, boolean>;
  kelengkapanBerita: Record<string, boolean>;
}

export interface TeacherRubricScores {
  evaluatorName: string;
  productScores: Record<string, number>;
  presentationScores: Record<string, number>;
  essayScores: Record<string, number>;
  teacherFeedback: string;
}

export interface ComparisonNotes {
  tableAnswers: Record<string, { inovasi: string; umum: string }>;
  mindMapNodes: {
    ciriInovasi: string;
    ciriUmum: string;
    kesimpulan: string;
  };
  checked: boolean;
}

export interface LearningProgress {
  visitedCover: boolean;
  completedMeetings: number[];
  quizScores: Record<string, number>; // e.g., 'p1': 80, 'p2': 100
  gameScores: Record<GameId, number>;
  diagnostic: DiagnosticState;
  comparisonNotes: ComparisonNotes;
  studioDraft: StudioDraft;
  panggungChecklist: PanggungChecklist;
  reflectiveEssay: string;
  teacherRubric: TeacherRubricScores;
  xp: number;
  badges: string[];
}

export interface QuizQuestion {
  id: string;
  type: 'pilihan-ganda' | 'benar-salah' | 'isian-singkat';
  question: string;
  options?: string[];
  correctAnswer: string; // exact string for MC / Benar / Salah, or comma-separated accepted keywords for isian-singkat
  explanation: string;
}

export interface GlossaryItem {
  term: string;
  category: 'Konsep Berita' | 'Unsur & Struktur' | 'Kaidah Kebahasaan' | 'Produksi & Penyajian';
  definition: string;
  example: string;
}
