/** Single source of truth for the portfolio site.
 *  Every claim is backed by ../phase1-verified.json and the CV (CV/Mohamed_Khayredine_Gabsi.tex).
 */

export const profile = {
  name: 'Mohamed Khayredine Gabsi',
  role: 'Data Engineer',
  headline: 'Reliable pipelines, modeled warehouses, measurable analytics.',
  summary:
    'I build idempotent ETL pipelines, layered PostgreSQL warehouses, and decision-ready analytics. My work combines production-minded data engineering with verified, reproducible projects — each with tests, measured results, and a live interactive report.',
  location: 'Tunis, Tunisia',
  phone: '+216 55 084 490',
  email: 'khayredinegabsi@gmail.com',
  links: {
    github: 'https://github.com/KhayredineG',
    linkedin: 'https://linkedin.com/in/khayredine-gabsi',
    website: 'https://www.khayredine.is-a.dev',
    cv: './Mohamed_Khayredine_Gabsi_CV.pdf',
  },
};

export type Project = {
  n: string;
  title: string;
  year: string;
  tagline: string;
  stack: string[];
  metric: string;
  metricLabel: string;
  highlights: string[];
  repo: string;
  demo?: string;
  demoLabel?: string;
};

export const projects: Project[] = [
  {
    n: '01',
    title: 'FieldOps ETL',
    year: '2026',
    tagline: 'Automated Site Telemetry Pipeline',
    stack: ['Python', 'PostgreSQL 16', 'Docker Compose', 'SQLAlchemy', 'APScheduler', 'pytest'],
    metric: '8,928',
    metricLabel: 'hourly records ingested · 0 duplicates on rerun',
    highlights: [
      'Idempotent batch ingestion from Open-Meteo across 4 Tunisian sites (92-day window, 31 chunks) into layered raw → stg → mart PostgreSQL views.',
      '6 automated data-quality checks (6/6 passing: uniqueness, null/range, 48h freshness, aggregation consistency) with scheduled runs and measured JSON reports.',
      'First batch 45.8 s; repeat run inserted 0 rows and updated 8,928 — verified end-to-end via Docker Compose and GitHub Actions.',
    ],
    repo: 'https://github.com/KhayredineG/fieldops-etl',
    demo: 'https://khayredineg.github.io/fieldops-etl/',
    demoLabel: 'Live pipeline report',
  },
  {
    n: '02',
    title: 'RevWave',
    year: '2025',
    tagline: 'Retail Sales Analysis & Demand Forecasting',
    stack: ['Python', 'Pandas', 'statsmodels', 'Plotly', 'pytest', 'GitHub Pages'],
    metric: '−10.9%',
    metricLabel: 'holdout RMSE vs seasonal-naive baseline',
    highlights: [
      'Reproducible forecasting benchmark over the Kaggle Store Sales dataset (3.05M rows); evaluated SARIMA, Holt-Winters and a seasonal-naive baseline on a 338-day holdout.',
      'SARIMA (1,1,1)(0,1,1,7) cut RMSE by 10.9% (590.35 vs 662.78) and MAE by 22.2% (371.96 vs 478.17) for store 1 / GROCERY I.',
      'Interactive GitHub Pages report generated from committed metrics, with CI verifying unit tests, evaluation and report generation.',
    ],
    repo: 'https://github.com/KhayredineG/rev_wave',
    demo: 'https://khayredineg.github.io/rev_wave/',
    demoLabel: 'Live interactive report',
  },
  {
    n: '03',
    title: 'MovieMind',
    year: '2026',
    tagline: 'Content-Based Recommendation Engine & REST API',
    stack: ['Python', 'scikit-learn', 'Express', 'React 19', 'TypeScript', 'TMDB'],
    metric: '9,742',
    metricLabel: 'MovieLens films ranked by TF-IDF cosine similarity',
    highlights: [
      'TF-IDF + L2-normalized cosine similarity engine over 6,047 terms, served through an Express REST API and Vercel serverless function, with an in-browser fallback for the live demo.',
      'Leave-one-out evaluation on 608 users: hybrid ranking reached 83.39% Hit@10 vs 82.73% popularity baseline; pure cosine mode serves similarity discovery.',
      'Measured API latency 28.3 ms p95 over 200 local requests (0 errors); 5 Node + 3 Python tests and CI on every push.',
    ],
    repo: 'https://github.com/KhayredineG/MovieMind',
    demo: 'https://khayredineg.github.io/MovieMind/',
    demoLabel: 'Live demo',
  },
];

export type Experience = {
  role: string;
  company: string;
  place: string;
  time: string;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    role: 'Data Analyst & Software Developer (Bachelor End-of-Studies Internship)',
    company: 'Salakta Fiber Optics Solutions',
    place: 'Tunis, Tunisia',
    time: 'Jan 2025 — May 2025',
    bullets: [
      'Built an automated Python tracking pipeline analyzing technician logs for site-assignment planning; designed normalized PostgreSQL schemas for field telemetry ingestion.',
      'Developed executive dashboards with Next.js and Tailwind CSS for deployment metrics.',
    ],
  },
  {
    role: 'Cybersecurity & Systems Intern',
    company: 'SIBTEL',
    place: 'Tunis, Tunisia',
    time: 'Jul 2024 — Aug 2024',
    bullets: [
      'Ingested and analyzed raw network event and syslog files to identify perimeter vulnerabilities and anomalies.',
      'Produced structured technical risk-assessment reports and protocol guidelines from log insights.',
    ],
  },
  {
    role: 'Data Analyst',
    company: 'CIN Group',
    place: 'Tunis, Tunisia',
    time: 'Sep 2022 — Jan 2023',
    bullets: [
      'Cleaned and aggregated multi-source macroeconomic datasets across the Tunisian financial market for investment analytics.',
      'Built automated Power BI KPI dashboards on underlying data models and integrated transformed analytical data into a production React interface.',
    ],
  },
  {
    role: 'Junior Web Developer (Internship)',
    company: 'Smart Kokusai',
    place: 'Tunis, Tunisia',
    time: 'Jul 2022 — Aug 2022',
    bullets: [
      'Developed full-stack modules using React.js and PostgreSQL, writing performant SQL queries and executing schema migrations.',
    ],
  },
];

export const skills = [
  { cat: 'LANGUAGES', items: ['Python', 'SQL', 'TypeScript / JavaScript', 'Bash / Linux'] },
  {
    cat: 'DATA ENGINEERING & ETL',
    items: ['PostgreSQL 16', 'Docker Compose', 'SQLAlchemy', 'REST APIs', 'Batch / ELT', 'Schema Design', 'Data Quality Gates', 'APScheduler', 'Pandas', 'NumPy'],
  },
  {
    cat: 'ANALYTICS & ML',
    items: ['statsmodels', 'scikit-learn', 'TF-IDF', 'Cosine Similarity', 'SARIMA', 'Holt-Winters', 'EDA', 'Power BI', 'Matplotlib', 'Plotly'],
  },
  { cat: 'WEB & TOOLING', items: ['React', 'Next.js', 'Express.js', 'Tailwind CSS', 'Git / GitHub', 'pytest', 'GitHub Actions'] },
  { cat: 'SPOKEN', items: ['Arabic (Native)', 'English (C2)', 'French (B2)'] },
];

export const education = {
  institution: 'Faculté des Sciences de Tunis (FST) — Université de Tunis El Manar',
  place: 'Tunis, Tunisia',
  degrees: [
    { title: 'Master of Science in Network Systems and Telecommunications', time: 'Sep 2025 — Jun 2027 (Expected)' },
    { title: 'Bachelor of Science in Information Technology', time: 'Sep 2022 — Jun 2025' },
  ],
};
