import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from './components/Footer';
import ISText from './assets/IronpulseText.png';
import HeroImage from './assets/AboutUsHero.jpg';
import TeamImage from './assets/OurTeam.png';
import ValuesImage from './assets/OurValues.png';
import LegacyImage from './assets/Legacy.jpg';

/* ================= 3D GT6 PARTICLE CANVAS WITH CHROMATIC DRIFT ================= */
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
    
    // Theme-based particle colors
    const colorMap = {
      light: '212, 175, 55',
      white: '148, 163, 184', // Soft slate accent for muted white theme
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

export default function AboutUs() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ironshift_theme') || 'dark');
  const [activeTab, setActiveTab] = useState('origins');
  const [likeCount, setLikeCount] = useState(() => parseInt(localStorage.getItem('ironshift_about_likes') || '142', 10));
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    localStorage.setItem('ironshift_theme', theme);
  }, [theme]);

  const handleLike = () => {
    if (!hasLiked) {
      const newCount = likeCount + 1;
      setLikeCount(newCount);
      setHasLiked(true);
      localStorage.setItem('ironshift_about_likes', newCount.toString());
    }
  };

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
      cornerColor: 'border-cyan-400',
      borderSub: 'border-cyan-500/30',
      heroOverlay: 'from-black via-black/60 to-black/80',
      tabBorder: 'border-gray-800/80',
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
      cornerColor: 'border-cyan-400',
      borderSub: 'border-cyan-600/30',
      heroOverlay: 'from-[#0d1117] via-[#0d1117]/70 to-[#0d1117]/90',
      tabBorder: 'border-gray-700/80',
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
      cornerColor: 'border-amber-400',
      borderSub: 'border-amber-900/30',
      heroOverlay: 'from-[#141210] via-[#141210]/70 to-[#141210]/90',
      tabBorder: 'border-amber-900/40',
    },
    white: {
      bg: 'bg-[#12151c]', // Muted dark slate background instead of bright white
      text: 'text-slate-200',
      headerBg: 'bg-[#181c26]/90 border-slate-700/60',
      accentText: 'text-cyan-300',
      borderMain: 'border-slate-600/50',
      shadowMain: 'shadow-[8px_8px_0px_0px_rgba(148,163,184,0.15)]',
      gradientText: 'from-slate-100 via-cyan-100 to-slate-300',
      cardBg: 'bg-[#181c26]',
      innerPanelBg: 'bg-[#12151c]/70',
      navBtn: 'border-2 border-slate-500/50 text-slate-200 hover:bg-slate-200 hover:text-black',
      cornerColor: 'border-slate-400',
      borderSub: 'border-slate-700/50',
      heroOverlay: 'from-[#12151c] via-[#12151c]/70 to-[#12151c]/90',
      tabBorder: 'border-slate-700/60',
    },
  }[theme];

  const devlogs = {
    origins: {
      id: 'origins',
      tabLabel: 'Our Team',
      subtitle: 'Where we started',
      title: 'How Iron Shift Began',
      date: 'Est. 2023',
      image: TeamImage,
      content: [
        "We began with a single developer in 2023 — learning, experimenting, and building prototypes without funding or industry connections. Passion and creativity drove everything forward.",
        "Like-minded friends soon joined — a small team of dreamers, developers, and storytellers. Together, we founded Iron Shift to make games with passion and purpose."
      ],
      highlights: [
        { label: "Founded", val: "2023" },
        { label: "Base", val: "South Africa" },
        { label: "Vibe", val: "Indie Passion" }
      ]
    },
    values: {
      id: 'values',
      tabLabel: 'Our Values',
      subtitle: 'What drives us',
      title: 'What We Believe In',
      date: 'Core Directives',
      image: ValuesImage,
      content: [
        "Unyielding Passion & Creativity: The kind that keeps you up at night and drives you just a little crazy — in the best way possible.",
        "Uniquely Driven Development: Fueled by purpose and curiosity — the spark that makes you wake up each day ready to build something new.",
        "Collaboration & Community: Whether introvert or extrovert, there’s a place here. We grow stronger together.",
        "Relentless Innovation: Determined, bold, and maybe a bit stubborn — we push boundaries until they break."
      ],
      highlights: [
        { label: "Focus", val: "Gameplay First" },
        { label: "Mindset", val: "Indie Freedom" },
        { label: "Culture", val: "Open & Welcoming" }
      ]
    },
    legacy: {
      id: 'legacy',
      tabLabel: 'The Legacy',
      subtitle: 'Looking ahead',
      title: 'Where We Are Headed',
      date: 'Long-Term Vision',
      image: LegacyImage,
      content: [
        "We aim to prove that passion outlives budget. The experiences we create leave lasting impressions and inspire new ambitions.",
        "We refuse to chase trends or compete with industry giants. It’s all about the craft and the feeling we fell in love with as gamers.",
        "Anyone can make a game, but only the passionate can be great."
      ],
      highlights: [
        { label: "Goal", val: "Memorable Games" },
        { label: "Style", val: "Retro-Modern" },
        { label: "Status", val: "Building Daily" }
      ]
    }
  };

  return (
    <div className={`relative min-h-screen font-sans ${themeStyles.bg} ${themeStyles.text} flex flex-col selection:bg-cyan-400 selection:text-black overflow-hidden`}>
      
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

      {/* 3D PARTICLE CANVAS BACKGROUND */}
      <GT6Particles mode="heavy" theme={theme} />

      {/* HEADER */}
      <header className={`fixed top-0 z-50 flex w-full items-center justify-between border-b-2 ${themeStyles.headerBg} px-6 sm:px-8 py-4 backdrop-blur-md shadow-md`}>
        <Link to="/">
          <img src={ISText} alt="IronShift Logo" className="w-32 sm:w-36 transition-transform hover:scale-105" />
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Theme Switcher with Darker White / Slate Option */}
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
      <section className="relative w-full min-h-[50vh] flex items-center justify-center pt-32 pb-16 overflow-hidden z-10">
        <div 
          className="absolute inset-0 bg-cover bg-center filter brightness-50 contrast-110 scale-105"
          style={{ backgroundImage: `url(${HeroImage})` }}
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${themeStyles.heroOverlay}`} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-4">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`${themeStyles.accentText} text-xs tracking-widest font-semibold uppercase`}>
            Studio Overview
          </motion.p>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className={`text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${themeStyles.gradientText} chroma-hover cursor-default`}
          >
            About Iron Shift
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.2 }}
            className={`text-base md:text-lg leading-relaxed max-w-2xl mx-auto border-l-4 ${theme === 'white' ? 'border-slate-400 bg-[#181c26]/80 text-slate-200' : theme === 'light' ? 'border-amber-500 bg-black/40 text-gray-300' : 'border-cyan-500 bg-black/40 text-gray-300'} pl-4 text-left backdrop-blur-sm py-3 rounded-r`}
          >
            Independent game studio based in South Africa, fueled by passion, creativity, and the drive to forge unique interactive experiences.
          </motion.p>
        </div>
      </section>

      {/* ABOUT STORY CONTAINER (WITH INTERACTIVE TABS) */}
      <main className="max-w-5xl mx-auto px-6 space-y-10 relative z-10 py-12 flex-grow w-full">
        
        {/* TAB NAVIGATION */}
        <div className={`flex items-center justify-center gap-2 sm:gap-4 border-b ${themeStyles.tabBorder} pb-4`}>
          {Object.keys(devlogs).map((key) => {
            const post = devlogs[key];
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded transition-all ${
                  isActive
                    ? theme === 'white'
                      ? 'bg-slate-200 text-black shadow-md'
                      : theme === 'light'
                      ? 'bg-amber-400 text-black shadow-md'
                      : 'bg-cyan-400 text-black shadow-md'
                    : theme === 'white'
                    ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {post.tabLabel}
              </button>
            );
          })}
        </div>

        {/* ACTIVE POST CONTENT */}
        <AnimatePresence mode="wait">
          {Object.keys(devlogs).map((key) => {
            if (key !== activeTab) return null;
            const post = devlogs[key];

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className={`flex flex-col lg:flex-row ${themeStyles.cardBg} border-2 ${themeStyles.borderMain} ${themeStyles.shadowMain} overflow-hidden rounded-lg`}
              >
                {/* IMAGE & QUICK OVERVIEW PANEL */}
                <div className={`w-full lg:w-1/2 p-4 sm:p-6 flex flex-col gap-4 ${themeStyles.innerPanelBg}`}>
                  <div className={`relative w-full h-64 sm:h-80 border-2 ${themeStyles.borderSub} overflow-hidden rounded chroma-img-container`}>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                    
                    {/* Retro Corner Notches */}
                    <div className={`absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 ${themeStyles.cornerColor} pointer-events-none`} />
                    <div className={`absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 ${themeStyles.cornerColor} pointer-events-none`} />
                    <div className={`absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 ${themeStyles.cornerColor} pointer-events-none`} />
                    <div className={`absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 ${themeStyles.cornerColor} pointer-events-none`} />
                  </div>

                  {/* QUICK INFO BOX */}
                  <div className={`grid grid-cols-3 gap-2 p-3 rounded border text-center ${theme === 'white' ? 'bg-[#12151c]/90 border-slate-700/60' : 'bg-black/40 border-gray-800/60'}`}>
                    {post.highlights.map((h, i) => (
                      <div key={i} className="flex flex-col">
                        <span className={`text-[10px] uppercase font-mono ${theme === 'white' ? 'text-slate-400' : 'text-gray-500'}`}>{h.label}</span>
                        <span className={`text-xs sm:text-sm font-medium ${theme === 'white' ? 'text-slate-200' : 'text-gray-200'}`}>{h.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TEXT & STORY PANEL */}
                <div className={`w-full lg:w-1/2 px-6 sm:px-10 py-8 sm:py-10 space-y-6 flex flex-col justify-between ${themeStyles.innerPanelBg}`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`${themeStyles.accentText} text-xs font-bold uppercase tracking-wider`}>
                        {post.subtitle}
                      </span>
                      <span className={`text-xs font-mono ${theme === 'white' ? 'text-slate-400' : 'text-gray-400'}`}>
                        {post.date}
                      </span>
                    </div>

                    <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${theme === 'white' ? 'text-slate-100' : 'text-white'} chroma-hover`}>
                      {post.title}
                    </h2>
                  </div>

                  <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${theme === 'white' ? 'text-slate-300' : 'text-gray-300'}`}>
                    {post.content.map((c, i) => (
                      <p key={i} className={`border-l-4 ${theme === 'white' ? 'border-slate-400' : theme === 'light' ? 'border-amber-500' : 'border-cyan-500'} pl-4 py-0.5`}>
                        {c}
                      </p>
                    ))}
                  </div>

                  {/* INTERACTIVE LIKE FOOTER */}
                  <div className={`flex items-center justify-between pt-4 border-t text-xs ${theme === 'white' ? 'border-slate-700/60 text-slate-400' : 'border-gray-800/80 text-gray-400'}`}>
                    <span>Thanks for visiting!</span>
                    
                    <button
                      onClick={handleLike}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded border transition-all ${
                        hasLiked
                          ? 'bg-red-500/10 border-red-500/40 text-red-400'
                          : theme === 'white'
                          ? 'border-slate-600 text-slate-200 hover:text-white hover:border-slate-400 bg-black/20'
                          : 'border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 bg-black/30'
                      }`}
                    >
                      <span>{hasLiked ? '♥ Liked' : '♡ Like Story'}</span>
                      <span className={`font-mono px-1.5 py-0.5 rounded text-[10px] ${theme === 'white' ? 'bg-black/40 text-slate-200' : 'bg-black/50 text-gray-200'}`}>
                        {likeCount}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>

      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}