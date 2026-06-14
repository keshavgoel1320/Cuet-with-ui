/* ═══════════════════════════════════════════════════════
   App-wide constants & data definitions
   ═══════════════════════════════════════════════════════ */

export interface Subject {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  bgColor: string;
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
  classLevel?: 11 | 12;
  ncertBookSlug?: string;
  questionCounts?: {
    [year: string]: number; // e.g. "2025": 8
  };
  totalQuestions?: number;
}

export interface Question {
  id: string;
  subjectId: string;
  chapterId: string;
  topicId?: string;
  sourceType: 'practice' | 'ncert_exercise' | 'custom' | 'nta_mock';
  sourceExam?: string;
  sourceYear?: number;
  sourceShift?: string;
  questionText: string;
  questionHtml?: string;
  questionImageUrl?: string;
  questionType: 'mcq' | 'integer' | 'assertion_reason';
  options: QuestionOption[];
  correctOption: number; // 1-4
  solutionText?: string;
  solutionHtml?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  marksCorrect: number;
  marksIncorrect: number;
  ncertChunkIds?: string[];
  ncertBookSlug?: string;
  attemptCount?: number;
  correctCount?: number;
  avgTimeSeconds?: number;
}

export interface QuestionOption {
  number: number;
  text: string;
  html?: string;
  imageUrl?: string;
}

export interface TestSession {
  id: string;
  testType: 'chapter_wise' | 'custom' | 'full_mock' | 'daily_challenge';
  title: string;
  subjectIds: string[];
  chapterIds: string[];
  questionCount: number;
  timeLimitSeconds?: number;
  startedAt: string;
  completedAt?: string;
  totalCorrect: number;
  totalIncorrect: number;
  totalUnattempted: number;
  totalScore: number;
  maxScore: number;
  accuracy?: number;
  isCompleted: boolean;
}

export interface UserAnswer {
  questionId: string;
  selectedOption: number | null;
  isCorrect: boolean | null;
  timeSpentSeconds: number;
  isBookmarked: boolean;
  isFlagged: boolean;
}

/* ── Subject data ──────────────────────────────────────── */

export const SUBJECTS: Subject[] = [
  {
    id: 'economics',
    name: 'Economics',
    slug: 'economics',
    icon: '📊',
    color: 'var(--subject-economics)',
    bgColor: 'var(--subject-economics-bg)',
    chapters: [
      { id: 'eco-1', name: 'Indian Economy on the Eve of Independence', slug: 'indian-economy-eve-independence', sortOrder: 1, classLevel: 12, ncertBookSlug: 'leac200' },
      { id: 'eco-2', name: 'Indian Economy 1950-1990', slug: 'indian-economy-1950-1990', sortOrder: 2, classLevel: 12, ncertBookSlug: 'leac200' },
      { id: 'eco-3', name: 'Liberalisation, Privatisation and Globalisation', slug: 'lpg', sortOrder: 3, classLevel: 12, ncertBookSlug: 'leac200' },
      { id: 'eco-4', name: 'Poverty', slug: 'poverty', sortOrder: 4, classLevel: 12, ncertBookSlug: 'leac200' },
      { id: 'eco-5', name: 'Human Capital Formation', slug: 'human-capital', sortOrder: 5, classLevel: 12, ncertBookSlug: 'leac200' },
      { id: 'eco-6', name: 'Rural Development', slug: 'rural-development', sortOrder: 6, classLevel: 12, ncertBookSlug: 'leac200' },
      { id: 'eco-7', name: 'Employment', slug: 'employment', sortOrder: 7, classLevel: 12, ncertBookSlug: 'leac201' },
      { id: 'eco-8', name: 'Infrastructure', slug: 'infrastructure', sortOrder: 8, classLevel: 12, ncertBookSlug: 'leac201' },
      { id: 'eco-9', name: 'Environment & Sustainable Development', slug: 'environment-sustainable', sortOrder: 9, classLevel: 12, ncertBookSlug: 'leac201' },
      { id: 'eco-10', name: 'Comparative Development Experiences', slug: 'comparative-development', sortOrder: 10, classLevel: 12, ncertBookSlug: 'leac201' },
      { id: 'eco-11', name: 'Introduction to Microeconomics', slug: 'intro-micro', sortOrder: 11, classLevel: 11, ncertBookSlug: 'leac202' },
      { id: 'eco-12', name: 'Theory of Consumer Behaviour', slug: 'consumer-behaviour', sortOrder: 12, classLevel: 11, ncertBookSlug: 'leac202' },
      { id: 'eco-13', name: 'Production and Costs', slug: 'production-costs', sortOrder: 13, classLevel: 11, ncertBookSlug: 'leac202' },
      { id: 'eco-14', name: 'Theory of the Firm', slug: 'theory-of-firm', sortOrder: 14, classLevel: 11, ncertBookSlug: 'leac202' },
      { id: 'eco-15', name: 'Market Equilibrium', slug: 'market-equilibrium', sortOrder: 15, classLevel: 11, ncertBookSlug: 'leac202' },
      { id: 'eco-16', name: 'Non-Competitive Markets', slug: 'non-competitive-markets', sortOrder: 16, classLevel: 11, ncertBookSlug: 'leac202' },
    ],
  },
  {
    id: 'maths',
    name: 'Maths',
    slug: 'maths',
    icon: '📐',
    color: 'var(--subject-english)',
    bgColor: 'var(--subject-english-bg)',
    chapters: [
      { id: 'math-1', name: 'Relations and Functions', slug: 'relations-functions', sortOrder: 1, classLevel: 12 },
      { id: 'math-2', name: 'Inverse Trigonometric Functions', slug: 'inverse-trig', sortOrder: 2, classLevel: 12 },
      { id: 'math-3', name: 'Matrices', slug: 'matrices', sortOrder: 3, classLevel: 12 },
      { id: 'math-4', name: 'Determinants', slug: 'determinants', sortOrder: 4, classLevel: 12 },
      { id: 'math-5', name: 'Continuity and Differentiability', slug: 'continuity-differentiability', sortOrder: 5, classLevel: 12 },
      { id: 'math-6', name: 'Application of Derivatives', slug: 'application-derivatives', sortOrder: 6, classLevel: 12 },
      { id: 'math-7', name: 'Integrals', slug: 'integrals', sortOrder: 7, classLevel: 12 },
      { id: 'math-8', name: 'Application of Integrals', slug: 'application-integrals', sortOrder: 8, classLevel: 12 },
      { id: 'math-9', name: 'Differential Equations', slug: 'differential-equations', sortOrder: 9, classLevel: 12 },
      { id: 'math-10', name: 'Linear Programming', slug: 'linear-programming', sortOrder: 10, classLevel: 12 },
      { id: 'math-11', name: 'Probability', slug: 'probability', sortOrder: 11, classLevel: 12 },
    ],
  },
  {
    id: 'bst',
    name: 'Business Studies',
    slug: 'bst',
    icon: '💼',
    color: 'var(--subject-bst)',
    bgColor: 'var(--subject-bst-bg)',
    chapters: [
      { id: 'bst-1', name: 'Nature & Significance of Management', slug: 'nature-significance-mgmt', sortOrder: 1, classLevel: 12 },
      { id: 'bst-2', name: 'Principles of Management', slug: 'principles-mgmt', sortOrder: 2, classLevel: 12 },
      { id: 'bst-3', name: 'Business Environment', slug: 'business-environment', sortOrder: 3, classLevel: 12 },
      { id: 'bst-4', name: 'Planning', slug: 'planning', sortOrder: 4, classLevel: 12 },
      { id: 'bst-5', name: 'Organising', slug: 'organising', sortOrder: 5, classLevel: 12 },
      { id: 'bst-6', name: 'Staffing', slug: 'staffing', sortOrder: 6, classLevel: 12 },
      { id: 'bst-7', name: 'Directing', slug: 'directing', sortOrder: 7, classLevel: 12 },
      { id: 'bst-8', name: 'Controlling', slug: 'controlling', sortOrder: 8, classLevel: 12 },
      { id: 'bst-9', name: 'Financial Management', slug: 'financial-management', sortOrder: 9, classLevel: 11 },
      { id: 'bst-10', name: 'Financial Markets', slug: 'financial-markets', sortOrder: 10, classLevel: 11 },
      { id: 'bst-11', name: 'Marketing Management', slug: 'marketing-management', sortOrder: 11, classLevel: 11 },
      { id: 'bst-12', name: 'Consumer Protection', slug: 'consumer-protection', sortOrder: 12, classLevel: 11 },
    ],
  },
  {
    id: 'accounts',
    name: 'Accounts',
    slug: 'accounts',
    icon: '📒',
    color: 'var(--subject-gat)',
    bgColor: 'var(--subject-gat-bg)',
    chapters: [
      { id: 'acc-1', name: 'Accounting for Not-for-Profit Organisations', slug: 'npo-accounting', sortOrder: 1, classLevel: 12 },
      { id: 'acc-2', name: 'Accounting for Partnership Firms', slug: 'partnership-firms', sortOrder: 2, classLevel: 12 },
      { id: 'acc-3', name: 'Reconstitution of Partnership', slug: 'reconstitution-partnership', sortOrder: 3, classLevel: 12 },
      { id: 'acc-4', name: 'Dissolution of Partnership', slug: 'dissolution-partnership', sortOrder: 4, classLevel: 12 },
      { id: 'acc-5', name: 'Accounting for Share Capital', slug: 'share-capital', sortOrder: 5, classLevel: 12 },
      { id: 'acc-6', name: 'Issue and Redemption of Debentures', slug: 'debentures', sortOrder: 6, classLevel: 12 },
      { id: 'acc-7', name: 'Financial Statements of a Company', slug: 'financial-statements', sortOrder: 7, classLevel: 12 },
      { id: 'acc-8', name: 'Analysis of Financial Statements', slug: 'analysis-financial-statements', sortOrder: 8, classLevel: 12 },
      { id: 'acc-9', name: 'Accounting Ratios', slug: 'accounting-ratios', sortOrder: 9, classLevel: 12 },
      { id: 'acc-10', name: 'Cash Flow Statement', slug: 'cash-flow-statement', sortOrder: 10, classLevel: 12 },
    ],
  },
];

export const EXAM_INFO = {
  name: 'CUET UG',
  fullName: 'Common University Entrance Test (UG)',
  conductor: 'NTA (National Testing Agency)',
  mode: 'Computer Based Test (CBT)',
  questionFormat: 'Multiple Choice Questions (MCQs)',
  questionsPerPaper: 50,
  marksPerQuestion: 5,
  negativeMarking: -1,
  totalMarksPerPaper: 250,
  durationMinutes: 60,
  maxSubjects: 5,
};

export const NAV_ITEMS = [
  { label: 'Home', href: '/', icon: '🏠' },
  { label: 'Practice', href: '/practice', icon: '📝' },
  { label: 'Ask NCERT', href: '/ask', icon: '🤖' },
  { label: 'Bookmarks', href: '/bookmarks', icon: '🔖' },
  { label: 'Performance', href: '/performance', icon: '📊' },
  { label: 'Support', href: '/support', icon: '🎧' },
];
