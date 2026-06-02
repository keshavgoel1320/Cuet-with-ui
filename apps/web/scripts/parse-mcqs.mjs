import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../../../material for mcq');
const OUT_FILE = path.join(__dirname, '../src/lib/mcq-questions-data.ts');

const SUBJECT_FILES = [
  { slug: 'accounts', file: 'Accounts.md' },
  { slug: 'economics', file: 'eco.md' },
  { slug: 'bst', file: 'bst .md' },
  { slug: 'maths', file: 'maths/Chapter1_Algebra.md' },
  { slug: 'maths', file: 'maths/Chapter2_Calculus.md' },
  { slug: 'maths', file: 'maths/Chapter3_Integration.md' },
  { slug: 'maths', file: 'maths/Chapter4_DifferentialEquations.md' },
  { slug: 'maths', file: 'maths/Chapter5_Probability.md' },
  { slug: 'maths', file: 'maths/Chapter6_LinearProgramming.md' }
];

// Keywords to map questions to chapters roughly
const CHAPTER_KEYWORDS = {
  accounts: {
    'npo-accounting': ['not-for-profit', 'npo', 'income and expenditure', 'receipts and payments', 'subscription', 'legacy', 'honorarium', 'donation'],
    'partnership-firms': ['partnership', 'partner', 'deed', 'capital account', 'current account', 'drawings', 'interest on capital'],
    'reconstitution-partnership': ['goodwill', 'sacrificing ratio', 'gaining ratio', 'revaluation', 'admission', 'retirement', 'death'],
    'dissolution-partnership': ['dissolution', 'realisation', 'firm closes', 'insolvent'],
    'share-capital': ['share', 'equity', 'preference', 'forfeiture', 'reissue', 'pro-rata', 'allotment', 'calls in arrear'],
    'debentures': ['debenture', 'redemption', 'drr', 'dri', 'sinking fund'],
    'financial-statements': ['schedule iii', 'balance sheet format', 'statement of profit and loss', 'operating cycle', 'contingent liabilities'],
    'analysis-financial-statements': ['comparative', 'common size', 'trend analysis', 'financial analysis'],
    'accounting-ratios': ['ratio', 'current ratio', 'quick ratio', 'debt to equity', 'inventory turnover', 'roi', 'return on investment', 'liquid'],
    'cash-flow-statement': ['cash flow', 'as-3', 'operating activity', 'investing activity', 'financing activity', 'cash equivalents']
  },
  economics: {
    'indian-economy-eve-independence': ['eve of independence', 'colonial', 'zamindari', 'british rule'],
    'indian-economy-1950-1990': ['five year plan', 'mahalanobis', 'green revolution', 'import substitution', 'karve committee', '1950-1990'],
    'lpg': ['liberalisation', 'privatisation', 'globalisation', 'nep 1991', 'wto', 'imf', 'outsourcing'],
    'poverty': ['poverty', 'bpl', 'head count ratio', 'absolute poverty', 'relative poverty', 'mgnrega', 'calorie'],
    'human-capital': ['human capital', 'education', 'health', 'human development'],
    'rural-development': ['rural', 'nabard', 'agricultural marketing', 'organic farming', 'kudumbashree', 'self help group'],
    'employment': ['employment', 'unemployment', 'workforce', 'labour force', 'casualisation', 'informalisation'],
    'infrastructure': ['infrastructure', 'energy', 'health', 'morbidity', 'power'],
    'environment-sustainable': ['environment', 'pollution', 'sustainable development', 'global warming', 'ozone', 'carrying capacity'],
    'comparative-development': ['china', 'pakistan', 'comparative', 'glf', 'great leap forward', 'special economic zones'],
    'intro-micro': ['microeconomics', 'ppf', 'production possibility', 'opportunity cost', 'central problems'],
    'consumer-behaviour': ['utility', 'indifference curve', 'budget line', 'consumer equilibrium', 'demand', 'elasticity'],
    'production-costs': ['production function', 'returns to a factor', 'cost', 'fixed cost', 'variable cost', 'marginal cost', 'average cost'],
    'theory-of-firm': ['supply', 'revenue', 'perfect competition', 'price taker', 'producer equilibrium'],
    'market-equilibrium': ['equilibrium price', 'equilibrium quantity', 'price ceiling', 'price floor', 'excess demand', 'excess supply'],
    'non-competitive-markets': ['monopoly', 'monopolistic', 'oligopoly', 'cartel', 'product differentiation']
  },
  bst: {
    'nature-significance-mgmt': ['management', 'effectiveness', 'efficiency', 'coordination', 'art or science', 'levels of management'],
    'principles-mgmt': ['fayol', 'taylor', 'principles', 'scientific management', 'esprit de corps', 'equity', 'scalar chain', 'gang plank'],
    'business-environment': ['environment', 'peast', 'legal environment', 'economic environment', 'demonetisation', 'dimensions'],
    'planning': ['planning', 'plan', 'objective', 'strategy', 'policy', 'procedure', 'rule', 'program', 'budget'],
    'organising': ['organising', 'structure', 'functional', 'divisional', 'delegation', 'decentralisation', 'authority', 'responsibility'],
    'staffing': ['staffing', 'recruitment', 'selection', 'training', 'development', 'internal sources', 'external sources', 'aptitude test'],
    'directing': ['directing', 'supervision', 'motivation', 'leadership', 'communication', 'maslow', 'incentives', 'barriers'],
    'controlling': ['controlling', 'standards', 'deviations', 'cpm', 'pert', 'management by exception', 'critical point control'],
    'financial-management': ['financial management', 'capital structure', 'leverage', 'working capital', 'fixed capital', 'trading on equity'],
    'financial-markets': ['financial market', 'money market', 'capital market', 'primary market', 'secondary market', 'sebi', 'stock exchange'],
    'marketing-management': ['marketing', 'marketing mix', 'product', 'price', 'place', 'promotion', 'branding', 'packaging', 'advertising', 'sales promotion', 'personal selling'],
    'consumer-protection': ['consumer', 'cpa', 'consumer protection', 'redressal', 'district forum', 'state commission', 'national commission', 'rights of consumer']
  },
  maths: {
    'relations-functions': ['relation', 'function', 'domain', 'range', 'equivalence', 'injective', 'surjective'],
    'inverse-trig': ['inverse trigonometric', 'arcsin', 'arccos', 'arctan', 'principal value'],
    'matrices': ['matrix', 'matrices', 'transpose', 'symmetric', 'skew-symmetric', 'order of a matrix', 'singular'],
    'determinants': ['determinant', 'adjoint', 'inverse of a matrix', 'system of linear equations', 'singular', 'cramer'],
    'continuity-differentiability': ['continuous', 'continuity', 'differentiable', 'differentiability', 'derivative', 'chain rule', 'rolle', 'mean value theorem', 'limit'],
    'application-derivatives': ['tangent', 'normal', 'increasing function', 'decreasing function', 'maxima', 'minima', 'rate of change', 'optimization'],
    'integrals': ['integral', 'integrate', 'indefinite integral', 'definite integral', 'substitution', 'partial fractions', 'by parts'],
    'application-integrals': ['area under the curve', 'area bounded', 'area between two curves'],
    'differential-equations': ['differential equation', 'order', 'degree', 'variable separable', 'homogeneous differential', 'linear differential', 'integrating factor'],
    'linear-programming': ['linear programming', 'objective function', 'feasible region', 'corner point', 'optimal solution', 'constraints', 'maximize', 'minimize'],
    'probability': ['probability', 'conditional probability', 'bayes', 'independent events', 'random variable', 'probability distribution', 'binomial distribution', 'mutually exclusive']
  }
};

function parseMarkdown(content, subjectSlug) {
  const questions = [];
  const segments = content.split(/## Q\.?\d+/i).filter(s => s.trim());

  for (const segment of segments) {
    if (subjectSlug === 'maths') {
      const parts = segment.split(/\*\*Correct Answer:\*\*/i);
      if (parts.length < 2) continue;
      
      const qAndOptions = parts[0].trim();
      const answerAndSolution = parts[1].split(/\*\*Solution:\*\*/i);
      if (answerAndSolution.length < 2) continue;
      
      const correctStr = answerAndSolution[0].trim();
      const solutionText = answerAndSolution[1].trim();
      
      const optionsMatch = qAndOptions.match(/\n\s*-\s*\([a-z]\)/i) || qAndOptions.match(/\n\s*-\s*/i);
      if (!optionsMatch) continue;
      
      const optionsIndex = qAndOptions.indexOf(optionsMatch[0]);
      let questionText = qAndOptions.substring(0, optionsIndex).trim();
      
      if (questionText.startsWith('**') && questionText.endsWith('**')) {
        questionText = questionText.substring(2, questionText.length - 2).trim();
      }
      
      const optionsText = qAndOptions.substring(optionsIndex).trim();
      const optionsLines = optionsText.split('\n').filter(l => l.trim().length > 0);
      const options = optionsLines.map(line => line.replace(/^-\s*\([a-z]\)\s*/i, '').replace(/^-\s*/, '').trim());
      
      if (options.length < 2) continue;
      
      let correctOptionIdx = 0;
      let match = correctStr.match(/^\(([a-d])\)/i);
      if (match) {
        correctOptionIdx = match[1].toLowerCase().charCodeAt(0) - 97;
      } else {
        const cleanedCorrectStr = correctStr.replace(/^\(([a-d])\)\s*/i, '').trim().toLowerCase();
        const idx = options.findIndex(o => o.toLowerCase().includes(cleanedCorrectStr) || cleanedCorrectStr.includes(o.toLowerCase()));
        if (idx !== -1) correctOptionIdx = idx;
      }
      
      questions.push({
        id: Math.random().toString(36).substring(2, 10),
        questionText,
        options,
        correctOption: correctOptionIdx,
        solutionText,
        source: 'Practice Questions',
        difficulty: 'medium',
      });
      continue;
    }

    const qMatch = segment.match(/\*\*Question:\*\*\s*([\s\S]*?)(?=\*\*Options:\*\*)/i);
    const oMatch = segment.match(/\*\*Options:\*\*\s*([\s\S]*?)(?=\*\*Correct Option:\*\*)/i);
    const cMatch = segment.match(/\*\*Correct Option:\*\*\s*([\s\S]*?)(?=\*\*Reasoning:\*\*)/i);
    const rMatch = segment.match(/\*\*Reasoning:\*\*\s*([\s\S]*?)$/i);

    if (!qMatch || !oMatch || !cMatch || !rMatch) continue;

    const questionText = qMatch[1].trim();
    const optionsText = oMatch[1].trim();
    
    // Parse options
    const optionsLines = optionsText.split('\n').filter(l => l.trim().length > 0);
    const options = optionsLines.map(line => {
      // Remove leading number and dot/parenthesis, e.g. "1. Option A" -> "Option A"
      return line.replace(/^[\d\w][\.\)]\s*/, '').trim();
    }).filter(opt => opt && !opt.toLowerCase().includes('options not detected'));

    if (options.length < 2) continue; // Skip invalid or missing options

    let correctStr = cMatch[1].trim().toLowerCase();
    let correctOptionIdx = 0; // Default to first

    // Try to find correct option index (0-3)
    // Sometimes it's like "Option 2 - Rs.55,500" or just "Rs.4,16,000" or "2"
    let match = correctStr.match(/option\s*(\d)/i) || correctStr.match(/^(\d)/);
    if (match) {
      correctOptionIdx = parseInt(match[1]) - 1;
    } else {
      // String matching
      const cleanedCorrectStr = correctStr.replace(/option\s*\d\s*[-–—]/i, '').trim();
      const idx = options.findIndex(o => o.toLowerCase().includes(cleanedCorrectStr) || cleanedCorrectStr.includes(o.toLowerCase()));
      if (idx !== -1) correctOptionIdx = idx;
    }

    // Fallback if index out of bounds
    if (correctOptionIdx < 0 || correctOptionIdx >= options.length) {
      correctOptionIdx = 0;
    }

    questions.push({
      id: Math.random().toString(36).substring(2, 10),
      questionText,
      options,
      correctOption: correctOptionIdx, // 0-indexed
      solutionText: rMatch[1].trim(),
      source: 'Practice Questions',
      difficulty: 'medium', // Default
    });
  }
  return questions;
}

function assignToChapters(questions, subjectSlug) {
  const chapterBuckets = {};
  const keywords = CHAPTER_KEYWORDS[subjectSlug] || {};
  
  const generalChapterId = `${subjectSlug}-general`;

  for (const q of questions) {
    let assigned = false;
    const textToSearch = (q.questionText + ' ' + q.options.join(' ')).toLowerCase();

    for (const [chapterSlug, kwList] of Object.entries(keywords)) {
      if (kwList.some(kw => textToSearch.includes(kw.toLowerCase()))) {
        if (!chapterBuckets[chapterSlug]) chapterBuckets[chapterSlug] = [];
        chapterBuckets[chapterSlug].push(q);
        assigned = true;
        break;
      }
    }

    if (!assigned) {
      // If we don't match anything, we put it in the first chapter by default
      // to make sure it's accessible, or we could distribute them evenly.
      // Let's just put them in the first chapter for now.
      const firstChapter = Object.keys(keywords)[0] || generalChapterId;
      if (!chapterBuckets[firstChapter]) chapterBuckets[firstChapter] = [];
      chapterBuckets[firstChapter].push(q);
    }
  }

  return chapterBuckets;
}

async function main() {
  const result = {};

  for (const { slug, file } of SUBJECT_FILES) {
    const filePath = path.join(DATA_DIR, file);
    try {
      if (fs.existsSync(filePath)) {
        console.log(`Parsing ${file}...`);
        const content = fs.readFileSync(filePath, 'utf-8');
        const questions = parseMarkdown(content, slug);
        console.log(`Found ${questions.length} valid questions for ${slug}`);
        
        const grouped = assignToChapters(questions, slug);
        if (!result[slug]) {
          result[slug] = {};
        }
        for (const [chap, qs] of Object.entries(grouped)) {
          if (!result[slug][chap]) result[slug][chap] = [];
          result[slug][chap].push(...qs);
        }
      } else {
        console.log(`File not found: ${filePath}`);
        if (!result[slug]) result[slug] = {};
      }
    } catch (e) {
      console.error(`Error parsing ${file}:`, e);
      if (!result[slug]) result[slug] = {};
    }
  }

  const outputCode = `/* 
  AUTO-GENERATED FILE - DO NOT EDIT MANUALLY
  Generated from markdown MCQ files.
*/

export interface RealQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctOption: number; // 0-indexed
  solutionText: string;
  source: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const MCQ_DATA: Record<string, Record<string, RealQuestion[]>> = ${JSON.stringify(result, null, 2)};

export function getQuestionsByChapter(subjectSlug: string, chapterSlug: string): RealQuestion[] {
  return MCQ_DATA[subjectSlug]?.[chapterSlug] || [];
}

export function getTotalQuestionsForChapter(subjectSlug: string, chapterSlug: string): number {
  return MCQ_DATA[subjectSlug]?.[chapterSlug]?.length || 0;
}
`;

  fs.writeFileSync(OUT_FILE, outputCode, 'utf-8');
  console.log("Successfully wrote " + OUT_FILE);
}

main();
