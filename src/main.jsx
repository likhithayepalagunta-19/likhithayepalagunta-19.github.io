
import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, BrainCircuit, Database,
  Code2, BookOpen, Award, BriefcaseBusiness, ExternalLink, Layers3,
  GitBranch, ChevronRight
} from 'lucide-react'
import './styles.css'

const RESUME_URL = '/Resume_27.pdf'

const projects = [
  {
    n: '01', name: 'TimeGuard AI', category: 'APPLIED MACHINE LEARNING',
    summary: 'Uncertainty-aware predictive maintenance and failure-mode diagnostics from industrial sensor streams.',
    detail: 'Built a complete ML workflow using NASA C-MAPSS turbofan telemetry and UCI AI4I data. Quantile RUL models, split-conformal intervals and local TreeSHAP explanations feed a FastAPI inference service.',
    stack: ['Python', 'Pandas', 'scikit-learn', 'SHAP', 'FastAPI', 'GitHub Actions'],
    metric: '84%', metricLabel: 'empirical test coverage',
    note: '90% nominal target; evaluated on 100 test engines. Risk-asymmetric threshold reduced late RUL overestimates from 65% to 28%.',
    url: 'https://github.com/likhithayepalagunta-19/TimeGuardAI'
  },
  {
    n: '02', name: 'Vantage', category: 'DATA ENGINEERING · BACKEND',
    summary: 'A zero-entry campus recruitment platform with automated T-Sheet ingestion and reconciliation.',
    detail: 'Co-engineered the ingestion pipeline, parsing and normalization, PostgreSQL data model, SQLAlchemy models and Flask APIs. The work also supported an accepted IEEE SPAC 2026 research paper.',
    stack: ['Python', 'Pandas', 'Flask', 'PostgreSQL', 'Redis', 'JWT'],
    metric: '426', metricLabel: 'student records mapped',
    note: 'The resume reports 99.3% mapping accuracy. Likhitha’s contributions include ingestion, backend APIs, testing, debugging and research writing.',
    url: 'https://github.com/24f2007401/Vantage'
  },
  {
    n: '03', name: 'SemiRestore', category: 'COMPUTER VISION · PLATFORM',
    summary: 'An AI-assisted semiconductor SEM image restoration service and inspection workspace.',
    detail: 'Collaborated on the FastAPI service layer, secure upload validation, model-service integration, dashboard workflows, Docker/Compose packaging, observability and automated testing.',
    stack: ['Python', 'FastAPI', 'Docker', 'Prometheus', 'TypeScript', 'GitHub Actions'],
    metric: 'E2E', metricLabel: 'service integration',
    note: 'Collaborative project. Contributions focused on platform, API, dashboard, deployment, observability and quality engineering—not model architecture or training.',
    url: 'https://github.com/24f2007401/SemiRestore'
  },
  {
    n: '04', name: 'HeavyLink', category: 'FULL-STACK · HACKATHON',
    summary: 'A smart heavy-equipment rental and fleet-management prototype.',
    detail: 'Co-developed a multi-interface concept connecting owners, operators and contractors through fleet monitoring, operator onboarding, equipment discovery and rental workflows.',
    stack: ['JavaScript', 'HTML', 'CSS', 'SQL', 'Leaflet', 'Chart.js'],
    metric: '3', metricLabel: 'connected interfaces',
    note: 'Hackathon project at IIIT Hyderabad, collaboratively developed. Hardware telemetry and payment flows are presented as prototype demonstrations.',
    url: 'https://github.com/akhileshkancharla/Heavy-Link'
  }
]

const nav = [
  ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['research', 'Research'], ['experience', 'Leadership'],
  ['achievements', 'Achievements'], ['education', 'Education']
]

function App() {
  const [active, setActive] = React.useState('about')
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55% 0px' })

    nav.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const go = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <div className="shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="side-top">
          <a className="monogram" href="#about" onClick={e => {
            e.preventDefault()
            go('about')
          }}>LY<span>.</span></a>
          <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={19}/>
          </button>
        </div>

        <div className="side-identity">
          <div className="eyebrow"><span className="live-dot"/> AVAILABLE FOR INTERNSHIPS</div>
          <h2>Likhitha<br/>Yepalagunta</h2>
          <p>Computer Science Undergraduate<br/>Applied ML · Backend Engineering</p>
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          <span className="nav-caption">PORTFOLIO</span>
          {nav.map(([id, label], i) => (
            <button key={id} className={active === id ? 'active' : ''} onClick={() => go(id)}>
              <span className="nav-index">0{i + 1}</span>{label}<ChevronRight size={14}/>
            </button>
          ))}
        </nav>

        <div className="side-bottom">
          <div className="socials">
            <a href="https://github.com/likhithayepalagunta-19" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
            <a href="https://www.linkedin.com/in/likhitha-yepalagunta-126a1a342" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
            <a href="mailto:likhitha.yepalagunta@gmail.com" aria-label="Email"><Mail size={17}/></a>
          </div>
          <span className="copyright">© 2026 · HYDERABAD, INDIA</span>
        </div>
      </aside>

      <main className="main">
        <header className="mobile-header">
          <a className="monogram" href="#about">LY<span>.</span></a>
          <button onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu/></button>
        </header>

        <section id="about" className="hero section">
          <div className="hero-grid"/>
          <div className="section-kicker"><span>01 / INTRODUCTION</span><i/></div>

          <div className="hero-content">
            <p className="overline">HELLO, WORLD. I'M</p>
            <h1>Likhitha<br/><span>Yepalagunta.</span></h1>
            <h3>Computer Science Undergraduate <b>·</b> Applied ML & AI Systems</h3>
            <p className="hero-copy">
              I build practical machine learning systems, data pipelines and backend services — turning research ideas into reliable, measurable software.
            </p>

            <div className="hero-actions">
              <button className="primary-btn" onClick={() => go('projects')}>
                Explore my work <ArrowUpRight size={16}/>
              </button>

              <a className="text-btn" href={RESUME_URL} download="Likhitha_Yepalagunta_Resume.pdf">
                Download Resume <ArrowUpRight size={15}/>
              </a>

              <a className="text-btn" href="mailto:likhitha.yepalagunta@gmail.com">
                Get in touch <ArrowUpRight size={15}/>
              </a>
            </div>

            <div className="hero-stats">
              <div><strong>9.02<span>/10</span></strong><small>ACADEMIC CGPA</small></div>
              <div><strong>01</strong><small>ACCEPTED IEEE PAPER</small></div>
              <div><strong>04</strong><small>FEATURED PROJECTS</small></div>
            </div>
          </div>

          <div className="hero-orbit" aria-hidden="true">
            <div className="orbit-ring ring-one"/>
            <div className="orbit-ring ring-two"/>
            <div className="orbit-core">
              <BrainCircuit size={42}/>
              <span>BUILD<br/>·<br/>LEARN<br/>·<br/>ITERATE</span>
            </div>
            <span className="orbit-tag tag-a">ML / AI</span>
            <span className="orbit-tag tag-b">BACKEND</span>
            <span className="orbit-tag tag-c">DATA</span>
          </div>

          <div className="scroll-hint"><span/> SCROLL TO EXPLORE</div>
        </section>

        <section id="skills" className="section content-section">
          <div className="section-kicker"><span>02 / CAPABILITIES</span><i/></div>
          <div className="section-heading">
            <div><p className="overline">WHAT I WORK WITH</p><h2>Technical <em>toolkit.</em></h2></div>
            <p className="section-intro">A practical set of tools for building, evaluating and shipping data-driven applications.</p>
          </div>
          <div className="skill-grid">
            <Skill icon={<BrainCircuit/>} title="Machine Learning & Data" items="Python · scikit-learn · Pandas · SHAP · Quantile Regression · Conformal Prediction · LLM Evaluation"/>
            <Skill icon={<Database/>} title="Backend & Data Systems" items="FastAPI · Flask · Django · Node.js · REST APIs · PostgreSQL · Redis · MongoDB · Prisma"/>
            <Skill icon={<Code2/>} title="Frontend & Visualization" items="React.js · JavaScript · Tailwind CSS · HTML · CSS · Chart.js · D3.js"/>
            <Skill icon={<Layers3/>} title="Engineering & Tooling" items="Docker · Git · GitHub · GitHub Actions · Jenkins · Tableau · JWT / RBAC"/>
          </div>
          <div className="language-strip">
            <span>LANGUAGES</span><b>Python</b><b>Java</b><b>JavaScript</b><b>C</b><b>SQL</b>
          </div>
        </section>

        <section id="projects" className="section content-section">
          <div className="section-kicker"><span>03 / SELECTED WORK</span><i/></div>
          <div className="section-heading">
            <div><p className="overline">FROM CONCEPT TO IMPLEMENTATION</p><h2>Featured <em>projects.</em></h2></div>
            <p className="section-intro">A selection of ML, backend and full-stack work. Collaborative contributions are identified transparently.</p>
          </div>
          <div className="project-list">
            {projects.map(p => (
              <article className="project-card" key={p.n}>
                <div className="project-top">
                  <span className="project-number">{p.n}</span>
                  <span className="project-category">{p.category}</span>
                  <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} repository`}>
                    <ArrowUpRight size={19}/>
                  </a>
                </div>
                <div className="project-body">
                  <div>
                    <h3>{p.name}</h3>
                    <p className="project-summary">{p.summary}</p>
                    <p className="project-detail">{p.detail}</p>
                    <div className="tag-row">
                      {p.stack.map(t => <span key={t}>{t}</span>)}
                    </div>
                  </div>
                  <div className="project-metric">
                    <strong>{p.metric}</strong><span>{p.metricLabel}</span>
                  </div>
                </div>
                <p className="project-note"><span>↳</span> {p.note}</p>
                <a className="repo-link" href={p.url} target="_blank" rel="noreferrer">
                  VIEW REPOSITORY <ExternalLink size={13}/>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="section content-section">
          <div className="section-kicker"><span>04 / RESEARCH</span><i/></div>
          <div className="section-heading">
            <div><p className="overline">RESEARCH & PUBLICATION</p><h2>Evidence-led <em>engineering.</em></h2></div>
          </div>
          <article className="research-card">
            <div className="research-icon"><BookOpen size={25}/></div>
            <div className="research-content">
              <span className="status-label"><span className="live-dot"/> ACCEPTED · IEEE SPAC 2026</span>
              <h3>Automated T-Sheet Ingestion and Reconciliation Pipeline: Eliminating Data Integrity Gaps in Campus Recruitment Systems</h3>
              <p className="paper-meta">Paper ID: 82 <span>·</span> Jointly authored research</p>
              <p>Investigates deterministic spreadsheet ingestion, schema resolution, normalization and conflict reconciliation for campus recruitment data. The evaluation compares deterministic processing with LLM-based approaches across cleaned and noisy workbooks, highlighting why high field-level scores can conceal record-level integrity failures.</p>
              <div className="research-facts">
                <div><strong>31,197</strong><small>LLM EVALUATION INSTANCES</small></div>
                <div><strong>74,651</strong><small>SCALABILITY CORPUS RECORDS</small></div>
                <div><strong>0%</strong><small>EXACT ACCURACY ON NOISY LLM INPUTS IN REPORTED TEST</small></div>
              </div>
              <p className="fine-print">Co-authored with the Vantage research team. Paper is described as accepted; publication status is not implied.</p>
            </div>
          </article>
        </section>

        <section id="experience" className="section content-section">
          <div className="section-kicker"><span>05 / LEADERSHIP</span><i/></div>
          <div className="section-heading">
            <div><p className="overline">COMMUNITY & CONTRIBUTION</p><h2>Beyond the <em>code.</em></h2></div>
          </div>
          <div className="leadership-card">
            <div className="lead-icon"><BriefcaseBusiness size={24}/></div>
            <div>
              <span className="project-category">2026 — 2027 · MGIT</span>
              <h3>General Secretary, Core Team</h3>
              <p className="lead-org">AWS Student Builder Community · Mahatma Gandhi Institute of Technology</p>
              <p>Supporting a student developer community focused on hands-on cloud learning, technical collaboration and builder-led activities.</p>
            </div>
            <div className="lead-mark">AWS<br/>SB</div>
          </div>
          <div className="leadership-card compact">
            <div className="lead-icon"><GitBranch size={22}/></div>
            <div>
              <span className="project-category">COMMUNITY</span>
              <h3>Active Member</h3>
              <p className="lead-org">E-Cell MGIT</p>
            </div>
          </div>
        </section>

        <section id="achievements" className="section content-section">
          <div className="section-kicker"><span>06 / RECOGNITION</span><i/></div>
          <div className="section-heading">
            <div><p className="overline">MILESTONES</p><h2>Recognition & <em>impact.</em></h2></div>
          </div>
          <div className="achievement-grid">
            <Achievement title="First Runner-Up" event="Bharat TechFusion 2K26" detail="National-level 36-hour hackathon · Team DevDuo"/>
            <Achievement title="27th Place · 500+ teams" event="AI Innovation Hackathon 2026" detail="Women in AI Research, Innovation & Entrepreneurship · Certificate of Merit"/>
            <Achievement title="National Finalist" event="Youth Speak Ideathon 2026" detail="MGIT to IIIT Hyderabad finals · 36-hour event"/>
            <Achievement title="Finalist" event="IIT Hyderabad Ideathon" detail="National ideathon finalist"/>
            <Achievement title="National Delegate" event="Aptus Technologies" detail="All India Career Summit"/>
            <Achievement title="Certifications" event="Cisco · Generative AI · TCS iON" detail="Cisco Networking Academy, Generative AI Foundations and AI For All"/>
          </div>
        </section>

        <section id="education" className="section content-section">
          <div className="section-kicker"><span>07 / EDUCATION</span><i/></div>
          <div className="section-heading">
            <div><p className="overline">ACADEMIC FOUNDATION</p><h2>Learning by <em>building.</em></h2></div>
          </div>
          <div className="education-list">
            <Education year="2024 — PRESENT" degree="B.Tech · Computer Science & Engineering" school="Mahatma Gandhi Institute of Technology (MGIT)" score="9.02 / 10.0"/>
            <Education year="2022 — 2024" degree="Intermediate" school="Sri Chaitanya Junior College · TSBIE" score="96.3%"/>
            <Education year="2011 — 2022" degree="SSC" school="Sri Chaitanya Techno Curriculum / Triveni Talent School" score="9.7 / 10.0"/>
          </div>
          <div className="interests">
            <span>INTERESTS</span>
            <p>Hackathons · Machine Learning · Project-based Learning · Explainable AI</p>
            <span>LANGUAGES</span>
            <p>English · Telugu · Hindi · Kannada</p>
          </div>
        </section>

        <footer className="footer">
          <div className="section-kicker"><span>LET'S CONNECT</span><i/></div>
          <h2>Have a problem<br/>worth <em>solving?</em></h2>
          <p>I'm interested in engineering internships and opportunities to build useful, reliable technology with curious teams.</p>
          <div className="footer-links">
            <a href="mailto:likhitha.yepalagunta@gmail.com"><Mail size={16}/> Email me <ArrowUpRight size={14}/></a>
            <a href="https://www.linkedin.com/in/likhitha-yepalagunta-126a1a342" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={14}/></a>
            <a href="https://github.com/likhithayepalagunta-19" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a>
          </div>
          <div className="footer-bottom">
            <span>DESIGNED & BUILT WITH INTENTION.</span>
            <span>© 2026 LIKHITHA YEPALAGUNTA</span>
          </div>
        </footer>
      </main>
    </div>
  )
}

function Skill({icon, title, items}) {
  return <article className="skill-card"><div className="skill-icon">{icon}</div><h3>{title}</h3><p>{items}</p></article>
}

function Achievement({title, event, detail}) {
  return <article className="achievement-card"><Award size={18}/><h3>{title}</h3><strong>{event}</strong><p>{detail}</p></article>
}

function Education({year, degree, school, score}) {
  return <article className="education-row"><div className="edu-year">{year}</div><div className="edu-main"><h3>{degree}</h3><p>{school}</p></div><strong className="edu-score">{score}</strong></article>
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App/></React.StrictMode>
)
