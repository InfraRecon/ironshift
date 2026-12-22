import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import StaticImageSection from './components/StaticImageSection';
import Footer from './components/Footer';

import WorkWithUs from './WorkWithUs';
import Games from './Games';
import AboutUs from './AboutUs';
import TheLab from './TheLab';
import SuperAstroBlast from './SuperAstroBlast';
import UnityPrototype from './components/UnityPrototype';

import ISText from './assets/IronpulseText.png';
import FBIcon from './assets/AstroAssault.png';
import PBS from './assets/ProjectBreakerScreen1.png';
import PFantom from './assets/ProjectPhantom.png';
import BTreas from './assets/BrowserTreasure.png';
import PFAlien from './assets/ProjectFallaceAlien.png';
import PhantomPath from './assets/ProjectPhantomPath.png';

import TeamImage from './assets/TeamCollaboration.png';
import ValuesImage from './assets/GameDevelopment.jpg';
import LegacyImage from './assets/StudioWorkspace.png';

function AnimatedRoutes({ children }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {children}
      </Routes>
    </AnimatePresence>
  );
}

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

    const count = mode === 'heavy' ? 80 : mode === 'grid' ? 50 : 40;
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
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * 800 + 50,
        vx: (Math.random() - 0.5) * 0.6,
        vy: mode === 'up' ? -Math.random() * 1.2 - 0.3 : (Math.random() - 0.5) * 0.5,
        vz: (Math.random() - 0.5) * 1.5,
        baseRadius: Math.random() * 3 + 1,
        alpha: Math.random() * 0.7 + 0.2,
      });
    }

    const focalLength = 400;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mode === 'grid') {
        ctx.strokeStyle = `rgba(${particleColor}, 0.035)`;
        ctx.lineWidth = 1;
        const gridSize = 70;
        for (let x = 0; x < width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }

      particles.sort((a, b) => b.z - a.z);

      particles.forEach((p) => {
        p.x += p.vx + mouseRef.current.x * 15;
        p.y += p.vy + mouseRef.current.y * 15;
        p.z += p.vz;

        if (p.z < 10) p.z = 850;
        if (p.z > 900) p.z = 20;
        
        const centerX = width / 2;
        const centerY = height / 2;

        if (p.x + centerX < -200 || p.x + centerX > width + 200) p.vx *= -1;
        if (p.y + centerY < -200 || p.y + centerY > height + 200) p.vy *= -1;

        const scale = focalLength / p.z;
        const screenX = centerX + p.x * scale;
        const screenY = centerY + p.y * scale;

        if (screenX < -50 || screenX > width + 50 || screenY < -50 || screenY > height + 50) return;

        const radius = Math.max(0.5, p.baseRadius * scale);
        const focusPlane = 450;
        const distanceToFocus = Math.abs(p.z - focusPlane);
        const blurAmount = Math.min(18, (distanceToFocus / 300) * 6);

        ctx.save();
        ctx.filter = blurAmount > 0.8 ? `blur(${blurAmount.toFixed(1)}px)` : 'none';

        const depthAlpha = Math.min(1, Math.max(0.08, p.alpha * (scale * 0.9)));

        ctx.beginPath();
        ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${depthAlpha})`;
        ctx.fill();

        if (radius > 2.5 && blurAmount > 1) {
          ctx.beginPath();
          ctx.arc(screenX, screenY, radius * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${particleColor}, ${depthAlpha * 0.25})`;
          ctx.fill();
        }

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

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
}

/* ================= AUTOMATIC SUPPORTERS CAROUSEL ================= */
function SupportersCarousel({ theme }) {
  const supporters = [
    { name: "INFRARECON", badge: "https://yt3.ggpht.com/1xI0oPX_ZgzNJJFFgYpCMX8do3K3d_kGUdRE2peRRE6KuGaloH55lUG7bpdfD5gJB2KWBsnUPg=s176-c-k-c0x00ffffff-no-rj-mo?w=150&auto=format&fit=crop&q=80" },
    { name: "N4G MAG", badge: "https://techsceneza.co.za/wp-content/uploads/2023/11/qM7QhW_r_400x400.jpg?w=150&auto=format&fit=crop&q=80" },
    { name: "GEMINI", badge: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Google_Gemini_icon_2025.svg/960px-Google_Gemini_icon_2025.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" },
    { name: "UNITY", badge: "https://avatars.githubusercontent.com/u/426196?w=150&auto=format&fit=crop&q=80" },
  ];

  const extendedSupporters = [...supporters, ...supporters, ...supporters, ...supporters];

  const cardBg = {
    dark: 'bg-[#121212] border-cyan-500/30 text-gray-200',
    grey: 'bg-[#21262d] border-cyan-600/40 text-gray-100',
    light: 'bg-[#24221f] border-amber-500/40 text-gray-200 shadow-md',
    white: 'bg-[#181c26] border-slate-700 text-slate-200',
  }[theme] || 'bg-[#121212] border-cyan-500/30 text-gray-200';

  const fadeBg = {
    dark: 'from-[#0a0a0a]',
    grey: 'from-[#161b22]',
    light: 'from-[#191715]',
    white: 'from-[#12151c]',
  }[theme] || 'from-[#0a0a0a]';

  return (
    <div className="w-full overflow-hidden relative py-8">
      <div className={`absolute top-0 left-0 right-0 h-2 bg-[radial-gradient(${theme === 'light' ? '#d4af37' : '#06b6d4'}40%,transparent_40%)] bg-[length:16px_8px] opacity-40`} />
      <div className={`absolute bottom-0 left-0 right-0 h-2 bg-[radial-gradient(${theme === 'light' ? '#d4af37' : '#06b6d4'}40%,transparent_40%)] bg-[length:16px_8px] opacity-40`} />

      <div className={`absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r ${fadeBg} via-transparent to-transparent z-10 pointer-events-none`} />
      <div className={`absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l ${fadeBg} via-transparent to-transparent z-10 pointer-events-none`} />

      <motion.div
        className="flex gap-8 items-center whitespace-nowrap"
        animate={{ x: ["0%", "-25%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 28,
        }}
      >
        {extendedSupporters.map((sup, index) => (
          <div
            key={index}
            className={`flex items-center gap-4 px-6 py-3.5 border transition-all shrink-0 group relative rounded-sm z-20 ${cardBg}`}
          >
            <img
              src={sup.badge}
              alt={sup.name}
              className={`w-10 h-10 object-cover border transition-transform rounded-sm ${
                theme === 'light' ? 'border-amber-500/40' : 'border-cyan-500/40'
              } group-hover:scale-105`}
            />
            <span className={`text-xs font-bold tracking-[0.2em] transition-colors font-sans ${
              theme === 'light' ? 'group-hover:text-amber-400 text-gray-300' : 'group-hover:text-cyan-400 text-gray-200'
            }`}>
              {sup.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ================= EDITORIAL IMAGE TEXT SECTION ================= */
function ImageTextSection({ image, heading, text, reverse = false, theme, particleMode = 'drift' }) {
  const sectionBg = {
    dark: 'bg-[#080808] text-white border-white/10',
    grey: 'bg-[#161b22] text-gray-100 border-white/10',
    light: 'bg-[#191715] text-gray-200 border-amber-900/30',
    white: 'bg-[#12151c] text-slate-200 border-slate-800',
  }[theme] || 'bg-[#080808] text-white border-white/10';

  return (
    <section className={`relative w-full overflow-hidden py-24 border-t ${sectionBg}`}>
      <GT6Particles mode={particleMode} theme={theme} />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center px-6 lg:px-12 gap-12 relative z-10">
        <div
          className={`flex-1 w-full h-[380px] relative overflow-hidden rounded-lg border shadow-2xl chroma-img-container ${
            theme === 'light' ? 'border-amber-500/30' : theme === 'white' ? 'border-slate-700' : 'border-white/10'
          } ${reverse ? 'lg:order-2' : ''}`}
        >
          <img src={image} alt={heading} className="w-full h-full object-cover transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>

        <div className="flex-1 text-left space-y-4">
          <motion.div
            initial={{ opacity: 0, x: reverse ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className={`text-xs uppercase tracking-[0.25em] font-bold block font-sans ${theme === 'light' ? 'text-amber-400' : 'text-cyan-400'}`}>Studio Story</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight font-sans chroma-hover cursor-default">
              {heading}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className={`text-base md:text-lg leading-relaxed font-sans border-l-4 pl-4 py-1 ${
              theme === 'light' ? 'border-amber-400 text-gray-300' : theme === 'white' ? 'border-slate-400 text-slate-300' : 'border-cyan-400 text-gray-300'
            }`}
          >
            {text}
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [activeGame, setActiveGame] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('ironshift_theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('ironshift_theme', theme);
  }, [theme]);

  // Guaranteed Theme Mapping with Safe Object Fallback
  const themeStyles = {
    dark: {
      bg: 'bg-[#050505]',
      text: 'text-gray-100',
      headerBg: 'bg-[#0a0a0a]/90 border-white/10',
      cardBg: 'bg-[#101010] border-white/10 hover:border-cyan-400/60',
      cardText: 'text-white',
      subText: 'text-gray-400',
      newsBg: 'bg-[#080808] border-white/10',
      newsCard: 'bg-[#121212] border-white/10 hover:border-cyan-400',
      badgeBg: 'bg-black/80 border-white/20 text-white',
      accentText: 'text-cyan-400',
      primaryBtn: 'bg-cyan-400 text-black font-extrabold hover:bg-cyan-300',
      cardBtn: 'bg-cyan-500/10 border-cyan-500/30 hover:bg-cyan-400 hover:text-black hover:border-cyan-400 text-cyan-300',
    },
    grey: {
      bg: 'bg-[#0d1117]',
      text: 'text-gray-100',
      headerBg: 'bg-[#161b22]/90 border-gray-700',
      cardBg: 'bg-[#21262d] border-gray-700 hover:border-cyan-400/80',
      cardText: 'text-gray-100',
      subText: 'text-gray-300',
      newsBg: 'bg-[#11161d] border-gray-700',
      newsCard: 'bg-[#1f242c] border-gray-700 hover:border-cyan-400',
      badgeBg: 'bg-gray-900/90 border-gray-600 text-gray-100',
      accentText: 'text-cyan-400',
      primaryBtn: 'bg-cyan-400 text-black font-extrabold hover:bg-cyan-300',
      cardBtn: 'bg-cyan-500/10 border-cyan-500/30 hover:bg-cyan-400 hover:text-black hover:border-cyan-400 text-cyan-300',
    },
    light: {
      bg: 'bg-[#141210]',
      text: 'text-gray-200',
      headerBg: 'bg-[#1b1916]/95 border-amber-900/30 shadow-xl',
      cardBg: 'bg-[#1e1c19] border-amber-900/40 hover:border-amber-400/60 shadow-lg',
      cardText: 'text-gray-100',
      subText: 'text-gray-400',
      newsBg: 'bg-[#171512] border-amber-900/30',
      newsCard: 'bg-[#1f1d19] border-amber-900/30 hover:border-amber-400',
      badgeBg: 'bg-black/80 border-amber-500/30 text-amber-300',
      accentText: 'text-amber-400',
      primaryBtn: 'bg-[#d4af37] text-black font-extrabold hover:bg-[#e6c252]',
      cardBtn: 'bg-amber-500/10 border-amber-500/30 hover:bg-[#d4af37] hover:text-black hover:border-[#d4af37] text-amber-300',
    },
    white: {
      bg: 'bg-[#12151c]',
      text: 'text-slate-200',
      headerBg: 'bg-[#181c26]/90 border-slate-700/60 shadow-md',
      cardBg: 'bg-[#181c26] border-slate-700 hover:border-slate-400 shadow-lg',
      cardText: 'text-slate-100',
      subText: 'text-slate-400',
      newsBg: 'bg-[#12151c] border-slate-800',
      newsCard: 'bg-[#181c26] border-slate-700 hover:border-slate-400',
      badgeBg: 'bg-[#12151c] border-slate-600 text-slate-200',
      accentText: 'text-cyan-300',
      primaryBtn: 'bg-slate-200 text-black font-extrabold hover:bg-white',
      cardBtn: 'bg-slate-700/30 border-slate-600 hover:bg-slate-200 hover:text-black hover:border-slate-300 text-slate-200',
    },
  }[theme] || {
    bg: 'bg-[#050505]',
    text: 'text-gray-100',
    headerBg: 'bg-[#0a0a0a]/90 border-white/10',
    cardBg: 'bg-[#101010] border-white/10 hover:border-cyan-400/60',
    cardText: 'text-white',
    subText: 'text-gray-400',
    newsBg: 'bg-[#080808] border-white/10',
    newsCard: 'bg-[#121212] border-white/10 hover:border-cyan-400',
    badgeBg: 'bg-black/80 border-white/20 text-white',
    accentText: 'text-cyan-400',
    primaryBtn: 'bg-cyan-400 text-black font-extrabold hover:bg-cyan-300',
    cardBtn: 'bg-cyan-500/10 border-cyan-500/30 hover:bg-cyan-400 hover:text-black hover:border-cyan-400 text-cyan-300',
  };

  const mainCarousel = [
    {
      id: 'breaker',
      title: 'SUPER ASTRO BLAST',
      cover: FBIcon,
      splashImages: [PBS],
      platforms: ['IOS', 'Android', 'Itch.io'],
      release: '2026',
      status: 'IN DEVELOPMENT',
      category: 'LIVE ACTION / MOBILE',
    },
    {
      id: 'fallace',
      title: 'PROJECT FALLACE',
      cover: PFAlien,
      splashImages: [PFAlien],
      platforms: ['PC'],
      release: '2028',
      status: 'PRE-PRODUCTION',
      category: 'SCI-FI HORROR',
    },
    {
      id: 'phantom',
      title: 'PROJECT PHANTOM',
      cover: PhantomPath,
      splashImages: [PFantom],
      platforms: ['PC', 'GOG', 'SWITCH'],
      release: '2027',
      status: 'PRE-PRODUCTION',
      category: 'TACTICAL ACTION',
    },
  ];

  const games = [...mainCarousel];

  const updates = [
    {
      id: 'u1',
      date: 'NOV 30, 2025',
      category: 'DEVELOPMENT UPDATE',
      title: 'Project Breaker: Entered Development Phase',
      excerpt: 'We are working hard to bring Project Breaker to life. Stay tuned for architectural breakdowns and milestones!',
    },
    {
      id: 'u2',
      date: 'NOV 20, 2025',
      category: 'CONCEPT ART',
      title: 'Project Fallace — Vision & Atmosphere',
      excerpt: 'Science Fiction Horror Action begins to take visual shape with advanced URP lighting pipelines.',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mainCarousel.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [mainCarousel.length]);

  return (
    <Router>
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

      <AnimatedRoutes>
        <Route
          path="/"
          element={
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className={`min-h-screen ${themeStyles.bg} ${themeStyles.text} antialiased font-sans relative overflow-x-hidden selection:bg-cyan-400 selection:text-black flex flex-col`}>

                {/* HEADER */}
                <header className={`w-full fixed z-40 top-0 left-0 px-6 lg:px-16 py-4 flex items-center justify-between backdrop-blur-md border-b ${themeStyles.headerBg} shadow-lg transition-colors duration-300`}>
                  <Link to="/">
                    <img src={ISText} alt="IronShift Logo" className="w-36 md:w-40 transition-transform hover:scale-105" />
                  </Link>

                  <nav className="hidden md:flex items-center gap-8 font-semibold text-xs tracking-[0.2em] font-sans">
                    <a href="#games" className={`hover:${themeStyles.accentText} transition-colors`}>GAMES</a>
                    <a href="#updates" className={`hover:${themeStyles.accentText} transition-colors`}>NEWS + FEATURES</a>
                    <Link to="/the-lab" className={`hover:${themeStyles.accentText} transition-colors`}>THE LAB</Link>
                    <Link to="/work-with-us" className={`hover:${themeStyles.accentText} transition-colors`}>CAREERS</Link>
                    <Link to="/about-us" className={`hover:${themeStyles.accentText} transition-colors`}>WHO WE ARE</Link>
                  </nav>

                  {/* Theme Switcher & Mobile Toggle */}
                  <div className="flex items-center gap-3">
                    <div className={`flex items-center p-1 rounded-sm border ${theme === 'white' ? 'bg-[#181c26] border-slate-700' : theme === 'light' ? 'bg-[#1b1916] border-amber-500/30' : 'bg-black/20 border-cyan-500/30'}`}>
                      <button
                        onClick={() => setTheme('dark')}
                        className={`px-2 py-1 text-[10px] font-bold tracking-wider rounded-sm transition-all font-sans ${
                          theme === 'dark' ? 'bg-cyan-400 text-black shadow-sm' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        DARK
                      </button>
                      <button
                        onClick={() => setTheme('grey')}
                        className={`px-2 py-1 text-[10px] font-bold tracking-wider rounded-sm transition-all font-sans ${
                          theme === 'grey' ? 'bg-cyan-400 text-black shadow-sm' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        GREY
                      </button>
                      <button
                        onClick={() => setTheme('light')}
                        className={`px-2 py-1 text-[10px] font-bold tracking-wider rounded-sm transition-all font-sans ${
                          theme === 'light' ? 'bg-[#d4af37] text-black shadow-sm' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        GOLD
                      </button>
                      <button
                        onClick={() => setTheme('white')}
                        className={`px-2 py-1 text-[10px] font-bold tracking-wider rounded-sm transition-all font-sans ${
                          theme === 'white' ? 'bg-slate-200 text-black shadow-sm' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        SLATE
                      </button>
                    </div>

                    <div className="md:hidden">
                      <button onClick={() => setMenuOpen(!menuOpen)} className={`text-2xl p-2 focus:outline-none ${themeStyles.accentText}`}>
                        {menuOpen ? '✕' : '☰'}
                      </button>
                    </div>
                  </div>

                  {/* Mobile Menu */}
                  {menuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`absolute top-full left-0 w-full border-b shadow-2xl flex flex-col p-6 gap-4 md:hidden z-50 ${themeStyles.headerBg}`}
                    >
                      <a href="#games" onClick={() => setMenuOpen(false)} className="hover:opacity-80 py-1 border-b border-white/5 font-sans">GAMES</a>
                      <a href="#updates" onClick={() => setMenuOpen(false)} className="hover:opacity-80 py-1 border-b border-white/5 font-sans">NEWS + FEATURES</a>
                      <Link to="/the-lab" onClick={() => setMenuOpen(false)} className="hover:opacity-80 py-1 border-b border-white/5 font-sans">THE LAB</Link>
                      <Link to="/work-with-us" onClick={() => setMenuOpen(false)} className="hover:opacity-80 py-1 border-b border-white/5 font-sans">CAREERS</Link>
                      <Link to="/about-us" onClick={() => setMenuOpen(false)} className="hover:opacity-80 py-1 font-sans">WHO WE ARE</Link>
                    </motion.div>
                  )}
                </header>

                {/* HERO CAROUSEL */}
                <section className="relative w-full h-screen overflow-hidden">
                  <GT6Particles mode="heavy" theme={theme} />
                  {mainCarousel.map((slide, index) => (
                    <motion.div
                      key={slide.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: index === currentSlide ? 1 : 0 }}
                      transition={{ duration: 1.2 }}
                      className="absolute inset-0"
                    >
                      <img src={slide.splashImages[0]} alt={slide.title} className="w-full h-full object-cover filter brightness-[0.65] scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/70" />

                      <div className="absolute inset-0 flex flex-col items-start justify-end px-8 lg:px-24 pb-24 max-w-6xl mx-auto z-10 text-white">
                        <motion.div 
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className={`flex items-center gap-3 text-xs font-semibold tracking-[0.25em] mb-4 uppercase font-sans ${theme === 'light' ? 'text-amber-400' : 'text-cyan-400'}`}
                        >
                          <span className={`w-2 h-2 rounded-full animate-pulse ${theme === 'light' ? 'bg-amber-400' : 'bg-cyan-400'}`} />
                          <span>{slide.category}</span>
                          <span>/</span>
                          <span>EST. {slide.release}</span>
                        </motion.div>

                        <motion.h1 
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 font-sans uppercase chroma-hover cursor-default"
                        >
                          {slide.title}
                        </motion.h1>

                        <motion.div 
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.6 }}
                          className="flex flex-wrap gap-4 font-sans"
                        >
                          <button className={`px-8 py-3.5 font-bold text-xs tracking-[0.2em] transition-all rounded shadow-lg ${themeStyles.primaryBtn}`}>
                            EXPLORE DETAILS
                          </button>
                          <button className="px-8 py-3.5 bg-transparent text-white border border-white/40 font-bold text-xs tracking-[0.2em] hover:bg-white/15 transition-all rounded">
                            WATCH TRAILER
                          </button>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Carousel indicators */}
                  <div className="absolute bottom-10 right-12 flex gap-3 z-30">
                    {mainCarousel.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-1.5 transition-all rounded-full ${
                          idx === currentSlide ? (theme === 'light' ? 'w-10 bg-amber-400' : 'w-10 bg-cyan-400') : 'w-3 bg-white/30'
                        }`}
                      />
                    ))}
                  </div>
                </section>

                {/* STATEMENTS SECTION */}
                <StaticImageSection
                  image={PFantom}
                  heading="Games Beyond Dreams"
                  paragraph="We craft immersive worlds, bold narratives, and unforgettable gameplay experiences."
                />

                {/* SUPPORTERS CAROUSEL */}
                <SupportersCarousel theme={theme} />

                {/* GAMES PORTFOLIO GRID */}
                <section id="games" className="max-w-7xl mx-auto px-6 lg:px-12 py-24 relative w-full">
                  <GT6Particles mode="grid" theme={theme} />
                  <div className={`flex flex-col md:flex-row md:items-end justify-between mb-16 border-b pb-6 relative z-10 ${theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/20'}`}>
                    <div>
                      <span className={`text-xs uppercase tracking-[0.3em] font-semibold block mb-2 font-sans ${themeStyles.accentText}`}>Our Productions</span>
                      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight font-sans chroma-hover cursor-default">
                        Portfolio Catalog
                      </h2>
                    </div>
                    <p className={`text-sm mt-4 md:mt-0 max-w-md font-sans ${themeStyles.subText}`}>
                      Explore our active development pipelines, system frameworks, and upcoming interactive releases.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                    {games.map((g) => (
                      <motion.article
                        key={g.id}
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.3 }}
                        className={`border rounded-lg overflow-hidden shadow-xl transition-all flex flex-col group ${themeStyles.cardBg}`}
                      >
                        <div className="relative h-64 overflow-hidden chroma-img-container">
                          <img src={g.cover} alt={g.title} className="w-full h-full object-cover transition-transform duration-500" />
                          <span className={`absolute top-4 right-4 px-3 py-1 backdrop-blur-md border text-xs font-semibold font-sans rounded ${themeStyles.badgeBg}`}>
                            {g.release}
                          </span>
                        </div>
                        <div className="p-6 flex flex-col flex-grow justify-between">
                          <div>
                            <span className={`text-[10px] uppercase tracking-[0.2em] font-semibold block mb-2 font-sans ${themeStyles.accentText}`}>{g.status}</span>
                            <h4 className={`text-lg font-bold tracking-wide mb-4 font-sans ${themeStyles.cardText} chroma-hover`}>{g.title}</h4>
                          </div>
                          <button
                            onClick={() => setActiveGame(g)}
                            className={`w-full py-3 border font-bold text-xs tracking-[0.2em] transition-all rounded font-sans ${themeStyles.cardBtn}`}
                          >
                            VIEW DETAILS
                          </button>
                        </div>
                      </motion.article>
                    ))}
                  </div>

                  {/* Browser Games Grid */}
                  <div className={`mt-24 mb-12 border-b pb-6 relative z-10 ${theme === 'light' ? 'border-amber-900/30' : theme === 'white' ? 'border-slate-700' : 'border-cyan-500/20'}`}>
                    <span className={`text-xs uppercase tracking-[0.3em] font-semibold block mb-2 font-sans ${themeStyles.accentText}`}>Quick Launch</span>
                    <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight font-sans chroma-hover cursor-default">
                      Browser Experiences
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                    <motion.div 
                      whileHover={{ y: -6 }}
                      className={`border rounded-lg overflow-hidden shadow-xl transition-all ${themeStyles.cardBg}`}
                    >
                      <div className="relative h-64 overflow-hidden chroma-img-container">
                        <img src={BTreas} alt="Browser Fun" className="w-full h-full object-cover" />
                      </div>
                      <div className="p-6 space-y-4">
                        <h4 className={`text-lg font-bold font-sans ${themeStyles.cardText} chroma-hover`}>Browser Fun</h4>
                        <button className={`w-full py-3 font-bold text-xs tracking-[0.2em] hover:opacity-90 transition-all rounded font-sans ${theme === 'light' ? 'bg-[#d4af37] text-black' : theme === 'white' ? 'bg-slate-200 text-black' : 'bg-cyan-400 text-black'}`}>
                          PLAY NOW
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </section>

                {/* NEWS & FEATURES SECTION */}
                <section id="updates" className={`py-24 border-y relative w-full ${themeStyles.newsBg}`}>
                  <GT6Particles mode="up" theme={theme} />
                  <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-16 space-y-2">
                      <span className={`text-xs uppercase tracking-[0.3em] font-semibold block font-sans ${themeStyles.accentText}`}>Studio Communique</span>
                      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight font-sans chroma-hover cursor-default">
                        Latest News & Features
                      </h2>
                    </div>

                    <div className="space-y-6">
                      {updates.map((u) => (
                        <motion.div 
                          key={u.id} 
                          whileHover={{ scale: 1.01 }}
                          className={`p-8 border rounded-lg shadow-lg transition-all ${themeStyles.newsCard}`}
                        >
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs mb-4 gap-2 font-sans">
                            <span className={`font-semibold uppercase tracking-wider ${themeStyles.accentText}`}>{u.category}</span>
                            <span className={`px-3 py-1 border rounded-full ${theme === 'light' ? 'bg-[#141210] border-amber-900/40 text-gray-300' : theme === 'white' ? 'bg-[#12151c] border-slate-700 text-slate-300' : 'bg-black/40 border-white/10 text-gray-300'}`}>{u.date}</span>
                          </div>
                          <h3 className={`text-xl font-bold mb-3 font-sans ${themeStyles.cardText} chroma-hover`}>{u.title}</h3>
                          <p className={`font-sans leading-relaxed text-sm ${themeStyles.subText}`}>{u.excerpt}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* CORE STORY SECTIONS */}
                <ImageTextSection image={TeamImage} heading="Our Team" text="We began with a single developer in 2023 — learning, experimenting, and building prototypes in quiet determination, without funding or industry connections. Driven by a deep passion for games and an unshakable drive to create, friends and creators soon joined to form Iron Shift." theme={theme} particleMode="drift" />

                <ImageTextSection image={ValuesImage} heading="Our Values" text="Unyielding passion, creativity, collaboration, and innovation drive everything we do. We believe in making games with heart, imagination, and meaningful experiences for our players." reverse theme={theme} particleMode="grid" />

                <ImageTextSection image={LegacyImage} heading="The Legacy" text="Our goal is to revive the spirit of gaming — where creative mechanics, player autonomy, and authentic design take center stage over industry hype." theme={theme} particleMode="up" />

                {/* FOOTER */}
                <Footer />
              </div>
            </motion.div>
          }
        />
        <Route path="/games" element={<Games />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/the-lab" element={<TheLab />} />
        <Route path="/unity-prototype" element={<UnityPrototype />} />
        <Route path="/work-with-us" element={<WorkWithUs />} />
        <Route path="/super-astro-blast" element={<SuperAstroBlast />} />
      </AnimatedRoutes>
    </Router>
  );
}