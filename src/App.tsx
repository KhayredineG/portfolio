import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Download,
  ExternalLink,
  Mail,
  Terminal,
} from 'lucide-react';

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 5.79 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.06 18.5H5.2V9.86h2.86v8.64ZM6.63 8.58a1.66 1.66 0 1 1 0-3.32 1.66 1.66 0 0 1 0 3.32ZM18.8 18.5h-2.86v-4.2c0-1-.02-2.29-1.4-2.29-1.4 0-1.61 1.09-1.61 2.22v4.27H10.07V9.86h2.74v1.18h.04c.38-.72 1.31-1.48 2.7-1.48 2.89 0 3.25 1.9 3.25 4.37v4.57Z" />
    </svg>
  );
}
import { profile, projects, experiences, skills, education } from './data/profile';

function useTunisTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Africa/Tunis',
          hour: '2-digit',
          minute: '2-digit',
        }),
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export default function App() {
  const tunisTime = useTunisTime();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="min-h-screen bg-[#fbfaf6] text-[#11110f] selection:bg-[#0a3871] selection:text-white antialiased overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap');
        body { font-family: 'Geist', system-ui, sans-serif; }
        .serif { font-family: 'Instrument Serif', serif; }
        .mono { font-family: 'Geist Mono', monospace; }
      `}</style>

      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[2px] bg-[#0a3871] origin-left z-[100]" />

      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-[#11110f]/10 bg-[#fbfaf6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="mono text-[11px] font-medium uppercase tracking-[0.2em] flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#0a3871] animate-pulse" />
            {profile.name}
          </a>
          <nav className="flex items-center gap-5 text-[13px]">
            <a href="#projects" className="hover:text-[#0a3871] transition-colors">Projects</a>
            <a href="#experience" className="hover:text-[#0a3871] transition-colors">Experience</a>
            <a href="#skills" className="hover:text-[#0a3871] transition-colors">Skills</a>
            <a href="#contact" className="hover:text-[#0a3871] transition-colors">Contact</a>
            <span className="mono hidden md:inline text-[10px] text-[#6b7280]">TUN {tunisTime}</span>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative border-b border-[#11110f]/10 px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <motion.p {...fadeUp} className="mono text-[11px] uppercase tracking-[0.22em] text-[#0a3871]">
            {profile.location} · Available for Data Engineer roles
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="serif mt-5 text-[clamp(3.4rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.04em]"
          >
            {profile.name.split(' ').slice(0, 2).join(' ')}
            <br />
            <span className="italic text-[#0a3871]">{profile.name.split(' ').slice(2).join(' ')}</span>
          </motion.h1>
          <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }} className="mt-6 text-xl font-medium text-[#0a3871]">
            {profile.role} — Python · SQL · PostgreSQL · Docker · ETL/ELT
          </motion.p>
          <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.22 }} className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-[#4b5563]">
            {profile.summary}
          </motion.p>

          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.3 }} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-[#0a3871] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#082a56] transition-colors">
              Explore projects <ArrowDown size={15} />
            </a>
            <a href={profile.links.cv} download className="inline-flex items-center gap-2 rounded-full border border-[#11110f]/20 px-6 py-3 text-[13px] font-medium hover:border-[#0a3871] hover:text-[#0a3871] transition-colors">
              <Download size={15} /> Download CV
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#11110f]/20 px-5 py-3 text-[13px] hover:border-[#0a3871] hover:text-[#0a3871] transition-colors">
              <GithubIcon size={15} /> GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#11110f]/20 px-5 py-3 text-[13px] hover:border-[#0a3871] hover:text-[#0a3871] transition-colors">
              <LinkedinIcon size={15} /> LinkedIn
            </a>
          </motion.div>

          <div className="mono mt-12 grid grid-cols-2 gap-4 border-t border-[#11110f]/10 pt-6 text-[11px] text-[#6b7280] md:grid-cols-4">
            <div><span className="block text-[#11110f] font-semibold">3</span> Verified projects</div>
            <div><span className="block text-[#11110f] font-semibold">3</span> Live interactive reports / demos</div>
            <div><span className="block text-[#11110f] font-semibold">4</span> Data & software internships</div>
            <div><span className="block text-[#11110f] font-semibold">8,928</span> Hourly telemetry records ingested</div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-b border-[#11110f]/10 bg-[#f3f0e8] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.p {...fadeUp} className="mono text-[11px] uppercase tracking-[0.2em] text-[#8b826f]">01 / Featured work</motion.p>
          <motion.h2 {...fadeUp} className="serif mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.03em]">
            Projects with proof.
          </motion.h2>
          <p className="mt-4 max-w-[60ch] text-[14px] leading-relaxed text-[#686255]">
            Every project below has a public repository, automated tests, measured results, and a live report or demo. No invented metrics.
          </p>

          <div className="mt-12 space-y-8">
            {projects.map((p) => (
              <motion.article
                key={p.n}
                {...fadeUp}
                className="rounded-2xl border border-[#11110f]/10 bg-[#fbfaf6] p-7 md:p-9 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="mono text-[10px] tracking-[0.2em] text-[#8b826f]">{p.n} / {p.year}</span>
                    <h3 className="serif mt-1 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-tight tracking-[-0.02em]">
                      {p.title} <span className="italic text-[#0a3871]">— {p.tagline}</span>
                    </h3>
                  </div>
                  <div className="rounded-xl bg-[#eef4fb] px-5 py-3 text-right">
                    <div className="serif text-3xl text-[#0a3871] leading-none">{p.metric}</div>
                    <div className="mono mt-1 text-[10px] text-[#4b5563]">{p.metricLabel}</div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="mono rounded-full border border-[#11110f]/12 px-3 py-1 text-[10px] text-[#4b5563]">{s}</span>
                  ))}
                </div>

                <ul className="mt-5 space-y-2.5 text-[14px] leading-relaxed text-[#374151]">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#0a3871]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mono mt-6 flex flex-wrap gap-3 border-t border-[#11110f]/10 pt-5 text-[11px]">
                  <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#11110f] px-4 py-2 text-white hover:bg-[#0a3871] transition-colors">
                    <GithubIcon size={13} /> View repository <ArrowUpRight size={12} />
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-[#0a3871]/30 px-4 py-2 text-[#0a3871] hover:bg-[#0a3871] hover:text-white transition-colors">
                      <ExternalLink size={13} /> {p.demoLabel} <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-b border-[#11110f]/10 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.p {...fadeUp} className="mono text-[11px] uppercase tracking-[0.2em] text-[#8b826f]">02 / Experience</motion.p>
          <motion.h2 {...fadeUp} className="serif mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.03em]">
            Where I've shipped.
          </motion.h2>
          <div className="mt-10 divide-y divide-[#11110f]/10 border-y border-[#11110f]/10">
            {experiences.map((e) => (
              <div key={`${e.company}-${e.time}`} className="grid gap-4 py-7 md:grid-cols-[1fr_2fr] md:gap-10">
                <div>
                  <h3 className="serif text-2xl tracking-tight">{e.company}</h3>
                  <p className="mt-1 text-[13px] font-medium text-[#0a3871]">{e.role}</p>
                  <p className="mono mt-2 text-[11px] text-[#6b7280]">{e.place} · {e.time}</p>
                </div>
                <ul className="space-y-2 text-[14px] leading-relaxed text-[#374151]">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#0a3871]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Education */}
      <section id="skills" className="border-b border-[#11110f]/10 bg-[#f3f0e8] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <motion.p {...fadeUp} className="mono text-[11px] uppercase tracking-[0.2em] text-[#8b826f]">03 / Toolkit</motion.p>
            <motion.h2 {...fadeUp} className="serif mt-3 text-[clamp(2.4rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em]">
              Skills
            </motion.h2>
            <div className="mt-8 space-y-6">
              {skills.map((group) => (
                <div key={group.cat} className="border-t border-[#11110f]/10 pt-4">
                  <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#8b826f]">{group.cat}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full bg-[#fbfaf6] border border-[#11110f]/10 px-3 py-1 text-[12px] text-[#374151]">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <motion.p {...fadeUp} className="mono text-[11px] uppercase tracking-[0.2em] text-[#8b826f]">04 / Education</motion.p>
            <div className="mt-8 rounded-2xl border border-[#11110f]/10 bg-[#fbfaf6] p-7">
              <BookOpen size={20} className="text-[#0a3871]" />
              <h3 className="serif mt-4 text-2xl leading-tight">{education.institution}</h3>
              <p className="mono mt-2 text-[11px] text-[#6b7280]">{education.place}</p>
              <div className="mt-6 space-y-4 border-t border-[#11110f]/10 pt-5">
                {education.degrees.map((d) => (
                  <div key={d.title}>
                    <p className="text-[14px] font-medium">{d.title}</p>
                    <p className="mono mt-1 text-[10px] text-[#6b7280]">{d.time}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-[#11110f]/10 bg-[#fbfaf6] p-7">
              <Terminal size={20} className="text-[#0a3871]" />
              <p className="mono mt-4 text-[10px] uppercase tracking-[0.18em] text-[#8b826f]">How this site works</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#4b5563]">
                All project numbers come from committed run reports and live reports on GitHub Pages — the same verified dataset used in my CV.
              </p>
              <a href={profile.links.cv} download className="mono mt-4 inline-flex items-center gap-2 text-[11px] text-[#0a3871] hover:underline">
                <Download size={13} /> Download the one-page CV (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#0a3871] px-6 py-20 text-white md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mono text-[11px] uppercase tracking-[0.2em] text-white/60">05 / Get in touch</p>
          <h2 className="serif mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.03em]">
            Let's build something reliable.
          </h2>
          <div className="mono mt-10 flex flex-wrap gap-3 text-[12px]">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[#0a3871] font-medium hover:bg-white/90 transition-colors">
              <Mail size={15} /> {profile.email}
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 hover:bg-white/10 transition-colors">
              <GithubIcon size={15} /> github.com/KhayredineG
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 hover:bg-white/10 transition-colors">
              <LinkedinIcon size={15} /> LinkedIn
            </a>
            <a href={profile.links.cv} download className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 hover:bg-white/10 transition-colors">
              <Download size={15} /> CV (PDF)
            </a>
          </div>
          <div className="mono mt-12 flex flex-wrap justify-between gap-3 border-t border-white/20 pt-6 text-[10px] text-white/60">
            <span>{profile.name} · {profile.location} · {profile.phone}</span>
            <span>© 2026 · Built with React, Vite & Tailwind</span>
          </div>
        </div>
      </section>
    </div>
  );
}
