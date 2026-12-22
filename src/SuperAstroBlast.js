import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import ISText from './assets/IronpulseText.png';
import Footer from './components/Footer';

import HeroImage from './assets/ProjectBreakerScreen1.png';
import FeatureImage1 from './assets/ASTROPLANET.png';
import FeatureImage2 from './assets/ASTROSHOP.png';
import FeatureImage3 from './assets/ASTROBREAK.png';

/* ================= SCREENSHOTS ================= */
const screenshots = [
  HeroImage,
  FeatureImage1,
  FeatureImage2,
  FeatureImage3,
];

/* ================= FEATURE DATA ================= */
const features = [
  {
    title: 'Cosmic Mini-Games',
    image: FeatureImage1,
    description:
      'Jump between fast-paced arcade challenges across the galaxy — from obstacle runs to reflex bursts and puzzle-based trials.',
  },
  {
    title: 'Cute Space Crew',
    image: FeatureImage2,
    description:
      'Play as adorable interstellar creatures, each with unique charm, personality, and playful movement styles.',
  },
  {
    title: 'Galaxy Treasure System',
    image: FeatureImage3,
    description:
      'Collect cosmic rewards, unlock rare companions, and discover hidden star zones filled with surprises.',
  },
];

/* ================= REVIEW DATA ================= */
const reviews = [
  {
    source: "Arcade Monthly",
    quote: "A chaotic, neon-drenched joyride that perfectly captures the golden era of arcade gaming with a modern twist.",
    rating: "9.5/10",
  },
  {
    source: "Cosmic Gamer",
    quote: "The mini-games are incredibly addictive. You'll keep coming back just to unlock one more cute crew member.",
    rating: "5/5",
  },
  {
    source: "Pixel Critic",
    quote: "Super Astro Blast is an absolute blast! It's fast, colorful, and relentlessly fun from start to finish.",
    rating: "MUST PLAY",
  }
];

/* ================= 3D DEPTH-OF-FIELD GT6 PARTICLE CANVAS ================= */
function GT6Particles({ mode = 'heavy', theme = 'dark' }) {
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

/* ================= FEATURE CARD ================= */
function FeatureCard({ feature, theme }) {
  const cardBg = {
    dark: 'bg-gray-950 border-cyan-500/40 shadow-[8px_8px_0px_0px_rgba(34,211,238,0.2)]',
    grey: 'bg-[#161b22] border-cyan-600/40 shadow-[8px_8px_0px_0px_rgba(34,211,238,0.2)]',
    light: 'bg-[#1b1916] border-amber-500/40 shadow-[8px_8px_0px_0px_rgba(212,175,55,0.2)]',
    white: 'bg-[#181c26] border-slate-700 shadow-[8px_8px_0px_0px_rgba(148,163,184,0.15)]',
  }[theme] || 'bg-gray-950 border-cyan-500/40';

  const accentColor = theme === 'light' ? 'text-amber-300' : theme === 'white' ? 'text-slate-100' : 'text-cyan-300';
  const borderSub = theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/30';

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={`relative border-2 rounded-lg p-2 group h-full flex flex-col chroma-img-container ${cardBg}`}
    >
      <div className={`relative h-[380px] md:h-[420px] overflow-hidden rounded border flex-1 ${borderSub}`}>
        <img
          src={feature.image}
          alt={feature.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

        <div className="absolute bottom-0 left-0 p-6 md:p-8 space-y-2">
          <h3 className={`text-2xl font-extrabold tracking-tight chroma-hover ${accentColor}`}>
            {feature.title}
          </h3>

          <p className="text-gray-300 leading-relaxed text-sm font-sans max-w-md">
            {feature.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ================= MAIN PAGE ================= */
export default function SuperAstroBlast() {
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
      cardBg: 'bg-gray-950 border-cyan-500/40 shadow-[6px_6px_0px_0px_rgba(34,211,238,0.2)]',
      navBtn: 'border-2 border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
    },
    grey: {
      bg: 'bg-[#0d1117]',
      text: 'text-gray-100',
      headerBg: 'bg-[#161b22]/90 border-gray-700',
      accentText: 'text-cyan-400',
      primaryBtn: 'bg-cyan-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-cyan-300 hover:shadow-[6px_6px_0px_0px_rgba(34,211,238,0.8)]',
      badgeBg: 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[4px_4px_0px_rgba(34,211,238,0.2)]',
      sectionBorder: 'border-cyan-600/30',
      cardBg: 'bg-[#161b22] border-cyan-600/40 shadow-[6px_6px_0px_0px_rgba(34,211,238,0.2)]',
      navBtn: 'border-2 border-cyan-600/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
    },
    light: {
      bg: 'bg-[#141210]',
      text: 'text-gray-200',
      headerBg: 'bg-[#1b1916]/95 border-amber-900/30',
      accentText: 'text-amber-400',
      primaryBtn: 'bg-amber-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-amber-300 hover:shadow-[6px_6px_0px_0px_rgba(212,175,55,0.8)]',
      badgeBg: 'bg-amber-950/60 border-amber-500 text-amber-300 shadow-[4px_4px_0px_rgba(212,175,55,0.3)]',
      sectionBorder: 'border-amber-900/30',
      cardBg: 'bg-[#1b1916] border-amber-500/40 shadow-[6px_6px_0px_0px_rgba(212,175,55,0.2)]',
      navBtn: 'border-2 border-amber-500/40 text-amber-300 hover:bg-amber-400 hover:text-black',
    },
    white: {
      bg: 'bg-[#12151c]',
      text: 'text-slate-200',
      headerBg: 'bg-[#181c26]/90 border-slate-700/60',
      accentText: 'text-cyan-300',
      primaryBtn: 'bg-slate-200 text-black font-extrabold border-2 border-slate-400 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:bg-white hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.6)]',
      badgeBg: 'bg-[#12151c] border-slate-500 text-slate-200 shadow-[4px_4px_0px_rgba(148,163,184,0.15)]',
      sectionBorder: 'border-slate-700/60',
      cardBg: 'bg-[#181c26] border-slate-700 shadow-[6px_6px_0px_0px_rgba(148,163,184,0.15)]',
      navBtn: 'border-2 border-slate-500/50 text-slate-200 hover:bg-slate-200 hover:text-black',
    },
  }[theme] || {
    bg: 'bg-[#050505]',
    text: 'text-gray-100',
    headerBg: 'bg-[#0a0a0a]/90 border-white/10',
    accentText: 'text-cyan-400',
    primaryBtn: 'bg-cyan-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-cyan-300 hover:shadow-[6px_6px_0px_0px_rgba(34,211,238,0.8)]',
    badgeBg: 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[4px_4px_0px_rgba(34,211,238,0.3)]',
    sectionBorder: 'border-cyan-500/30',
    cardBg: 'bg-gray-950 border-cyan-500/40 shadow-[6px_6px_0px_0px_rgba(34,211,238,0.2)]',
    navBtn: 'border-2 border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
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
            to="/games"
            className={`px-3.5 py-2 text-xs font-bold tracking-wider transition-all rounded ${themeStyles.navBtn}`}
          >
            All Games
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden z-10 pt-24 pb-16">
        <img src={HeroImage} alt="Super Astro Blast" className="absolute inset-0 w-full h-full object-cover filter brightness-75 contrast-110" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl space-y-6">
            <span className={`inline-block px-3 py-1 border text-xs font-mono font-bold tracking-wider rounded ${themeStyles.badgeBg}`}>
              Cosmic Arcade Adventure
            </span>

            <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-none text-white chroma-hover cursor-default uppercase">
              SUPER
              <span className={`block mt-2 ${theme === 'light' ? 'text-amber-300' : theme === 'white' ? 'text-slate-100' : 'text-cyan-300'}`}>ASTRO BLAST</span>
            </h1>

            <p className={`text-base md:text-lg text-gray-200 leading-relaxed max-w-xl border-l-4 pl-4 py-2 text-left backdrop-blur-sm rounded-r ${
              theme === 'light' ? 'border-amber-500 bg-black/40' : theme === 'white' ? 'border-slate-400 bg-[#181c26]/80' : 'border-cyan-500 bg-black/40'
            }`}>
              A galaxy of chaos, speed, and discovery. Collect adorable characters as they dash, bounce, and puzzle their way through levels.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#download" className={`px-8 py-3.5 text-xs font-bold tracking-widest uppercase transition-all rounded ${themeStyles.primaryBtn}`}>
                Download Free
              </a>
              <a href="#trailer" className={`px-8 py-3.5 border-2 text-xs font-bold tracking-widest uppercase transition-all rounded ${theme === 'light' ? 'border-amber-500/40 text-amber-300 hover:bg-amber-400/10' : theme === 'white' ? 'border-slate-500 text-slate-200 hover:bg-slate-200/10' : 'border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10'}`}>
                Watch Trailer
              </a>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-mono font-bold text-gray-300 pt-2">
              <span className={`px-2.5 py-1 border rounded ${theme === 'light' ? 'border-amber-500/30 bg-amber-500/10 text-amber-300' : theme === 'white' ? 'border-slate-600 bg-slate-800/40 text-slate-200' : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'}`}>iOS Free</span>
              <span className={`px-2.5 py-1 border rounded ${theme === 'light' ? 'border-amber-500/30 bg-amber-500/10 text-amber-300' : theme === 'white' ? 'border-slate-600 bg-slate-800/40 text-slate-200' : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'}`}>Android Free</span>
              <span className="px-2.5 py-1 border border-gray-700 rounded bg-black/40">Arcade</span>
              <span className="px-2.5 py-1 border border-gray-700 rounded bg-black/40">2026</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* GAMEPLAY FEATURES & TRAILER SECTION */}
      <section id="trailer" className="relative py-24 overflow-hidden z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16 space-y-2">
          <span className={`${themeStyles.accentText} font-mono text-xs font-bold tracking-widest uppercase block`}>
            Gameplay Features
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight chroma-hover cursor-default">
            Endless Galaxy Play
          </h2>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* TRAILER CARD */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className={`border-2 rounded-lg p-2 group h-full flex flex-col chroma-img-container ${themeStyles.cardBg}`}
          >
            <div className={`relative h-[380px] md:h-[420px] overflow-hidden rounded border flex flex-col flex-1 ${theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/30'}`}>
              <div className="relative w-full h-full">
                <iframe 
                  className="absolute inset-0 w-full h-full" 
                  src="https://www.youtube.com/embed/KS6C793gyqc" 
                  title="Super Astro Blast Trailer" 
                  allowFullScreen 
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none space-y-1">
                <h3 className={`text-xl font-extrabold tracking-tight chroma-hover ${theme === 'light' ? 'text-amber-300' : theme === 'white' ? 'text-slate-100' : 'text-cyan-300'}`}>
                  Gameplay Trailer
                </h3>
                <p className="text-gray-300 text-xs font-sans">
                  Watch the official preview showcasing hyper-speed arcade action and cosmic levels.
                </p>
              </div>
            </div>
          </motion.div>

          {/* DYNAMIC FEATURE CARDS */}
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} theme={theme} />
          ))}

        </div>
      </section>

      {/* SCREENSHOTS CAROUSEL */}
      <section className={`py-20 border-t-2 overflow-hidden z-10 relative w-full ${theme === 'light' ? 'border-amber-900/40 bg-[#12100e]' : theme === 'white' ? 'border-slate-800 bg-[#12151c]' : 'border-cyan-500/30 bg-black/60'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 space-y-1">
            <span className={`${themeStyles.accentText} font-mono text-xs font-bold tracking-widest uppercase block`}>
              Visual Showcase
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white chroma-hover cursor-default">
              Explore the Galaxy
            </h2>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {screenshots.map((shot, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className={`min-w-[420px] md:min-w-[560px] h-[280px] md:h-[360px] rounded-lg overflow-hidden border-2 shadow-xl bg-black chroma-img-container ${theme === 'light' ? 'border-amber-500/40' : theme === 'white' ? 'border-slate-600' : 'border-cyan-500/40'}`}
              >
                <img src={shot} alt="Game Screenshot" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED SPECS, CREDITS & DOWNLOAD */}
      <section id="download" className={`relative py-20 border-t-2 overflow-hidden z-10 w-full ${theme === 'light' ? 'border-amber-900/40 bg-[#151310]' : theme === 'white' ? 'border-slate-800 bg-[#12151c]' : 'border-cyan-500/30 bg-black'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14 space-y-1">
            <span className={`${themeStyles.accentText} font-mono text-xs font-bold tracking-widest uppercase block`}>
              Availability & Details
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight chroma-hover cursor-default">
              Ready for Launch
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* CREDITS CARD */}
            <div className={`border-2 rounded-lg p-8 flex flex-col justify-between ${themeStyles.cardBg}`}>
              <div className="space-y-6">
                <p className={`${themeStyles.accentText} font-mono font-bold text-xs tracking-widest uppercase`}>Credits</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 font-mono text-[10px] uppercase tracking-wider mb-1">Developer</p>
                    <p className="text-white font-bold text-sm">IronShift Studios</p>
                  </div>
                  <div className={`border-t pt-4 ${theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/20'}`}>
                    <p className="text-gray-400 font-mono text-[10px] uppercase tracking-wider mb-1">Publisher</p>
                    <p className={`font-bold text-sm ${theme === 'light' ? 'text-amber-300' : theme === 'white' ? 'text-slate-100' : 'text-cyan-300'}`}>IronShift Games</p>
                  </div>
                </div>
              </div>
              <div className={`border-t pt-4 mt-8 ${theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/20'}`}>
                <p className="text-gray-400 font-mono text-[10px] uppercase tracking-wider">Release Year: 2026</p>
              </div>
            </div>

            {/* PRICING & MODEL CARD */}
            <div className={`border-2 rounded-lg p-8 flex flex-col justify-between ${themeStyles.cardBg}`}>
              <div className="space-y-6">
                <p className={`${themeStyles.accentText} font-mono font-bold text-xs tracking-widest uppercase`}>Distribution</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 font-mono text-[10px] uppercase tracking-wider mb-1">Pricing Model</p>
                    <p className="text-white font-bold text-sm">Free to Play</p>
                  </div>
                  <div className={`border-t pt-4 ${theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/20'}`}>
                    <p className="text-gray-400 font-mono text-[10px] uppercase tracking-wider mb-1">Monetization</p>
                    <p className={`font-bold text-sm ${theme === 'light' ? 'text-amber-300' : theme === 'white' ? 'text-slate-100' : 'text-cyan-300'}`}>Optional In-App Items</p>
                  </div>
                </div>
              </div>
              <div className={`border-t pt-4 mt-8 ${theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/20'}`}>
                <p className="text-gray-400 font-mono text-[10px] uppercase tracking-wider">Platforms: iOS & Android</p>
              </div>
            </div>

            {/* DOWNLOAD LINKS CARD */}
            <div className={`border-2 rounded-lg p-8 flex flex-col justify-between ${themeStyles.cardBg}`}>
              <div className="space-y-6">
                <p className={`${themeStyles.accentText} font-mono font-bold text-xs tracking-widest uppercase`}>Get the Game</p>
                <p className="text-gray-300 text-sm leading-relaxed">Download Super Astro Blast free today on mobile.</p>
                
                <div className="space-y-3 pt-2">
                  <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center w-full px-4 py-3 rounded text-black font-bold text-xs tracking-wider transition-all ${themeStyles.primaryBtn}`}>
                    Apple App Store (Free)
                  </a>

                  <a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center w-full px-4 py-3 rounded text-black font-bold text-xs tracking-wider transition-all ${themeStyles.primaryBtn}`}>
                    Google Play Store (Free)
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className={`relative py-20 border-t-2 overflow-hidden z-10 w-full ${theme === 'light' ? 'border-amber-900/40 bg-[#12100e]' : theme === 'white' ? 'border-slate-800 bg-[#12151c]' : 'border-cyan-500/20 bg-black/80'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14 space-y-1">
            <span className={`${themeStyles.accentText} font-mono text-xs font-bold tracking-widest uppercase block`}>
              Critical Reception
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight chroma-hover cursor-default">
              What Reviewers Are Saying
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`border-2 rounded-lg p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${themeStyles.cardBg}`}
              >
                <div>
                  <div className={`${themeStyles.accentText} text-4xl mb-2 font-black leading-none`}>"</div>
                  <p className="text-gray-300 font-sans italic text-sm md:text-base leading-relaxed mb-6">
                    {review.quote}
                  </p>
                </div>
                <div className={`border-t pt-4 mt-auto ${theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/20'}`}>
                  <p className="text-white font-extrabold tracking-wide text-sm mb-1 chroma-hover cursor-default">{review.source}</p>
                  <p className={`${theme === 'light' ? 'text-amber-300' : theme === 'white' ? 'text-slate-100' : 'text-cyan-300'} font-mono font-bold tracking-wider text-xs`}>Score: {review.rating}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-20 text-center border-t-2 z-10 relative w-full ${theme === 'light' ? 'border-amber-900/40 bg-[#100e0c]' : theme === 'white' ? 'border-slate-800 bg-[#12151c]' : 'border-cyan-500/20 bg-black'}`}>
        <div className="max-w-2xl mx-auto px-6 space-y-6">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight chroma-hover cursor-default">
            The Galaxy Awaits
          </h2>
          <Link to="/work-with-us" className={`inline-block px-8 py-4 font-bold text-xs tracking-widest uppercase transition-all rounded ${themeStyles.primaryBtn}`}>
            Get Involved
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}