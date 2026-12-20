export interface MetricItem {
  value: string
  label: string
  sublabel: string
}

export interface EngineeringPrinciple {
  num: string
  title: string
  statement: string
}

export interface PipelineStage {
  id: string
  num: string
  title: string
  badge: string
  description: string
  tags: string[]
}

export interface RagSimulationCase {
  id: string
  label: string
  query: string
  variants: string[]
  denseCount: number
  sparseCount: number
  mergedCount: number
  top1Source: string
  crossEncoderScore: number
  generation: string
  faithfulness: number
  relevance: number
  latencyMs: number
}

export interface ProjectItem {
  id: string
  title: string
  category: 'RAG & LLMs' | 'Data & BI' | 'Clinical AI'
  date: string
  highlightMetric: string
  challenge: string
  summary: string
  bullets: { label: string; text: string }[]
  outcome: string
  tags: string[]
  link: {
    href: string
    label: string
    external: boolean
  }
}

export interface ExperienceItem {
  chapterTag: string
  role: string
  company: string
  location: string
  date: string
  current?: boolean
  narrativeLead: string
  impactHighlights?: string[]
  bullets: string[]
  tags: string[]
}

export interface SkillGroup {
  id: string
  title: string
  skills: string[]
}

export interface CertificationItem {
  title: string
  issuer: string
  date: string
  verified: boolean
}

export const PROFILE = {
  name: 'Prajjwal Dewangan',
  role: 'AI Engineer',
  tagline: 'Hybrid RAG & Production LLM Systems',
  availability: 'Available for AI Engineer & LLM Roles',
  summary:
    'I design and build production-grade LLM applications, hybrid retrieval (RAG) architectures, and end-to-end data workflows across complex structured and unstructured datasets. Currently engineering clinical decision support systems at Healthigrity, translating laboratory biomarker panels into deterministic risk classifications and patient-friendly health insights.',
  resumeSummary:
    'AI Engineer with experience across the HealthTech and Advertising industries, specializing in building production LLM-based applications and end-to-end retrieval (RAG) pipelines. Proven ability to design scalable data processing workflows across complex structured and unstructured datasets.',
  email: 'prajjwald1@gmail.com',
  phone: '+91-8839365275',
  phoneRaw: '+918839365275',
  github: 'https://github.com/PrajjwalDewangan',
  githubHandle: 'github.com/PrajjwalDewangan',
  linkedin: 'https://www.linkedin.com/in/prajjwald1/',
  linkedinHandle: 'linkedin.com/in/prajjwald1',
}

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#architecture', label: 'Deep Dive' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    num: 'I',
    title: 'Retrieval Before Generation',
    statement:
      'A brilliant LLM cannot rescue weak context. I invest first in multi-query expansion, hybrid dense-sparse fusion, and cross-encoder reranking.',
  },
  {
    num: 'II',
    title: 'Eval as a First-Class Citizen',
    statement:
      'If you cannot measure faithfulness and recall, you are shipping guesses. Every pipeline I build ships with automated LLM-as-a-Judge harnesses.',
  },
  {
    num: 'III',
    title: 'Deterministic Guardrails',
    statement:
      'Privacy boundaries and clinical rules belong in deterministic code—never prompt wishes. LLMs should synthesize truth, not invent it.',
  },
]

export const METRICS: MetricItem[] = [
  {
    value: '13,800+',
    label: 'Chunks Indexed',
    sublabel: 'Hybrid dense + sparse RAG corpus',
  },
  {
    value: '66.7%',
    label: 'Recall@5 Achieved',
    sublabel: '+11.1% lift via query expansion',
  },
  {
    value: '80%',
    label: 'Faster Reporting',
    sublabel: 'Automated ETL & slide generation',
  },
  {
    value: '100K+',
    label: 'Records Modelled',
    sublabel: 'dbt & Snowflake mart layers',
  },
]

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'stage-1',
    num: '01',
    title: 'Multi-Query Retrieval Expansion',
    badge: 'Recall@5: 55.6% → 66.7%',
    description:
      'Ancient and domain-specific corpora often suffer from vocabulary mismatch. Implemented zero-shot query reformulation using an LLM to generate 3 diverse search query variants, capturing multiple linguistic nuances and yielding an 11.1% absolute recall lift.',
    tags: ['Prompt Engineering', 'Query Reformulation', 'Synonym Expansion'],
  },
  {
    id: 'stage-2',
    num: '02',
    title: 'Concurrent Hybrid Retrieval (Dense + Sparse)',
    badge: 'ChromaDB + BM25',
    description:
      'Executes dual retrieval in parallel: Dense semantic vector search using ChromaDB (384-dimensional embeddings persisted with Git LFS) and Sparse lexical search using BM25. Dense search captures conceptual intent while BM25 guarantees precision for exact character names and technical terms.',
    tags: ['ChromaDB', 'BM25', 'Git LFS Storage', '13,800 Chunks'],
  },
  {
    id: 'stage-3',
    num: '03',
    title: 'Reciprocal Rank Fusion (RRF)',
    badge: 'k = 60 constant',
    description:
      'Merges raw candidate rankings from both retrieval systems without arbitrary score scale normalization bias. Evaluates combined rank using the RRF score formula, surfacing chunks that demonstrate strong relevance across both lexical and semantic branches.',
    tags: ['Rank Fusion Algorithm', 'Zero Normalization Bias', 'Candidate Pool: ~35 Chunks'],
  },
  {
    id: 'stage-4',
    num: '04',
    title: 'Cross-Encoder Deep Reranking',
    badge: 'Transformer Cross-Attention',
    description:
      'Passes the fused candidate pool through a dedicated cross-encoder transformer model. Full cross-attention between user query and document text eliminates false positives and isolates the top-5 highest-relevance contexts for prompt injection.',
    tags: ['Cross-Encoder', 'Cross-Attention', 'Top-5 Context Selection'],
  },
  {
    id: 'stage-5',
    num: '05',
    title: 'Dual LLM-as-a-Judge Evaluation Harness',
    badge: 'eval_retrieval.py • eval_generation.py',
    description:
      'Created automated continuous evaluation pipelines to systematically score generation quality. Measures exact retrieval recall alongside Faithfulness (verifying grounding against retrieved source chunks) and Answer Relevance, successfully detecting and resolving hallucinated generation.',
    tags: ['LLM-as-a-Judge', 'Faithfulness Scoring', 'Hallucination Prevention'],
  },
]

export const RAG_SIMULATIONS: RagSimulationCase[] = [
  {
    id: 'dice-game',
    label: 'Dice Game Fallout',
    query: 'What were the consequences of the Dyut Sabha dice game?',
    variants: [
      'Dyut Sabha gambling consequences',
      'Yudhishthira stakes in dice game',
      'Draupadi humiliation council consequences',
    ],
    denseCount: 20,
    sparseCount: 20,
    mergedCount: 34,
    top1Source: 'Sabha Parva Ch. 65-68',
    crossEncoderScore: 0.942,
    generation:
      'Synthesized grounded response with precise parva citations detailing the loss of Indraprastha, the 13-year exile stipulation, and the vows sworn in the Kuru assembly—zero hallucinated commentary.',
    faithfulness: 0.96,
    relevance: 0.94,
    latencyMs: 418,
  },
  {
    id: 'chakravyuha',
    label: 'Chakravyuha Tactics',
    query: 'How did Abhimanyu breach the Chakravyuha formation?',
    variants: [
      'Abhimanyu circular battle formation',
      'Who penetrated the Chakravyuha',
      'Tactics to breach and exit Chakravyuha',
    ],
    denseCount: 20,
    sparseCount: 20,
    mergedCount: 38,
    top1Source: 'Drona Parva Ch. 34-45',
    crossEncoderScore: 0.968,
    generation:
      'Accurately articulated knowledge boundary: Abhimanyu mastered the entry penetration sequence overheard in utero, broke through Drona’s formation, but lacked the exit protocol.',
    faithfulness: 0.98,
    relevance: 0.96,
    latencyMs: 392,
  },
  {
    id: 'vidura-niti',
    label: "Vidura's Counsel",
    query: 'What ethical counsel did Vidura offer Dhritarashtra before the war?',
    variants: [
      'Vidura Niti moral principles',
      'Vidura advice on peace and justice',
      'Dhritarashtra dialogue with Vidura before war',
    ],
    denseCount: 20,
    sparseCount: 20,
    mergedCount: 31,
    top1Source: 'Udyoga Parva (Prajagara Parva)',
    crossEncoderScore: 0.935,
    generation:
      'Structured diplomatic counsel extracted covering statecraft, dharma-aligned governance, restraint over greed, and forewarning of dynasty ruin if peace was rejected.',
    faithfulness: 0.95,
    relevance: 0.93,
    latencyMs: 435,
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'yearlens-v2',
    title: 'YearLens v2 — Evidence-Grounded Year-in-Review Assistant',
    category: 'RAG & LLMs',
    date: 'Dec 2026',
    highlightMetric: '<50ms Cache • Privacy-Verified GenAI',
    challenge:
      'Personal journals, calendars, and team retros are messy, multi-format, and filled with private entries that can never leak into shareable summaries.',
    summary:
      'Evidence-grounded GenAI assistant that ingests multi-format personal and team data (Markdown journals, .ics/.csv calendars, expense logs, and retros) to generate cited insights, cascading user-challengeable plans, interactive Recharts analytics, and privacy-verified Story Decks.',
    bullets: [
      {
        label: 'Speed-First GenAI & SSE Streaming',
        text: 'Built with the google-genai SDK using structured JSON outputs, automatic multi-model fallback, SHA-256 evidence-hash caching (<50ms repeat loads), and real-time SSE pipeline progress streaming.',
      },
      {
        label: 'Deterministic Privacy Gate & Leak Scanner',
        text: 'Strips private evidence atoms and linked citations before LLM story generation, then runs a post-generation leak scanner that emits a structured Privacy Exclusion Audit Report.',
      },
      {
        label: 'Auto-Schema Mapper & Cascading Plans',
        text: 'Includes an LLM CSV auto-schema mapper with confidence badges and user-challengeable insights that render Before/After diffs and automatically flag linked Year-Ahead Plan items.',
      },
      {
        label: 'Owner-Scoped Auth & Full-Stack Delivery',
        text: 'Secured with HMAC-SHA256 Bearer tokens, scrypt password hashing, and IDOR protection; paired with a React + TypeScript + Recharts UI, pytest suite, and single-container Docker deployment.',
      },
    ],
    outcome:
      'Delivered sub-50ms cached reloads, zero private-data leaks verified by automated pytest E2E tests, and a single-container Docker deployment.',
    tags: [
      'Python',
      'FastAPI',
      'Gemini API',
      'SSE Streaming',
      'React',
      'TypeScript',
      'Recharts',
      'Privacy Gate',
      'Docker',
      'Pytest',
    ],
    link: {
      href: 'https://github.com/PrajjwalDewangan/prompt-wars-main-challenge',
      label: 'View Repository',
      external: true,
    },
  },
  {
    id: 'mahabharata-rag',
    title: 'Mahabharata Hybrid RAG Chatbot',
    category: 'RAG & LLMs',
    date: 'Jun 2026 – Jul 2026',
    highlightMetric: 'Recall@5: 66.7% (+11.1%)',
    challenge:
      'Querying 13,800+ chunks of an 18-parva ancient epic breaks naive vector search: archaic names, synonyms, and sprawling episodes cause severe vocabulary mismatch and hallucinations.',
    summary:
      'A conversational Q&A system built to query the complete 18-parva historical epic (13,800+ chunks) with natural language. Solved ancient linguistic mismatch using hybrid dense and sparse search, boosted with query reformulation and an automated evaluation pipeline.',
    bullets: [
      {
        label: 'Hybrid Retrieval Engine',
        text: 'Fuses dense semantic vector search (ChromaDB, Git LFS) with sparse lexical search (BM25) via Reciprocal Rank Fusion (RRF), further refined using a cross-encoder reranker.',
      },
      {
        label: 'Dual Evaluation Harness',
        text: 'Engineered custom benchmarks (eval_retrieval.py & eval_generation.py) utilizing LLM-as-a-judge to rigorously evaluate faithfulness and answer relevance, pinpointing and eliminating hallucinated responses.',
      },
      {
        label: 'Query Expansion',
        text: 'Integrated automated multi-query reformulation, elevating Recall@5 from 55.6% to 66.7%.',
      },
      {
        label: 'Production Deployment',
        text: 'Implemented history-aware prompting for Llama-3.1-8B-Instant (Groq/Ollama), packaged as a FastAPI microservice containerized with Docker on Hugging Face Spaces.',
      },
    ],
    outcome:
      'Lifted Recall@5 from 55.6% to 66.7% (+11.1% absolute) and surfaced grounded parva citations with 0.95+ Judge faithfulness.',
    tags: [
      'Python',
      'ChromaDB',
      'BM25',
      'RRF',
      'Cross-Encoder',
      'LLM-as-a-Judge',
      'FastAPI',
      'Docker',
      'Hugging Face',
    ],
    link: {
      href: 'https://github.com/PrajjwalDewangan/mahabharata-rag',
      label: 'View Repository',
      external: true,
    },
  },
  {
    id: 'conversational-bi',
    title: 'Conversational BI Data Pipeline & Cortex Analyst',
    category: 'Data & BI',
    date: 'Apr 2026 – Jun 2026',
    highlightMetric: '~100K Records • NL-to-SQL',
    challenge:
      'Non-technical stakeholders shouldn’t wait on ad-hoc SQL tickets just to explore revenue, retention, and product performance across 100K+ transactional records.',
    summary:
      'Modern analytics engineering pipeline transforming ~100K raw e-commerce transactional records into conversational business intelligence using Snowflake Cortex Analyst.',
    bullets: [
      {
        label: 'Dimensional Modeling',
        text: 'Engineered Snowflake + dbt multi-layer data transformations (staging → intermediate → marts) modeling ~100K Olist e-commerce records.',
      },
      {
        label: 'Semantic Natural Language-to-SQL',
        text: 'Designed a Snowflake Cortex Analyst semantic model enabling business stakeholders to query revenue and product performance KPIs directly in plain English.',
      },
      {
        label: 'Interactive Streamlit Application',
        text: 'Built a two-tab web interface featuring conversational natural language querying alongside an interactive visual KPI analytics dashboard.',
      },
    ],
    outcome:
      'Unified clean dbt mart layers with plain-English KPI querying in a single two-tab conversational + visual analytics workspace.',
    tags: [
      'Snowflake',
      'dbt',
      'Cortex Analyst',
      'Streamlit',
      'Python',
      'SQL',
      'Data Modeling',
    ],
    link: {
      href: 'https://github.com/PrajjwalDewangan/olist-ecommerce-analytics',
      label: 'View Repository',
      external: true,
    },
  },
  {
    id: 'clinical-biomarker',
    title: 'Clinical Biomarker Interpretation & Deterministic LLM System',
    category: 'Clinical AI',
    date: 'Aug 2026 – Present',
    highlightMetric: 'Deterministic + Grounded LLM',
    challenge:
      'Multi-analyte lab reports are opaque to patients, yet letting an unguarded LLM interpret medical numbers directly introduces unacceptable clinical hallucination risks.',
    summary:
      'Clinical decision support algorithms and deterministic LLM evaluation developed at Healthigrity to translate complex laboratory results into accurate, patient-ready insights.',
    bullets: [
      {
        label: 'Biomarker Interpretation Logic',
        text: 'Authored Python-based clinical logic across multi-analyte laboratory panels (cardiac, lipid, thyroid, electrolyte, metabolic).',
      },
      {
        label: 'Pattern Recognition',
        text: 'Created parameter thresholds, severity classification tiers, and panel-level pattern recognition engines for deterministic clinical scoring.',
      },
      {
        label: 'Faithful Patient Summaries',
        text: 'Integrated LLMs to generate structured, compassionate patient summaries with strict adherence to clinical guidelines, eliminating medical hallucination risks.',
      },
    ],
    outcome:
      'Decoupled clinical truth (deterministic Python rules) from language synthesis (evaluated LLMs) for safe, compassionate patient reports.',
    tags: [
      'Python',
      'Clinical AI',
      'LLM Evaluation',
      'Biomarker Classification',
      'FastAPI',
    ],
    link: {
      href: '#experience',
      label: 'View Healthigrity Role',
      external: false,
    },
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    chapterTag: 'Present Chapter — Healthcare AI',
    role: 'AI/ML Engineer Intern',
    company: 'Healthigrity',
    location: 'Healthcare AI Systems',
    date: 'Aug 2026 – Present',
    current: true,
    narrativeLead:
      'Building clinical decision support where deterministic Python rule engines meet evaluated LLMs—translating raw laboratory biomarkers into safe, patient-friendly guidance.',
    impactHighlights: [
      'Multi-Analyte Panels',
      'Deterministic Rule Engine',
      'Zero-Hallucination Summaries',
    ],
    bullets: [
      'Developed Python-based clinical interpretation logic for laboratory biomarkers, covering individual parameter analysis, severity classification, and panel-level pattern recognition.',
      'Integrated and evaluated LLMs to generate structured, patient-friendly health insights from deterministic clinical outputs, ensuring accuracy, clinical consistency, and adherence to predefined rules.',
    ],
    tags: [
      'Python',
      'LLM Evaluation',
      'Biomarkers',
      'Clinical AI Logic',
      'Rule Engines',
    ],
  },
  {
    chapterTag: 'Origin Chapter — Data & Automation at Scale',
    role: 'Data Analyst Intern',
    company: 'MiQ Digital',
    location: 'Bengaluru, India',
    date: 'Jan 2024 – Jul 2024',
    narrativeLead:
      'Where I learned to turn messy real-world campaign data into automated pipelines—cutting manual reporting by 80% and proving that disciplined data engineering compounds every downstream decision.',
    impactHighlights: [
      '50% Faster Reporting',
      '80% Time Saved',
      '15% Lift in Store Visits',
    ],
    bullets: [
      'Analysed 30+ programmatic ad campaigns using SQL and Python to track CTR and VCR KPIs across cross-functional teams.',
      'Reduced reporting delays by 50% by automating a biweekly ETL workflow with Python and the Slack API.',
      'Cut report creation time from 10 to 2 hours (80%) by automating PowerPoint generation using python-pptx.',
      'Drove a 15% lift in store visits by refining campaign targeting through behavioural and geographic audience segmentation.',
    ],
    tags: [
      'Python',
      'SQL',
      'ETL Automation',
      'Slack API',
      'python-pptx',
      'Audience Analytics',
    ],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-llms',
    title: 'AI & LLMs',
    skills: [
      'RAG Pipelines',
      'Prompt Engineering',
      'LLM Evaluation (LLM-as-a-Judge)',
      'Generative AI',
      'Query Expansion',
      'History-Aware Prompts',
      'Llama 3.1 & Open-Weight LLMs',
    ],
  },
  {
    id: 'retrieval',
    title: 'Retrieval & AI Systems',
    skills: [
      'Embeddings',
      'Vector Search',
      'ChromaDB',
      'BM25 Sparse Search',
      'Hybrid Retrieval',
      'Reciprocal Rank Fusion (RRF)',
      'Cross-Encoder Reranking',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    skills: [
      'FastAPI',
      'REST APIs',
      'API Integration',
      'Streamlit',
      'Groq API',
      'Ollama API',
    ],
  },
  {
    id: 'data',
    title: 'Data & Infrastructure',
    skills: [
      'Snowflake',
      'dbt (Data Build Tool)',
      'Snowflake Cortex Analyst',
      'PySpark',
      'Databricks',
      'Docker',
      'ETL Pipelines',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['Python (Advanced)', 'SQL (Complex Analytical Queries)'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    skills: ['Git & GitHub', 'Hugging Face Spaces', 'Git LFS', 'VS Code'],
  },
]

export const EDUCATION = {
  institution: 'Symbiosis Institute of Technology, Pune',
  degree: 'B.Tech. in Information Technology (Honors in AI & ML)',
  period: '2020 – 2024',
  gpa: '7.89 / 10',
  specialization: 'Specialization in Artificial Intelligence & Machine Learning',
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Claude Partner Network Learning Path',
    issuer: 'Anthropic',
    date: 'Issued: Jun 2026',
    verified: true,
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'Coursera & DeepLearning.AI',
    date: 'Completed: Mar 2025 – Apr 2025',
    verified: true,
  },
  {
    title: 'Mathematics for Machine Learning',
    issuer: 'Coursera',
    date: 'Completed: Mar 2025 – Apr 2025',
    verified: true,
  },
]
