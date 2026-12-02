// ==========================================
// CENTRALIZED PORTFOLIO DATA (Synced with Resume & links.txt)
// ==========================================

export const LINKS = {
  github: 'https://github.com/vivek3770',
  linkedin: 'https://www.linkedin.com/in/vivek-kumar-aieng/',
  leetcode: 'https://leetcode.com/u/Vivekk_01/',
  codechef: 'https://www.codechef.com/users/tower_resin_11',
  huggingface: 'https://huggingface.co/Monkey3770',
  codemind: 'https://github.com/vivek3770/CodeMind',
  safeops: 'https://github.com/SafeOps-AI-Org',
  multimodal: 'https://github.com/vivek3770/Amazon_ML_Challenge',
  email: 'mailto:vivekku9873@gmail.com',
  phone: 'tel:+917982491558',
};

export const PROFILE = {
  name: 'Vivek Kumar',
  initials: 'VK',
  tagline: 'AI/ML Engineer · Generative AI · Agentic AI Workflows · Backend Development',
  location: 'Delhi NCR, India',
  email: 'vivekku9873@gmail.com',
  phone: '+91 7982491558',
  availability: 'Open to Internships · Full-Time · AI Research',
  summary:
    'B.Tech Computer Science student (Class of 2027) specializing in AI/ML, Generative AI, and backend engineering. I architect production-oriented multi-agent systems and RAG pipelines using Python, PyTorch, LangGraph, and FastAPI—and authored an accepted conference paper on leakage-free CodeBERT + RAG vulnerability detection.',
};

export const HERO_ROLES = [
  'AI / ML Engineer',
  'Agentic AI Architect',
  'RAG & NLP Researcher',
  'FastAPI Backend Builder',
];

export const HERO_METRICS = [
  { value: '61.44%', label: 'CodeMind ROC-AUC', accent: 'cyan' },
  { value: 'Top 20%', label: 'Amazon ML · 80K+', accent: 'gold' },
  { value: '400+', label: 'DSA Problems Solved', accent: 'emerald' },
  { value: '1st Author', label: 'Accepted Paper', accent: 'violet' },
];

export const TERMINAL_TABS = {
  'profile.ts': [
    { type: 'comment', text: '// Engineer Profile & Focus' },
    { type: 'kv', key: 'name', val: '"Vivek Kumar"', valType: 'str' },
    { type: 'kv', key: 'degree', val: '"B.Tech CSE @ AKGEC (2023–2027)"', valType: 'str' },
    { type: 'kv', key: 'cgpa', val: '7.75 / 10.0', valType: 'num' },
    { type: 'kv', key: 'location', val: '"Delhi, India"', valType: 'str' },
    { type: 'kv', key: 'coreStack', val: '["PyTorch", "LangGraph", "FastAPI", "Docker"]', valType: 'arr' },
    { type: 'kv', key: 'openTo', val: '"AI/ML Roles · Backend · Research"', valType: 'str' },
  ],
  'research.bib': [
    { type: 'comment', text: '% Accepted Conference Paper (Presentation: 12 Dec 2026)' },
    { type: 'kv', key: 'title', val: '"CodeMind: Offline-First Agentic Hybrid AI"', valType: 'str' },
    { type: 'kv', key: 'role', val: '"First Author (with S. Jaiswal et al.)"', valType: 'str' },
    { type: 'kv', key: 'dataset', val: '"Cleaned Devign (27,163 functions, commit-disjoint)"', valType: 'str' },
    { type: 'kv', key: 'ragIndex', val: '21,984 functions × 768-dim', valType: 'num' },
    { type: 'kv', key: 'latency', val: '7.9 ms / function (Tesla T4)', valType: 'num' },
  ],
};

export const PUBLICATION = {
  badge: 'Accepted Conference Paper · First Author',
  status: 'Accepted for presentation · 12 Dec 2026 (Upcoming)',
  title: 'CodeMind: An Offline-First, Privacy-Aware Agentic Hybrid AI Framework for Intelligent Software Engineering',
  authors: 'Vivek Kumar (First Author), S. Jaiswal, S. Pandey, V. K. Shukla, A. Kumar',
  summary:
    'Proposed a privacy-aware, offline-first hybrid AI framework uniting fine-tuned CodeBERT with a 768-dimensional RAG engine for C vulnerability detection. Uncovered severe data leakage in standard Devign splits: after cleaning the benchmark to 27,163 functions and enforcing a commit-grouped split, a TF-IDF baseline dropped from 61.06% to 51.32% accuracy, while CodeBERT + RAG achieved the highest ROC-AUC (61.44%) among six evaluated detectors at 7.9 ms/function on a Tesla T4.',
  highlights: [
    { metric: '27,163', label: 'Cleaned Devign Functions' },
    { metric: '21,984', label: '768-d RAG Embeddings' },
    { metric: '61.44%', label: 'Top ROC-AUC (6 Detectors)' },
    { metric: '7.9 ms', label: 'Per-Function on Tesla T4' },
  ],
};

export const EXPERIENCE = [
  {
    role: 'Generative AI Training',
    org: 'Campus Sutras',
    period: '15 Jun – 21 Jul 2026',
    type: 'Training',
    accent: '#38bdf8',
    points: [
      'Completed an intensive 40-hour program spanning ML, DL, NLP, LLMs, RAG, and Agentic AI.',
      'Engineered workflows with scikit-learn, PyTorch, TensorFlow, LangChain, and LangGraph.',
      'Delivered two end-to-end AI projects and cleared all six technical assessments.',
    ],
  },
  {
    role: 'AI Web Development Intern',
    org: 'InAmigos Foundation',
    period: 'Jun 2026',
    type: 'Internship',
    accent: '#34d399',
    points: [
      'Designed and shipped accessible healthcare and NGO web experiences under rapid delivery cycles.',
      'Leveraged AI-assisted design and prototyping tools including Lovable, Wix, and Figma Sites.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'CodeSoft',
    period: 'Jul – Aug 2025',
    type: 'Internship',
    accent: '#f59e0b',
    points: [
      'Built end-to-end tabular ML pipelines covering data cleaning, feature selection, and validation in Pandas & scikit-learn.',
      'Trained, tuned, and benchmarked Random Forest and XGBoost predictive models.',
    ],
  },
];

export const EDUCATION = {
  institution: 'Ajay Kumar Garg Engineering College (AKGEC)',
  location: 'Ghaziabad, India',
  degree: 'B.Tech in Computer Science and Engineering',
  period: '2023 – 2027',
  cgpa: '7.75 / 10.0',
  coursework: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
};

export const ACHIEVEMENTS = [
  {
    title: 'Amazon ML Challenge 2025',
    badge: 'Top 20% · 80,000+ Participants',
    desc: 'Built a multimodal dual-tower neural + LightGBM ensemble fusing product imagery and text embeddings.',
    link: LINKS.multimodal,
    accent: '#f59e0b',
    icon: 'trophy',
  },
  {
    title: '400+ DSA Problems Solved',
    badge: 'LeetCode & CodeChef',
    desc: 'Strong algorithmic foundation in graphs, dynamic programming, trees, and complexity optimization in Java & Python.',
    link: LINKS.leetcode,
    accent: '#34d399',
    icon: 'code',
  },
  {
    title: 'DRDO & NIT Delhi Residency',
    badge: '5-Day Defense AI Residency',
    desc: 'Completed a specialized residency on Agentic AI and MLOps architectures for Defense Computing.',
    link: null,
    accent: '#38bdf8',
    icon: 'shield',
  },
  {
    title: 'Hackathon Team Lead',
    badge: 'University · Regional · National',
    desc: 'Led engineering teams to ship end-to-end AI software prototypes and secured top placements across hackathons.',
    link: null,
    accent: '#a78bfa',
    icon: 'award',
  },
];

// Simple Icons CDN helper with reliable slug mapping
const SI = (slug, hex = '94a3b8') => `https://cdn.simpleicons.org/${slug}/${hex}`;

export const SKILL_CATEGORIES = [
  {
    id: 'aiml',
    label: 'AI / ML & Deep Learning',
    color: '#38bdf8',
    items: [
      { name: 'PyTorch', icon: SI('pytorch', 'ee4c2c') },
      { name: 'Scikit-learn', icon: SI('scikitlearn', 'f7931e') },
      { name: 'TensorFlow', icon: SI('tensorflow', 'ff6f00') },
      { name: 'Hugging Face Transformers', icon: SI('huggingface', 'ffd21e') },
      { name: 'CodeBERT', icon: null },
      { name: 'XGBoost', icon: null },
      { name: 'LightGBM', icon: null },
      { name: 'NumPy', icon: SI('numpy', '4dabcf') },
      { name: 'Pandas', icon: SI('pandas', 'a78bfa') },
      { name: 'YOLOv8', icon: null },
      { name: 'OpenCV', icon: SI('opencv', '5c3ee8') },
      { name: 'NLP', icon: null },
      { name: 'NetworkX', icon: null },
    ],
  },
  {
    id: 'genai',
    label: 'Generative & Agentic AI',
    color: '#a78bfa',
    items: [
      { name: 'LLMs', icon: null },
      { name: 'RAG Pipelines', icon: null },
      { name: 'LangGraph', icon: null },
      { name: 'LangChain', icon: SI('langchain', '34d399') },
      { name: 'ChromaDB', icon: null },
      { name: 'Embeddings (768-d)', icon: null },
      { name: 'Multi-Agent Orchestration', icon: null },
      { name: 'Gemini API', icon: SI('googlegemini', '38bdf8') },
      { name: 'Hugging Face Inference', icon: SI('huggingface', 'ffd21e') },
      { name: 'Prompt Engineering', icon: null },
      { name: 'Model Evaluation', icon: null },
    ],
  },
  {
    id: 'lang',
    label: 'Programming',
    color: '#f59e0b',
    items: [
      { name: 'Python', icon: SI('python', '3776ab') },
      { name: 'Java', icon: SI('openjdk', 'ed8b00') },
      { name: 'C', icon: SI('c', 'a8b9cc') },
      { name: 'SQL', icon: SI('postgresql', '4169e1') },
      { name: 'JavaScript', icon: SI('javascript', 'f7df1e') },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Databases',
    color: '#34d399',
    items: [
      { name: 'FastAPI', icon: SI('fastapi', '009688') },
      { name: 'REST APIs', icon: null },
      { name: 'WebSockets', icon: null },
      { name: 'React', icon: SI('react', '61dafb') },
      { name: 'PostgreSQL', icon: SI('postgresql', '4169e1') },
      { name: 'MongoDB', icon: SI('mongodb', '47a248') },
      { name: 'MySQL', icon: SI('mysql', '4479a1') },
      { name: 'SQLite', icon: SI('sqlite', '38bdf8') },
      { name: 'Postman', icon: SI('postman', 'ff6c37') },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    color: '#38bdf8',
    items: [
      { name: 'AWS (Lambda, S3)', icon: null },
      { name: 'Docker', icon: SI('docker', '2496ed') },
      { name: 'Git', icon: SI('git', 'f05032') },
      { name: 'GitHub', icon: SI('github', 'ffffff') },
      { name: 'Hugging Face Spaces', icon: SI('huggingface', 'ffd21e') },
      { name: 'Render', icon: SI('render', '46e3b7') },
      { name: 'Vercel', icon: SI('vercel', 'ffffff') },
    ],
  },
  {
    id: 'core',
    label: 'Core CS & Engineering',
    color: '#fb7185',
    items: [
      { name: 'Data Structures & Algorithms', icon: null },
      { name: 'Object-Oriented Programming (OOP)', icon: null },
      { name: 'DBMS', icon: null },
      { name: 'Operating Systems', icon: null },
      { name: 'Computer Networks', icon: null },
      { name: 'Async & WebSocket Systems', icon: null },
      { name: 'Leakage-Free ML Benchmarking', icon: null },
    ],
  },
];

export const PROJECTS = [
  {
    number: '01',
    id: 'codemind',
    title: 'CodeMind',
    subtitle: 'Full Stack Agentic IDE & Research Engine',
    image: '/assets/projects/codemind.jpg',
    accent: '#38bdf8',
    featured: true,
    metricBadge: '61.44% ROC-AUC · 7.9 ms/fn',
    shortDesc:
      'AI-powered web IDE combining Gemini 2.5 Flash with a fine-tuned CodeBERT + RAG vulnerability detector (21,984 functions, 768-d embeddings), Docker sandboxed execution, and a 14-algorithm step-by-step Python tracer.',
    tech: ['FastAPI', 'React', 'Gemini 2.5 Flash', 'CodeBERT', 'RAG', 'SQLite', 'Docker'],
    github: LINKS.codemind,
    architecture: [
      'Modular FastAPI backend powering code review, vulnerability scanning, code explanation, automated test generation, and one-click code fixing via Gemini 2.5 Flash.',
      'Hybrid CodeBERT + RAG engine indexing 21,984 C functions with 768-dimensional embeddings—achieving 61.44% ROC-AUC (top among 6 detectors vs. 60.77% CodeBERT alone) on a commit-disjoint test set at 7.9 ms/function on Tesla T4.',
      'Cleaned Devign benchmark to 27,163 functions with commit-grouped splits, proving TF-IDF data leakage dropped accuracy from 61.06% to 51.32%.',
      'Docker-isolated secure code execution with production API fallback, semantic search, cyclomatic/Halstead complexity analyzer, line-by-line Python tracer, and 14 interactive algorithm visualizers.',
    ],
  },
  {
    number: '02',
    id: 'safeops',
    title: 'SafeOps AI',
    subtitle: 'Multi-Agent Industrial Safety Platform',
    image: '/assets/projects/safeops.jpg',
    accent: '#34d399',
    metricBadge: '5 LangGraph Agents · Sub-sec Risk',
    shortDesc:
      'Multi-agent industrial safety copilot orchestrating 5 specialized LangGraph agents, YOLOv8 vision, PyTorch LSTM anomaly forecasting, NetworkX conflict graphs, and OISD/OSHA RAG protocols.',
    tech: ['Python', 'FastAPI', 'LangGraph', 'PyTorch', 'YOLOv8', 'ChromaDB', 'OpenCV', 'NetworkX'],
    github: LINKS.safeops,
    architecture: [
      'Orchestrated five specialized LangGraph agents for real-time hazard perception, cross-zone conflict reasoning, and emergency response synthesis.',
      'Fused YOLOv8 computer-vision hazard detection with a PyTorch LSTM autoencoder for multivariate time-series anomaly forecasting.',
      'Modeled simultaneous operational conflicts via a NetworkX knowledge graph to detect cascading industrial safety risks.',
      'Built FastAPI inference endpoints returning sub-second compound risk scores paired with RAG-grounded OISD and OSHA compliance protocols via ChromaDB.',
    ],
  },
  {
    number: '03',
    id: 'agentdebate',
    title: 'AgentDebate',
    subtitle: 'Multi-Agent LLM Debate & Judge System',
    image: '/assets/projects/agentdebate.jpg',
    accent: '#a78bfa',
    metricBadge: '5-Dim Judge · Live WebSockets',
    shortDesc:
      'Real-time multi-agent debate arena orchestrating LLM Pro/Con debaters and an independent Gemini judge across configurable opening, rebuttal, and closing rounds with async WebSocket streaming.',
    tech: ['Python', 'FastAPI', 'Gemini API', 'Hugging Face Inference', 'WebSockets'],
    github: LINKS.github,
    architecture: [
      'Engineered multi-round debate orchestration (opening, rebuttal, closing) between opposing Pro and Con LLM agents with role-specific prompting and context-aware memory.',
      'Implemented real-time asynchronous token streaming over WebSockets for responsive live debate spectatorship.',
      'Developed a unified multi-provider LLM client (Gemini + Hugging Face Inference API) with exponential retries and automatic model fallback.',
      'Designed a structured five-dimensional Gemini judge scoring logic, evidence, rhetoric, rebuttal strength, and clarity to render transparent final verdicts.',
    ],
  },
  {
    number: '04',
    id: 'multimodal',
    title: 'Multimodal Price Predictor',
    subtitle: 'Amazon ML Challenge 2025 · Top 20%',
    image: '/assets/projects/multimodal.jpg',
    accent: '#f59e0b',
    metricBadge: 'Top 20% / 80,000+ Teams',
    shortDesc:
      'Dual-tower multimodal pricing architecture fusing BERT text representations and ResNet visual embeddings into a tuned LightGBM ensemble across massive e-commerce catalogs.',
    tech: ['PyTorch', 'BERT', 'ResNet', 'LightGBM', 'Scikit-Learn'],
    github: LINKS.multimodal,
    architecture: [
      'Extracted dense semantic text embeddings using transformer encoders alongside ResNet visual feature vectors from product imagery.',
      'Aligned and fused heterogeneous text + image modalities with engineered catalog metadata features.',
      'Trained a LightGBM ensemble with cross-validated hyperparameter tuning, placing in the Top 20% nationally out of 80,000+ participants.',
    ],
  },
];

export const CERT_GROUPS = [
  {
    group: 'Cloud & AI Foundations',
    certs: [
      {
        id: 'c4',
        title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
        issuer: 'Oracle University',
        date: 'June 30, 2026',
        credentialId: '103480197OCI26AICFA',
        image: '/assets/cert4.png',
      },
    ],
  },
  {
    group: 'Specialization & Core Engineering',
    certs: [
      {
        id: 'c3',
        title: 'Learn Artificial Intelligence with TensorFlow',
        issuer: 'Infosys Springboard',
        date: 'April 15, 2026',
        credentialId: 'verify.onwingspan.com',
        image: '/assets/cert3.png',
      },
      {
        id: 'c1',
        title: 'Mastering Object-Oriented Programming with Python',
        issuer: 'Infosys Springboard',
        date: 'April 15, 2026',
        credentialId: 'verify.onwingspan.com',
        image: '/assets/cert1.png',
      },
      {
        id: 'c2',
        title: 'Machine Learning Using Python',
        issuer: 'Simplilearn SkillUP',
        date: 'January 27, 2026',
        credentialId: 'Code: 9769794',
        image: '/assets/cert2.png',
      },
    ],
  },
];
