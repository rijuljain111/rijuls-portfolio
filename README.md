# Rijul's Portfolio — Computer Science × Bioscience

[![Live App](https://img.shields.io/badge/Live%20Portfolio-rijul--jain.vercel.app-38bdf8?style=for-the-badge&logo=vercel&logoColor=white)](https://rijul-jain.vercel.app)

> **Live App:** [https://rijul-jain.vercel.app](https://rijul-jain.vercel.app)

Interactive 3D WebGL personal portfolio for **Rijul Jain** (1st Year, Semester 2 — Computer Science & Bioscience at Uka Tarsadia University, Bardoli, Gujarat, India), uniting **14 flagship builds** across Bioinformatics, HealthTech, EdTech & AI, Spatial & Desktop, FinTech & PWA, and Creative Web with an optional Gemini-powered AI Portfolio Guide.

---

## Theory, Visual Engineering & Architecture

### 1. Procedural 3D WebGL Scene (`TechfestCanvas.tsx`)
Instead of shipping heavy external `.glb` assets, the background canvas synthesizes three lightweight procedural Three.js geometries on the fly inside an atmospheric `FogExp2(0x040711, 0.032)` scene (`PerspectiveCamera` FOV `55`, DPR clamped to `≤ 2` for smooth laptop/mobile frame rates):

1. **Orbital Reactor Core:** wireframe `IcosahedronGeometry(2.35, 1)` (cyan `#38bdf8`) wrapping a counter-rotating wireframe `OctahedronGeometry(1.15, 0)` (emerald `#10b981`) and 3 angled `TorusGeometry` rings (`r = 3.4, 4.1, 4.9`).
2. **3D DNA Double Helix:** `72` base-pair rungs spanning `5.5π` radians (height step `0.28`, radius `1.45`) rendered using dual-colored `Points` strands connected by `LineSegments`.
3. **Cosmic Particle Field:** `1,300` starfield points sampled across a 4-color palette.

Scroll progress and pointer coordinates drive **exponentially damped interpolation** (mouse factor `0.05`, scroll factor `0.06`): the reactor and helix trade horizontal positions smoothly as you scroll while camera depth sweeps according to $z(s) = 15 - 3.8\sin(\pi s)$. All geometries and materials are explicitly disposed on unmount to avoid WebGL memory leaks.

### 2. Motion Physics & Micro-Interactions
- **Inertial Scrolling:** `Lenis` (`duration: 1.15`, `smoothWheel: true`) synced into a `requestAnimationFrame` loop.
- **Scroll Telemetry & Filtering:** `framer-motion` spring progress bar (`stiffness: 120, damping: 26`), viewport reveals, animated `layoutId="domainPill"` filter indicator, and `AnimatePresence` project inspection modal.
- **Scramble Decoding (`ScrambleText.tsx`):** character-by-character random glyph convergence (`24 ms` tick, `+0.65` step/tick), re-triggered on hover.
- **3D Tilt Spotlight (`TiltSpotlightCard.tsx`):** cursor-tracked `perspective(1000px)` rotation (`±5.5°`, `scale3d(1.015)`) paired with a radial CSS spotlight gradient.

### 3. Server-Side AI Concierge with Deterministic Fallback (`/api/concierge`)
Visitors can ask natural-language questions about Rijul's background, projects, athletics, goals, or contact details:
- Accepts `POST { question }` (`1–600` chars).
- Protected by an in-memory per-IP sliding-window rate limiter (`20` requests / `60 s`, HTTP `429` with `retryAfterSeconds`).
- Uses `import "server-only"` in `src/server/gemini.ts` so `GEMINI_API_KEY` never reaches the browser. Calls `gemini-3.5-flash-lite` (`temperature: 0.35`, `maxOutputTokens: 700`) grounded strictly in JSON-serialized profile, timeline, achievement, and project telemetry (`poweredBy: "Gemini Server Concierge"`).
- **Graceful Fallback:** If `GEMINI_API_KEY` is missing, still holds a placeholder, or an upstream call fails, `buildFallbackReply` deterministically routes keyword buckets (`contact`, `master's/PhD`, `sports`, `projects/bio`) and still answers accurately (`poweredBy: "Built-in Telemetry Profile"`).

---

## Featured Systems (14 Builds)

| # | Project | Domain | Live Link |
| --- | --- | --- | --- |
| 01 | **AI Study & Quiz Buddy** | EdTech & AI | [ai-study-quiz-buddy.vercel.app](https://ai-study-quiz-buddy.vercel.app) |
| 02 | **Steelman Arena** | EdTech & AI | [steelman-arena-six.vercel.app](https://steelman-arena-six.vercel.app) |
| 03 | **MedSafe Rx** | HealthTech | [medsafe-rx-checker.vercel.app](https://medsafe-rx-checker.vercel.app) |
| 04 | **LabBhasha — Medical Report Simplifier** | HealthTech | [lab-report-simplifier.vercel.app](https://lab-report-simplifier.vercel.app) |
| 05 | **StudyDumps AI** | EdTech & AI | [studydumps-ai.vercel.app](https://studydumps-ai.vercel.app) |
| 06 | **GenoScope — DNA Variant Explorer** | Bioinformatics | [genoscope-variant-explorer.vercel.app](https://genoscope-variant-explorer.vercel.app) |
| 07 | **ViroFold 3D** | Bioinformatics | [virofold-3d.vercel.app](https://virofold-3d.vercel.app) |
| 08 | **GutBiome Match** | Bioinformatics | [gutbiome-match.vercel.app](https://gutbiome-match.vercel.app) |
| 09 | **Trip Geometry Planner** | Spatial & Desktop | [trip-geometry-planner.vercel.app](https://trip-geometry-planner.vercel.app) |
| 10 | **StudyDumps Desktop Widget + Sync** | Spatial & Desktop | Local Windows WPF widget synced to [studydumps-ai.vercel.app](https://studydumps-ai.vercel.app) |
| 11 | **TripSplit — Real-Time Expense Splitter** | FinTech & PWA | [tripsplit-khaki.vercel.app](https://tripsplit-khaki.vercel.app) |
| 12 | **RetinaScan AI** | HealthTech | [diabetic-retinopathy-eight.vercel.app](https://diabetic-retinopathy-eight.vercel.app) |
| 13 | **NeuroPulse 3D** | Bioinformatics | [neuropulse-3d.vercel.app](https://neuropulse-3d.vercel.app) |
| 14 | **Love Mosaic — 200+ Languages** | Creative Web | [love-mosaic-phi.vercel.app](https://love-mosaic-phi.vercel.app) |

Domain filters: `All`, `Bioinformatics`, `HealthTech`, `EdTech & AI`, `Spatial & Desktop`, `FinTech & PWA`, `Creative Web`.

---

## Tech Stack

- **Framework:** Next.js `15` (App Router), React `19`, TypeScript `5.8`
- **3D & Motion:** Three.js `0.176`, Framer Motion `12`, Lenis `1.3`
- **Styling & Icons:** Tailwind CSS `3.4`, Lucide React
- **AI (Optional):** Google Gemini REST API (`gemini-3.5-flash-lite`) via server-only route handler

---

## Key Files

| Path | Responsibility |
| --- | --- |
| `src/data/profile.ts` | Profile bio, 4-stage academic timeline, 10 sports, and 14 `FLAGSHIP_PROJECTS` |
| `src/components/TechfestCanvas.tsx` | Three.js procedural orbital reactor, DNA double helix, and starfield |
| `src/components/TechfestPortfolio.tsx` | Main HUD, domain filters, modals, and AI Concierge UI |
| `src/components/ScrambleText.tsx` | Hover-replayed glyph-decode heading animation |
| `src/components/TiltSpotlightCard.tsx` | 3D perspective hover tilt and cursor spotlight card |
| `src/app/api/concierge/route.ts` | Rate-limited `POST` API route with Gemini + fallback Q&A |
| `src/server/gemini.ts` | Server-only Gemini REST helper |
| `src/server/rateLimit.ts` | In-memory sliding-window IP limiter |

---

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Optional | Enables live Gemini Concierge responses (falls back automatically if unset) |
| `GEMINI_MODEL` | Optional | Overrides default model (`gemini-3.5-flash-lite`) |

---

## Run Locally

```bash
npm install
# Optional: copy .env.example to .env.local and add GEMINI_API_KEY
npm run dev
```

Build & lint:

```bash
npm run build
npm run start
npm run lint
```

---

## Author

**Rijul Jain** · Uka Tarsadia University, Bardoli (`rijuljain111`)  
Email: `rijuljain111@gmail.com` · Live Site: [https://rijul-jain.vercel.app](https://rijul-jain.vercel.app)
