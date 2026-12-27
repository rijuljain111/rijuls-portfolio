"use client";

import { useEffect, useState, type FormEvent } from "react";

const KEY_STORAGE = "byok_gemini_api_key";
const MODEL_STORAGE = "byok_gemini_model";
const DEFAULT_MODEL = "gemini-3.5-flash";

function patchSameOriginApiFetch() {
  if (typeof window === "undefined") return;
  const w = window as unknown as { __byokFetchPatched?: boolean };
  if (w.__byokFetchPatched) return;
  w.__byokFetchPatched = true;
  const originalFetch = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const urlStr = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    if (urlStr.startsWith("/api/") || urlStr.startsWith(`${window.location.origin}/api/`)) {
      const apiKey = (localStorage.getItem(KEY_STORAGE) || "").trim();
      const model = (localStorage.getItem(MODEL_STORAGE) || DEFAULT_MODEL).trim();
      const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
      if (apiKey) headers.set("x-gemini-api-key", apiKey);
      if (model) headers.set("x-gemini-model", model);
      return originalFetch(input, { ...init, headers });
    }
    return originalFetch(input, init);
  };
}

patchSameOriginApiFetch();

export function ByokKeyBar() {
  const [open, setOpen] = useState(false);
  const [savedKey, setSavedKey] = useState("");
  const [draftKey, setDraftKey] = useState("");
  const [draftModel, setDraftModel] = useState(DEFAULT_MODEL);
  const [showKey, setShowKey] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    patchSameOriginApiFetch();
    const k = localStorage.getItem(KEY_STORAGE) || "";
    const m = localStorage.getItem(MODEL_STORAGE) || DEFAULT_MODEL;
    setSavedKey(k); setDraftKey(k); setDraftModel(m);
  }, []);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const clean = draftKey.trim();
    if (clean) localStorage.setItem(KEY_STORAGE, clean); else localStorage.removeItem(KEY_STORAGE);
    localStorage.setItem(MODEL_STORAGE, draftModel);
    setSavedKey(clean);
    setStatus(clean ? "Saved in your browser only." : "Cleared.");
    if (clean) setTimeout(() => setOpen(false), 550);
  };
  const handleClear = () => { setDraftKey(""); setSavedKey(""); localStorage.removeItem(KEY_STORAGE); setStatus("Key removed."); };
  const hasKey = Boolean(savedKey.trim());

  return (
    <>
      <button type="button" onClick={() => { setStatus(""); setOpen(true); }} title="Optional: add your own Gemini API key for live AI concierge" className="fixed bottom-4 right-4 z-[9990] flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/90 px-3.5 py-2 text-xs font-semibold text-slate-100 shadow-xl backdrop-blur-md transition hover:border-white/40 hover:bg-slate-900">
        <span className={`h-2 w-2 rounded-full ${hasKey ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-amber-400 shadow-[0_0_8px_#fbbf24]"}`} />
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="7.5" cy="15.5" r="5.5" /><path d="m21 2-9.6 9.6" /><path d="m15.5 7.5 3 3L22 7l-3-3" /></svg>
        <span>{hasKey ? "Your API Key Active" : "Add Gemini Key"}</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-slate-950 p-5 text-slate-100 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-bold tracking-tight">Bring Your Own Google Gemini API Key</h2>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full px-2 py-0.5 text-lg leading-none text-slate-400 hover:bg-white/10 hover:text-white">×</button>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-slate-400">
              Built-in portfolio answers work with no key. Add your own free key from{" "}
              <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" className="text-sky-400 underline">Google AI Studio</a> for live Gemini chat. Stored <strong className="text-slate-200">only in your browser</strong>.
            </p>
            <form onSubmit={handleSave} className="space-y-3">
              <div className="relative flex items-center">
                <input type={showKey ? "text" : "password"} value={draftKey} onChange={(e) => setDraftKey(e.target.value)} placeholder="AIza..." autoComplete="off" className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 pr-14 font-mono text-xs text-white outline-none focus:border-sky-400" />
                <button type="button" onClick={() => setShowKey((v) => !v)} className="absolute right-2.5 text-[11px] font-medium text-slate-400 hover:text-white">{showKey ? "Hide" : "Show"}</button>
              </div>
              <select value={draftModel} onChange={(e) => setDraftModel(e.target.value)} className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-sky-400">
                <option value="gemini-3.5-flash">gemini-3.5-flash (Recommended)</option>
                <option value="models/3.5-flash">models/3.5-flash</option>
                <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Fast / Lite)</option>
                <option value="gemini-3.8-flash">gemini-3.8-flash (Latest)</option>
              </select>
              {status && <div className="text-xs text-emerald-400">{status}</div>}
              <div className="flex items-center justify-between pt-1">
                <button type="button" onClick={handleClear} className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20">Clear Key</button>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10">Cancel</button>
                  <button type="submit" className="rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400">Save Key</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
