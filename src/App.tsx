import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Dot } from 'lucide-react';

function useTunisTime() {
  const [time, setTime] = useState<string>('');
  useEffect(() => {
    const update = () => {
      const now = new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Tunis', hour: '2-digit', minute: '2-digit' });
      setTime(now);
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);
  return time;
}

export default function App() {
  const tunisTime = useTunisTime();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [expandedExp, setExpandedExp] = useState<number>(0);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHoveringProject, setIsHoveringProject] = useState(false);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const projects = [
    {
      n: '01',
      title: 'E-Commerce Data Pipeline',
      meta: 'Python / SQL / dbt / Docker',
      year: '2025',
      desc: 'Designed & deployed a modular ETL extracting raw transactions from APIs + Postgres, transforming with dbt into analysis-ready marts. Cut reporting latency by 60%.',
      accent: 'from-blue-600 to-cyan-400'
    },
    {
      n: '02',
      title: 'Tweepy Pull — Social Scraper',
      meta: 'Tweepy / NLP / Pandas',
      year: '2024',
      desc: 'Real-time Twitter ingestion at 2k tweets/min, cleaning pipeline, sentiment analysis & archival. Built for research teams tracking brand signals.',
      accent: 'from-violet-600 to-fuchsia-400'
    },
    {
      n: '03',
      title: 'MovieMind Recommender',
      meta: 'Scikit-learn / React / Node',
      year: '2024',
      desc: 'Collaborative filtering engine with hybrid cold-start logic. 84% precision@10. React front + Express API serving 10k req/day.',
      accent: 'from-amber-500 to-orange-600'
    }
  ];

  const experiences = [
    {
      role: 'Junior Data Engineer',
      company: 'DataFlow Solutions',
      place: 'Tunis • Startup',
      time: 'May — Jun 2026',
      stats: '+20% faster queries',
      bullets: [
        'Optimized REST ingestion scripts for marketing data → centralized PostgreSQL',
        'Dockerized Python extractors, cut deploy time from 20min to 2min',
        'Refactored legacy SQL, improved reporting speed 20%'
      ]
    },
    {
      role: 'Data Analyst & Web Developer',
      company: 'Salakta Fiber Optics',
      place: 'Tunis • Thesis Internship',
      time: 'Jan — May 2025',
      stats: '+15% workflow efficiency',
      bullets: [
        'Full-stack HR/workflow app: Next.js + Tailwind + Appwrite for field ops',
        'Python scripts analyzing technician logs, found 3 bottlenecks',
        'Structured DB + Power BI exec dashboards'
      ]
    },
    {
      role: 'Data Analyst Intern',
      company: 'CIN Group',
      place: 'Tunis',
      time: 'Sep 2022 — Jan 2023',
      stats: 'Financial platform launch',
      bullets: [
        'Cleaned & standardized large financial datasets',
        'Python + Power BI insights for stakeholders',
        'Built JSON contracts for React integration'
      ]
    }
  ];

  const skills = [
    { cat: 'ENGINEERING', items: ['ETL Pipelines', 'Schema Design', 'API REST', 'Docker', 'Airflow'] },
    { cat: 'LANGUAGE', items: ['Python', 'SQL (Advanced)', 'JavaScript', 'C'] },
    { cat: 'STACK', items: ['Postgres', 'MySQL', 'Appwrite', 'Pandas', 'Scikit-learn'] },
    { cat: 'INTERFACE', items: ['Power BI', 'React', 'Next.js', 'Tailwind'] }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-[#fbfaf6] text-[#11110f] selection:bg-[#11110f] selection:text-[#fbfaf6] font-[Inter] antialiased overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap');
        * { font-family: 'Geist', sans-serif; }
        .serif { font-family: 'Instrument Serif', serif; }
        .mono { font-family: 'Geist Mono', monospace; }
      `}</style>

      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[2px] bg-[#11110f] origin-left z-[100]" />

      <div className="hidden lg:block pointer-events-none fixed inset-0 z-50">
        <motion.div
          animate={{ x: cursorPos.x - 12, y: cursorPos.y - 12, scale: isHoveringProject ? 3 : 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200, mass: 0.3 }}
          className="absolute w-6 h-6 rounded-full mix-blend-difference bg-white"
        />
      </div>

      <div className="pointer-events-none fixed inset-0 z-[5] opacity-[0.03] mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />

      <div className="min-h-screen w-full bg-[#fbfaf6]">
        <section className="p-6 md:p-10 lg:p-16 border-b border-[#11110f]/10 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-40">
             <svg width="100%" height="100%" className="absolute inset-0">
              <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#11110f" strokeWidth="0.3" opacity="0.08"/></pattern></defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-center mono text-[10px] tracking-[0.2em] uppercase">
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#11110f] animate-pulse" /> INDEX / 2026</span>
              <span>TUNIS — {tunisTime}</span>
            </div>

            <div className="mt-12 md:mt-24">
              <h1 className="serif leading-[0.85] tracking-[-0.04em]">
                <span className="block text-[15vw] md:text-[8vw] font-[400]">MOHAMED</span>
                <span className="block text-[15vw] md:text-[8vw] font-[400] -mt-1 md:-mt-2">KHAYREDINE</span>
                <span className="block text-[15vw] md:text-[8vw] font-[400] -mt-1 md:-mt-2 text-transparent" style={{ WebkitTextStroke: '1px #11110f' }}>GABSI</span>
              </h1>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <p className="mono text-[10px] md:text-[11px] tracking-widest uppercase">Data Engineer & Analyst</p>
              </div>
            </div>
          </div>
        </section>

        <main>
          <div className="border-b border-[#11110f]/10 overflow-hidden bg-[#11110f] text-[#fbfaf6] py-3">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="flex whitespace-nowrap mono text-[12px] tracking-[0.15em] uppercase gap-8 will-change-transform"
            >
              {[...Array(2)].map((_, r) => (
                <span key={r} className="flex gap-8">
                  <span>ETL PIPELINES • PYTHON • POSTGRESQL • DOCKER • DBT • POWER BI • REACT • NEXT.JS • TAILWIND • AIRFLOW • PANDAS • SCIKIT-LEARN •</span>
                  <span>ETL PIPELINES • PYTHON • POSTGRESQL • DOCKER • DBT • POWER BI • REACT • NEXT.JS • TAILWIND • AIRFLOW • PANDAS • SCIKIT-LEARN •</span>
                </span>
              ))}
            </motion.div>
          </div>

          <div className="p-6 md:p-10 lg:p-16">
            <p className="mono text-[11px] tracking-[0.2em] uppercase opacity-50 mb-8">— (MANIFESTO)</p>
            <h2 className="serif text-[9vw] md:text-[5vw] lg:text-[3.8vw] leading-[0.9] tracking-[-0.03em]">
              I build <span className="italic">automated systems</span> that turn chaotic data into <span className="bg-[#11110f] text-[#fbfaf6] px-3 py-1 rounded-[0.2em] inline-block rotate-[-1deg]">clear decisions.</span>
            </h2>
            <p className="mt-10 max-w-[52ch] text-[17px] leading-relaxed text-[#11110f]/70">
              Information Technology graduate with dual focus on Data Engineering (ETL) and Full-Stack Data Applications. I optimize ingestion from REST APIs, design schemas, containerize Python pipelines, and ship dashboards that executives actually use.
            </p>
          </div>

          <div className="px-6 md:px-10 lg:px-16 py-12 border-t border-[#11110f]/10 bg-white/40">
            <div className="flex justify-between items-end mb-8">
              <p className="mono text-[11px] tracking-[0.2em] uppercase opacity-50">— (STACK / 04)</p>
              <p className="mono text-[10px] opacity-40">HOVER TO CONNECT •</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {skills.map((group) => (
                <div key={group.cat} className="group">
                  <h4 className="mono text-[11px] tracking-widest font-medium mb-4 flex items-center gap-2"><Dot /> {group.cat}</h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((it) => (
                      <span key={it} className="px-4 py-2 rounded-full border border-[#11110f]/10 text-[13px] hover:bg-[#11110f] hover:text-[#fbfaf6] hover:border-[#11110f] transition-all duration-300 cursor-default">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#11110f]/10">
            <div className="p-6 md:p-10 lg:px-16 lg:py-10 flex justify-between items-center">
              <p className="mono text-[11px] tracking-[0.2em] uppercase opacity-50">— (EXPERIENCE / 03)</p>
              <span className="mono text-[10px] border border-[#11110f]/10 rounded-full px-3 py-1">2022 — 2026</span>
            </div>
            <div className="divide-y divide-[#11110f]/10 border-y border-[#11110f]/10">
              {experiences.map((exp, i) => (
                <div key={i} className="relative">
                  <button
                    onClick={() => setExpandedExp(expandedExp === i ? -1 : i)}
                    className="w-full text-left p-6 md:p-10 lg:px-16 lg:py-9 flex items-center justify-between hover:bg-[#11110f]/[0.02] transition-colors"
                  >
                    <div className="flex gap-6 md:gap-10 items-start">
                      <span className="mono text-[12px] mt-1 opacity-40">0{i + 1}</span>
                      <div>
                        <h3 className="serif text-2xl md:text-3xl tracking-tight leading-none">{exp.role}</h3>
                        <p className="mono text-[12px] mt-2 flex flex-wrap gap-2"><span className="font-medium">{exp.company}</span> <span className="opacity-40">—</span> <span className="opacity-60">{exp.place}</span> <span className="opacity-40">•</span> <span className="opacity-60">{exp.time}</span></p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="hidden md:block mono text-[11px] bg-[#11110f]/5 px-3 py-1 rounded-full">{exp.stats}</span>
                      <motion.div animate={{ rotate: expandedExp === i ? 45 : 0 }} className="w-8 h-8 rounded-full border border-[#11110f]/15 flex items-center justify-center">
                        <span className="text-lg leading-none">+</span>
                      </motion.div>
                    </div>
                  </button>
                  <AnimatePresence>
                    {expandedExp === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 md:px-10 lg:px-16 pb-8 md:pb-10 pl-[72px] md:pl-[108px]">
                          <ul className="space-y-3 max-w-[60ch]">
                            {exp.bullets.map((b, bi) => (
                              <li key={bi} className="flex gap-3 text-[14px] leading-relaxed text-[#11110f]/70">
                                <span className="mt-2 w-1 h-1 rounded-full bg-[#11110f] flex-shrink-0" />
                                {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#11110f]/10 bg-[#11110f] text-[#fbfaf6] relative">
            <div className="p-6 md:p-10 lg:px-16 lg:py-10 flex justify-between items-center">
              <p className="mono text-[11px] tracking-[0.2em] uppercase opacity-50">— (SELECTED WORK / 03)</p>
              <span className="mono text-[10px] opacity-50">HOVER FOR PREVIEW →</span>
            </div>
            <div className="divide-y divide-white/10 border-t border-white/10">
              {projects.map((p, i) => (
                <div
                  key={i}
                  onMouseEnter={() => { setActiveProject(i); setIsHoveringProject(true); }}
                  onMouseLeave={() => { setActiveProject(null); setIsHoveringProject(false); }}
                  className="group relative p-6 md:p-10 lg:px-16 lg:py-12 cursor-pointer"
                >
                  <div className="flex justify-between gap-8">
                    <div className="flex gap-6 md:gap-10">
                      <span className="mono text-[13px] opacity-40 mt-1">{p.n}</span>
                      <div>
                        <h3 className="serif text-[8vw] md:text-[4vw] lg:text-[2.8vw] leading-[0.9] tracking-[-0.03em] group-hover:translate-x-2 transition-transform duration-500">{p.title}</h3>
                        <p className="mono text-[11px] opacity-50 mt-3 tracking-wide">{p.meta} • {p.year}</p>
                        <p className="mt-5 max-w-[48ch] text-[14px] leading-relaxed text-white/60 group-hover:text-white/80 transition-colors">{p.desc}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="hidden md:block shrink-0 opacity-20 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-500" />
                  </div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: activeProject === i ? 1 : 0 }}
                    className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r origin-left"
                    style={{ backgroundImage: `linear-gradient(to right, #ffffff, transparent)` }}
                  />
                </div>
              ))}
            </div>

            <AnimatePresence>
              {activeProject !== null && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="hidden lg:flex fixed pointer-events-none z-40 left-[58%] top-1/2 -translate-y-1/2 w-[360px] aspect-[4/3] rounded-[16px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
                  style={{ x: cursorPos.x > 800 ? -400 : 40, y: -100 }}
                >
                  <div className={`w-full h-full bg-gradient-to-br ${projects[activeProject].accent} p-8 flex flex-col justify-between`}>
                    <div className="flex justify-between mono text-[10px] tracking-widest text-white/70">
                      <span>{projects[activeProject].n} / PREVIEW</span><span>● LIVE</span>
                    </div>
                    <div>
                      <div className="w-full h-24 bg-white/15 rounded-xl backdrop-blur-md border border-white/20 p-3">
                        <div className="space-y-2">
                          <div className="h-1.5 w-3/4 bg-white/50 rounded-full animate-pulse" />
                          <div className="h-1.5 w-1/2 bg-white/30 rounded-full" />
                          <div className="mt-3 grid grid-cols-3 gap-2">
                            {[...Array(3)].map((_, k) => (
                              <div key={k} className="h-8 rounded-md bg-white/20 backdrop-blur" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="serif text-white text-2xl mt-6 leading-tight">{projects[activeProject].title}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#11110f]/10">
            <div className="p-6 md:p-10 lg:p-12 border-b md:border-b-0 md:border-r border-[#11110f]/10">
              <p className="mono text-[11px] tracking-[0.2em] uppercase opacity-50 mb-10">— (EDUCATION)</p>
              <h4 className="serif text-3xl leading-tight">BSc Information Technology</h4>
              <p className="mono text-[12px] mt-2 opacity-70">Faculté des Sciences de Tunis Manar (FST) — Tunis, Tunisia</p>
              <p className="mono text-[11px] mt-6 inline-block px-3 py-1 rounded-full bg-[#11110f] text-[#fbfaf6]">2022 — 2025</p>
              <div className="mt-12">
                <p className="mono text-[11px] tracking-widest uppercase opacity-50 mb-4">LANGUAGES</p>
                <div className="space-y-3">
                  {[
                    { l: 'Arabic', v: 'Native' },
                    { l: 'English', v: 'C2 • Bilingual' },
                    { l: 'French', v: 'B2 • Professional' },
                  ].map((lang) => (
                    <div key={lang.l} className="flex justify-between mono text-[12px] border-b border-[#11110f]/5 py-2.5">
                      <span className="font-medium">{lang.l}</span><span className="opacity-50">{lang.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6 md:p-10 lg:p-12 bg-[#f3f1eb] flex flex-col justify-between min-h-[360px] md:min-h-[420px] relative overflow-hidden">
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-24 -top-24 w-72 h-72 bg-[#11110f]/5 rounded-full blur-[1px]"
              />
              <div className="relative z-10">
                <p className="mono text-[11px] tracking-[0.2em] uppercase opacity-50 mb-10">— (CONTACT)</p>
                <h4 className="serif text-[9vw] md:text-[5vw] lg:text-[3.2vw] leading-[0.85] tracking-[-0.03em]">Let's build<br />something<br /><span className="italic">useful.</span></h4>
              </div>
              <div className="relative z-10 mt-10 space-y-3">
                <a href="mailto:khayredinegabsi@gmail.com" className="group flex items-center justify-between bg-[#11110f] text-[#fbfaf6] rounded-full px-7 py-4 mono text-[13px] tracking-wide hover:bg-[#1a1a1a] transition-colors">
                  START A CONVERSATION
                  <span className="w-8 h-8 rounded-full bg-[#fbfaf6] text-[#11110f] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300"><ArrowUpRight size={16} /></span>
                </a>
                <p className="mono text-[11px] opacity-50 text-center">Usually replies within 2 hours • Tunis, GMT+1</p>
              </div>
            </div>
          </div>

          <div className="p-6 md:px-16 md:py-8 mono text-[10px] tracking-wide flex justify-between opacity-40 border-t border-[#11110f]/10">
            <span>© 2026 MOHAMED KHAYREDINE GABSI</span>
            <span className="hidden md:inline">BUILT WITH INTENT — NO TEMPLATES • TUNIS</span>
            <span>SCROLL — {Math.round(scrollYProgress.get() * 100) || 0}%</span>
          </div>
        </main>
      </div>
    </div>
  );
}
