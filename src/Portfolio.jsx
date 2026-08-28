import React, { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Folder, GraduationCap } from "lucide-react";
import PHOTO from "./assets/photo.jpg";

/* ------------------------------------------------------------------ */
/* Content — pulled from the resume                                    */
/* ------------------------------------------------------------------ */

const PROFILE = {
  name: "Sam Asariyel A",
  role: "Aspiring Java Developer",
  location: "Tuticorin, Tamil Nadu",
  email: "samasariyel.2005@gmail.com",
  phone: "8438229364",
  tagline:
    "Final-year Computer Science student passionate about building clean, reliable software with Java, Spring Boot, and React.",
  objective:
    "Final-year Computer Science student seeking a Java Developer role to apply strong foundations in Java, Spring Boot, and full-stack web development gained through academic and personal projects.",
};

const SKILLS = {
  languages: ["Java", "Spring Boot", "React"],
  databases: ["MySQL"],
};

const EXPERIENCE = [
  {
    role: "AI & ML Intern",
    org: "Postulate Infotech",
    period: "Jun 2026 — Jul 2026",
    points: [
      "Gained exposure to artificial intelligence and machine learning concepts through a hands-on internship.",
    ],
  },
  {
    role: "Full Stack Development Intern",
    org: "Digisailor",
    period: "Dec 2025 — Jan 2026",
    points: [
      "Gained hands-on experience in full stack web development during a short-term internship.",
    ],
  },
  {
    role: "Full Stack Development Intern (Java)",
    org: "Litz Tech",
    period: "Jul 2025 — Aug 2025",
    points: [
      "Completed a full stack development internship focused on Java-based application development.",
    ],
  },
];

const PROJECTS = [
  {
    name: "Hotel Booking Management System",
    stack: ["React", "Supabase"],
    desc: "A hotel booking web application with React on the front end and Supabase for backend and database services. Covers room search and reservation workflows as a mini project.",
  },
  {
    name: "E-Commerce Single Page Application",
    stack: ["React"],
    desc: "A single-page e-commerce website — first hands-on project with React — with responsive product listing and navigation components.",
  },
];

const EDUCATION = {
  school: "Dr. G. U. Pope College of Engineering",
  place: "Tuticorin, Tamil Nadu",
  degree: "B.E., Computer Science and Engineering",
  grad: "Expected Graduation: May 2027",
  cgpa: "8.36",
};

const NAV = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const [active, setActive] = useState("hero");
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  const register = (id) => (el) => (sectionRefs.current[id] = el);

  return (
    <div className="pf-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .pf-root {
          --bg: #07090a;
          --bg-elev: rgba(255,255,255,0.03);
          --bg-elev-2: rgba(255,255,255,0.055);
          --border: rgba(255,255,255,0.09);
          --border-strong: rgba(255,255,255,0.16);
          --text: #f3f6f4;
          --text-muted: #99a69d;
          --text-dim: #5c6961;
          --green: #22c55e;
          --green-bright: #4ade80;
          --green-soft: rgba(34,197,94,0.16);

          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', system-ui, sans-serif;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }
        .pf-root * { box-sizing: border-box; }
        .pf-display { font-family: 'Sora', 'Inter', system-ui, sans-serif; }
        .pf-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }

        .pf-root :focus-visible {
          outline: 2px solid var(--green-bright);
          outline-offset: 3px;
          border-radius: 6px;
        }

        .pf-glow {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(560px 420px at 18% 8%, rgba(34,197,94,0.16), transparent 60%),
            radial-gradient(480px 380px at 85% 28%, rgba(34,197,94,0.10), transparent 60%),
            radial-gradient(600px 460px at 50% 95%, rgba(34,197,94,0.08), transparent 60%);
        }

        .pf-nav {
          position: sticky;
          top: 0;
          z-index: 50;
          display: flex;
          justify-content: center;
          padding: 18px 20px;
        }
        .pf-nav-inner {
          display: flex;
          gap: 4px;
          padding: 6px;
          background: rgba(10,14,11,0.7);
          backdrop-filter: blur(10px);
          border: 1px solid var(--border);
          border-radius: 999px;
        }
        .pf-nav-btn {
          font-size: 13px;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 999px;
          border: none;
          background: transparent;
          color: var(--text-dim);
          cursor: pointer;
          transition: color 0.15s ease, background 0.15s ease;
          white-space: nowrap;
        }
        .pf-nav-btn:hover { color: var(--text); }
        .pf-nav-btn.is-active { background: var(--green-soft); color: var(--green-bright); }

        .pf-wrap { max-width: 860px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 1; }
        section, footer { scroll-margin-top: 90px; }

        /* ---- hero ---- */
        .pf-hero { padding: 40px 0 80px; text-align: center; }
        .pf-eyebrow {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--green-bright);
          margin-bottom: 28px;
        }
        .pf-idrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 28px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }
        .pf-photo-frame {
          width: 148px;
          height: 172px;
          border-radius: 26px;
          padding: 4px;
          background: linear-gradient(160deg, var(--green), rgba(34,197,94,0.25));
          box-shadow: 0 0 0 1px rgba(34,197,94,0.35), 0 0 50px 6px rgba(34,197,94,0.28);
          flex-shrink: 0;
        }
        .pf-photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 22px;
          display: block;
        }
        .pf-name {
          font-size: clamp(36px, 6.4vw, 56px);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.01em;
        }
        .pf-tagline {
          max-width: 560px;
          margin: 0 auto 32px;
          color: var(--text-muted);
          font-size: clamp(15px, 2.2vw, 17px);
        }
        .pf-contactrow {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
          color: var(--text-muted);
          font-size: 14px;
          margin-bottom: 36px;
        }
        .pf-contactrow a { color: var(--text-muted); text-decoration: none; }
        .pf-contactrow a:hover { color: var(--green-bright); }
        .pf-cpill { display: inline-flex; align-items: center; gap: 7px; }
        .pf-divider { color: var(--text-dim); }

        .pf-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        .pf-btn {
          font-size: 14px;
          font-weight: 600;
          padding: 13px 26px;
          border-radius: 999px;
          cursor: pointer;
          border: 1px solid var(--border-strong);
          transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease, background 0.15s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .pf-btn-primary { background: var(--green); color: #052e12; border-color: var(--green); }
        .pf-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(34,197,94,0.35); }
        .pf-btn-ghost { background: transparent; color: var(--text); }
        .pf-btn-ghost:hover { border-color: var(--green-bright); color: var(--green-bright); transform: translateY(-2px); }

        /* ---- section shell ---- */
        .pf-section { padding: 64px 0; border-top: 1px solid var(--border); text-align: center; }
        .pf-label {
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--green-bright);
          margin-bottom: 12px;
        }
        .pf-heading {
          font-size: clamp(22px, 3.6vw, 30px);
          font-weight: 700;
          margin-bottom: 28px;
        }

        /* ---- about ---- */
        .pf-about-card {
          max-width: 620px;
          margin: 0 auto;
          background: var(--bg-elev);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 28px 32px;
          color: var(--text-muted);
          font-size: 15.5px;
        }

        /* ---- skills ---- */
        .pf-skillgroup { margin-bottom: 26px; }
        .pf-skillgroup:last-child { margin-bottom: 0; }
        .pf-skillgroup-label { font-size: 12.5px; color: var(--text-dim); margin-bottom: 14px; letter-spacing: 0.06em; text-transform: uppercase; }
        .pf-chips { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
        .pf-chip {
          font-size: 14px;
          font-weight: 500;
          padding: 10px 18px;
          background: var(--bg-elev);
          border: 1px solid var(--border);
          border-radius: 999px;
          color: var(--text);
          transition: border-color 0.15s ease, transform 0.15s ease, background 0.15s ease;
        }
        .pf-chip:hover { border-color: var(--green); background: var(--green-soft); transform: translateY(-2px); }

        /* ---- experience ---- */
        .pf-timeline { max-width: 560px; margin: 0 auto; text-align: left; position: relative; padding-left: 26px; }
        .pf-timeline::before { content: ''; position: absolute; left: 5px; top: 6px; bottom: 6px; width: 1px; background: var(--border); }
        .pf-tl-item { position: relative; padding-bottom: 30px; }
        .pf-tl-item:last-child { padding-bottom: 0; }
        .pf-tl-dot { position: absolute; left: -26px; top: 4px; width: 11px; height: 11px; border-radius: 50%; background: var(--bg); border: 2px solid var(--green); box-shadow: 0 0 12px 1px rgba(34,197,94,0.5); }
        .pf-tl-period { font-size: 12px; color: var(--text-dim); margin-bottom: 5px; }
        .pf-tl-role { font-family: 'Sora', sans-serif; font-weight: 600; font-size: 16.5px; }
        .pf-tl-org { color: var(--green-bright); font-size: 13.5px; margin-bottom: 8px; }
        .pf-tl-points { color: var(--text-muted); font-size: 14.5px; padding-left: 18px; margin: 0; }
        .pf-tl-points li { margin-bottom: 4px; }

        /* ---- projects ---- */
        .pf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; text-align: left; }
        @media (max-width: 640px) { .pf-grid { grid-template-columns: 1fr; } }
        .pf-card {
          background: var(--bg-elev);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 24px;
          transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
        }
        .pf-card:hover { border-color: var(--green); transform: translateY(-3px); box-shadow: 0 10px 30px rgba(34,197,94,0.12); }
        .pf-card-head { display: flex; align-items: center; gap: 8px; font-family: 'Sora', sans-serif; font-weight: 600; font-size: 15.5px; margin-bottom: 10px; }
        .pf-card-head svg { color: var(--green-bright); flex-shrink: 0; }
        .pf-card-desc { color: var(--text-muted); font-size: 14.5px; margin-bottom: 16px; }
        .pf-tagrow { display: flex; gap: 8px; flex-wrap: wrap; }
        .pf-tag { font-size: 11.5px; font-weight: 500; padding: 5px 11px; border-radius: 999px; background: var(--bg-elev-2); color: var(--green-bright); border: 1px solid var(--border); }

        /* ---- education ---- */
        .pf-edu {
          max-width: 560px;
          margin: 0 auto;
          background: var(--bg-elev);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 26px 30px;
          display: flex;
          gap: 18px;
          align-items: flex-start;
          text-align: left;
        }
        .pf-edu-icon { width: 42px; height: 42px; border-radius: 12px; background: var(--green-soft); display: flex; align-items: center; justify-content: center; color: var(--green-bright); flex-shrink: 0; }
        .pf-edu-degree { font-family: 'Sora', sans-serif; font-weight: 600; font-size: 16.5px; }
        .pf-edu-school { color: var(--text-muted); font-size: 14px; margin: 4px 0 2px; }
        .pf-edu-meta { color: var(--text-dim); font-size: 13px; margin-bottom: 4px; }
        .pf-edu-cgpa { color: var(--green-bright); font-size: 13.5px; font-weight: 600; }

        /* ---- footer / contact ---- */
        .pf-footer { padding: 64px 0 80px; text-align: center; }
        .pf-footer-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 30px; }
        .pf-foot-note { margin-top: 48px; color: var(--text-dim); font-size: 13px; }

        @media (max-width: 560px) {
          .pf-idrow { flex-direction: column; gap: 18px; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; }
        }
      `}</style>

      <div className="pf-glow" aria-hidden="true" />

      <nav className="pf-nav" aria-label="Section navigation">
        <div className="pf-nav-inner">
          {NAV.map((t) => (
            <button
              key={t.id}
              className={`pf-nav-btn ${active === t.id ? "is-active" : ""}`}
              onClick={() => scrollTo(t.id)}
              aria-current={active === t.id ? "true" : undefined}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ---------------- hero ---------------- */}
      <section id="hero" ref={register("hero")} className="pf-wrap pf-hero">
        <div className="pf-eyebrow">{PROFILE.role}</div>

        <div className="pf-idrow">
          <div className="pf-photo-frame">
            <img src={PHOTO} alt={PROFILE.name} />
          </div>
          <h1 className="pf-display pf-name">{PROFILE.name}</h1>
        </div>

        <p className="pf-tagline">{PROFILE.tagline}</p>

        <div className="pf-contactrow">
          <span className="pf-cpill"><MapPin size={15} color="#4ade80" /> {PROFILE.location}</span>
          <span className="pf-divider">|</span>
          <span className="pf-cpill"><Mail size={15} color="#4ade80" /> <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></span>
          <span className="pf-divider">|</span>
          <span className="pf-cpill"><Phone size={15} color="#4ade80" /> <a href={`tel:+91${PROFILE.phone}`}>{PROFILE.phone}</a></span>
        </div>

        <div className="pf-actions">
          <button className="pf-btn pf-btn-primary" onClick={() => scrollTo("projects")}>View Work</button>
          <button className="pf-btn pf-btn-ghost" onClick={() => scrollTo("contact")}>Get in Touch</button>
        </div>
      </section>

      {/* ---------------- about ---------------- */}
      <section id="about" ref={register("about")} className="pf-wrap pf-section">
        <div className="pf-label">About</div>
        <h2 className="pf-display pf-heading">Objective</h2>
        <div className="pf-about-card">{PROFILE.objective}</div>
      </section>

      {/* ---------------- skills ---------------- */}
      <section id="skills" ref={register("skills")} className="pf-wrap pf-section">
        <div className="pf-label">Skills</div>
        <h2 className="pf-display pf-heading">Technical skills</h2>

        <div className="pf-skillgroup">
          <div className="pf-skillgroup-label">Languages & Frameworks</div>
          <div className="pf-chips">
            {SKILLS.languages.map((s) => <span key={s} className="pf-chip">{s}</span>)}
          </div>
        </div>
        <div className="pf-skillgroup">
          <div className="pf-skillgroup-label">Databases</div>
          <div className="pf-chips">
            {SKILLS.databases.map((s) => <span key={s} className="pf-chip">{s}</span>)}
          </div>
        </div>
      </section>

      {/* ---------------- experience ---------------- */}
      <section id="experience" ref={register("experience")} className="pf-wrap pf-section">
        <div className="pf-label">Experience</div>
        <h2 className="pf-display pf-heading">Internship history</h2>

        <div className="pf-timeline">
          {EXPERIENCE.map((e, i) => (
            <div className="pf-tl-item" key={i}>
              <span className="pf-tl-dot" />
              <div className="pf-tl-period">{e.period}</div>
              <div className="pf-tl-role">{e.role}</div>
              <div className="pf-tl-org">{e.org}</div>
              <ul className="pf-tl-points">
                {e.points.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- projects ---------------- */}
      <section id="projects" ref={register("projects")} className="pf-wrap pf-section">
        <div className="pf-label">Projects</div>
        <h2 className="pf-display pf-heading">Selected work</h2>

        <div className="pf-grid">
          {PROJECTS.map((p) => (
            <div className="pf-card" key={p.name}>
              <div className="pf-card-head"><Folder size={17} /> {p.name}</div>
              <div className="pf-card-desc">{p.desc}</div>
              <div className="pf-tagrow">
                {p.stack.map((t) => <span className="pf-tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 28 }}>
          <div className="pf-edu">
            <div className="pf-edu-icon"><GraduationCap size={20} /></div>
            <div>
              <div className="pf-edu-degree">{EDUCATION.degree}</div>
              <div className="pf-edu-school">{EDUCATION.school} · {EDUCATION.place}</div>
              <div className="pf-edu-meta">{EDUCATION.grad}</div>
              <div className="pf-edu-cgpa">CGPA: {EDUCATION.cgpa}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- contact ---------------- */}
      <footer id="contact" ref={register("contact")} className="pf-wrap pf-footer">
        <div className="pf-label">Contact</div>
        <h2 className="pf-display pf-heading">Let's work together</h2>
        <p className="pf-tagline" style={{ marginBottom: 0 }}>
          Open to Java developer roles and full-stack opportunities. Reach out any time.
        </p>

        <div className="pf-footer-actions">
          <a className="pf-btn pf-btn-primary" href={`mailto:${PROFILE.email}`}><Mail size={15} /> Email me</a>
          <a className="pf-btn pf-btn-ghost" href={`tel:+91${PROFILE.phone}`}><Phone size={15} /> {PROFILE.phone}</a>
        </div>

        <div className="pf-foot-note">{PROFILE.name} · {PROFILE.location}</div>
      </footer>
    </div>
  );
}
