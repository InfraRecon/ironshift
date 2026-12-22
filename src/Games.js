import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import ISText from "./assets/IronpulseText.png";
import Footer from "./components/Footer";

import PFantom from "./assets/ProjectPhantom.png";
import PFAlien from "./assets/ProjectFallaceAlien.png";
import BTreas from "./assets/BrowserTreasure.png";
import PBS from "./assets/ProjectBreakerScreen1.png";

const games = [
  {
    name: "SUPER ASTRO BLAST",
    image: PBS,
    release: "2026",
    genre: ["SCI-FI", "ARCADE", "ACTION"],
    status: "IN DEVELOPMENT",
    slug: "super-astro-blast",
  },
  {
    name: "PROJECT PHANTOM",
    image: PFantom,
    release: "2027",
    genre: ["HORROR", "SURVIVAL", "ATMOSPHERIC"],
    status: "PRE-PRODUCTION",
    slug: "project-phantom",
  },
  {
    name: "PROJECT FALLACE",
    image: PFAlien,
    release: "2028",
    genre: ["SCI-FI", "HORROR", "ACTION"],
    status: "CONCEPT",
    slug: "project-fallace",
  },
  {
    name: "BROWSER TREASURE",
    image: BTreas,
    release: "2025",
    genre: ["BROWSER", "ADVENTURE"],
    status: "AVAILABLE",
    slug: "browser-treasure",
  },
];

/* ================= 3D DEPTH-OF-FIELD GT6 PARTICLE CANVAS ================= */
function GT6Particles({ mode = 'drift', theme = 'dark' }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left - width / 2) * 0.0005,
        y: (e.clientY - rect.top - height / 2) * 0.0005,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const count = mode === 'heavy' ? 80 : 45;
    const particles = [];
    
    const colorMap = {
      light: '212, 175, 55',
      white: '148, 163, 184',
      grey: '34, 211, 238',
      dark: '34, 211, 238'
    };
    const particleColor = colorMap[theme] || '34, 211, 238';

    for (let i = 0; i < count; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 1.8,
        y: (Math.random() - 0.5) * height * 1.8,
        z: Math.random() * 850 + 40,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 1.8,
        baseRadius: Math.random() * 3.5 + 1,
        alpha: Math.random() * 0.8 + 0.15,
      });
    }

    const focalLength = 450;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.sort((a, b) => b.z - a.z);

      particles.forEach((p) => {
        p.x += p.vx + mouseRef.current.x * 15;
        p.y += p.vy + mouseRef.current.y * 15;
        p.z += p.vz;

        if (p.z < 10) p.z = 850;
        if (p.z > 900) p.z = 20;

        const centerX = width / 2;
        const centerY = height / 2;

        const scale = focalLength / p.z;
        const screenX = centerX + p.x * scale;
        const screenY = centerY + p.y * scale;

        if (screenX < -50 || screenX > width + 50 || screenY < -50 || screenY > height + 50) return;

        const radius = Math.max(0.6, p.baseRadius * scale);
        const focusPlane = 450;
        const distanceToFocus = Math.abs(p.z - focusPlane);
        const blurAmount = Math.min(18, (distanceToFocus / 300) * 6);

        ctx.save();
        ctx.filter = blurAmount > 0.8 ? `blur(${blurAmount.toFixed(1)}px)` : 'none';
        const depthAlpha = Math.min(1, Math.max(0.1, p.alpha * (scale * 0.95)));

        ctx.beginPath();
        ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${depthAlpha})`;
        ctx.fill();

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mode, theme]);

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />
      <div className={`absolute inset-0 pointer-events-none z-0 ${theme === 'white' ? 'opacity-10' : 'opacity-15'} bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[length:100%_4px]`} />
    </>
  );
}

function GameCard({ game, featured = false, theme }) {
  const styles = {
    dark: 'bg-[#101010] border-cyan-500/30 hover:border-cyan-400 text-white shadow-[8px_8px_0px_0px_rgba(34,211,238,0.15)]',
    grey: 'bg-[#21262d] border-cyan-600/40 hover:border-cyan-400 text-gray-100 shadow-[8px_8px_0px_0px_rgba(34,211,238,0.15)]',
    light: 'bg-[#1e1c19] border-amber-500/40 hover:border-amber-400 text-gray-200 shadow-[8px_8px_0px_0px_rgba(212,175,55,0.15)]',
    white: 'bg-[#181c26] border-slate-700 hover:border-slate-400 text-slate-200 shadow-[8px_8px_0px_0px_rgba(148,163,184,0.15)]',
  }[theme] || 'bg-[#101010] border-cyan-500/30 hover:border-cyan-400 text-white';

  const accentColor = theme === 'light' ? 'text-amber-400' : 'text-cyan-400';
  const badgeBorder = theme === 'light' ? 'border-amber-500/40 text-amber-300' : theme === 'white' ? 'border-slate-600 text-slate-300' : 'border-cyan-400/60 text-cyan-300';

  return (
    <Link to={`/games/${game.slug}`}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.2 }}
        className={`group relative overflow-hidden border-2 rounded-lg transition-all duration-300 chroma-img-container ${styles} ${
          featured ? "h-[540px] md:h-[600px]" : "h-[480px] md:h-[520px]"
        }`}
      >
        <img
          src={game.image}
          alt={game.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-90"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 z-10 space-y-3">
          <p className={`text-xs tracking-wider font-mono font-bold uppercase ${accentColor}`}>
            {game.status}
          </p>

          <h3
            className={`font-extrabold tracking-tight uppercase chroma-hover ${
              featured ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"
            }`}
          >
            {game.name}
          </h3>

          <div className="flex flex-wrap gap-2 pt-1">
            {game.genre.map((tag) => (
              <span
                key={tag}
                className={`border bg-black/80 px-2.5 py-1 text-[10px] tracking-wider font-mono font-bold rounded ${badgeBorder}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className={`flex items-center justify-between border-t pt-4 mt-2 ${theme === 'light' ? 'border-amber-900/40' : theme === 'white' ? 'border-slate-700' : 'border-white/10'}`}>
            <span className={`text-xs tracking-wider font-mono font-bold ${accentColor}`}>
              Target Release: {game.release}
            </span>

            <span className="text-xs font-bold tracking-wider opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-1">
              Explore Game <span className="text-sm">→</span>
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function GamesPage() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ironshift_theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('ironshift_theme', theme);
  }, [theme]);

  const themeStyles = {
    dark: {
      bg: 'bg-[#050505]',
      text: 'text-gray-100',
      headerBg: 'bg-[#0a0a0a]/90 border-white/10',
      accentText: 'text-cyan-400',
      primaryBtn: 'bg-cyan-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-cyan-300 hover:shadow-[6px_6px_0px_0px_rgba(34,211,238,0.8)]',
      badgeBg: 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[4px_4px_0px_rgba(34,211,238,0.3)]',
      sectionBorder: 'border-cyan-500/30',
      navBtn: 'border-2 border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
      manifestBg: 'bg-[#101010] border-cyan-500/40 shadow-[8px_8px_0px_0px_rgba(34,211,238,0.15)]',
      manifestHover: 'border-white/10 hover:border-cyan-400',
    },
    grey: {
      bg: 'bg-[#0d1117]',
      text: 'text-gray-100',
      headerBg: 'bg-[#161b22]/90 border-gray-700',
      accentText: 'text-cyan-400',
      primaryBtn: 'bg-cyan-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-cyan-300 hover:shadow-[6px_6px_0px_0px_rgba(34,211,238,0.8)]',
      badgeBg: 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[4px_4px_0px_rgba(34,211,238,0.2)]',
      sectionBorder: 'border-cyan-600/30',
      navBtn: 'border-2 border-cyan-600/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
      manifestBg: 'bg-[#161b22] border-cyan-600/40 shadow-[8px_8px_0px_0px_rgba(34,211,238,0.15)]',
      manifestHover: 'border-gray-700 hover:border-cyan-400',
    },
    light: {
      bg: 'bg-[#141210]',
      text: 'text-gray-200',
      headerBg: 'bg-[#1b1916]/95 border-amber-900/30',
      accentText: 'text-amber-400',
      primaryBtn: 'bg-amber-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-amber-300 hover:shadow-[6px_6px_0px_0px_rgba(212,175,55,0.8)]',
      badgeBg: 'bg-amber-950/60 border-amber-500 text-amber-300 shadow-[4px_4px_0px_rgba(212,175,55,0.3)]',
      sectionBorder: 'border-amber-900/30',
      navBtn: 'border-2 border-amber-500/40 text-amber-300 hover:bg-amber-400 hover:text-black',
      manifestBg: 'bg-[#1b1916] border-amber-500/40 shadow-[8px_8px_0px_0px_rgba(212,175,55,0.15)]',
      manifestHover: 'border-amber-900/40 hover:border-amber-400',
    },
    white: {
      bg: 'bg-[#12151c]',
      text: 'text-slate-200',
      headerBg: 'bg-[#181c26]/90 border-slate-700/60',
      accentText: 'text-cyan-300',
      primaryBtn: 'bg-slate-200 text-black font-extrabold border-2 border-slate-400 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:bg-white hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.6)]',
      badgeBg: 'bg-[#12151c] border-slate-500 text-slate-200 shadow-[4px_4px_0px_rgba(148,163,184,0.15)]',
      sectionBorder: 'border-slate-700/60',
      navBtn: 'border-2 border-slate-500/50 text-slate-200 hover:bg-slate-200 hover:text-black',
      manifestBg: 'bg-[#181c26] border-slate-600/50 shadow-[8px_8px_0px_0px_rgba(148,163,184,0.15)]',
      manifestHover: 'border-slate-700 hover:border-slate-400',
    },
  }[theme] || {
    bg: 'bg-[#050505]',
    text: 'text-gray-100',
    headerBg: 'bg-[#0a0a0a]/90 border-white/10',
    accentText: 'text-cyan-400',
    primaryBtn: 'bg-cyan-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-cyan-300 hover:shadow-[6px_6px_0px_0px_rgba(34,211,238,0.8)]',
    badgeBg: 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[4px_4px_0px_rgba(34,211,238,0.3)]',
    sectionBorder: 'border-cyan-500/30',
    navBtn: 'border-2 border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
    manifestBg: 'bg-[#101010] border-cyan-500/40 shadow-[8px_8px_0px_0px_rgba(34,211,238,0.15)]',
    manifestHover: 'border-white/10 hover:border-cyan-400',
  };

  return (
    <div className={`relative min-h-screen overflow-x-hidden ${themeStyles.bg} ${themeStyles.text} font-sans selection:bg-cyan-400 selection:text-black flex flex-col`}>
      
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

      <GT6Particles mode="heavy" theme={theme} />

      {/* HEADER */}
      <header className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between border-b px-6 sm:px-8 py-4 backdrop-blur-md shadow-lg ${themeStyles.headerBg}`}>
        <Link to="/">
          <img src={ISText} alt="IronShift Studios" className="w-32 sm:w-36 transition-transform hover:scale-105" />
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

      {/* HERO SECTION */}
      <section className="relative flex min-h-[60vh] items-center justify-center px-6 text-center pt-32 pb-16 z-10">
        <div className="max-w-4xl space-y-6">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className={`inline-flex items-center gap-2.5 px-4 py-1.5 border text-xs font-mono font-bold tracking-wider mx-auto rounded ${themeStyles.badgeBg}`}
          >
            <span className={`w-2 h-2 rounded-full animate-pulse ${theme === 'light' ? 'bg-amber-400' : 'bg-cyan-400'}`} />
            <span>Studio Catalogue</span>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight chroma-hover cursor-default uppercase"
          >
            We Build Worlds.
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.2 }}
            className={`mx-auto max-w-2xl text-base md:text-lg leading-relaxed border-l-4 pl-4 py-2 text-left backdrop-blur-sm rounded-r ${
              theme === 'light' ? 'border-amber-500 bg-black/40 text-gray-300' : theme === 'white' ? 'border-slate-400 bg-[#181c26]/80 text-slate-200' : 'border-cyan-500 bg-black/40 text-gray-300'
            }`}
          >
            Explore cinematic games and interactive universes built through science fiction, horror, retro mechanics, and original tech pipelines.
          </motion.p>
        </div>
      </section>

      {/* FEATURED UNIVERSE */}
      <section className="relative z-10 mx-auto mb-24 max-w-7xl px-6 w-full">
        <div className="mb-8 flex items-center">
          <div className={`h-px flex-1 ${themeStyles.sectionBorder}`} />
          <span className={`px-4 text-xs font-mono font-bold tracking-widest uppercase ${themeStyles.accentText}`}>
            Featured Production
          </span>
          <div className={`h-px flex-1 ${themeStyles.sectionBorder}`} />
        </div>

        <GameCard game={games[0]} featured theme={theme} />
      </section>

      {/* PROJECTS MANIFEST DIRECTORY */}
      <section className="relative z-10 mx-auto mb-24 max-w-7xl px-6 w-full">
        <div className="mb-8 flex items-center">
          <div className={`h-px flex-1 ${themeStyles.sectionBorder}`} />
          <span className={`px-4 text-xs font-mono font-bold tracking-widest uppercase ${themeStyles.accentText}`}>
            Project Directory
          </span>
          <div className={`h-px flex-1 ${themeStyles.sectionBorder}`} />
        </div>

        <div className={`space-y-3 border-2 rounded-lg p-6 md:p-10 ${themeStyles.manifestBg}`}>
          {games.map((game) => (
            <Link
              to={`/games/${game.slug}`}
              key={game.name}
              className={`group flex flex-col items-start justify-between gap-3 border-b pb-5 pt-3 transition-all hover:pl-2 md:flex-row md:items-center ${themeStyles.manifestHover}`}
            >
              <div>
                <h3 className="text-xl md:text-2xl font-extrabold uppercase text-white chroma-hover cursor-default">
                  {game.name}
                </h3>
                <p className={`text-xs font-mono font-bold tracking-wider ${themeStyles.accentText}`}>
                  {game.status}
                </p>
              </div>

              <div className="flex items-center gap-6">
                <div className={`text-xs font-mono font-bold tracking-wider ${themeStyles.accentText}`}>
                  Target Release: {game.release}
                </div>
                <span className="text-xs font-bold tracking-wider text-gray-400 group-hover:text-white transition-colors flex items-center gap-1">
                  View Details <span className="text-sm">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ALL GAMES CATALOG GRID */}
      <section className="relative z-10 mx-auto mb-24 max-w-7xl px-6 w-full">
        <div className="mb-8 flex items-center">
          <div className={`h-px flex-1 ${themeStyles.sectionBorder}`} />
          <span className={`px-4 text-xs font-mono font-bold tracking-widest uppercase ${themeStyles.accentText}`}>
            Full Studio Catalog
          </span>
          <div className={`h-px flex-1 ${themeStyles.sectionBorder}`} />
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {games.map((game) => (
            <GameCard key={game.name} game={game} theme={theme} />
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className={`relative border-y py-24 ${theme === 'light' ? 'border-amber-900/40 bg-[#12100e]' : theme === 'white' ? 'border-slate-800 bg-[#12151c]' : 'border-white/10 bg-[#0a0a0a]'}`}>
        <div className="mx-auto max-w-3xl px-6 text-center space-y-6 relative z-10">
          <span className={`${themeStyles.accentText} text-xs font-mono font-bold tracking-widest uppercase block`}>
            Community & Team
          </span>
          
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase chroma-hover cursor-default">
            Join the Journey
          </h2>

          <p className="text-base md:text-lg text-gray-300 max-w-xl mx-auto leading-relaxed">
            New IronShift games and system prototypes are actively in development. Become part of our growing developer and player community.
          </p>

          <div className="pt-2">
            <Link
              to="/work-with-us"
              className={`inline-block font-bold text-xs tracking-widest uppercase px-8 py-4 rounded transition-all transform hover:-translate-y-0.5 ${themeStyles.primaryBtn}`}
            >
              Get Involved
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}