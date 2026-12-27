import { NextRequest, NextResponse } from "next/server";
import {
  ACHIEVEMENTS,
  FLAGSHIP_PROJECTS,
  RIJUL_PROFILE,
  TIMELINE_NODES,
} from "@/data/profile";
import { askGeminiText } from "@/server/gemini";
import { checkRateLimit } from "@/server/rateLimit";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function buildFallbackReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("contact") || q.includes("phone") || q.includes("email")) {
    return `You can reach Rijul Jain directly via phone at ${RIJUL_PROFILE.phoneDisplay}, email at ${RIJUL_PROFILE.email}, GitHub at ${RIJUL_PROFILE.githubProfileUrl}, or explore all ${FLAGSHIP_PROJECTS.length} of his systems in Rijul's Portfolio at ${RIJUL_PROFILE.livePortfolioUrl}.`;
  }
  if (q.includes("github") || q.includes("repo") || q.includes("open source") || q.includes("key") || q.includes("byok")) {
    return `Rijul maintains ${RIJUL_PROFILE.publicReposCount} public GitHub repositories at ${RIJUL_PROFILE.githubProfileUrl}. All public AI apps run in strict Bring-Your-Own-Key (BYOK) mode with zero author keys stored in code or public Vercel envs; only StudyDumps remains private.`;
  }
  if (q.includes("phd") || q.includes("master") || q.includes("future") || q.includes("goal")) {
    return `Rijul is currently in his 1st year (Semester 2) at ${RIJUL_PROFILE.university} studying Computer Science & Bioscience. His roadmap is to pursue a Master's in CS & Bioscience and then a PhD in computational biology / related fields outside India.`;
  }
  if (q.includes("sport") || q.includes("athlet")) {
    return "Beyond software and computational biology, Rijul plays Pickleball, Table Tennis, Badminton, Football, Volleyball, Ice Stock, Swimming, Chess, Carrom, and Cricket—bringing competitive discipline and teamwork into engineering.";
  }
  if (q.includes("bio") || q.includes("project") || q.includes("build") || q.includes("trip") || q.includes("widget") || q.includes("music") || q.includes("brain")) {
    const names = FLAGSHIP_PROJECTS.map((p) => p.name).join(", ");
    return `Rijul has built ${FLAGSHIP_PROJECTS.length} flagship AI, Spatial, Computer Vision, FinTech, Audio & Bioscience systems: ${names}. They span live scientific databases (Ensembl, ClinVar, NCBI Virus, RCSB PDB 3D, PubMed), NeuroOrbit (3D Brain + AI Second Brain), Retinal ML Vision (95.23% acc), MediaPipe X-Ray & circular string-art WebGL, Needle Lyrics 1–3, ArcGIS/Turf.js routing, TripSplit, and a private Supabase-synced desktop widget.`;
  }
  return `Welcome to Rijul's Portfolio! Rijul Jain is a 1st-year (Semester 2) Computer Science & Bioscience student at ${RIJUL_PROFILE.university}. He plays every sport, maintains ${RIJUL_PROFILE.publicReposCount} public GitHub repos with ${FLAGSHIP_PROJECTS.length} flagship AI, Bio, Computer Vision, Creative & FinTech systems, and aims to pursue a Master's and international PhD outside India.`;
}

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(getClientIp(req));
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Rate limit reached. Wait ${limit.retryAfterSeconds}s before asking again.`,
      },
      { status: 429 }
    );
  }

  let body: { question?: string };
  try {
    body = (await req.json()) as { question?: string };
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const question = (body.question ?? "").trim();
  if (!question || question.length > 600) {
    return NextResponse.json(
      { error: "Please enter a question under 600 characters." },
      { status: 400 }
    );
  }

  const userApiKey = (req.headers.get("x-gemini-api-key") || "").trim();
  const userModel = req.headers.get("x-gemini-model") || undefined;

  if (!userApiKey) {
    return NextResponse.json({
      answer: buildFallbackReply(question),
      poweredBy: "Built-in Telemetry Profile (Add your Gemini key for live AI)",
    });
  }

  try {
    const context = JSON.stringify({
      profile: RIJUL_PROFILE,
      timeline: TIMELINE_NODES,
      achievements: ACHIEVEMENTS,
      projects: FLAGSHIP_PROJECTS,
    });

    const answer = await askGeminiText({
      apiKey: userApiKey,
      model: userModel,
      systemInstruction: `You are the official AI Guide for Rijul's Portfolio.
Answer visitors, professors, and hackathon judges concisely (2-4 sharp sentences), accurately, and warmly using ONLY the factual profile data below. Never invent degrees, internships, or unverified claims.`,
      prompt: `Profile Data:\n${context}\n\nVisitor Question: ${question}`,
    });

    return NextResponse.json({ answer, poweredBy: "Gemini (Your API Key)" });
  } catch {
    return NextResponse.json({
      answer: buildFallbackReply(question),
      poweredBy: "Built-in Telemetry Profile",
    });
  }
}
