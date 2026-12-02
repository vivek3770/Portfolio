import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Shield,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
} from './components/Icons';
import './index.css';
import StarBackground from './components/StarBackground';
import Chatbot from './components/Chatbot';
import { Github, Linkedin } from './components/BrandIcons';
import {
  ACHIEVEMENTS,
  CERT_GROUPS,
  EDUCATION,
  EXPERIENCE,
  HERO_METRICS,
  HERO_ROLES,
  LINKS,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  SKILL_CATEGORIES,
  TERMINAL_TABS,
} from './data/portfolioData';

const SI = (slug, hex = '94a3b8') => `https://cdn.simpleicons.org/${slug}/${hex}`;

const NAV_SECTIONS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

// ==========================================
// CUSTOM HOOKS
// ==========================================
const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

const useTypewriter = (texts, speed = 55, pause = 2200) => {
  const [display, setDisplay] = useState('');
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    let timer;
    if (!deleting && charIdx < current.length) {
      timer = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timer = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setIdx((i) => (i + 1) % texts.length);
    }
    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timer);
  }, [charIdx, deleting, idx, texts, speed, pause]);

  return display;
};

const useCardSpotlight = () => {
  useEffect(() => {
    const handleMove = (e) => {
      const card = e.target.closest('.card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', handleMove, { passive: true });
    return () => document.removeEventListener('pointermove', handleMove);
  }, []);
};

// ==========================================
// NAVIGATION
// ==========================================
const Nav = ({ activeSection, scrollTo }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    scrollTo(id);
  };

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <div
            className="nav-logo"
            onClick={() => {
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="nav-logo-icon">{PROFILE.initials}</div>
            <span>{PROFILE.name}</span>
          </div>

          <ul className="nav-links">
            {NAV_SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={activeSection === s.id ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(s.id);
                  }}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline nav-cta">
              Connect <ArrowUpRight size={14} />
            </a>
            <button
              className="nav-mobile-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-drawer">
          {NAV_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={activeSection === s.id ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(s.id);
              }}
            >
              {s.label}
            </a>
          ))}
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
            style={{ marginTop: 8 }}
          >
            Connect on LinkedIn <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </>
  );
};

// ==========================================
// HERO
// ==========================================
const Hero = ({ scrollTo }) => {
  const typedRole = useTypewriter(HERO_ROLES);
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleStageMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: (-y * 9).toFixed(2), ry: (x * 9).toFixed(2) });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const accentMap = {
    cyan: 'var(--cyan)',
    gold: 'var(--gold)',
    emerald: 'var(--emerald)',
    violet: 'var(--violet)',
  };

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-inner">
          <div>
            <div className="hero-status">
              <span className="hero-status-dot" />
              {PROFILE.availability}
            </div>

            <h1 className="hero-name">
              Building{' '}
              <span className="hero-name-gradient">Agentic AI</span>
              <br />
              &amp; Intelligent Systems
            </h1>

            <div className="hero-role-row">
              <span>{`> ${typedRole}`}</span>
              <span className="hero-cursor" aria-hidden="true" />
            </div>

            <p className="hero-desc">{PROFILE.summary}</p>

            <div className="hero-actions">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('projects');
                }}
              >
                <Code2 size={16} />
                Explore Projects
              </a>
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
              >
                <Mail size={16} />
                Get In Touch
              </a>
            </div>

            <div className="hero-socials">
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="social-link" title="GitHub">
                <Github size={18} />
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="social-link" title="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={LINKS.leetcode} target="_blank" rel="noreferrer" className="social-link" title="LeetCode">
                <img
                  src={SI('leetcode', '38bdf8')}
                  alt="LeetCode"
                  style={{ width: 18, height: 18 }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </a>
              <a href={LINKS.codechef} target="_blank" rel="noreferrer" className="social-link" title="CodeChef">
                <img
                  src={SI('codechef', '34d399')}
                  alt="CodeChef"
                  style={{ width: 18, height: 18 }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </a>
              <a href={LINKS.huggingface} target="_blank" rel="noreferrer" className="social-link" title="Hugging Face">
                <img
                  src={SI('huggingface', 'fbbf24')}
                  alt="Hugging Face"
                  style={{ width: 18, height: 18 }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </a>
              <a href={LINKS.email} className="social-link" title="Email Vivek">
                <Mail size={18} />
              </a>
            </div>

            <div className="hero-metrics">
              {HERO_METRICS.map((m) => (
                <div key={m.label} className="hero-metric-card">
                  <div className="hero-metric-val" style={{ color: accentMap[m.accent] }}>
                    {m.value}
                  </div>
                  <div className="hero-metric-lbl">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Studio Editorial Portrait */}
          <div className="hero-visual">
            <div
              ref={stageRef}
              className="portrait-stage"
              onMouseMove={handleStageMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className="portrait-aura" />

              <div className="portrait-floating-pill top-right">
                <div className="floating-pill-val" style={{ color: 'var(--cyan)' }}>
                  61.44% AUC
                </div>
                <div className="floating-pill-sub">CodeBERT + RAG</div>
              </div>

              <div className="portrait-floating-pill mid-left">
                <div className="floating-pill-val" style={{ color: 'var(--violet)' }}>
                  5 Agents
                </div>
                <div className="floating-pill-sub">LangGraph Orchestration</div>
              </div>

              <div className="portrait-frame">
                <div className="portrait-inner">
                  <img src="/assets/me.jpeg" alt="Vivek Kumar portrait" className="portrait-img" />
                  <div className="portrait-vignette" />
                  <span className="portrait-reticle tl" />
                  <span className="portrait-reticle tr" />
                  <span className="portrait-reticle bl" />
                  <span className="portrait-reticle br" />
                  <div className="portrait-caption">
                    <div>
                      <div className="portrait-caption-name">Vivek Kumar</div>
                      <div className="portrait-caption-loc">Delhi NCR · Class of 2027</div>
                    </div>
                    <Sparkles size={16} color="#38bdf8" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// ABOUT & PUBLICATION SPOTLIGHT
// ==========================================
const About = () => {
  const [activeTab, setActiveTab] = useState('profile.ts');
  const lines = TERMINAL_TABS[activeTab];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <BookOpen size={13} /> Research &amp; About
          </div>
          <h2 className="section-title">
            Engineering Intelligence <span>End-to-End</span>
          </h2>
          <p className="section-subtitle">
            Bridging leakage-free ML research with stateful multi-agent orchestration and production FastAPI services.
          </p>
        </div>

        {/* Accepted Conference Paper Spotlight */}
        <div className="card publication-card reveal" style={{ marginTop: 0, marginBottom: 24 }}>
          <div className="pub-top">
            <span className="pub-badge">
              <Award size={13} /> {PUBLICATION.badge}
            </span>
            <span className="pub-status">{PUBLICATION.status}</span>
          </div>
          <h3 className="pub-title">{PUBLICATION.title}</h3>
          <div className="pub-authors">{PUBLICATION.authors}</div>
          <p className="pub-summary">{PUBLICATION.summary}</p>
          <div className="pub-metrics-row">
            {PUBLICATION.highlights.map((h) => (
              <div key={h.label} className="pub-metric-box">
                <div className="pub-metric-val">{h.metric}</div>
                <div className="pub-metric-lbl">{h.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bento-grid">
          <div className="card about-bio-card reveal-left">
            <div>
              <p style={{ marginBottom: 14 }}>
                I'm <strong>Vivek Kumar</strong>, a B.Tech Computer Science student at{' '}
                <strong>AKGEC, Ghaziabad</strong> (2023–2027) focused on building systems where deep learning meets real-world execution.
              </p>
              <p style={{ marginBottom: 14 }}>
                My work spans <strong>multi-agent workflows with LangGraph</strong>, hybrid{' '}
                <strong>CodeBERT + RAG vulnerability analysis</strong>, real-time WebSocket LLM orchestration, and Docker-sandboxed code execution.
              </p>
              <p>
                Backed by <strong>400+ DSA problems solved</strong> across LeetCode and CodeChef, I care deeply about latency, clean benchmark methodology (eliminating dataset leakage), and shipping reliable architectures.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Github size={15} /> GitHub Profile
              </a>
              <a href={LINKS.huggingface} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Sparkles size={15} /> Hugging Face
              </a>
            </div>
          </div>

          <div className="terminal-card reveal-right">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot" style={{ background: '#fb7185' }} />
                <span className="terminal-dot" style={{ background: '#f59e0b' }} />
                <span className="terminal-dot" style={{ background: '#34d399' }} />
              </div>
              <div className="terminal-tabs">
                {Object.keys(TERMINAL_TABS).map((tab) => (
                  <button
                    key={tab}
                    className={`terminal-tab${activeTab === tab ? ' active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="terminal-body">
              {lines.map((line, i) =>
                line.type === 'comment' ? (
                  <div key={i} className="comment">
                    {line.text}
                  </div>
                ) : (
                  <div key={i}>
                    <span className="key">{line.key}</span>:{' '}
                    <span className={line.valType}>{line.val}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// EXPERIENCE & EDUCATION
// ==========================================
const Experience = () => (
  <section className="section" id="experience">
    <div className="container">
      <div className="section-header reveal">
        <div className="section-label">
          <Briefcase size={13} /> Experience &amp; Education
        </div>
        <h2 className="section-title">
          Journey &amp; <span>Foundations</span>
        </h2>
        <p className="section-subtitle">
          Applied industry internships, intensive Generative AI training, and Computer Science academics.
        </p>
      </div>

      <div className="exp-edu-grid">
        <div className="timeline">
          {EXPERIENCE.map((exp, idx) => (
            <div key={exp.org + exp.role} className={`card timeline-item reveal reveal-delay-${idx}`}>
              <span
                className="timeline-node"
                style={{
                  borderColor: exp.accent,
                  boxShadow: `0 0 14px ${exp.accent}88`,
                }}
              />
              <div className="timeline-head">
                <div>
                  <div className="timeline-role">{exp.role}</div>
                  <div className="timeline-org" style={{ color: exp.accent }}>
                    {exp.org} · <span style={{ color: 'var(--muted)', fontWeight: 500 }}>{exp.type}</span>
                  </div>
                </div>
                <span className="timeline-period">{exp.period}</span>
              </div>
              <ul className="timeline-points">
                {exp.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="card edu-card reveal-right">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(52, 211, 153, 0.12)',
                border: '1px solid rgba(52, 211, 153, 0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--emerald)',
              }}
            >
              <GraduationCap size={20} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--emerald)' }}>
                EDUCATION · {EDUCATION.period}
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 17, fontWeight: 700 }}>
                {EDUCATION.institution}
              </div>
            </div>
          </div>

          <div style={{ fontSize: 14.5, color: 'var(--text-secondary)' }}>
            {EDUCATION.degree} · <span style={{ color: 'var(--muted)' }}>{EDUCATION.location}</span>
          </div>

          <div className="edu-cgpa">
            <span className="edu-cgpa-val">{EDUCATION.cgpa}</span>
            <span className="edu-cgpa-lbl">Cumulative GPA</span>
          </div>

          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                marginBottom: 10,
              }}
            >
              Core CS Coursework
            </div>
            <div className="coursework-tags">
              {EDUCATION.coursework.map((c) => (
                <span key={c} className="coursework-tag">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ==========================================
// SKILLS
// ==========================================
const Skills = () => {
  const [filter, setFilter] = useState('all');
  const visibleCategories =
    filter === 'all' ? SKILL_CATEGORIES : SKILL_CATEGORIES.filter((c) => c.id === filter);

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <Layers size={13} /> Technical Stack
          </div>
          <h2 className="section-title">
            Tools &amp; <span>Technologies</span>
          </h2>
          <p className="section-subtitle">
            Filter by engineering layer—from PyTorch &amp; LangGraph agents to FastAPI, Docker, and cloud deployment.
          </p>
        </div>

        <div className="skill-filter-bar reveal">
          <button
            className={`skill-filter-btn${filter === 'all' ? ' active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`skill-filter-btn${filter === cat.id ? ' active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="card skill-card"
              style={{ borderTop: `2px solid ${cat.color}` }}
            >
              <div className="skill-cat-header">
                <span className="skill-cat-title" style={{ color: cat.color }}>
                  {cat.label}
                </span>
                <span className="skill-cat-count">{cat.items.length} skills</span>
              </div>
              <div className="skill-chips">
                {cat.items.map((item) => (
                  <span key={item.name} className="skill-chip">
                    {item.icon ? (
                      <img
                        src={item.icon}
                        alt=""
                        className="skill-chip-img"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: cat.color,
                          display: 'inline-block',
                        }}
                      />
                    )}
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// PROJECTS
// ==========================================
const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <Code2 size={13} /> Featured Architectures
          </div>
          <h2 className="section-title">
            Systems Built <span>End-to-End</span>
          </h2>
          <p className="section-subtitle">
            Click any project to inspect its system architecture, evaluation benchmarks, and engineering details.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, idx) => (
            <article
              key={p.id}
              className={`card project-card reveal reveal-delay-${idx % 2}`}
              style={{ borderTop: `2px solid ${p.accent}` }}
            >
              <div className="project-media" onClick={() => setSelectedProject(p)} style={{ cursor: 'pointer' }}>
                <img src={p.image} alt={`${p.title} architecture visual`} loading="lazy" />
                <div className="project-media-overlay" />
                <span className="project-num-pill">{p.number} / 04</span>
                <span className="project-metric-pill" style={{ color: p.accent }}>
                  {p.metricBadge}
                </span>
              </div>

              <div className="project-body">
                <div>
                  <div className="project-sub" style={{ color: p.accent }}>
                    {p.subtitle}
                  </div>
                  <h3 className="project-title">{p.title}</h3>
                </div>

                <p className="project-desc">{p.shortDesc}</p>

                <div className="project-techs">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="tech-tag"
                      style={{
                        borderColor: `${p.accent}38`,
                        color: p.accent,
                        background: `${p.accent}12`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <button className="btn btn-ghost" onClick={() => setSelectedProject(p)}>
                    Architecture &amp; Metrics
                  </button>
                  <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                    <Github size={15} />
                    GitHub
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
            >
              <X size={18} />
            </button>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="case-hero-img"
            />
            <div className="case-body">
              <div className="project-sub" style={{ color: selectedProject.accent }}>
                {selectedProject.subtitle} · {selectedProject.metricBadge}
              </div>
              <h3 className="project-title" style={{ fontSize: 28, marginBottom: 10 }}>
                {selectedProject.title}
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.7 }}>
                {selectedProject.shortDesc}
              </p>

              <ul className="case-list">
                {selectedProject.architecture.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className="project-techs" style={{ marginBottom: 22 }}>
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="tech-tag"
                    style={{
                      borderColor: `${selectedProject.accent}45`,
                      color: selectedProject.accent,
                      background: `${selectedProject.accent}14`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <Github size={16} /> View Repository on GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

// ==========================================
// ACHIEVEMENTS & CERTIFICATES
// ==========================================
const AchievementIcon = ({ type, color }) => {
  const props = { size: 18, color };
  if (type === 'trophy') return <Trophy {...props} />;
  if (type === 'code') return <Code2 {...props} />;
  if (type === 'shield') return <Shield {...props} />;
  return <Award {...props} />;
};

const Credentials = () => {
  const allCerts = CERT_GROUPS.flatMap((g) => g.certs);
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    if (activeIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % allCerts.length);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + allCerts.length) % allCerts.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, allCerts.length]);

  const activeCert = activeIdx !== null ? allCerts[activeIdx] : null;

  return (
    <section className="section" id="credentials">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <Trophy size={13} /> Achievements &amp; Credentials
          </div>
          <h2 className="section-title">
            Milestones &amp; <span>Certifications</span>
          </h2>
          <p className="section-subtitle">
            National ML competitions, competitive programming consistency, defense AI residency, and verified credentials.
          </p>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((a, idx) => (
            <div key={a.title} className={`card achievement-card reveal reveal-delay-${idx % 3}`}>
              <div
                className="achievement-icon"
                style={{
                  background: `${a.accent}18`,
                  border: `1px solid ${a.accent}3a`,
                }}
              >
                <AchievementIcon type={a.icon} color={a.accent} />
              </div>
              <div className="achievement-badge" style={{ color: a.accent }}>
                {a.badge}
              </div>
              <h3 className="achievement-title">{a.title}</h3>
              <p className="achievement-desc">{a.desc}</p>
              {a.link && (
                <a href={a.link} target="_blank" rel="noreferrer" className="project-link" style={{ fontSize: 12 }}>
                  Inspect Link <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          ))}
        </div>

        {CERT_GROUPS.map((grp) => (
          <div key={grp.group} className="cert-group reveal">
            <div className="cert-group-title">{grp.group}</div>
            <div className="cert-grid">
              {grp.certs.map((c) => {
                const flatIndex = allCerts.findIndex((x) => x.id === c.id);
                return (
                  <div
                    key={c.id}
                    className="card cert-card"
                    onClick={() => setActiveIdx(flatIndex)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveIdx(flatIndex)}
                  >
                    <div className="cert-image-wrap">
                      <img src={c.image} alt={c.title} loading="lazy" />
                      <div className="cert-overlay">
                        <span className="cert-overlay-pill">
                          <ZoomIn size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                          Inspect Certificate
                        </span>
                      </div>
                    </div>
                    <div className="cert-info">
                      <div className="cert-title">{c.title}</div>
                      <div className="cert-meta">
                        <span style={{ color: 'var(--cyan)' }}>{c.issuer}</span>
                        <span>{c.date}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {activeCert && (
        <div className="modal-overlay" onClick={() => setActiveIdx(null)}>
          <div
            className="modal-panel"
            style={{ maxWidth: 820, padding: 20 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button className="modal-close" onClick={() => setActiveIdx(null)} aria-label="Close certificate">
              <X size={18} />
            </button>
            <img
              src={activeCert.image}
              alt={activeCert.title}
              style={{ width: '100%', borderRadius: 14, display: 'block' }}
            />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginTop: 16,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 17 }}>
                  {activeCert.title}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--cyan)', marginTop: 3 }}>
                  {activeCert.issuer} · {activeCert.date} · {activeCert.credentialId}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  className="btn btn-ghost"
                  onClick={() => setActiveIdx((i) => (i - 1 + allCerts.length) % allCerts.length)}
                  aria-label="Previous certificate"
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => setActiveIdx((i) => (i + 1) % allCerts.length)}
                  aria-label="Next certificate"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

// ==========================================
// CONTACT
// ==========================================
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const copyValue = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <Mail size={13} /> Get In Touch
          </div>
          <h2 className="section-title">
            Let's Build <span>Together</span>
          </h2>
          <p className="section-subtitle">
            Open to AI/ML engineering internships, backend roles, research collaborations, and impactful software builds.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal-left">
            <div className="contact-info-item">
              <a href={LINKS.email} className="contact-info-left" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="contact-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="contact-text-label">Email</div>
                  <div className="contact-text-value">{PROFILE.email}</div>
                </div>
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => copyValue('email', PROFILE.email)}
              >
                {copiedKey === 'email' ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
              </button>
            </div>

            <div className="contact-info-item">
              <a href={LINKS.phone} className="contact-info-left" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="contact-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact-text-label">Phone</div>
                  <div className="contact-text-value">{PROFILE.phone}</div>
                </div>
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => copyValue('phone', PROFILE.phone)}
              >
                {copiedKey === 'phone' ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
              </button>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-left">
                <div className="contact-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="contact-text-label">Location</div>
                  <div className="contact-text-value">{PROFILE.location}</div>
                </div>
              </div>
            </div>

            <div className="hero-socials" style={{ marginTop: 6 }}>
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="social-link" title="GitHub">
                <Github size={18} />
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="social-link" title="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={LINKS.leetcode} target="_blank" rel="noreferrer" className="social-link" title="LeetCode">
                <img src={SI('leetcode', '38bdf8')} alt="LeetCode" style={{ width: 18, height: 18 }} />
              </a>
              <a href={LINKS.codechef} target="_blank" rel="noreferrer" className="social-link" title="CodeChef">
                <img src={SI('codechef', '34d399')} alt="CodeChef" style={{ width: 18, height: 18 }} />
              </a>
              <a href={LINKS.huggingface} target="_blank" rel="noreferrer" className="social-link" title="Hugging Face">
                <img src={SI('huggingface', 'fbbf24')} alt="Hugging Face" style={{ width: 18, height: 18 }} />
              </a>
            </div>
          </div>

          <div className="card form-card reveal-right">
            {sent ? (
              <div
                style={{
                  padding: '36px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'rgba(52, 211, 153, 0.12)',
                    border: '2px solid var(--emerald)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--emerald)',
                  }}
                >
                  <Check size={28} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 21, fontWeight: 700 }}>
                  Draft Ready in Your Mail Client
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: 14, maxWidth: 380 }}>
                  Your email client was opened with your message pre-filled for {PROFILE.email}.
                </p>
                <button className="btn btn-outline" onClick={() => setSent(false)}>
                  Send Another Note
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={onChange}
                      className="form-input"
                      placeholder="Recruiter / Collaborator Name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={onChange}
                      className="form-input"
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-msg">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    className="form-textarea"
                    placeholder="Share a role, AI project, or research collaboration idea..."
                    rows={5}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  <Send size={15} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// FOOTER
// ==========================================
const Footer = ({ scrollTo }) => (
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-text">
        © 2026 <strong style={{ color: 'var(--white)' }}>{PROFILE.name}</strong> · AI/ML &amp; Agentic Systems
      </div>
      <div className="footer-links">
        {NAV_SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(s.id);
            }}
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

// ==========================================
// APP
// ==========================================
export default function App() {
  useReveal();
  useCardSpotlight();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('projects');

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );
    sections.forEach((sec) => obs.observe(sec));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <StarBackground />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Nav activeSection={activeSection} scrollTo={scrollTo} />
        <main>
          <Hero scrollTo={scrollTo} />
          <Projects />
          <About />
          <Skills />
          <Experience />
          <Credentials />
          <Contact />
        </main>
        <Footer scrollTo={scrollTo} />
      </div>
      <Chatbot />
    </div>
  );
}
