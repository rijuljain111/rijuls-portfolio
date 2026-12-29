export type ProjectAccess = "public-byok" | "public-free" | "private";

export interface FlagshipProject {
  id: string;
  code: string;
  name: string;
  repo: string;
  githubUrl?: string;
  liveUrl?: string;
  access: ProjectAccess;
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
  githubProfileUrl: "https://github.com/rijuljain111",
  publicReposCount: 25,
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
    title: "Prolific Full-Stack & Creative Web Architect",
    badge: "25 Public GitHub Repos",
    description:
      "Built and shipped 25 public GitHub repositories (including profile README rijuljain111) and 22+ live Vercel web apps spanning Next.js 15, Three.js GLSL shaders, MediaPipe 3D computer vision, zero-dependency kinetic audio engines, and responsive dark-mode interfaces.",
    tags: ["Next.js 15", "Three.js GLSL", "MediaPipe CV", "TypeScript", "Vercel"],
  },
  {
    code: "ACH-03 // FLAGSHIP SUITE",
    title: "24 Production AI, Bio, Vision & Audio Systems",
    badge: "24 Core Builds",
    description:
      "Architected 24 distinct applications spanning Ensembl, ClinVar, NCBI Virus, PubMed, RCSB PDB 3D, NeuroOrbit (3D Brain + Second Brain), StudyDumps AI 2.0 (Milky Way Multiverse Core + Chronometer), APTOS 2019 Retinal ML Vision (95.23% acc), MediaPipe X-Ray & String-Art WebGL, SMTC Desktop Lyrics 1–3, ArcGIS/Turf.js PWA routing, FinTech UPI splitting, and a C#/WPF desktop widget.",
    tags: ["Ensembl & NCBI", "NeuroOrbit 3D", "Multiverse GLSL", "MediaPipe CV"],
  },
  {
    code: "ACH-04 // OPEN SOURCE & BYOK",
    title: "Bring-Your-Own-Key (BYOK) Security Architecture",
    badge: "Zero Leaked Keys",
    description:
      "Converted every public AI web app to strict visitor BYOK mode — users supply their own free Gemini key in browser localStorage with zero author keys stored in code or public Vercel envs. Only StudyDumps v1 (private repo + widget) and v2 (local demo) stay private.",
    tags: ["Visitor BYOK", "Zero Secrets", "25 Public Repos", "Rate Limiting"],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "01",
    code: "SYS-01 // EDTECH",
    name: "AI Study & Quiz Buddy",
    repo: "ai-study-quiz-buddy",
    githubUrl: "https://github.com/rijuljain111/ai-study-quiz-buddy",
    liveUrl: "https://ai-study-quiz-buddy.vercel.app",
    access: "public-byok",
    domain: "EdTech & AI",
    tagline: "Multimodal PDF, PPTX & Folder Study Companion",
    description:
      "Extracts text across PDFs, PowerPoint decks, DOCX files, and whole folders in the browser to power an adaptive AI tutor, active-recall flashcards, and auto-graded quizzes.",
    stack: ["Next.js", "PDF.js", "JSZip", "Visitor BYOK"],
    highlight: "Handles 22+ file folder uploads & 3 difficulty tiers (ELI5, Exam, Deep Dive) with visitor Gemini BYOK.",
  },
  {
    id: "02",
    code: "SYS-02 // ARENA",
    name: "Steelman Arena",
    repo: "steelman-arena",
    githubUrl: "https://github.com/rijuljain111/steelman-arena",
    liveUrl: "https://steelman-arena-six.vercel.app",
    access: "public-byok",
    domain: "EdTech & AI",
    tagline: "Adversarial Debate, Pitch & Viva Defense Simulator",
    description:
      "Pairs users against a Skeptical VC, Strict Professor, or Devil's Advocate who fires sharp counter-arguments, exposes weak assumptions, and scores Logic, Evidence & Resilience live.",
    stack: ["Next.js", "Structured JSON", "Adversarial AI", "Visitor BYOK"],
    highlight: "Round-by-round telemetry scoreboard + impartial Match Verdict referee with strict HTTP 401 BYOK guard.",
  },
  {
    id: "03",
    code: "SYS-03 // CLINICAL",
    name: "MedSafe Rx",
    repo: "medsafe-rx-checker",
    githubUrl: "https://github.com/rijuljain111/medsafe-rx-checker",
    liveUrl: "https://medsafe-rx-checker.vercel.app",
    access: "public-byok",
    domain: "HealthTech",
    tagline: "Drug-Drug Interaction & Prescription Vision Scanner",
    description:
      "Scans prescription or pill-strip photos via Gemini Vision to flag Major/Moderate/Minor chemical interactions, food warnings, and doctor questions in English, Hindi, or Hinglish.",
    stack: ["Gemini Vision OCR", "Visitor BYOK", "Multilingual", "Next.js"],
    highlight: "Supports photo scanning + manual chips with conservative safety guardrails and visitor BYOK keys.",
  },
  {
    id: "04",
    code: "SYS-04 // DIAGNOSTICS",
    name: "LabBhasha — Medical Report Simplifier",
    repo: "lab-report-simplifier",
    githubUrl: "https://github.com/rijuljain111/lab-report-simplifier",
    liveUrl: "https://lab-report-simplifier.vercel.app",
    access: "public-byok",
    domain: "HealthTech",
    tagline: "Vernacular Blood & Lab Report OCR Translator",
    description:
      "Reads blood test photos or pathology PDFs and translates clinical markers into plain English, Hindi (हिंदी), Gujarati (ગુજરાતી), or Hinglish with clear next-step doctor questions.",
    stack: ["Multimodal OCR", "PDF.js", "Vernacular NLP", "Visitor BYOK"],
    highlight: "Color-coded biomarker status cards (Normal, Borderline, High, Low) with visitor BYOK security.",
  },
  {
    id: "05",
    code: "SYS-05 // WORKFLOW",
    name: "StudyDumps AI",
    repo: "studydumps-ai (Private Repo)",
    liveUrl: "https://studydumps-ai.vercel.app",
    access: "private",
    domain: "EdTech & AI",
    tagline: "Voice-First Study Planner with Live Supabase Cloud Sync",
    description:
      "Captures spoken brain-dumps via browser speech recognition and sorts deadlines across Urgent Today, Tomorrow, Failed to Do, Next Week, Next Month, and a 6-day Archive synced live across phone and desktop.",
    stack: ["Web Speech API", "Supabase Sync", "Drag & Drop", "Private Vault"],
    highlight: "Intentionally kept private with RLS-secured Supabase Postgres sync + 6-day Completed Archive restore.",
  },
  {
    id: "06",
    code: "SYS-06 // GENOMICS",
    name: "GenoScope — DNA Variant Explorer",
    repo: "genoscope-variant-explorer",
    githubUrl: "https://github.com/rijuljain111/genoscope-variant-explorer",
    liveUrl: "https://genoscope-variant-explorer.vercel.app",
    access: "public-byok",
    domain: "Bioinformatics",
    tagline: "Live Ensembl + ClinVar Explorer & DNA Codon Mutator",
    description:
      "Queries real human rsID variants from MyVariant/ClinVar and Ensembl REST APIs, alongside a DNA-to-mRNA-to-Protein codon diff engine classifying Silent, Missense, Nonsense & Frameshift mutations.",
    stack: ["Ensembl REST", "MyVariant / ClinVar", "64-Codon Engine", "Visitor BYOK"],
    highlight: "Live genomic data works keyless; optional visitor Gemini key unlocks plain-English AI explanations.",
  },
  {
    id: "07",
    code: "SYS-07 // STRUCTURAL BIO",
    name: "ViroFold 3D",
    repo: "virofold-3d",
    githubUrl: "https://github.com/rijuljain111/virofold-3d",
    liveUrl: "https://virofold-3d.vercel.app",
    access: "public-byok",
    domain: "Bioinformatics",
    tagline: "Viral Strain Sequence Alignment & 3D Protein Visualizer",
    description:
      "Fetches live viral surface protein FASTA sequences from NCBI, aligns them via Needleman-Wunsch, and renders mutated residues directly on an interactive 3D RCSB PDB crystal structure.",
    stack: ["NCBI E-utilities", "3Dmol.js WebGL", "RCSB PDB", "Visitor BYOK"],
    highlight: "Alignment & 3D highlighting run keyless; optional visitor Gemini key adds structural impact summaries.",
  },
  {
    id: "08",
    code: "SYS-08 // MICROBIOME",
    name: "GutBiome Match",
    repo: "gutbiome-match",
    githubUrl: "https://github.com/rijuljain111/gutbiome-match",
    liveUrl: "https://gutbiome-match.vercel.app",
    access: "public-byok",
    domain: "Bioinformatics",
    tagline: "Microbiome Strain & Regional Gut-Health Diet Matcher",
    description:
      "Maps beneficial gut bacteria to everyday North Indian, South Indian, Gujarati, and Global prebiotic & probiotic foods, backed by live NCBI PubMed peer-reviewed citations.",
    stack: ["NCBI PubMed API", "Microbiome Atlas", "Regional Nutrition", "Visitor BYOK"],
    highlight: "Strain matching & live PubMed citations work keyless; optional visitor key builds custom meal plans.",
  },
  {
    id: "09",
    code: "SYS-09 // SPATIAL & PWA",
    name: "Trip Geometry Planner",
    repo: "trip-geometry-planner",
    githubUrl: "https://github.com/rijuljain111/trip-geometry-planner",
    liveUrl: "https://trip-geometry-planner.vercel.app",
    access: "public-free",
    domain: "Spatial & Desktop",
    tagline: "India-Focused ArcGIS, Leaflet & Turf.js Corridor Analyzer",
    description:
      "Installable static PWA combining interactive OpenStreetMap routing, live GPS pins, CORS-safe India ArcGIS + Nominatim mall/place autocomplete, linear corridor vs triangle detection, convex-hull visiting order, and instant URL-encoded trip sharing.",
    stack: ["Leaflet.js", "Turf.js", "ArcGIS + Nominatim", "Zero-Key PWA"],
    highlight: "Finds malls & landmarks across India and analyzes corridors (<2.5 km deviation) vs triangle loops purely client-side.",
  },
  {
    id: "10",
    code: "SYS-10 // DESKTOP & SYNC",
    name: "StudyDumps Desktop Widget + Sync",
    repo: "studydumps-widget (Local Private D: App)",
    liveUrl: "https://studydumps-ai.vercel.app",
    access: "private",
    domain: "Spatial & Desktop",
    tagline: "131.5 KB C#/WPF Desktop Widget Synced Live to Phone",
    description:
      "Lightweight Windows desktop organizer stored on D: with local SQLite, WinMM voice WAV dictation, Gemini auto-sorting, midnight Failed-to-Do rollover, 6-day Archive restore, and live Supabase RLS sync to phone browsers.",
    stack: ["C# / WPF (.NET)", "SQLite + WinMM", "Supabase RLS", "Local Private"],
    highlight: "Kept local & private on Windows, mirroring tasks live to phone at studydumps-ai.vercel.app.",
  },
  {
    id: "11",
    code: "SYS-11 // FINTECH & PWA",
    name: "TripSplit — Real-Time Expense Splitter",
    repo: "tripsplit",
    githubUrl: "https://github.com/rijuljain111/tripsplit",
    liveUrl: "https://tripsplit-khaki.vercel.app",
    access: "public-free",
    domain: "FinTech & PWA",
    tagline: "Group Expense, Pre-Trip Advance & UPI Settlement PWA",
    description:
      "Installable Next.js PWA engineered for group trips with mutual auto-cancellation, greedy minimum UPI transfer plans, pre-trip Advance / Pre-payment tracking, dynamic Extra Friends tabs, random-person Split Among chips, round-by-round anti-scam proof history, and an Admin-only Savings Jar.",
    stack: ["Next.js 15", "Debt Simplifier", "Admin Mode", "PWA"],
    highlight:
      "Public source with zero hardcoded keys; supports pre-trip advances, extra friend tabs, and ad-hoc split chips.",
  },
  {
    id: "12",
    code: "SYS-12 // MEDICAL VISION ML",
    name: "RetinaScan AI",
    repo: "diabetic-retinopathy",
    githubUrl: "https://github.com/rijuljain111/diabetic-retinopathy",
    liveUrl: "https://diabetic-retinopathy-eight.vercel.app",
    access: "public-free",
    domain: "HealthTech",
    tagline: "Diabetic Retinopathy 5-Stage Screening App (95.23% Accuracy)",
    description:
      "Interactive FastAPI + ONNX ResNet18 retinal screening app trained on 80% (2,929 images) of APTOS 2019 Blindness Detection (Aravind Eye Hospital / sovitrath diabetic-retinopathy-224x224-2019-data) and evaluated on the unseen 20% holdout split (733 images) across No_DR, Mild, Moderate, Severe, and Proliferate_DR.",
    stack: ["FastAPI", "ONNX ResNet18", "APTOS 2019", "Zero-Key"],
    highlight:
      "95.23% accuracy & 0.9841 ROC-AUC running ~44.7 MB resnet18.onnx on Vercel with drag-and-drop uploads and holdout explorer.",
  },
  {
    id: "13",
    code: "SYS-13 // NEURO & 3D AI",
    name: "NeuroPulse 3D",
    repo: "neuropulse-3d",
    githubUrl: "https://github.com/rijuljain111/neuropulse-3d",
    liveUrl: "https://neuropulse-3d.vercel.app",
    access: "public-byok",
    domain: "Bioinformatics",
    tagline: "Minimalistic 3D Brain Plasticity, Habits, RAG & ML Visualizer",
    description:
      "Interactive FreeSurfer/AAL 3D brain visualization in a matte-black studio theme with pinpoint focal nodes, 2-hour physiological cooling decay, positive/negative habits (including Screen Time), a 7-day diverging balance graph, habit accuracy tracker, RAG DOI citations, and OLS/EWMA goal finish-date prediction.",
    stack: ["Three.js / R3F", "Supabase Sync", "RAG + OLS/EWMA ML", "Visitor BYOK"],
    highlight:
      "Tracks positive study/sport habits vs negative screen time and predicts book/video finish dates from real daily pace.",
  },
  {
    id: "14",
    code: "SYS-14 // CREATIVE WEB",
    name: "Love Mosaic — 200+ Languages",
    repo: "love-mosaic",
    githubUrl: "https://github.com/rijuljain111/love-mosaic",
    liveUrl: "https://love-mosaic-phi.vercel.app",
    access: "public-free",
    domain: "Creative Web",
    tagline: "100% Client-Side Multilingual Typographic Photo Mosaic",
    description:
      "Browser-only HTML5 Canvas art engine that transforms uploaded couple portraits into high-resolution typographic mosaics rendered strictly out of 'I love you' in 200+ real-world languages with drag-and-drop upload and PNG download.",
    stack: ["HTML5 Canvas", "JavaScript", "Zero-Key", "200+ Languages"],
    highlight:
      "Runs 100% client-side with zero uploads to any server, instant live controls, and exportable high-res PNG output.",
  },
  {
    id: "15",
    code: "SYS-15 // MERGED AI BRAIN",
    name: "NeuroOrbit — 3D Brain × Second Brain",
    repo: "neuroorbit",
    githubUrl: "https://github.com/rijuljain111/neuroorbit",
    liveUrl: "https://neuroorbit.vercel.app",
    access: "public-byok",
    domain: "Bioinformatics",
    tagline: "Unified Virtual 3D Brain + Obsidian/NotebookLM/Anki Workspace",
    description:
      "Fuses NeuroPulse 3D's 24-region anatomical GLB brain with OrbitBrain's planetary knowledge graph, Markdown vault, BM25 RAG research studio, SM-2 flashcards, and 5-step PDF pipeline into one cross-linked workspace.",
    stack: ["React 19 + Vite", "Three.js / R3F", "BM25 RAG + SM-2", "IndexedDB"],
    highlight:
      "Local-only IndexedDB vault; flashcard reviews, PDF ingestion & graph nodes fire live LTP pulses inside the 3D brain (46/46 Vitest passing, React #310 fix verified live).",
  },
  {
    id: "16",
    code: "SYS-16 // SECOND BRAIN",
    name: "OrbitBrain — Personal AI Second Brain",
    repo: "orbitbrain",
    githubUrl: "https://github.com/rijuljain111/orbitbrain",
    liveUrl: "https://orbitbrain.vercel.app",
    access: "public-byok",
    domain: "EdTech & AI",
    tagline: "Zero-Dependency Local-First Obsidian + NotebookLM + Anki Studio",
    description:
      "~115 KB zero-node_modules second brain featuring an orbital topic-planet knowledge graph, split-pane Markdown vault with [[wiki-links]], chunked BM25 RAG Q&A, two-host TTS Audio Overview, and SM-2 spaced repetition.",
    stack: ["Vanilla ES Modules", "IndexedDB", "BM25 RAG", "SM-2 Anki"],
    highlight:
      "100% private browser IndexedDB storage, optional Gemini models/3.5-flash BYOK, plus standalone Windows desktop launcher.",
  },
  {
    id: "17",
    code: "SYS-17 // CV & WEBGL",
    name: "Bankai: Minazuki — Circular String Art",
    repo: "bankai-minazuki",
    githubUrl: "https://github.com/rijuljain111/bankai-minazuki",
    liveUrl: "https://bankai-minazuki.vercel.app",
    access: "public-free",
    domain: "Creative Web",
    tagline: "Gesture-Triggered Real-Time Pin-to-Pin WebGL String Loom",
    description:
      "Real-time MediaPipe HandLandmarker + ImageSegmenter portrait loom recreating Bankai: Minazuki in the browser by weaving 2,800+ straight crimson chords across a 240-pin circular frame with zero TouchDesigner.",
    stack: ["WebGL GL_LINES", "MediaPipe", "Radon Solver", "Zero-Key"],
    highlight:
      "Pinch to summon, spread both hands to expand, and open palms to trigger the progressive thread-weave flash + .webm REC.",
  },
  {
    id: "18",
    code: "SYS-18 // SPATIAL CV",
    name: "X-Ray Vision HUD 3D",
    repo: "xray-vision-hud",
    githubUrl: "https://github.com/rijuljain111/xray-vision-hud",
    liveUrl: "https://xray-vision-hud.vercel.app",
    access: "public-free",
    domain: "Spatial & Desktop",
    tagline: "Real-Time 3D Skeleton, Skull & Finger-Frame X-Ray Scanner",
    description:
      "Runs Google MediaPipe Face, Hand, and Pose Landmarkers simultaneously with Three.js WebGL and custom Fresnel X-ray GLSL shaders to lock a 3D skull, ribcage, spine, arms, and hand bones live to your webcam.",
    stack: ["Three.js GLSL", "MediaPipe x3", "WebGL Scissor", "Zero-Key"],
    highlight:
      "Form a rectangular box with both thumbs & index fingers to clip a live X-ray scanner window right over the normal camera.",
  },
  {
    id: "19",
    code: "SYS-19 // CONSTELLATION",
    name: "Needle Lyrics 3 — Star-Map Visualizer",
    repo: "needle-lyrics-3",
    githubUrl: "https://github.com/rijuljain111/needle-lyrics-3",
    liveUrl: "https://needle-lyrics-3.vercel.app",
    access: "public-free",
    domain: "Creative Web",
    tagline: "Spatial Constellation Web & 3D Topographic Lock Player",
    description:
      "Zero-dependency desktop & web lyrics visualizer pairing a 3D perspective topographic lock-screen media player with a spatial constellation star-map that glides a crosshair reticle from sung word to word.",
    stack: ["HTML5 Canvas", "Windows SMTC", "LRCLIB + iTunes", "Zero-Key"],
    highlight:
      "Album-art horizon bleed, smoky aurora ribbons, ghost constellation trails, and keyless synced lyrics preview.",
  },
  {
    id: "20",
    code: "SYS-20 // DEV VISUALIZER",
    name: "Needle Lyrics 2 — IDE & Terminal Lyrics",
    repo: "needle-lyrics-2",
    githubUrl: "https://github.com/rijuljain111/needle-lyrics-2",
    liveUrl: "https://needle-lyrics-2.vercel.app",
    access: "public-free",
    domain: "Creative Web",
    tagline: "9-Mode Code-Editor, VS Code Diagnostic & CLI Lyrics Engine",
    description:
      "Developer-aesthetic kinetic lyrics engine cycling through 8 auto-directed coding views — JS inline lines, Python error squiggles, CSS variables, terminal CLI, Swift structs — plus a vivid halo lockscreen player.",
    stack: ["9 Render Modes", "Windows SMTC", "LRCLIB API", "Zero-Key"],
    highlight:
      "Character-by-character typewriter pacing synced to Spotify Free, JioSaavn, or YouTube Music locally via SMTC.",
  },
  {
    id: "21",
    code: "SYS-21 // KINETIC LYRICS",
    name: "Needle Lyrics 1 — Ambient Now-Playing",
    repo: "needle-lyrics-1",
    githubUrl: "https://github.com/rijuljain111/needle-lyrics-1",
    liveUrl: "https://needle-lyrics-1.vercel.app",
    access: "public-free",
    domain: "Creative Web",
    tagline: "Zero-Key Kinetic Lyrics & Cover-Art Atmosphere Visualizer",
    description:
      "Extracts 3 distinct dominant hues from album art on an offscreen canvas to drive smoke plumes, radial speed lines, blur-to-sharp kinetic word clusters, and inline Hindi/English keyword icons.",
    stack: ["SSE + SMTC", "Canvas Palette", "LRCLIB + iTunes", "Zero-Key"],
    highlight:
      "Works keyless in browser Search & Preview mode or live on Windows with Spotify Free & JioSaavn (zero Premium needed).",
  },
  {
    id: "22",
    code: "SYS-22 // VIDEO FX",
    name: "ASCII & Dot-Matrix Video Studio",
    repo: "ascii-video-studio",
    githubUrl: "https://github.com/rijuljain111/ascii-video-studio",
    liveUrl: "https://ascii-video-studio-rho.vercel.app",
    access: "public-free",
    domain: "Creative Web",
    tagline: "60 FPS Browser Video, Webcam & Photo Dot-Matrix Studio",
    description:
      "Zero-backend HTML5 studio converting uploaded videos, live webcam feeds, or photos into glowing dot-matrix, ASCII, block, or custom-word art across White, Terminal Green, and RGB color modes.",
    stack: ["HTML5 Canvas", "Webcam API", "60 FPS FX", "Zero-Key"],
    highlight:
      "Pure client-side rendering with 50–220 column detail controls, contrast/glow tuning, HUD hide mode, and PNG export.",
  },
  {
    id: "23",
    code: "SYS-23 // TYPOGRAPHY",
    name: "SORRY_LETTER — 111 Languages",
    repo: "sorry-letter",
    githubUrl: "https://github.com/rijuljain111/sorry-letter",
    liveUrl: "https://sorry-letter-rijul-jain.vercel.app",
    access: "public-free",
    domain: "Creative Web",
    tagline: "Cinematic 3x-Scale Multilingual Typographic Portrait Reel",
    description:
      "Converts any uploaded portrait into a dense monochrome typographic composition rendered entirely from 'I'm sorry' across 111 real-world languages with a viewfinder HUD and automated chapter reel playback.",
    stack: ["HTML5 Canvas 3x", "111 Languages", "Reel Timeline", "Zero-Key"],
    highlight:
      "Interactive WORD/PORTRAIT/EYES/LIPS chapters, Spacebar reel sequence, B&W/Sepia/Color tones, and high-res PNG download.",
  },
  {
    id: "24",
    code: "SYS-24 // MULTIVERSE FOCUS OS",
    name: "StudyDumps AI 2.0",
    repo: "studydumps-ai-v2 (Local Beta)",
    access: "private",
    domain: "EdTech & AI",
    tagline: "7-Page Multiverse Galaxy Command Core, Chronometer & Brain-Dump OS",
    description:
      "Clean-room Next.js 15 rebuild fusing StudyDumps v1 voice triage & 6-day restore archive with a 4-arm GLSL Milky Way + 3-satellite multiverse Command Core, 60-tick breathing-aurora Focus Chronometer, Week/Subject Planner, Progress Constellation, Markdown Notes, and Realtime Supabase sync.",
    stack: ["Next.js 15", "Three.js GLSL", "Supabase Realtime", "Local Beta"],
    highlight:
      "Persistent drift-free timer survives reloads; 4,200-star Milky Way + Fresnel prism hub, optional BYOK Gemini models/3.5-flash (FocusFlow-inspired concept).",
  },
];
