export interface FlagshipProject {
  id: string;
  code: string;
  name: string;
  repo: string;
  liveUrl: string;
  domain:
    | "Bioinformatics"
    | "HealthTech"
    | "EdTech & AI"
    | "Spatial & Desktop"
    | "FinTech & PWA"
    | "Creative Web";
  tagline: string;
  description: string;
  stack: string[];
  highlight: string;
}

export const RIJUL_PROFILE = {
  name: "Rijul Jain",
  handle: "rijuljain111",
  university: "Uka Tarsadia University, Bardoli",
  location: "Bardoli, Gujarat, India",
  academicStage: "1st Year • Completed Semester 1 • Currently in Semester 2",
  disciplines: "Computer Science & Bioscience",
  vision:
    "Pursuing a Master's in Computer Science & Bioscience, followed by an international PhD outside India bridging AI, computational genomics, and biotech.",
  phoneDisplay: "+91 7859975454",
  phoneHref: "tel:+917859975454",
  email: "rijuljain111@gmail.com",
  livePortfolioUrl: "https://rijul-jain.vercel.app",
};

export const TIMELINE_NODES = [
  {
    phase: "STAGE 01 // COMPLETED",
    title: "First Semester Foundations",
    place: "Uka Tarsadia University, Bardoli",
    detail:
      "Completed Semester 1 building strong fundamentals across programming, logic, and biological sciences while sharpening competitive athletics.",
    status: "completed" as const,
  },
  {
    phase: "STAGE 02 // ACTIVE NOW",
    title: "Semester 2: CS × Bioscience Builder",
    place: "1st Year Undergraduate",
    detail:
      "Currently in Semester 2, building production-grade full-stack AI platforms, 3D protein visualizers, genomic variant tools, and multilingual HealthTech apps.",
    status: "active" as const,
  },
  {
    phase: "STAGE 03 // NEXT HORIZON",
    title: "Master's in CS & Bioscience",
    place: "Graduate Specialization",
    detail:
      "Deepening expertise in computational biology, structural bioinformatics, machine learning for genomics, and scalable biomedical software.",
    status: "future" as const,
  },
  {
    phase: "STAGE 04 // GLOBAL MISSION",
    title: "PhD Research Outside India",
    place: "International Research Labs",
    detail:
      "Targeting doctoral research abroad in computational biology, AI-driven drug/protein discovery, and translational biotech engineering.",
    status: "future" as const,
  },
];

export const ACHIEVEMENTS = [
  {
    code: "ACH-01 // ATHLETICS",
    title: "All-Rounder Multi-Sport Athlete",
    badge: "Plays Every Sport",
    description:
      "Active across indoor, court, ice, water, and field sports—bringing competitive focus, split-second reflexes, and teamwork from Pickleball, Ice Stock, Swimming, Chess, and Cricket into engineering.",
    tags: [
      "Pickleball",
      "Table Tennis",
      "Badminton",
      "Football",
      "Volleyball",
      "Ice Stock",
      "Swimming",
      "Chess",
      "Carrom",
      "Cricket",
    ],
  },
  {
    code: "ACH-02 // ENGINEERING",
    title: "Prolific Full-Stack Web Architect",
    badge: "Many Websites Created",
    description:
      "Built and deployed numerous full-stack web experiences spanning Next.js, TypeScript, interactive 3D WebGL, server-protected APIs, and responsive dark-mode interfaces.",
    tags: ["Next.js 15", "React 19", "Three.js", "TypeScript", "Vercel"],
  },
  {
    code: "ACH-03 // FLAGSHIP SUITE",
    title: "14 Production AI, Bio & PWA Systems",
    badge: "14 Core Builds",
    description:
      "Architected 14 distinct applications spanning Ensembl, ClinVar, NCBI Virus, PubMed, RCSB PDB 3D, FreeSurfer 3D Neuroplasticity + RAG/ML, Retinal ML Vision (95.23% acc), Gemini Vision OCR, ArcGIS/Turf.js PWA routing, real-time Supabase Cloud Sync, FinTech UPI settlement, and a native C#/WPF Windows widget.",
    tags: ["Ensembl & NCBI", "3D Brain + RAG/ML", "Retinal ML Vision", "Supabase Sync"],
  },
  {
    code: "ACH-04 // SECURITY",
    title: "Zero-Leak Server Architecture",
    badge: "Production Safe",
    description:
      "Engineered every AI application with strict server-only secrets isolation, IP rate limiting, input bounds, and clean Git hygiene for safe cloud hosting.",
    tags: ["server-only", "Rate Limiting", "Env Secrets", "REST APIs"],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "01",
    code: "SYS-01 // EDTECH",
    name: "AI Study & Quiz Buddy",
    repo: "ai-study-quiz-buddy",
    liveUrl: "https://ai-study-quiz-buddy.vercel.app",
    domain: "EdTech & AI",
    tagline: "Multimodal PDF, PPTX & Folder Study Companion",
    description:
      "Extracts text across PDFs, PowerPoint decks, DOCX files, and whole folders in the browser to power an adaptive AI tutor, active-recall flashcards, and auto-graded quizzes.",
    stack: ["Next.js", "PDF.js", "JSZip", "Gemini API"],
    highlight: "Handles 22+ file folder uploads & 3 difficulty tiers (ELI5, Exam, Deep Dive).",
  },
  {
    id: "02",
    code: "SYS-02 // ARENA",
    name: "Steelman Arena",
    repo: "steelman-arena",
    liveUrl: "https://steelman-arena-six.vercel.app",
    domain: "EdTech & AI",
    tagline: "Adversarial Debate, Pitch & Viva Defense Simulator",
    description:
      "Pairs users against a Skeptical VC, Strict Professor, or Devil's Advocate who fires sharp counter-arguments, exposes weak assumptions, and scores Logic, Evidence & Resilience live.",
    stack: ["Next.js", "Structured JSON", "Adversarial AI", "Tailwind"],
    highlight: "Round-by-round telemetry scoreboard + impartial Match Verdict referee.",
  },
  {
    id: "03",
    code: "SYS-03 // CLINICAL",
    name: "MedSafe Rx",
    repo: "medsafe-rx-checker",
    liveUrl: "https://medsafe-rx-checker.vercel.app",
    domain: "HealthTech",
    tagline: "Drug-Drug Interaction & Prescription Vision Scanner",
    description:
      "Scans prescription or pill-strip photos via Gemini Vision to flag Major/Moderate/Minor chemical interactions, food warnings, and doctor questions in English, Hindi, or Hinglish.",
    stack: ["Gemini Vision OCR", "server-only", "Multilingual", "Next.js"],
    highlight: "Supports photo scanning + manual chips with conservative safety guardrails.",
  },
  {
    id: "04",
    code: "SYS-04 // DIAGNOSTICS",
    name: "LabBhasha — Medical Report Simplifier",
    repo: "lab-report-simplifier",
    liveUrl: "https://lab-report-simplifier.vercel.app",
    domain: "HealthTech",
    tagline: "Vernacular Blood & Lab Report OCR Translator",
    description:
      "Reads blood test photos or pathology PDFs and translates clinical markers into plain English, Hindi (हिंदी), Gujarati (ગુજરાતી), or Hinglish with clear next-step doctor questions.",
    stack: ["Multimodal OCR", "PDF.js", "Vernacular NLP", "Next.js"],
    highlight: "Color-coded biomarker status cards (Normal, Borderline, High, Low).",
  },
  {
    id: "05",
    code: "SYS-05 // WORKFLOW",
    name: "StudyDumps AI",
    repo: "studydumps-ai",
    liveUrl: "https://studydumps-ai.vercel.app",
    domain: "EdTech & AI",
    tagline: "Voice-First Study Planner with Live Supabase Cloud Sync",
    description:
      "Captures spoken brain-dumps via browser speech recognition and sorts deadlines across Urgent Today, Tomorrow, Failed to Do, Next Week, Next Month, and a 6-day Archive synced live across phone and desktop.",
    stack: ["Web Speech API", "Supabase Sync", "Drag & Drop", "Gemini AI"],
    highlight: "Upgraded with RLS-secured Supabase Postgres sync + 6-day Completed Archive restore.",
  },
  {
    id: "06",
    code: "SYS-06 // GENOMICS",
    name: "GenoScope — DNA Variant Explorer",
    repo: "genoscope-variant-explorer",
    liveUrl: "https://genoscope-variant-explorer.vercel.app",
    domain: "Bioinformatics",
    tagline: "Live Ensembl + ClinVar Explorer & DNA Codon Mutator",
    description:
      "Queries real human rsID variants from MyVariant/ClinVar and Ensembl REST APIs, alongside a DNA-to-mRNA-to-Protein codon diff engine classifying Silent, Missense, Nonsense & Frameshift mutations.",
    stack: ["Ensembl REST", "MyVariant / ClinVar", "64-Codon Engine", "Gemini"],
    highlight: "Combines live genomic databases with amino acid chemical-property shift diffs.",
  },
  {
    id: "07",
    code: "SYS-07 // STRUCTURAL BIO",
    name: "ViroFold 3D",
    repo: "virofold-3d",
    liveUrl: "https://virofold-3d.vercel.app",
    domain: "Bioinformatics",
    tagline: "Viral Strain Sequence Alignment & 3D Protein Visualizer",
    description:
      "Fetches live viral surface protein FASTA sequences from NCBI, aligns them via Needleman-Wunsch, and renders mutated residues directly on an interactive 3D RCSB PDB crystal structure.",
    stack: ["NCBI E-utilities", "3Dmol.js WebGL", "RCSB PDB", "Needleman-Wunsch"],
    highlight: "Click any detected spike mutation to highlight & zoom directly to it in 3D.",
  },
  {
    id: "08",
    code: "SYS-08 // MICROBIOME",
    name: "GutBiome Match",
    repo: "gutbiome-match",
    liveUrl: "https://gutbiome-match.vercel.app",
    domain: "Bioinformatics",
    tagline: "Microbiome Strain & Regional Gut-Health Diet Matcher",
    description:
      "Maps beneficial gut bacteria to everyday North Indian, South Indian, Gujarati, and Global prebiotic & probiotic foods, backed by live NCBI PubMed peer-reviewed citations.",
    stack: ["NCBI PubMed API", "Microbiome Knowledge Base", "Regional Nutrition", "Gemini"],
    highlight: "Includes interactive Microbe Atlas + 7-day gradual fiber ramp-up blueprints.",
  },
  {
    id: "09",
    code: "SYS-09 // SPATIAL & PWA",
    name: "Trip Geometry Planner",
    repo: "trip-geometry-planner",
    liveUrl: "https://trip-geometry-planner.vercel.app",
    domain: "Spatial & Desktop",
    tagline: "India-Focused ArcGIS, Leaflet & Turf.js Corridor Analyzer",
    description:
      "Installable static PWA combining interactive OpenStreetMap routing, live GPS pins, CORS-safe India ArcGIS + Nominatim mall/place autocomplete, linear corridor vs triangle detection, convex-hull visiting order, and instant URL-encoded trip sharing.",
    stack: ["Leaflet.js", "Turf.js", "ArcGIS + Nominatim", "PWA + URL Sync"],
    highlight: "Finds malls & landmarks across India and analyzes corridors (<2.5 km deviation) vs triangle loops purely client-side.",
  },
  {
    id: "10",
    code: "SYS-10 // DESKTOP & SYNC",
    name: "StudyDumps Desktop Widget + Sync",
    repo: "studydumps-widget (Local D: App)",
    liveUrl: "https://studydumps-ai.vercel.app",
    domain: "Spatial & Desktop",
    tagline: "131.5 KB C#/WPF Desktop Widget Synced Live to Phone",
    description:
      "Lightweight Windows desktop organizer stored on D: with local SQLite, WinMM voice WAV dictation, Gemini auto-sorting, midnight Failed-to-Do rollover, 6-day Archive restore, and live Supabase RLS sync to phone browsers.",
    stack: ["C# / WPF (.NET)", "SQLite + WinMM", "Supabase RLS", "Gemini AI"],
    highlight: "Offline-resilient sync queue mirrors tasks between Windows desktop and phone at studydumps-ai.vercel.app.",
  },
  {
    id: "11",
    code: "SYS-11 // FINTECH & PWA",
    name: "TripSplit — Real-Time Expense Splitter",
    repo: "tripsplit",
    liveUrl: "https://tripsplit-khaki.vercel.app",
    domain: "FinTech & PWA",
    tagline: "Group Expense, Pre-Trip Advance & UPI Settlement PWA",
    description:
      "Installable Next.js PWA engineered for group trips with mutual auto-cancellation, greedy minimum UPI transfer plans, pre-trip Advance / Pre-payment tracking, dynamic Extra Friends tabs, random-person Split Among chips, round-by-round anti-scam proof history, and an Admin-only Savings Jar.",
    stack: ["Next.js 15", "Supabase Realtime", "Admin RLS", "PWA"],
    highlight:
      "Includes pre-trip advances, extra friend tabs, and ad-hoc split chips. (Note: original Supabase slot moved to NeuroPulse 3D.)",
  },
  {
    id: "12",
    code: "SYS-12 // MEDICAL VISION ML",
    name: "RetinaScan AI",
    repo: "diabetic-retinopathy",
    liveUrl: "https://diabetic-retinopathy-eight.vercel.app",
    domain: "HealthTech",
    tagline: "Diabetic Retinopathy 5-Stage Screening App (95.23% Accuracy)",
    description:
      "Interactive FastAPI + ML retinal screening platform trained on 80% (2,929 images) of diabetic-retinopathy-224x224-2019-data and evaluated on the unseen 20% holdout split (733 images) across No_DR, Mild, Moderate, Severe, and Proliferate_DR.",
    stack: ["FastAPI", "ML / Vision", "Python (uv)", "HTML/CSS/JS"],
    highlight:
      "Achieves 95.23% accuracy and 0.9841 ROC-AUC with drag-and-drop uploads, confidence gauge, and unseen test-split explorer.",
  },
  {
    id: "13",
    code: "SYS-13 // NEURO & 3D AI",
    name: "NeuroPulse 3D",
    repo: "neuropulse-3d",
    liveUrl: "https://neuropulse-3d.vercel.app",
    domain: "Bioinformatics",
    tagline: "Minimalistic 3D Brain Plasticity, Habits, RAG & ML Visualizer",
    description:
      "Interactive FreeSurfer/AAL 3D brain visualization in a matte-black studio theme with pinpoint focal nodes, 2-hour physiological cooling decay, Supabase-synced positive/negative habits (including Screen Time), a 7-day diverging balance graph, habit accuracy tracker, RAG DOI citations, and OLS/EWMA goal finish-date prediction.",
    stack: ["Three.js / R3F", "Supabase Realtime", "RAG + OLS/EWMA ML", "React + Vite"],
    highlight:
      "Tracks positive study/sport habits vs negative screen time and predicts book/video finish dates from real daily pace.",
  },
  {
    id: "14",
    code: "SYS-14 // CREATIVE WEB",
    name: "Love Mosaic — 200+ Languages",
    repo: "love-mosaic",
    liveUrl: "https://love-mosaic-phi.vercel.app",
    domain: "Creative Web",
    tagline: "100% Client-Side Multilingual Typographic Photo Mosaic",
    description:
      "Browser-only HTML5 Canvas art engine that transforms uploaded couple portraits into high-resolution typographic mosaics rendered strictly out of 'I love you' in 200+ real-world languages with drag-and-drop upload and PNG download.",
    stack: ["HTML5 Canvas", "JavaScript", "Glassmorphism UI", "200+ Languages"],
    highlight:
      "Runs 100% client-side with zero uploads to any server, instant live controls, and exportable high-res PNG output.",
  },
];
