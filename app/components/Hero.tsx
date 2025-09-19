"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import quotes from "../../data/quotes.json";

type Quote = { text: string; author?: string };

// Client-only Hero: picks a random quote on the client, supports copy and save (localStorage)
export default function Hero() {
  const pool: Quote[] = useMemo(() => (quotes as Quote[]), []);
  const [current, setCurrent] = useState<Quote>(() => pool[0] ?? { text: "Stay curious.", author: "" });
  const [savedList, setSavedList] = useState<Quote[]>([]);
  const [copied, setCopied] = useState(false);
  const [showSavedPanel, setShowSavedPanel] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const saveBtnRef = useRef<HTMLButtonElement | null>(null);
  const toastTimer = useRef<number | null>(null);

  // Client-only randomization and restore saved list
  useEffect(() => {
    if (!pool || !pool.length) return;
    const idx = Math.floor(Math.random() * pool.length);
    setCurrent(pool[idx]);

    try {
      const v = localStorage.getItem("savedQuotes_v2");
      if (v) setSavedList(JSON.parse(v));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen for external requests to open the saved panel (dispatched from header)
  useEffect(() => {
    function handler() {
      setShowSavedPanel(true);
    }
    window.addEventListener('open-saved-panel', handler as EventListener);
    return () => window.removeEventListener('open-saved-panel', handler as EventListener);
  }, []);

  function pickQuote() {
    if (!pool.length) return;
    let idx = Math.floor(Math.random() * pool.length);
    if (pool[idx].text === current.text && pool.length > 1) idx = (idx + 1) % pool.length;
    setCurrent(pool[idx]);
    if (cardRef.current) {
      cardRef.current.animate([{ transform: "translateY(0) scale(1)" }, { transform: "translateY(-6px) scale(1.01)" }, { transform: "translateY(0) scale(1)" }], { duration: 280, easing: "ease-out" });
    }
  }

  function copyQuote() {
    void navigator.clipboard?.writeText(`${current.text} — ${current.author ?? "Unknown"}`);
    setCopied(true);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    // keep toast visible briefly
    toastTimer.current = window.setTimeout(() => setCopied(false), 1400);
    if (cardRef.current) {
      try { cardRef.current.animate([{ transform: "scale(1)" }, { transform: "scale(1.02)" }, { transform: "scale(1)" }], { duration: 200, easing: "ease-out" }); } catch {}
    }
  }

  function isSaved(q: Quote) {
    return savedList.some((s) => s.text === q.text && (s.author ?? "") === (q.author ?? ""));
  }

  function saveQuote() {
    if (!current) return;
    if (isSaved(current)) {
      const next = savedList.filter((s) => !(s.text === current.text && (s.author ?? "") === (current.author ?? "")));
      setSavedList(next);
      localStorage.setItem("savedQuotes_v2", JSON.stringify(next));
      return;
    }
    const next = [current, ...savedList].slice(0, 200);
    setSavedList(next);
    localStorage.setItem("savedQuotes_v2", JSON.stringify(next));
    // micro-animation on save button
    try {
      if (saveBtnRef.current) {
        saveBtnRef.current.animate([
          { transform: 'scale(1)' },
          { transform: 'scale(1.08)' },
          { transform: 'scale(1)' }
        ], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    } catch {}
  }

  function removeSaved(i: number) {
    const next = savedList.filter((_, idx) => idx !== i);
    setSavedList(next);
    localStorage.setItem("savedQuotes_v2", JSON.stringify(next));
  }

  return (
    <section className="relative p-6">
      <div className="max-w-5xl mx-auto">
        <div ref={cardRef} className="bg-slate-800 text-white rounded-2xl p-8 shadow-lg">
          <blockquote className="text-xl sm:text-2xl leading-relaxed">“{current?.text}”</blockquote>
          <cite className="block mt-4 text-sm text-slate-300">— {current?.author ?? "Unknown"}</cite>
        </div>

        <div className="mt-5 flex flex-wrap gap-3 items-center">
          <button onClick={pickQuote} className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-full shadow-sm transform-gpu hover:scale-[1.02] transition">✨ Inspire me</button>
          <button onClick={copyQuote} className="inline-flex items-center gap-2 px-3 py-2 bg-white/6 text-slate-100 rounded-full shadow-sm hover:bg-white/10 transition">📋 Copy</button>
          <button ref={saveBtnRef} onClick={saveQuote} className={`${isSaved(current) ? 'inline-flex items-center gap-2 px-3 py-2 rounded-full bg-emerald-500 text-white shadow' : 'inline-flex items-center gap-2 px-3 py-2 rounded-full bg-amber-500/90 text-white shadow-lg'} transition-transform`}>
            {isSaved(current) ? 'Saved' : '❤️ Save'}
          </button>
          <div className="ml-2 text-sm text-slate-400 flex items-center gap-2">
            <button aria-expanded={showSavedPanel} onClick={() => setShowSavedPanel((s) => !s)} className="text-sm text-slate-200 bg-white/6 px-3 py-1 rounded-full shadow-sm hover:bg-white/10 transition">Saved: <span className="font-medium text-slate-100">{savedList.length}</span></button>
          </div>
        </div>

        {/* copy toast */}
        {/* animated copy toast */}
        <div aria-live="polite" className={copied ? 'fixed right-6 bottom-8 z-50 transition-all duration-300 opacity-100 translate-y-0' : 'fixed right-6 bottom-8 z-50 transition-all duration-300 opacity-0 translate-y-4 pointer-events-none'}>
          <div className="bg-gradient-to-r from-slate-900/95 to-slate-800/90 text-white px-4 py-2 rounded-full shadow-xl">Copied to clipboard</div>
        </div>

        {/* saved panel toggle */}
        {/* Saved panel: opens on click, stays open until closed (backdrop closes it) */}
        {showSavedPanel && (
          <div className="fixed inset-0 z-40 flex items-start md:items-center justify-center pt-20 md:pt-0">
            {/* backdrop */}
            <button aria-label="Close saved panel" onClick={() => setShowSavedPanel(false)} className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" />

              <div role="dialog" aria-modal="true" className="relative w-full max-w-md mx-4 mb-6 md:mb-0 bg-white/6 backdrop-blur-md border border-white/6 rounded-xl shadow-2xl overflow-hidden transform transition-all duration-400 ease-[cubic-bezier(.2,.9,.2,1)] animate-panel-in" style={{maxHeight: 'calc(100vh - 120px)'}}>
              <div className="p-4 border-b border-white/8 flex items-center justify-between">
                <h4 className="text-sm font-semibold">Saved quotes</h4>
                <div className="flex items-center gap-2">
                  <button onClick={() => { navigator.clipboard?.writeText(savedList.map(s=>`${s.text} — ${s.author ?? 'Unknown'}`).join('\n\n')); }} className="text-xs bg-white/6 px-2 py-1 rounded">Copy all</button>
                  <button aria-label="Close" onClick={() => setShowSavedPanel(false)} className="text-sm px-2 py-1 bg-white/6 rounded">Close</button>
                </div>
              </div>
              <div className="p-3 overflow-auto" style={{maxHeight: 'calc(100vh - 220px)'}}>
                {savedList.length === 0 ? (
                  <div className="text-sm text-slate-300">No saved quotes yet.</div>
                ) : (
                  <ul className="space-y-3">
                    {savedList.map((s, i) => (
                      <li key={i} className="p-3 bg-slate-700/70 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="text-sm sm:text-base leading-snug text-white">“{s.text}”</div>
                          <div className="text-xs sm:text-sm text-slate-300 mt-2">— {s.author ?? "Unknown"}</div>
                        </div>
                        <div className="flex-shrink-0 flex items-center gap-2">
                          <button title="Copy quote" onClick={() => { navigator.clipboard?.writeText(`${s.text} — ${s.author ?? "Unknown"}`); setCopied(true); if (toastTimer.current) window.clearTimeout(toastTimer.current); toastTimer.current = window.setTimeout(()=>setCopied(false), 1400); }} className="flex items-center gap-2 text-sm px-3 py-2 bg-white/6 rounded-md hover:bg-white/10 transition">📋 <span className="hidden sm:inline">Copy</span></button>
                          <button title="Remove quote" onClick={() => removeSaved(i)} className="flex items-center gap-2 text-sm px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-500 transition">🗑️ <span className="hidden sm:inline">Remove</span></button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
