export interface MetricItem {
  value: string
  label: string
  sublabel: string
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
  category: 'RAG & LLMs' | 'Data & BI' | 'Clinical AI' | 'Deep Learning'
  date: string
  highlightMetric: string
  challenge: string
  summary: string
  keyMetrics: { label: string; value: string }[]
  bullets: { label: string; text: string }[]
  outcome: string
  tags: string[]
  liveLink?: {
    href: string
    label: string
  }
  link: {
    href: string
    label: string
    external: boolean
  }
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  date: string
  current?: boolean
  impactHighlights?: string[]
  bullets: string[]
  tags: string[]
}

export interface ToolItem {
  name: string
  context: string
}

export interface ToolCategory {
  id: 'languages' | 'frameworks' | 'aiml' | 'concepts'
  title: string
  subtitle: string
  items: ToolItem[]
}

export interface CertificationItem {
  title: string
  issuer: string
  date: string
  verified: boolean
}

export interface PublicationItem {
  title: string
  journal: string
  year: string
  authors: string
  doi: string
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
  { href: '#tools', label: 'Tools' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export const METRICS: MetricItem[] = [
  {
    value: '13,800+',
    label: 'Chunks Indexed',
    sublabel: 'Hybrid dense + sparse RAG corpus',
  },
  {
    value: '97.0%',
    label: 'Zero-Shot Agreement',
    sublabel: 'English + Hinglish LLM routing',
  },
  {
    value: '95.38%',
    label: 'Peak OSA Accuracy',
    sublabel: 'Published CNN-LSTM hybrid model',
  },
  {
    value: '80%',
    label: 'Faster Reporting',
    sublabel: 'Automated ETL & slide generation',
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
    id: 'mahabharata-rag',
    title: 'Mahabharata Hybrid RAG Chatbot',
    category: 'RAG & LLMs',
    date: 'Jun 2026 – Jul 2026',
    highlightMetric: 'Recall@5: 66.7% (+11.1%) • Live App',
    challenge:
      'Querying 13,800+ chunks of an 18-parva ancient epic breaks standard vector search: archaic names, synonyms, and multi-chapter narratives cause vocabulary mismatch and hallucinations.',
    summary:
      'A conversational Q&A system built to query the complete 18-parva historical epic (13,800+ chunks) with natural language, combining hybrid dense + sparse search, query expansion, cross-encoder reranking, and automated LLM-as-a-Judge evaluation.',
    keyMetrics: [
      { label: 'Indexed Corpus', value: '13,800+ chunks' },
      { label: 'Recall@5 Lift', value: '55.6% → 66.7%' },
      { label: 'Retrieval Fusion', value: 'ChromaDB + BM25' },
      { label: 'Deployment', value: 'Vercel + HF Spaces' },
    ],
    bullets: [
      {
        label: 'Hybrid Retrieval Engine',
        text: 'Fuses dense semantic vector search (ChromaDB, Git LFS) with sparse lexical search (BM25) via Reciprocal Rank Fusion (RRF), refined by a cross-encoder reranker.',
      },
      {
        label: 'Dual Evaluation Harness',
        text: 'Built custom benchmarks (eval_retrieval.py & eval_generation.py) using LLM-as-a-Judge to score faithfulness and answer relevance, catching and resolving hallucinated outputs.',
      },
      {
        label: 'Multi-Query Expansion',
        text: 'Integrated zero-shot LLM query reformulation to generate 3 search variants per question, lifting Recall@5 from 55.6% to 66.7%.',
      },
      {
        label: 'Production Deployment',
        text: 'Implemented history-aware prompting for Llama-3.1-8B-Instant (Groq/Ollama), containerized with FastAPI + Docker on Hugging Face Spaces with a live Vercel frontend.',
      },
    ],
    outcome:
      'Lifted Recall@5 by +11.1% absolute and shipped a live web interface delivering grounded, parva-cited answers with 0.95+ Judge faithfulness.',
    tags: [
      'Python',
      'ChromaDB',
      'BM25',
      'RRF',
      'Cross-Encoder',
      'LLM-as-a-Judge',
      'FastAPI',
      'Docker',
      'Vercel',
    ],
    liveLink: {
      href: 'https://mahabharata-rag-three.vercel.app/',
      label: 'Live App',
    },
    link: {
      href: 'https://github.com/PrajjwalDewangan/mahabharata-rag',
      label: 'GitHub Repo',
      external: true,
    },
  },
  {
    id: 'yearlens-v2',
    title: 'YearLens v2 — Evidence-Grounded Year-in-Review Assistant',
    category: 'RAG & LLMs',
    date: 'Dec 2026',
    highlightMetric: '<50ms Cache • Privacy-Verified GenAI',
    challenge:
      'Personal journals, calendars, and team retros are messy, multi-format, and contain sensitive private entries that must never leak into shareable summaries.',
    summary:
      'Evidence-grounded GenAI assistant that ingests multi-format personal and team logs (Markdown journals, .ics/.csv calendars, expenses, and retros) to generate cited insights, user-challengeable plans, interactive analytics, and privacy-verified Story Decks.',
    keyMetrics: [
      { label: 'Cached Reloads', value: '<50ms (SHA-256)' },
      { label: 'Streaming', value: 'Live SSE Pipeline' },
      { label: 'Privacy Guard', value: 'Gate + Leak Scanner' },
      { label: 'Auth Security', value: 'HMAC-SHA256 + scrypt' },
    ],
    bullets: [
      {
        label: 'Speed-First GenAI & SSE Streaming',
        text: 'Built with the google-genai SDK using structured JSON outputs, automatic multi-model fallback, SHA-256 evidence-hash caching (<50ms repeat loads), and live SSE progress streaming.',
      },
      {
        label: 'Deterministic Privacy Gate & Leak Scanner',
        text: 'Strips private evidence atoms and linked citations before story generation, then runs a post-generation leak scanner that outputs a structured Privacy Exclusion Audit Report.',
      },
      {
        label: 'Auto-Schema Mapper & Cascading Plans',
        text: 'Includes an LLM CSV auto-schema mapper with confidence badges and user-challengeable insights that show Before/After diffs and flag linked Year-Ahead Plan items.',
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
      label: 'GitHub Repo',
      external: true,
    },
  },
  {
    id: 'pehla-kadam',
    title: 'Pehla Kadam — WhatsApp Support Intent Automation',
    category: 'RAG & LLMs',
    date: 'Dec 2026',
    highlightMetric: '97.0% Zero-Shot • $0 / 1k Messages',
    challenge:
      'Student WhatsApp support messages mix English and Hinglish across 8 policy intents; training a supervised classifier on 200 rows leaks template duplicates, while raw 8B LLM reply drafting violates tone and compliance rules.',
    summary:
      'A zero-cost, zero-leakage GenAI support workflow that classifies English and Hinglish WhatsApp messages using local Ollama (llama3:latest) with JSON Schema enum constraints and generates policy-validated deterministic replies.',
    keyMetrics: [
      { label: 'Zero-Shot Agreement', value: '97.0% (194/200)' },
      { label: 'Perfect Intents', value: '1.00 F1 on 6/8' },
      { label: 'External API Cost', value: '$0 / 1,000 msgs' },
      { label: 'Token Footprint', value: '~335 tokens / msg' },
    ],
    bullets: [
      {
        label: 'Zero-Leakage Schema-Constrained Routing',
        text: 'Classifies messages zero-shot from policy definitions using Ollama /api/chat (temperature=0) with a strict JSON Schema enum constraint and in-memory deduplication (189 unique calls across 200 rows).',
      },
      {
        label: 'Deterministic Policy-Validated Replies',
        text: 'Empirical tests showed 8B LLMs drifted on Hinglish tone and dropped mandatory clauses; replaced free-form drafting with Hinglish/English language detection and validate_reply() templates enforcing <60 words, zero emojis, exact pricing, and one-line STOP opt-outs.',
      },
      {
        label: 'Offline Benchmarking & Error Analysis',
        text: 'Evaluated strictly post-hoc against 200 manual labels (97.0% agreement, 1.00 F1 on 6 intents), isolating all 6 boundary disagreements to ambiguous UPI payment-deducted vs. course-access cases.',
      },
      {
        label: 'Cost Modeling & Unit Tests',
        text: 'Measured exact prompt/completion token usage (~326.8 input + ~8.5 output per message), modeled 1,000-message compute trade-offs across local CPU vs. Groq free tier, and covered policy contracts with unittest.',
      },
    ],
    outcome:
      'Achieved 97.0% zero-shot classification agreement and 100% reply policy compliance at $0 external API spend with full offline reproducibility.',
    tags: [
      'Python',
      'Ollama',
      'Llama 3',
      'JSON Schema',
      'Hinglish NLP',
      'Policy Validation',
      'Pandas',
      'Unit Testing',
    ],
    link: {
      href: 'https://github.com/PrajjwalDewangan/pehla-kadam-support-automation',
      label: 'GitHub Repo',
      external: true,
    },
  },
  {
    id: 'sleep-apnea-dl',
    title: 'Sleep Apnea Detection — Hybrid CNN-LSTM Deep Learning',
    category: 'Deep Learning',
    date: '2024 – Jan 2025',
    highlightMetric: '95.38% Accuracy • Published Research',
    challenge:
      'Obstructive Sleep Apnea (OSA) causes repeated airway obstructions and oxygen drops during sleep, yet manual polysomnography screening is slow and requires capturing both local waveform features and long-range temporal dependencies.',
    summary:
      'Published deep learning research comparing CNN, LSTM, and a Hybrid CNN-LSTM architecture for Obstructive Sleep Apnea identification, systematically benchmarking optimizers (Adam, RMSprop, Nadam) and activation functions.',
    keyMetrics: [
      { label: 'Hybrid CNN-LSTM', value: '95.38% peak acc.' },
      { label: 'Best Optimizer', value: 'Nadam (95.22%)' },
      { label: 'LSTM + Sigmoid', value: '93.80% acc.' },
      { label: 'Publication', value: 'JES Vol. 20 (2024)' },
    ],
    bullets: [
      {
        label: 'Hybrid CNN-LSTM Architecture',
        text: 'Combined convolutional spatial feature extraction with LSTM sequential modeling to outperform standalone CNN and LSTM baselines, reaching 95.38% peak test accuracy.',
      },
      {
        label: 'Optimizer & Activation Benchmarking',
        text: 'Conducted controlled ablations across Adam, RMSprop, and Nadam optimizers (Nadam peaked at 95.22%) alongside activation function analysis (LSTM + Sigmoid reached 93.80%).',
      },
      {
        label: 'Peer-Reviewed Journal Publication',
        text: 'Co-authored and published "Obstructive Sleep Apnea Syndrome Identification Using CNN-LSTM Hybrid Model" in the Journal of Electrical Systems, Volume 20, Issue 2 (2024).',
      },
    ],
    outcome:
      'Validated a 95.38% accurate hybrid neural network architecture for OSA screening and published the peer-reviewed findings in the Journal of Electrical Systems.',
    tags: [
      'Python',
      'Deep Learning',
      'CNN',
      'LSTM',
      'Hybrid Neural Networks',
      'Nadam',
      'Jupyter Notebook',
      'Healthcare Research',
    ],
    liveLink: {
      href: 'https://doi.org/10.52783/jes.2013',
      label: 'Published Paper',
    },
    link: {
      href: 'https://github.com/PrajjwalDewangan/sleep-apnea-analysis',
      label: 'GitHub Repo',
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
      'Business stakeholders wait on ad-hoc SQL queries just to inspect revenue, retention, and product performance across 100K+ raw e-commerce transactional rows.',
    summary:
      'Modern analytics engineering pipeline transforming ~100K Olist e-commerce transactional records through dbt dimensional models into a Snowflake Cortex Analyst natural-language BI workspace.',
    keyMetrics: [
      { label: 'Records Modelled', value: '~100K rows' },
      { label: 'dbt Layers', value: 'Staging → Marts' },
      { label: 'Query Interface', value: 'NL-to-SQL Semantic' },
      { label: 'Frontend', value: '2-Tab Streamlit' },
    ],
    bullets: [
      {
        label: 'Dimensional Modeling',
        text: 'Engineered Snowflake + dbt multi-layer transformations (staging → intermediate → marts) modeling ~100K Olist e-commerce transactional records.',
      },
      {
        label: 'Semantic Natural Language-to-SQL',
        text: 'Designed a Snowflake Cortex Analyst semantic model enabling stakeholders to query revenue and product performance KPIs directly in plain English.',
      },
      {
        label: 'Interactive Streamlit Application',
        text: 'Built a two-tab web interface pairing conversational Cortex Analyst querying with an interactive visual KPI analytics dashboard.',
      },
    ],
    outcome:
      'Unified tested dbt mart layers with plain-English KPI querying inside a single conversational + visual analytics app.',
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
      label: 'GitHub Repo',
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
      'Multi-analyte lab panels are difficult for patients to interpret, while allowing an unguarded LLM to diagnose lab values directly creates clinical hallucination risks.',
    summary:
      'Clinical decision support logic and deterministic LLM evaluation developed at Healthigrity to translate multi-analyte laboratory panels into accurate, patient-ready insights.',
    keyMetrics: [
      { label: 'Lab Panels', value: '5+ Clinical Domains' },
      { label: 'Scoring Engine', value: 'Deterministic Rules' },
      { label: 'LLM Role', value: 'Grounded Summaries' },
      { label: 'Domain', value: 'HealthTech AI' },
    ],
    bullets: [
      {
        label: 'Biomarker Interpretation Logic',
        text: 'Authored Python-based clinical logic across multi-analyte laboratory panels (cardiac, lipid, thyroid, electrolyte, metabolic).',
      },
      {
        label: 'Pattern Recognition',
        text: 'Built parameter thresholds, severity classification tiers, and panel-level pattern recognition engines for deterministic clinical scoring.',
      },
      {
        label: 'Faithful Patient Summaries',
        text: 'Integrated and evaluated LLMs to generate structured, compassionate patient summaries strictly grounded in deterministic clinical outputs.',
      },
    ],
    outcome:
      'Separated clinical classification (deterministic Python rules) from language generation (evaluated LLMs) for consistent, hallucination-free patient reports.',
    tags: [
      'Python',
      'Clinical AI',
      'LLM Evaluation',
      'Biomarker Classification',
      'FastAPI',
    ],
    link: {
      href: '#experience',
      label: 'Healthigrity Role',
      external: false,
    },
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'AI/ML Engineer Intern',
    company: 'Healthigrity',
    location: 'Healthcare AI Systems',
    date: 'Aug 2026 – Present',
    current: true,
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
    role: 'Data Analyst Intern',
    company: 'MiQ Digital',
    location: 'Bengaluru, India',
    date: 'Jan 2024 – Jul 2024',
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

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core languages for backend services, data pipelines, and interactive UIs',
    items: [
      { name: 'Python', context: 'FastAPI services, RAG pipelines, clinical rule engines, ML' },
      { name: 'SQL', context: 'Snowflake analytical queries, dbt dimensional modeling' },
      { name: 'TypeScript', context: 'React frontends, typed API clients, SSE streaming UIs' },
      { name: 'JavaScript', context: 'Interactive web interfaces and browser tooling' },
      { name: 'HTML / CSS', context: 'Semantic layouts, Tailwind CSS v4, print-ready views' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Platforms',
    subtitle: 'Backend APIs, analytics stacks, containers, and frontend frameworks',
    items: [
      { name: 'FastAPI', context: 'Async REST & SSE streaming microservices' },
      { name: 'React & Vite', context: 'Responsive dashboards, Story Decks, and portfolio apps' },
      { name: 'Tailwind CSS & shadcn/ui', context: 'Accessible component primitives and design tokens' },
      { name: 'Streamlit', context: 'Rapid conversational BI & KPI analytics apps' },
      { name: 'dbt (Data Build Tool)', context: 'Staging → intermediate → mart SQL transformations' },
      { name: 'Snowflake & Cortex Analyst', context: 'Cloud warehousing and semantic NL-to-SQL' },
      { name: 'PySpark & Databricks', context: 'Distributed data processing and ETL workflows' },
      { name: 'Docker & Git LFS', context: 'Single-container deployment and vector store versioning' },
      { name: 'Pytest & unittest', context: 'E2E API tests, privacy leak checks, policy contracts' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI & ML Stack',
    subtitle: 'LLM SDKs, retrieval stores, rerankers, and deep learning architectures',
    items: [
      { name: 'Google GenAI SDK (Gemini)', context: 'Structured JSON outputs, fallback routing, interactions' },
      { name: 'Llama 3.1 / Groq / Ollama', context: 'Low-latency hosted & zero-cost local open-weight inference' },
      { name: 'ChromaDB', context: '384-dim dense vector indexing and semantic search' },
      { name: 'BM25 Sparse Search', context: 'Exact lexical matching for names & domain terminology' },
      { name: 'Cross-Encoder Rerankers', context: 'Deep query-document cross-attention top-k selection' },
      { name: 'CNN & LSTM Hybrids', context: 'Spatial + temporal deep learning (95.38% OSA detection)' },
      { name: 'Hugging Face Spaces & Vercel', context: 'Cloud hosting for ML backends and web frontends' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts & Systems',
    subtitle: 'Architectural patterns applied across retrieval, evaluation, and security',
    items: [
      { name: 'Hybrid Retrieval & RRF (k=60)', context: 'Scale-free merging of dense semantic and sparse lexical ranks' },
      { name: 'Multi-Query Expansion', context: 'Zero-shot query reformulation (+11.1% Recall@5 lift)' },
      { name: 'LLM-as-a-Judge Evaluation', context: 'Automated Faithfulness, Answer Relevance, and Recall scoring' },
      { name: 'Deterministic Guardrails', context: 'Pre-generation privacy gates, leak scanners, and clinical rules' },
      { name: 'Schema-Constrained Generation', context: 'JSON Schema enums and temperature=0 zero-shot routing' },
      { name: 'Evidence-Hash Caching', context: 'SHA-256 invalidation for <50ms deterministic repeat loads' },
      { name: 'Dimensional Data Modeling', context: 'Staging, intermediate, and semantic mart layers for BI' },
      { name: 'Workspace Auth & Security', context: 'HMAC-SHA256 Bearer tokens, scrypt salts, IDOR protection' },
    ],
  },
]

export const EDUCATION = {
  institution: 'Symbiosis Institute of Technology, Pune',
  degree: 'B.Tech. in Information Technology (Honors in AI & ML)',
  period: '2020 – 2024',
  gpa: '7.89 / 10',
  specialization: 'Specialization in Artificial Intelligence & Machine Learning',
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    title: 'Obstructive Sleep Apnea Syndrome Identification Using CNN-LSTM Hybrid Model',
    journal: 'Journal of Electrical Systems, Vol. 20, Issue 2',
    year: '2024',
    authors: 'Prasanna Kulkarni, Deepali Vora, Prajjwal Dewangan, Rohi Bindal, Nilima Zade, Anshita Singh, Aditya Gupte',
    doi: 'https://doi.org/10.52783/jes.2013',
  },
]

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
