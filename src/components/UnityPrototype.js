import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import UnityGame from '../components/UnityGame';
import ISText from '../assets/IronpulseText.png';

export default function UnityPrototype() {
  const [theme] = useState(() => localStorage.getItem('ironshift_theme') || 'dark');
  const unityRef = useRef(null);

  useEffect(() => {
    // Scroll to top when loading the prototype page
    window.scrollTo(0, 0);
  }, []);

  // Theme styling configurations matching studio palette
  const themeStyles = {
    dark: {
      bg: 'bg-[#050505]',
      text: 'text-gray-100',
      headerBg: 'bg-[#0a0a0a]/90 border-white/10',
      borderMain: 'border-cyan-500/40',
      accentText: 'text-cyan-400',
      badgeBg: 'bg-cyan-950/80 text-cyan-400 border-cyan-400',
      actionBtn: 'border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
      reloadBtn: 'border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black shadow-[0_0_12px_rgba(34,211,238,0.3)]',
    },
    grey: {
      bg: 'bg-[#0d1117]',
      text: 'text-gray-100',
      headerBg: 'bg-[#161b22]/90 border-gray-700',
      borderMain: 'border-cyan-600/40',
      accentText: 'text-cyan-400',
      badgeBg: 'bg-cyan-950/80 text-cyan-400 border-cyan-600',
      actionBtn: 'border-cyan-600/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
      reloadBtn: 'border-cyan-600 text-cyan-400 hover:bg-cyan-400 hover:text-black shadow-[0_0_12px_rgba(34,211,238,0.3)]',
    },
    light: {
      bg: 'bg-[#141210]',
      text: 'text-gray-200',
      headerBg: 'bg-[#1b1916]/95 border-amber-900/30',
      borderMain: 'border-amber-500/40',
      accentText: 'text-amber-400',
      badgeBg: 'bg-amber-950/60 text-amber-400 border-amber-500',
      actionBtn: 'border-amber-500/40 text-amber-300 hover:bg-amber-400 hover:text-black',
      reloadBtn: 'border-amber-500 text-amber-300 hover:bg-amber-400 hover:text-black shadow-[0_0_12px_rgba(212,175,55,0.3)]',
    },
    white: {
      bg: 'bg-[#12151c]',
      text: 'text-slate-200',
      headerBg: 'bg-[#181c26]/90 border-slate-700/60',
      borderMain: 'border-slate-600/50',
      accentText: 'text-cyan-300',
      badgeBg: 'bg-[#12151c] text-slate-200 border-slate-500',
      actionBtn: 'border-slate-500/50 text-slate-200 hover:bg-slate-200 hover:text-black',
      reloadBtn: 'border-slate-400 text-slate-200 hover:bg-slate-200 hover:text-black shadow-[0_0_12px_rgba(255,255,255,0.2)]',
    },
  }[theme] || {
    bg: 'bg-[#050505]',
    text: 'text-gray-100',
    headerBg: 'bg-[#0a0a0a]/90 border-white/10',
    borderMain: 'border-cyan-500/40',
    accentText: 'text-cyan-400',
    badgeBg: 'bg-cyan-950/80 text-cyan-400 border-cyan-400',
    actionBtn: 'border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
    reloadBtn: 'border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black shadow-[0_0_12px_rgba(34,211,238,0.3)]',
  };

  const handleReload = () => {
    if (unityRef.current && typeof unityRef.current.reload === 'function') {
      unityRef.current.reload();
    } else {
      window.location.reload();
    }
  };

  const handleFullscreen = () => {
    const canvas = document.querySelector('canvas');
    if (canvas && canvas.requestFullscreen) {
      canvas.requestFullscreen();
    }
  };

  return (
    <div className={`min-h-screen font-sans ${themeStyles.bg} ${themeStyles.text} flex flex-col`}>
      {/* HEADER */}
      <header className={`fixed top-0 z-50 flex w-full items-center justify-between border-b ${themeStyles.headerBg} px-6 sm:px-8 py-4 backdrop-blur-md shadow-md`}>
        <Link to="/the-lab">
          <img src={ISText} alt="IronShift Logo" className="w-32 sm:w-36 transition-transform hover:scale-105" />
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/the-lab"
            className={`px-3.5 py-2 text-xs font-bold font-mono tracking-wider transition-all border rounded ${themeStyles.actionBtn}`}
          >
            ← Back to The Lab
          </Link>
        </div>
      </header>

      {/* MAIN VIEWPORT */}
      <main className="flex-1 pt-24 pb-12 px-4 sm:px-8 mx-auto max-w-6xl w-full flex flex-col space-y-6">
        {/* TITLE & ENGINE INDICATORS */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded border text-xs font-mono font-bold tracking-wider ${themeStyles.badgeBg}`}>
              STANDALONE VIEWPORT
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Interactive Unity Prototype
            </h1>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs font-bold px-3 py-1.5 rounded border border-gray-800 bg-black/60">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400">WEBGL ENGINE ACTIVE</span>
          </div>
        </div>

        {/* WEBGL CANVAS CONTAINER */}
        <div className={`relative p-1 bg-gradient-to-br ${theme === 'light' ? 'from-amber-500 to-black' : theme === 'white' ? 'from-slate-600 to-slate-900' : 'from-cyan-500 to-black'} rounded-xl overflow-hidden shadow-2xl`}>
          <div className="aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center relative">
            <UnityGame ref={unityRef} />
          </div>
        </div>

        {/* CONTROL PANEL BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-gray-800 bg-black/40 backdrop-blur-md">
          <div className="text-xs text-gray-400 font-mono">
            💡 Click on the viewport to lock mouse/keyboard focus.
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleFullscreen}
              className={`px-4 py-2 text-xs font-mono font-bold rounded border transition-all ${themeStyles.actionBtn}`}
            >
              ⛶ Fullscreen
            </button>
            <button
              onClick={handleReload}
              className={`px-4 py-2 text-xs font-mono font-bold rounded border transition-all ${themeStyles.reloadBtn}`}
            >
              ↻ Reload Engine
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}