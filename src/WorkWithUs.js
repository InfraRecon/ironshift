import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Footer from './components/Footer';
import ISText from './assets/IronpulseText.png';
import HeroImage from './assets/WorkWithUsBackground.jpg';
import LeftImage from './assets/TeamCollaboration.png';
import MiddleImage from './assets/GameDevelopment.jpg';
import RightImage from './assets/StudioWorkspace.png';

/* ================= 3D GT6 PARTICLE CANVAS ================= */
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

export default function WorkWithUs() {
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
      borderMain: 'border-cyan-500/40',
      shadowMain: 'shadow-[8px_8px_0px_0px_rgba(34,211,238,0.2)]',
      gradientText: 'from-cyan-200 via-white to-cyan-400',
      cardBg: 'bg-gray-950',
      innerPanelBg: 'bg-black/40',
      navBtn: 'border-2 border-cyan-500/40 text-cyan-400 hover:bg-cyan-400 hover:text-black',
      cornerColor: 'border-cyan-400',
      borderSub: 'border-cyan-500/30',
      calloutBg: 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300 shadow-[4px_4px_0px_rgba(34,211,238,0.3)]',
      tableHeaderBg: 'bg-black border-cyan-500/40',
      tableHover: 'hover:bg-cyan-500/10',
      bulletColor: 'bg-cyan-400',
      ctaBtn: 'bg-cyan-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-cyan-300 hover:shadow-[6px_6px_0px_0px_rgba(34,211,238,0.8)]',
      heroOverlay: 'from-black via-black/60 to-black/80',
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
      calloutBg: 'bg-[#161b22]/80 border-cyan-600/40 text-cyan-300 shadow-[4px_4px_0px_rgba(34,211,238,0.2)]',
      tableHeaderBg: 'bg-[#0d1117] border-cyan-600/40',
      tableHover: 'hover:bg-cyan-600/10',
      bulletColor: 'bg-cyan-400',
      ctaBtn: 'bg-cyan-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-cyan-300 hover:shadow-[6px_6px_0px_0px_rgba(34,211,238,0.8)]',
      heroOverlay: 'from-[#0d1117] via-[#0d1117]/70 to-[#0d1117]/90',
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
      calloutBg: 'bg-amber-950/40 border-amber-500/40 text-amber-300 shadow-[4px_4px_0px_rgba(212,175,55,0.3)]',
      tableHeaderBg: 'bg-[#141210] border-amber-500/40',
      tableHover: 'hover:bg-amber-500/10',
      bulletColor: 'bg-amber-400',
      ctaBtn: 'bg-amber-400 text-black font-extrabold border-2 border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,0.4)] hover:bg-amber-300 hover:shadow-[6px_6px_0px_0px_rgba(212,175,55,0.8)]',
      heroOverlay: 'from-[#141210] via-[#141210]/70 to-[#141210]/90',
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
      cornerColor: 'border-slate-400',
      borderSub: 'border-slate-700/50',
      calloutBg: 'bg-[#12151c]/90 border-slate-600/80 text-slate-200 shadow-[4px_4px_0px_rgba(148,163,184,0.2)]',
      tableHeaderBg: 'bg-[#12151c] border-slate-600/50',
      tableHover: 'hover:bg-slate-700/20',
      bulletColor: 'bg-slate-300',
      ctaBtn: 'bg-slate-200 text-black font-extrabold border-2 border-slate-400 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:bg-white hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.6)]',
      heroOverlay: 'from-[#12151c] via-[#12151c]/70 to-[#12151c]/90',
    },
  }[theme];

  const roles = [
    {
      role: "Programmer (C#)",
      qualification: "BSc Computer Science / Software Engineering / IT",
      requirements: [
        "At least 1 portfolio project (game, tool, or system)",
        "Minimum 2 years hobbyist or professional experience",
        "Familiarity with C#, Unity, or similar frameworks"
      ]
    },
    {
      role: "Artist",
      qualification: "Diploma/Degree in Digital Art, Fine Arts, Graphic Design, or Animation",
      requirements: [
        "At least 1 portfolio project (artwork, concepts, UI, etc.)",
        "Minimum 2 years hobbyist or professional experience",
        "Strong understanding of composition, style, and creativity"
      ]
    },
    {
      role: "3D Designer & Animator",
      qualification: "Diploma/Degree in 3D Animation, Game Design, Multimedia, or Motion Design",
      requirements: [
        "At least 1 portfolio project (models, rigs, or animations)",
        "Minimum 2 years hobbyist or professional experience",
        "Experience with Blender, Maya, or similar tools preferred"
      ]
    }
  ];

  const valueSections = [
    { 
      img: LeftImage, 
      title: "Genuine Passion & Drive",
      text: "We look for team members who love crafting games, solving tricky problems, and bringing creative ideas to life.", 
      reverse: false 
    },
    { 
      img: MiddleImage, 
      title: "Motivated Contributors",
      text: "Collaboration is key. We seek contributors who stay committed and enjoy seeing projects through from concept to polish.", 
      reverse: true 
    },
    { 
      img: RightImage, 
      title: "Collaborative Problem-Solvers",
      text: "We value open communication, creative ideas, and teamwork to make our games as fun and responsive as possible.", 
      reverse: false 
    }
  ];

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
      <section className="relative w-full min-h-[55vh] flex items-center justify-center pt-32 pb-16 overflow-hidden z-10">
        <div 
          className="absolute inset-0 bg-cover bg-center filter brightness-50 contrast-110 scale-105"
          style={{ backgroundImage: `url(${HeroImage})` }}
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${themeStyles.heroOverlay}`} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`${themeStyles.accentText} text-xs tracking-widest font-semibold uppercase`}>
            Join Our Studio Team
          </motion.p>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className={`text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${themeStyles.gradientText} chroma-hover cursor-default`}
          >
            Work With Us
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.2 }}
            className={`text-base md:text-lg leading-relaxed max-w-2xl mx-auto border-l-4 ${theme === 'white' ? 'border-slate-400 bg-[#181c26]/80 text-slate-200' : theme === 'light' ? 'border-amber-500 bg-black/40 text-gray-300' : 'border-cyan-500 bg-black/40 text-gray-300'} pl-4 text-left backdrop-blur-sm py-3 rounded-r`}
          >
            Iron Shift thrives on passion, creativity, and collaboration. As an independent studio, we build games through shared dedication, technical skill, and creative freedom.
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.3 }}
            className={`inline-block p-4 border-2 ${themeStyles.calloutBg} text-xs font-semibold tracking-wide rounded backdrop-blur-sm max-w-xl text-left sm:text-center`}
          >
            Please note: We currently do <strong className={themeStyles.accentText}>not offer paid positions</strong>. Contributors may be eligible to receive a <strong className={themeStyles.accentText}>share of project revenue upon completion</strong>.
          </motion.div>
        </div>
      </section>

      {/* OPEN POSITIONS TABLE */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-16 space-y-12">
        <div className="text-center space-y-2">
          <span className={`${themeStyles.accentText} text-xs font-bold uppercase tracking-wider`}>Get Involved</span>
          <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight text-white chroma-hover cursor-default`}>
            Who We're Looking For
          </h2>
        </div>

        {/* HUD TABLE CONTAINER */}
        <div className={`${themeStyles.cardBg} border-2 ${themeStyles.borderMain} ${themeStyles.shadowMain} overflow-hidden rounded-lg`}>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border-collapse">
              <thead className={`${themeStyles.tableHeaderBg} border-b-2 ${themeStyles.borderMain}`}>
                <tr>
                  <th className={`px-6 py-4 ${themeStyles.accentText} font-bold text-xs tracking-wider uppercase font-mono`}>Role</th>
                  <th className={`px-6 py-4 ${themeStyles.accentText} font-bold text-xs tracking-wider uppercase font-mono`}>Recommended Background</th>
                  <th className={`px-6 py-4 ${themeStyles.accentText} font-bold text-xs tracking-wider uppercase font-mono`}>Requirements</th>
                </tr>
              </thead>

              <tbody className={`divide-y ${theme === 'white' ? 'divide-slate-700/50' : theme === 'light' ? 'divide-amber-900/30' : 'divide-cyan-500/20'}`}>
                {roles.map((item, idx) => (
                  <tr key={idx} className={`${themeStyles.tableHover} transition-colors`}>
                    <td className={`px-6 py-5 font-bold ${theme === 'white' ? 'text-slate-100' : theme === 'light' ? 'text-amber-300' : 'text-cyan-300'} tracking-wide text-sm whitespace-nowrap`}>{item.role}</td>
                    <td className="px-6 py-5 text-gray-300 text-sm">{item.qualification}</td>
                    <td className="px-6 py-5 text-gray-300 text-sm leading-relaxed">
                      {item.requirements.map((req, i) => (
                        <div key={i} className="flex items-start gap-2.5 mb-1.5 last:mb-0">
                          <span className={`w-1.5 h-1.5 rounded-full ${themeStyles.bulletColor} mt-2 flex-shrink-0`} />
                          <span>{req}</span>
                        </div>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className={`text-gray-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed border-l-4 ${theme === 'white' ? 'border-slate-400 bg-[#181c26]/80' : theme === 'light' ? 'border-amber-500 bg-black/40' : 'border-cyan-500 bg-black/40'} pl-4 py-3 rounded-r backdrop-blur-sm`}>
          We don't base decisions on formal credentials alone. We value creative drive, unique ideas, and fresh perspectives. Both aspiring and experienced developers are welcome to reach out!
        </p>

        {/* CTA BUTTON */}
        <div className="text-center pt-4 space-y-4">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfge8MEBEkNNpZNG4oc7HqbQkdeB-I8tGOzegSoWi29iBJX_g/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block px-8 py-4 text-xs font-bold tracking-widest uppercase transition-all transform hover:-translate-y-0.5 rounded ${themeStyles.ctaBtn}`}
          >
            Apply Via Google Form
          </a>

          <p className="text-gray-400 text-xs tracking-wide max-w-md mx-auto">
            By submitting, you acknowledge that this is a volunteer contribution opportunity and participation is entirely at your discretion.
          </p>
        </div>
      </section>

      {/* VALUE CARDS */}
      <div className="space-y-12 pb-16">
        {valueSections.map((section, i) => (
          <section key={i} className="relative z-10 max-w-5xl mx-auto px-6">
            <div className={`flex flex-col ${section.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 ${themeStyles.cardBg} border-2 ${themeStyles.borderMain} ${themeStyles.shadowMain} rounded-lg overflow-hidden`}>
              
              <div className={`w-full lg:w-1/2 h-64 sm:h-72 lg:h-80 relative p-4 ${themeStyles.innerPanelBg}`}>
                <div className={`relative w-full h-full border-2 ${themeStyles.borderSub} overflow-hidden rounded chroma-img-container`}>
                  <img src={section.img} alt={section.title} className="w-full h-full object-cover transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                  
                  {/* Retro Corner Notches */}
                  <div className={`absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 ${themeStyles.cornerColor} pointer-events-none`} />
                  <div className={`absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 ${themeStyles.cornerColor} pointer-events-none`} />
                  <div className={`absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 ${themeStyles.cornerColor} pointer-events-none`} />
                  <div className={`absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 ${themeStyles.cornerColor} pointer-events-none`} />
                </div>
              </div>

              <div className={`w-full lg:w-1/2 px-6 sm:px-10 py-6 sm:py-8 space-y-4 ${themeStyles.innerPanelBg}`}>
                <span className={`${themeStyles.accentText} text-xs font-bold uppercase tracking-wider font-mono`}>Core Focus 0{i+1}</span>
                <h3 className={`text-2xl sm:text-3xl font-extrabold tracking-tight text-white chroma-hover cursor-default`}>
                  {section.title}
                </h3>
                <p className={`text-gray-300 text-sm sm:text-base leading-relaxed border-l-4 ${theme === 'white' ? 'border-slate-400' : theme === 'light' ? 'border-amber-500' : 'border-cyan-500'} pl-4 py-0.5`}>
                  {section.text}
                </p>
              </div>

            </div>
          </section>
        ))}
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}