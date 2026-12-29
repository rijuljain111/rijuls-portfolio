# Rijul's Portfolio — Computer Science × Bioscience

[![Live App](https://img.shields.io/badge/Live%20Portfolio-rijul--jain.vercel.app-38bdf8?style=for-the-badge&logo=vercel&logoColor=white)](https://rijul-jain.vercel.app)

> **Live App:** [https://rijul-jain.vercel.app](https://rijul-jain.vercel.app)

Interactive 3D WebGL personal portfolio for **Rijul Jain** (1st Year, Semester 2 — Computer Science & Bioscience at Uka Tarsadia University, Bardoli, Gujarat, India), uniting **24 flagship builds** (**25 public GitHub repos**) across Bioinformatics, HealthTech, EdTech & AI, Spatial & Desktop, FinTech & PWA, and Creative Web with a **Bring-Your-Own-Key (BYOK)** Gemini AI Portfolio Guide.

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

### 3. Visitor Bring-Your-Own-Key (BYOK) AI Concierge with Deterministic Fallback (`/api/concierge`)
Visitors can ask natural-language questions about Rijul's background, projects, GitHub repos, athletics, goals, or contact details:
- Accepts `POST { question }` (`1–600` chars).
- Protected by an in-memory per-IP sliding-window rate limiter (`20` requests / `60 s`, HTTP `429` with `retryAfterSeconds`).
- Uses **strict visitor BYOK**: no author `GEMINI_API_KEY` is stored on the server or in Vercel env vars. Visitors optionally paste their own free key from Google AI Studio using the floating **Add Gemini Key** button (stored only in browser `localStorage` and forwarded per request via `x-gemini-api-key` / `x-gemini-model` headers).
- **Graceful Fallback:** Without a visitor key (or if an upstream call fails), `buildFallbackReply` deterministically answers from the verified portfolio profile telemetry (`poweredBy: "Built-in Telemetry Profile (Add your Gemini key for live AI)"`).

---

## Featured Systems (24 Builds)

| # | Project | Domain | Access | Live Link |
| --- | --- | --- | --- | --- |
| 01 | **AI Study & Quiz Buddy** | EdTech & AI | Public (BYOK) | [ai-study-quiz-buddy.vercel.app](https://ai-study-quiz-buddy.vercel.app) |
| 02 | **Steelman Arena** | EdTech & AI | Public (BYOK) | [steelman-arena-six.vercel.app](https://steelman-arena-six.vercel.app) |
| 03 | **MedSafe Rx** | HealthTech | Public (BYOK) | [medsafe-rx-checker.vercel.app](https://medsafe-rx-checker.vercel.app) |
| 04 | **LabBhasha — Medical Report Simplifier** | HealthTech | Public (BYOK) | [lab-report-simplifier.vercel.app](https://lab-report-simplifier.vercel.app) |
| 05 | **StudyDumps AI** | EdTech & AI | Private | [studydumps-ai.vercel.app](https://studydumps-ai.vercel.app) |
| 06 | **GenoScope — DNA Variant Explorer** | Bioinformatics | Public (BYOK) | [genoscope-variant-explorer.vercel.app](https://genoscope-variant-explorer.vercel.app) |
| 07 | **ViroFold 3D** | Bioinformatics | Public (BYOK) | [virofold-3d.vercel.app](https://virofold-3d.vercel.app) |
| 08 | **GutBiome Match** | Bioinformatics | Public (BYOK) | [gutbiome-match.vercel.app](https://gutbiome-match.vercel.app) |
| 09 | **Trip Geometry Planner** | Spatial & Desktop | Public (Zero-Key) | [trip-geometry-planner.vercel.app](https://trip-geometry-planner.vercel.app) |
| 10 | **StudyDumps Desktop Widget + Sync** | Spatial & Desktop | Private (Local D:) | Synced to [studydumps-ai.vercel.app](https://studydumps-ai.vercel.app) |
| 11 | **TripSplit — Real-Time Expense Splitter** | FinTech & PWA | Public (Zero-Key) | [tripsplit-khaki.vercel.app](https://tripsplit-khaki.vercel.app) |
| 12 | **RetinaScan AI (APTOS 2019)** | HealthTech | Public (Zero-Key) | [diabetic-retinopathy-eight.vercel.app](https://diabetic-retinopathy-eight.vercel.app) |
| 13 | **NeuroPulse 3D** | Bioinformatics | Public (BYOK) | [neuropulse-3d.vercel.app](https://neuropulse-3d.vercel.app) |
| 14 | **Love Mosaic — 200+ Languages** | Creative Web | Public (Zero-Key) | [love-mosaic-phi.vercel.app](https://love-mosaic-phi.vercel.app) |
| 15 | **NeuroOrbit — 3D Brain × Second Brain** | Bioinformatics | Public (BYOK) | [neuroorbit.vercel.app](https://neuroorbit.vercel.app) |
| 16 | **OrbitBrain — Personal AI Second Brain** | EdTech & AI | Public (BYOK) | [orbitbrain.vercel.app](https://orbitbrain.vercel.app) |
| 17 | **Bankai: Minazuki — Circular String Art** | Creative Web | Public (Zero-Key) | [bankai-minazuki.vercel.app](https://bankai-minazuki.vercel.app) |
| 18 | **X-Ray Vision HUD 3D** | Spatial & Desktop | Public (Zero-Key) | [xray-vision-hud.vercel.app](https://xray-vision-hud.vercel.app) |
| 19 | **Needle Lyrics 3 — Star-Map Visualizer** | Creative Web | Public (Zero-Key) | [needle-lyrics-3.vercel.app](https://needle-lyrics-3.vercel.app) |
| 20 | **Needle Lyrics 2 — IDE & Terminal Lyrics** | Creative Web | Public (Zero-Key) | [needle-lyrics-2.vercel.app](https://needle-lyrics-2.vercel.app) |
| 21 | **Needle Lyrics 1 — Ambient Now-Playing** | Creative Web | Public (Zero-Key) | [needle-lyrics-1.vercel.app](https://needle-lyrics-1.vercel.app) |
| 22 | **ASCII & Dot-Matrix Video Studio** | Creative Web | Public (Zero-Key) | [ascii-video-studio-rho.vercel.app](https://ascii-video-studio-rho.vercel.app) |
| 23 | **SORRY_LETTER — 111 Languages** | Creative Web | Public (Zero-Key) | [sorry-letter-rijul-jain.vercel.app](https://sorry-letter-rijul-jain.vercel.app) |
| 24 | **StudyDumps AI 2.0 (Multiverse Focus OS)** | EdTech & AI | Private (Local Beta) | Localhost Beta (No Public Repo Yet) |

Domain filters: `All`, `Bioinformatics`, `HealthTech`, `EdTech & AI`, `Spatial & Desktop`, `FinTech & PWA`, `Creative Web`.

---

## Tech Stack

- **Framework:** Next.js `15` (App Router), React `19`, TypeScript `5.8`
- **3D & Motion:** Three.js `0.176`, Framer Motion `12`, Lenis `1.3`
- **Styling & Icons:** Tailwind CSS `3.4`, Lucide React
- **AI (Optional):** Google Gemini REST API (`gemini-3.5-flash` / `models/3.5-flash`) via server-only route handler

---

## Key Files

| Path | Responsibility |
| --- | --- |
| `src/data/profile.ts` | Profile bio, GitHub profile link, 4-stage academic timeline, 10 sports, and 24 `FLAGSHIP_PROJECTS` |
| `src/components/TechfestCanvas.tsx` | Three.js procedural orbital reactor, DNA double helix, and starfield |
| `src/components/TechfestPortfolio.tsx` | Main HUD, domain filters, BYOK/Public/Private badges, modals, and AI Concierge UI |
| `src/components/ByokKeyBar.tsx` | Floating visitor Bring-Your-Own Gemini API key modal (`localStorage`) |
| `src/components/ScrambleText.tsx` | Hover-replayed glyph-decode heading animation |
| `src/components/TiltSpotlightCard.tsx` | 3D perspective hover tilt and cursor spotlight card |
| `src/app/api/concierge/route.ts` | Rate-limited `POST` API route with visitor BYOK Gemini + fallback Q&A |
| `src/server/gemini.ts` | Stateless Gemini REST helper using visitor-supplied header keys |
| `src/server/rateLimit.ts` | In-memory sliding-window IP limiter |

---

## Environment Variables

**None required.** Visitors optionally supply their own free Google Gemini API key via the floating **Add Gemini Key** button (bottom-right).

---

## Run Locally

```bash
npm install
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
