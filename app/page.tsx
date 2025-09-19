"use client";

import Hero from "./components/Hero";
import { useEffect, useState } from 'react';

export default function Home() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(()=>{
    let t: number | undefined;
    if(shareToast) t = window.setTimeout(()=>setShareToast(false), 1400);
    return ()=>{ if(t) window.clearTimeout(t); };
  },[shareToast]);

  function openSaved() {
    // dispatch a custom event that Hero listens for to open the saved panel
    window.dispatchEvent(new CustomEvent('open-saved-panel'));
  }

  async function handleShare() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Hack & Inspire', text: 'Tiny prompts to help you move — private and simple', url });
      } else {
        await navigator.clipboard.writeText(url);
        setShareToast(true);
      }
    } catch (e) {
      // fallback: copy url
      try { await navigator.clipboard.writeText(url); setShareToast(true);}catch{}
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#07121a] to-[#041022] text-slate-100 antialiased py-8 sm:py-12">
      <main className="max-w-3xl mx-auto px-5 sm:px-8 lg:max-w-6xl">
        {/* Top header / brand */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img src="https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=64&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="logo" className="w-10 h-10 rounded-md shadow-sm object-cover" />
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">Hack & Inspire</h1>
              <p className="text-xs text-slate-400">Tiny prompts to help you move — fast, kind, private</p>
            </div>
          </div>
          <nav className="hidden sm:flex gap-4 items-center">
            <button onClick={()=>setAboutOpen(true)} className="text-sm text-slate-300 hover:text-white">About</button>
            <button onClick={openSaved} className="text-sm text-slate-300 hover:text-white">Saved</button>
            <button onClick={handleShare} className="text-sm text-slate-300 hover:text-white">Share</button>
          </nav>
          <div className="sm:hidden">
            <button aria-label="Open menu" onClick={()=>setMobileNavOpen((s)=>!s)} className="p-2 bg-white/6 rounded">
              {mobileNavOpen ? '✕' : '☰'}
            </button>
          </div>
        </header>

        {/* Hero is unchanged functionally; keep it as the focal point */}
        <section className="bg-white/3 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/6 shadow-lg">
          <Hero />
        </section>

        {/* Feature cards - stacked on mobile, grid on larger screens */}
        <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="p-4 sm:p-6 bg-white/4 rounded-xl border border-white/6">
            <h3 className="font-semibold text-sm">Why stay?</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300">Quick inspiration, tiny practices, and a clean distraction-free interface to help you actually act.</p>
          </div>
          <div className="p-4 sm:p-6 bg-white/4 rounded-xl border border-white/6">
            <h3 className="font-semibold text-sm">How it helps</h3>
            <ul className="mt-2 text-xs sm:text-sm text-slate-300 list-disc list-inside space-y-1">
              <li>Micro-actions that build momentum</li>
              <li>Saveable inspiration for low-energy days</li>
              <li>Designed to be fast and kind to attention</li>
            </ul>
          </div>
          <div className="p-4 sm:p-6 bg-white/4 rounded-xl border border-white/6">
            <h3 className="font-semibold text-sm">Commitment</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300">No account required — everything that matters stays local to your browser.</p>
          </div>
        </section>

        {/* Decorative image strip for visual interest */}
        <div className="mt-8 flex gap-4 items-center justify-center">
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=240&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="decor" className="w-56 h-36 rounded-lg object-cover shadow-md" />
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=240&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="decor2" className="w-56 h-36 rounded-lg object-cover shadow-md" />
        </div>

        {/* Mobile nav (small full-width menu) */}
        {mobileNavOpen && (
          <div className="sm:hidden mt-4 space-y-2">
            <button onClick={()=>{ setAboutOpen(true); setMobileNavOpen(false); }} className="w-full text-left px-3 py-2 bg-white/6 rounded">About</button>
            <button onClick={()=>{ openSaved(); setMobileNavOpen(false); }} className="w-full text-left px-3 py-2 bg-white/6 rounded">Saved</button>
            <button onClick={()=>{ handleShare(); setMobileNavOpen(false); }} className="w-full text-left px-3 py-2 bg-white/6 rounded">Share</button>
          </div>
        )}

        <footer className="mt-8 text-center text-xs sm:text-sm text-slate-400">
          <div>Made with curiosity — <span className="font-medium">hack&amp;inspire</span></div>
          <div className="mt-2 text-[10px] text-slate-500">Saved items live in your browser only — no account required.</div>
        </footer>

        {/* About modal */}
        {aboutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <button aria-label="Close about" onClick={()=>setAboutOpen(false)} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <div className="relative z-10 bg-white/6 backdrop-blur-md border border-white/6 rounded-xl p-6 max-w-lg mx-4">
              <h3 className="text-lg font-bold">About Hack & Inspire</h3>
              <p className="mt-3 text-sm text-slate-200">A tiny collection of prompts and micro-actions to help you take a next step. Saves are stored locally; no account required.</p>
              <div className="mt-4 text-right">
                <button onClick={()=>setAboutOpen(false)} className="px-3 py-1 bg-white/6 rounded">Close</button>
              </div>
            </div>
          </div>
        )}

        {/* Share toast */}
        <div className={shareToast ? 'fixed right-6 bottom-8 z-50 transition-all duration-300 opacity-100 translate-y-0' : 'fixed right-6 bottom-8 z-50 transition-all duration-300 opacity-0 translate-y-4 pointer-events-none'}>
          <div className="bg-gradient-to-r from-slate-900/95 to-slate-800/90 text-white px-4 py-2 rounded-full shadow-xl">Link copied to clipboard</div>
        </div>
      </main>
    </div>
  );
}
