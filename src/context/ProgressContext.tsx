import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ComparisonNotes,
  DiagnosticState,
  GameId,
  LearningProgress,
  PanggungChecklist,
  StudioDraft,
  TeacherRubricScores,
} from '../types/learning';

const STORAGE_KEY = 'jurnalistik_kreatif_bab2_progress_v1';

const DEFAULT_PROGRESS: LearningProgress = {
  visitedCover: false,
  completedMeetings: [],
  quizScores: {},
  gameScores: {
    'detektif-berita': 0,
    'berita-atau-bukan': 0,
    'berburu-kata': 0,
    'pasangkan-jawaban': 0,
    'tantangan-reporter': 0,
  },
  diagnostic: {
    completed: false,
    guessedInnovations: {},
    answerBerita: '',
    answerInovasi: '',
    interestArea: '',
    oneWord: '',
  },
  comparisonNotes: {
    tableAnswers: {
      mental: { inovasi: '', umum: '' },
      temporal: { inovasi: '', umum: '' },
      kutipan: { inovasi: '', umum: '' },
      gaya: { inovasi: '', umum: '' },
    },
    mindMapNodes: {
      ciriInovasi: '',
      ciriUmum: '',
      kesimpulan: '',
    },
    checked: false,
  },
  studioDraft: {
    topic: '',
    audience: 'Pelajar SMA & Masyarakat Umum',
    format: 'Artikel Mading Digital / Blog',
    researchNotes: '',
    sources: '',
    credibilityChecks: {
      verifiedFact: false,
      clearSource: false,
      twoSources: false,
      noClickbaitHoax: false,
    },
    title: '',
    lead: '',
    body: '',
    closing: '',
    checklist5W1H: {
      what: false,
      who: false,
      when: false,
      where: false,
      why: false,
      how: false,
    },
    revisionChecks: {
      mentalVerb: false,
      temporalConjunction: false,
      directIndirectSpeech: false,
      entertainingTone: false,
      eydSpelling: false,
    },
  },
  panggungChecklist: {
    produkSiap: {},
    kelengkapanBerita: {},
  },
  reflectiveEssay: '',
  teacherRubric: {
    evaluatorName: '',
    productScores: {},
    presentationScores: {},
    essayScores: {},
    teacherFeedback: '',
  },
  xp: 0,
  badges: [],
};

interface ProgressContextValue {
  progress: LearningProgress;
  setVisitedCover: () => void;
  markMeetingComplete: (meetingId: number) => void;
  saveQuizScore: (quizId: string, score: number) => void;
  saveGameScore: (gameId: GameId, score: number) => void;
  updateDiagnostic: (partial: Partial<DiagnosticState>) => void;
  updateComparisonNotes: (notes: ComparisonNotes) => void;
  updateStudioDraft: (partial: Partial<StudioDraft>) => void;
  updatePanggungChecklist: (checklist: PanggungChecklist) => void;
  updateReflectiveEssay: (text: string) => void;
  updateTeacherRubric: (partial: Partial<TeacherRubricScores>) => void;
  awardBadge: (badgeId: string, bonusXp?: number) => void;
  resetAllProgress: () => void;
  countWords: (text: string) => number;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<LearningProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          diagnostic: { ...DEFAULT_PROGRESS.diagnostic, ...parsed.diagnostic },
          comparisonNotes: {
            ...DEFAULT_PROGRESS.comparisonNotes,
            ...parsed.comparisonNotes,
          },
          studioDraft: {
            ...DEFAULT_PROGRESS.studioDraft,
            ...parsed.studioDraft,
            credibilityChecks: {
              ...DEFAULT_PROGRESS.studioDraft.credibilityChecks,
              ...(parsed.studioDraft?.credibilityChecks || {}),
            },
            checklist5W1H: {
              ...DEFAULT_PROGRESS.studioDraft.checklist5W1H,
              ...(parsed.studioDraft?.checklist5W1H || {}),
            },
            revisionChecks: {
              ...DEFAULT_PROGRESS.studioDraft.revisionChecks,
              ...(parsed.studioDraft?.revisionChecks || {}),
            },
          },
          panggungChecklist: {
            ...DEFAULT_PROGRESS.panggungChecklist,
            ...(parsed.panggungChecklist || {}),
          },
          teacherRubric: {
            ...DEFAULT_PROGRESS.teacherRubric,
            ...(parsed.teacherRubric || {}),
          },
          gameScores: {
            ...DEFAULT_PROGRESS.gameScores,
            ...(parsed.gameScores || {}),
          },
        };
      }
    } catch {
      // Ignore storage parsing errors and use default
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const countWords = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const setVisitedCover = () => {
    setProgress((prev) => ({ ...prev, visitedCover: true }));
  };

  const awardBadge = (badgeId: string, bonusXp = 50) => {
    setProgress((prev) => {
      if (prev.badges.includes(badgeId)) return prev;
      return {
        ...prev,
        badges: [...prev.badges, badgeId],
        xp: prev.xp + bonusXp,
      };
    });
  };

  const markMeetingComplete = (meetingId: number) => {
    setProgress((prev) => {
      const already = prev.completedMeetings.includes(meetingId);
      const nextCompleted = already
        ? prev.completedMeetings
        : [...prev.completedMeetings, meetingId].sort((a, b) => a - b);

      const badgeMap: Record<number, string> = {
        1: 'kurator-inovasi',
        2: 'mata-elang-5w1h',
        3: 'pemburu-kaidah',
        4: 'analis-kritis',
        5: 'editor-studio',
        6: 'bintang-panggung',
      };
      const newBadge = badgeMap[meetingId];
      const nextBadges =
        newBadge && !prev.badges.includes(newBadge)
          ? [...prev.badges, newBadge]
          : prev.badges;

      return {
        ...prev,
        completedMeetings: nextCompleted,
        badges: nextBadges,
        xp: already ? prev.xp : prev.xp + 100,
      };
    });
  };

  const saveQuizScore = (quizId: string, score: number) => {
    setProgress((prev) => {
      const prevBest = prev.quizScores[quizId] || 0;
      const xpGain = score > prevBest ? Math.round((score - prevBest) * 0.5) : 0;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [quizId]: Math.max(prevBest, score),
        },
        xp: prev.xp + xpGain,
      };
    });
  };

  const saveGameScore = (gameId: GameId, score: number) => {
    setProgress((prev) => {
      const prevBest = prev.gameScores[gameId] || 0;
      const nextGameScores = {
        ...prev.gameScores,
        [gameId]: Math.max(prevBest, score),
      };
      const allPlayed = (Object.values(nextGameScores) as number[]).every((s) => s > 0);
      const nextBadges =
        allPlayed && !prev.badges.includes('master-jurnalis')
          ? [...prev.badges, 'master-jurnalis']
          : prev.badges;
      const xpGain = score > prevBest ? Math.round((score - prevBest) * 0.6) : 10;
      return {
        ...prev,
        gameScores: nextGameScores,
        badges: nextBadges,
        xp: prev.xp + xpGain,
      };
    });
  };

  const updateDiagnostic = (partial: Partial<DiagnosticState>) => {
    setProgress((prev) => {
      const nextDiagnostic = { ...prev.diagnostic, ...partial };
      const shouldAward =
        nextDiagnostic.completed && !prev.badges.includes('penjelajah-awal');
      return {
        ...prev,
        diagnostic: nextDiagnostic,
        badges: shouldAward ? [...prev.badges, 'penjelajah-awal'] : prev.badges,
        xp: shouldAward ? prev.xp + 75 : prev.xp,
      };
    });
  };

  const updateComparisonNotes = (notes: ComparisonNotes) => {
    setProgress((prev) => ({ ...prev, comparisonNotes: notes }));
  };

  const updateStudioDraft = (partial: Partial<StudioDraft>) => {
    setProgress((prev) => ({
      ...prev,
      studioDraft: { ...prev.studioDraft, ...partial },
    }));
  };

  const updatePanggungChecklist = (checklist: PanggungChecklist) => {
    setProgress((prev) => ({ ...prev, panggungChecklist: checklist }));
  };

  const updateReflectiveEssay = (text: string) => {
    setProgress((prev) => ({ ...prev, reflectiveEssay: text }));
  };

  const updateTeacherRubric = (partial: Partial<TeacherRubricScores>) => {
    setProgress((prev) => ({
      ...prev,
      teacherRubric: { ...prev.teacherRubric, ...partial },
    }));
  };

  const resetAllProgress = () => {
    setProgress({ ...DEFAULT_PROGRESS, visitedCover: true });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        setVisitedCover,
        markMeetingComplete,
        saveQuizScore,
        saveGameScore,
        updateDiagnostic,
        updateComparisonNotes,
        updateStudioDraft,
        updatePanggungChecklist,
        updateReflectiveEssay,
        updateTeacherRubric,
        awardBadge,
        resetAllProgress,
        countWords,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
