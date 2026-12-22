import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import LabModel from "./components/LabModel";
import AiComparison from "./components/AiComparison";
import LabCompanion from "./components/LabCompanion";
import Footer from "./components/Footer";

import Kotaorg from './assets/Kotaorg.png';
import KotaAI from './assets/KotaAI.png';
import VadandStarorg from './assets/VadandStarorg.png';
import VadandStarAI from './assets/VadandStarAI.png';
import ShaktiAorg from './assets/ShaktiAorg.png';
import ShaktiAAI from './assets/ShaktiAAI.png';
import StarandOrgorg from './assets/StarandOrgorg.png';
import StarandOrgAI from './assets/StarandOrgAI.png';
import ISText from './assets/IronpulseText.png';

export default function TheLab() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ironshift_theme') || 'dark');
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('ironshift_theme', theme);
  }, [theme]);

  // Safe Guarded Theme Dictionary Fallback
  const themeStyles = {
    dark: {
      bg: 'bg-[#050505]',
      text: 'text-gray-100',
      headerBg: 'bg-[#0a0a0a]/90 border-white/10',
      accentText: 'text-cyan-400',
      borderMain: 'border-cyan-500/40',
      shadowMain: 'shadow-[8px_8px_0px_0px_rgba(34,211,238,0.2)]',
      gradientText: 'from-cyan-200 via-white to-cyan-400',
      cardBg: 'bg-gray-950',
      innerPanelBg: 'bg-black/40',
      navBtn: 'border-2 border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
      badgeBg: 'bg-cyan-950/80 text-cyan-400 border-cyan-400 shadow-[4px_4px_0px_rgba(34,211,238,0.3)]',
      panelCardBg: 'bg-[#0e1217] border-cyan-500/30',
      launchBtnPrimary: 'bg-cyan-400 text-black hover:bg-cyan-300 font-extrabold shadow-[0_0_18px_rgba(34,211,238,0.4)]',
      launchBtnSecondary: 'bg-emerald-500 text-black border-emerald-400 hover:bg-emerald-400 font-extrabold shadow-[0_0_18px_rgba(52,211,153,0.4)]',
      divider: 'bg-cyan-500/30',
    },
    grey: {
      bg: 'bg-[#0d1117]',
      text: 'text-gray-100',
      headerBg: 'bg-[#161b22]/90 border-gray-700',
      accentText: 'text-cyan-400',
      borderMain: 'border-cyan-600/40',
      shadowMain: 'shadow-[8px_8px_0px_0px_rgba(34,211,238,0.2)]',
      gradientText: 'from-cyan-200 via-white to-cyan-400',
      cardBg: 'bg-[#161b22]',
      innerPanelBg: 'bg-[#0d1117]/60',
      navBtn: 'border-2 border-cyan-600/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
      badgeBg: 'bg-cyan-950/80 text-cyan-400 border-cyan-600 shadow-[4px_4px_0px_rgba(34,211,238,0.2)]',
      panelCardBg: 'bg-[#161b22] border-cyan-600/30',
      launchBtnPrimary: 'bg-cyan-400 text-black hover:bg-cyan-300 font-extrabold shadow-[0_0_18px_rgba(34,211,238,0.4)]',
      launchBtnSecondary: 'bg-emerald-500 text-black border-emerald-400 hover:bg-emerald-400 font-extrabold shadow-[0_0_18px_rgba(52,211,153,0.4)]',
      divider: 'bg-cyan-500/30',
    },
    light: {
      bg: 'bg-[#141210]',
      text: 'text-gray-200',
      headerBg: 'bg-[#1b1916]/95 border-amber-900/30',
      accentText: 'text-amber-400',
      borderMain: 'border-amber-500/40',
      shadowMain: 'shadow-[8px_8px_0px_0px_rgba(212,175,55,0.2)]',
      gradientText: 'from-amber-200 via-white to-amber-400',
      cardBg: 'bg-[#1b1916]',
      innerPanelBg: 'bg-[#141210]/60',
      navBtn: 'border-2 border-amber-500/40 text-amber-300 hover:bg-amber-400 hover:text-black',
      badgeBg: 'bg-amber-950/60 text-amber-400 border-amber-500 shadow-[4px_4px_0px_rgba(212,175,55,0.3)]',
      panelCardBg: 'bg-[#1b1916] border-amber-500/30',
      launchBtnPrimary: 'bg-amber-400 text-black hover:bg-amber-300 font-extrabold shadow-[0_0_18px_rgba(212,175,55,0.4)]',
      launchBtnSecondary: 'bg-amber-500 text-black border-amber-400 hover:bg-amber-400 font-extrabold shadow-[0_0_18px_rgba(212,175,55,0.4)]',
      divider: 'bg-amber-900/40',
    },
    white: {
      bg: 'bg-[#12151c]',
      text: 'text-slate-200',
      headerBg: 'bg-[#181c26]/90 border-slate-700/60',
      accentText: 'text-cyan-300',
      borderMain: 'border-slate-600/50',
      shadowMain: 'shadow-[8px_8px_0px_0px_rgba(148,163,184,0.15)]',
      gradientText: 'from-slate-100 via-cyan-100 to-slate-300',
      cardBg: 'bg-[#181c26]',
      innerPanelBg: 'bg-[#12151c]/70',
      navBtn: 'border-2 border-slate-500/50 text-slate-200 hover:bg-slate-200 hover:text-black',
      badgeBg: 'bg-[#12151c] text-slate-200 border-slate-500 shadow-[4px_4px_0px_rgba(148,163,184,0.15)]',
      panelCardBg: 'bg-[#181c26] border-slate-600/40',
      launchBtnPrimary: 'bg-slate-200 text-black hover:bg-white font-extrabold shadow-[0_0_18px_rgba(255,255,255,0.4)]',
      launchBtnSecondary: 'bg-slate-300 text-black border-slate-200 hover:bg-white font-extrabold shadow-[0_0_18px_rgba(255,255,255,0.4)]',
      divider: 'bg-slate-700/60',
    },
  }[theme] || {
    bg: 'bg-[#050505]',
    text: 'text-gray-100',
    headerBg: 'bg-[#0a0a0a]/90 border-white/10',
    accentText: 'text-cyan-400',
    borderMain: 'border-cyan-500/40',
    shadowMain: 'shadow-[8px_8px_0px_0px_rgba(34,211,238,0.2)]',
    gradientText: 'from-cyan-200 via-white to-cyan-400',
    cardBg: 'bg-gray-950',
    innerPanelBg: 'bg-black/40',
    navBtn: 'border-2 border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
    badgeBg: 'bg-cyan-950/80 text-cyan-400 border-cyan-400 shadow-[4px_4px_0px_rgba(34,211,238,0.3)]',
    panelCardBg: 'bg-[#0e1217] border-cyan-500/30',
    launchBtnPrimary: 'bg-cyan-400 text-black hover:bg-cyan-300 font-extrabold shadow-[0_0_18px_rgba(34,211,238,0.4)]',
    launchBtnSecondary: 'bg-emerald-500 text-black border-emerald-400 hover:bg-emerald-400 font-extrabold shadow-[0_0_18px_rgba(52,211,153,0.4)]',
    divider: 'bg-cyan-500/30',
  };

  const videos = [
    {
      title: "Grand Theft Auto Loading Screen",
      description: "Experimenting with loading screen techniques, post-processing, and scene-loading visuals.",
      url: "https://www.youtube.com/embed/KS6C793gyqc?si=P9gQ520ib-Y-pi8g",
      creator: "Developed by Roberto Bliaja",
      tags: ["Rendering", "Loading", "FX"],
    },
    {
      title: "VR Lightsabers",
      description: "Exploring the interactivity and graphical performance of lightsabers in Unity VR.",
      url: "https://www.youtube.com/embed/q4DDa6V4hxM?si=Qhquo5pVpLoqqH-7",
      creator: "Developed by Roberto Bliaja",
      tags: ["VR", "Unity", "Physics"],
    },
    {
      title: "Real-time Vertex Path Finding",
      description: "CPU-driven pathfinding for horde-like enemies.",
      url: "https://www.youtube.com/embed/kCVG6zdq8iM?si=YDMyaX-Qt-DQREwo",
      creator: "Developed by Roberto Bliaja",
      tags: ["AI", "Pathfinding", "CPU"],
    },
    {
      title: "Force Unleashed Star Destroyer Concept Scene",
      description: "Experimenting with higher-quality production values.",
      url: "https://www.youtube.com/embed/Wcyl-fs1NZY?si=bIIfoMyIxw-a_lr1",
      creator: "Developed by Roberto Bliaja",
      tags: ["Cinematics", "Rendering", "Lighting"],
    },
    {
      title: "Racing Game & Customization Concept Scene",
      description: "Experimenting with racing physics and vehicle customization.",
      url: "https://www.youtube.com/embed/93XMum0-m_0?si=eHCNFnHqTbrzKSEE",
      creator: "Developed by Roberto Bliaja",
      tags: ["Vehicles", "Physics", "Customization"],
    },
  ];

  const aiComparisons = [
    {
      title: "General Kota",
      description: "Neural net upscaling test on low-poly environments and retro textures.",
      oldImage: Kotaorg,
      aiImage: KotaAI,
    },
    {
      title: "Vader & Starkiller",
      description: "AI-assisted normal map generation and facial detail reconstruction.",
      oldImage: VadandStarorg,
      aiImage: VadandStarAI,
    },
    {
      title: "Shaak Ti's Apprentice",
      description: "Real-time AI style transfer for dynamic atmosphere adjustments.",
      oldImage: ShaktiAorg,
      aiImage: ShaktiAAI,
    },
    {
      title: "Starkiller & Organa",
      description: "Generative detail restoration for classic retro asset pipelines.",
      oldImage: StarandOrgorg,
      aiImage: StarandOrgAI,
    },
  ];

  // Helper to correctly construct and open the HashRouter URL in a new tab
  const handleOpenNewTab = (e) => {
    e.preventDefault();
    const baseUrl = window.location.origin + window.location.pathname;
    const fullUrl = `${baseUrl}#/unity-prototype`;
    window.open(fullUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`relative min-h-screen font-sans ${themeStyles.bg} ${themeStyles.text} selection:bg-cyan-400 selection:text-black overflow-x-hidden flex flex-col`}>
      
      {/* CSS CHROMATIC ABERRATION GLITCH UTILITY */}
      <style>{`
        .chroma-hover {
          transition: all 0.3s ease;
        }
        .chroma-hover:hover {
          text-shadow: -2px 0 0 rgba(255, 0, 80, 0.75), 2px 0 0 rgba(0, 220, 255, 0.75);
        }
        .chroma-img-container {
          position: relative;
          overflow: hidden;
        }
        .chroma-img-container:hover img {
          filter: contrast(115%) brightness(95%);
        }
        .chroma-img-container::before, .chroma-img-container::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
          mix-blend-mode: screen;
        }
        .chroma-img-container:hover::before {
          opacity: 0.35;
          background: rgba(255, 0, 80, 0.2);
          transform: translate(-3px, 0);
        }
        .chroma-img-container:hover::after {
          opacity: 0.35;
          background: rgba(0, 220, 255, 0.2);
          transform: translate(3px, 0);
        }
      `}</style>

      {/* HEADER */}
      <header className={`fixed top-0 z-50 flex w-full items-center justify-between border-b ${themeStyles.headerBg} px-6 sm:px-8 py-4 backdrop-blur-md shadow-md`}>
        <Link to="/">
          <img src={ISText} alt="IronShift Logo" className="w-32 sm:w-36 transition-transform hover:scale-105" />
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Theme Switcher */}
          <div className={`flex items-center p-1 rounded-sm border ${theme === 'white' ? 'bg-[#181c26] border-slate-700' : theme === 'light' ? 'bg-[#1b1916] border-amber-500/30' : 'bg-black/20 border-cyan-500/30'}`}>
            <button
              onClick={() => setTheme('dark')}
              className={`px-2 py-1 text-[10px] font-bold tracking-wider rounded-sm transition-all ${theme === 'dark' ? 'bg-cyan-400 text-black' : 'text-gray-400 hover:text-white'}`}
            >
              DARK
            </button>
            <button
              onClick={() => setTheme('grey')}
              className={`px-2 py-1 text-[10px] font-bold tracking-wider rounded-sm transition-all ${theme === 'grey' ? 'bg-cyan-400 text-black' : 'text-gray-400 hover:text-white'}`}
            >
              GREY
            </button>
            <button
              onClick={() => setTheme('light')}
              className={`px-2 py-1 text-[10px] font-bold tracking-wider rounded-sm transition-all ${theme === 'light' ? 'bg-[#d4af37] text-black' : 'text-gray-400 hover:text-white'}`}
            >
              GOLD
            </button>
            <button
              onClick={() => setTheme('white')}
              className={`px-2 py-1 text-[10px] font-bold tracking-wider rounded-sm transition-all ${theme === 'white' ? 'bg-slate-200 text-black' : 'text-slate-400 hover:text-white'}`}
            >
              SLATE
            </button>
          </div>

          <Link
            to="/"
            className={`px-3.5 py-2 text-xs font-bold tracking-wider transition-all rounded ${themeStyles.navBtn}`}
          >
            Home
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-6 pt-32 flex-grow w-full">
        {/* HERO */}
        <section className="flex min-h-[35vh] flex-col items-center justify-center text-center space-y-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`px-4 py-1 border ${themeStyles.badgeBg} text-xs font-mono font-bold tracking-wider rounded`}>
            Research & Prototyping
          </motion.div>

          <h1 className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${themeStyles.gradientText} chroma-hover cursor-default`}>
            The Lab
          </h1>

          <p className={`max-w-2xl text-base sm:text-lg text-gray-300 leading-relaxed border-l-4 ${theme === 'white' ? 'border-slate-400 bg-[#181c26]/80 text-slate-200' : theme === 'light' ? 'border-amber-500 bg-black/40' : 'border-cyan-500 bg-black/40'} pl-4 text-left backdrop-blur-sm py-3 rounded-r`}>
            Our playground for experimental gameplay systems, custom rendering pipelines, physics simulations, VR interactions, and real-time tech prototypes.
          </p>
        </section>

        {/* EXPERIMENT 01: EXTERNAL LAUNCH CONTROL PANEL */}
        <section className="my-16 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center border-2 ${themeStyles.badgeBg} font-mono font-extrabold text-lg rounded`}>
                01
              </div>
              <div>
                <p className={`text-xs font-mono font-bold uppercase tracking-wider ${themeStyles.accentText}`}>Standalone Prototype</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white chroma-hover cursor-default">Interactive Unity Prototype</h2>
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex items-center gap-2 font-mono text-xs font-bold px-3 py-1.5 rounded border border-gray-800 bg-black/50">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-cyan-400">READY TO LAUNCH</span>
            </div>
          </div>

          {/* DEDICATED PANEL CARD */}
          <div className={`p-8 border-2 rounded-2xl backdrop-blur-md shadow-2xl space-y-6 ${themeStyles.panelCardBg}`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-3xl block">🎮</span>
                <h3 className="text-xl font-bold text-white tracking-wide">WebGL Game Viewport</h3>
                <p className="text-xs text-gray-400 max-w-md leading-relaxed">
                  To prevent keyboard shortcuts and WebGL audio from interrupting your browsing experience in The Lab, launch the WebGL game on its dedicated, full-screen canvas page.
                </p>
              </div>

              {/* PANEL BUTTONS */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <Link
                  to="/unity-prototype"
                  className={`w-full sm:w-auto px-6 py-3.5 rounded-xl border text-xs font-mono tracking-wider transition-all text-center ${themeStyles.launchBtnPrimary}`}
                >
                  🚀 LAUNCH PROTOTYPE PAGE
                </Link>

                <button
                  onClick={handleOpenNewTab}
                  className={`w-full sm:w-auto px-6 py-3.5 rounded-xl border text-xs font-mono tracking-wider transition-all text-center cursor-pointer ${themeStyles.launchBtnSecondary}`}
                >
                  ↗ OPEN IN NEW TAB
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="my-14 flex items-center gap-4">
          <div className={`h-px flex-1 ${themeStyles.divider}`} />
          <span className={`text-xs font-mono font-bold uppercase tracking-widest ${themeStyles.accentText}`}>3D Systems</span>
          <div className={`h-px flex-1 ${themeStyles.divider}`} />
        </div>

        {/* EXPERIMENT 02 */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-4">
            <div className={`flex h-12 w-12 items-center justify-center border-2 ${themeStyles.badgeBg} font-mono font-extrabold text-lg rounded`}>
              02
            </div>
            <div>
              <p className={`text-xs font-mono font-bold uppercase tracking-wider ${themeStyles.accentText}`}>Viewer</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white chroma-hover cursor-default">Interactive 3D Model Sandbox</h2>
            </div>
          </div>

          <div className={`border-2 ${themeStyles.borderMain} bg-black p-2 rounded-lg ${themeStyles.shadowMain}`}>
            {LabModel ? <LabModel /> : <div className="p-8 text-center text-gray-400">3D Sandbox Loading...</div>}
          </div>
        </section>

        {/* Divider */}
        <div className="my-14 flex items-center gap-4">
          <div className={`h-px flex-1 ${themeStyles.divider}`} />
          <span className={`text-xs font-mono font-bold uppercase tracking-widest ${themeStyles.accentText}`}>AI Workflows</span>
          <div className={`h-px flex-1 ${themeStyles.divider}`} />
        </div>

        {/* EXPERIMENT 03: AI REMASTER COMPARISON SECTION */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-4">
            <div className={`flex h-12 w-12 items-center justify-center border-2 ${themeStyles.badgeBg} font-mono font-extrabold text-lg rounded`}>
              03
            </div>
            <div>
              <p className={`text-xs font-mono font-bold uppercase tracking-wider ${themeStyles.accentText}`}>Enhancement</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white chroma-hover cursor-default">AI Texture & Style Comparisons</h2>
            </div>
          </div>

          {AiComparison ? <AiComparison comparisons={aiComparisons} theme={theme} /> : null}
        </section>

        {/* EXPERIMENT ARCHIVE */}
        <section className="mb-20 space-y-8">
          <div className="text-center space-y-1">
            <span className={`${themeStyles.accentText} text-xs font-bold uppercase tracking-wider font-mono`}>Media Showcase</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white chroma-hover cursor-default">
              Experiment Archive
            </h2>
          </div>

          {/* Featured Video */}
          <div className={`border-2 ${themeStyles.borderMain} ${themeStyles.cardBg} p-6 rounded-lg ${themeStyles.shadowMain} space-y-4`}>
            <div className="aspect-video w-full rounded overflow-hidden border border-gray-800">
              <iframe src={videos[0].url} title={videos[0].title} allowFullScreen className="h-full w-full" />
            </div>
            <div className="space-y-2">
              <span className={`text-xs font-mono font-bold uppercase tracking-wider ${themeStyles.accentText}`}>Featured Project</span>
              <h3 className="text-2xl font-extrabold text-white chroma-hover cursor-default">{videos[0].title}</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{videos[0].description}</p>
            </div>
          </div>

          {/* Video Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {videos.slice(1).map((video, index) => (
              <div key={index} className={`border-2 ${themeStyles.borderMain} ${themeStyles.cardBg} p-5 rounded-lg transition-all group space-y-3`}>
                <div className="aspect-video w-full rounded overflow-hidden border border-gray-800">
                  <iframe src={video.url} title={video.title} allowFullScreen className="h-full w-full" />
                </div>
                <h4 className="text-lg font-extrabold text-white group-hover:text-cyan-400 transition-colors chroma-hover cursor-default">{video.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {video.tags.map(tag => (
                    <span key={tag} className={`border ${theme === 'white' ? 'border-slate-600 text-slate-300' : theme === 'light' ? 'border-amber-900/40 text-amber-300' : 'border-cyan-500/40 text-cyan-300'} px-2 py-0.5 text-[10px] font-mono font-bold rounded`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 italic">{video.creator}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FLOATING COMPANION CHATBOT */}
      {LabCompanion ? <LabCompanion theme={theme} /> : null}

      {/* FOOTER */}
      <Footer />
    </div>
  );
}