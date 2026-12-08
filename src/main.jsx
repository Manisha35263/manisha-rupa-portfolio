import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone,
  MapPin, Menu, X, Download, ExternalLink, Code2, Database,
  Globe, Terminal, Sparkles, CheckCircle2
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Manisha Rupa",
  role: "Python Full Stack Developer",
  email: "rupamanisha1605@gmail.com",
  phone: "+91 78425 70428",
  location: "Hyderabad, Telangana, India",
  github: "https://github.com/Manisha35263",
  linkedin: "https://www.linkedin.com/in/manisha-rupa16/",
  resume: "/Manisha-Rupa-Resume.pdf",
  resumeDrive: "https://drive.google.com/file/d/1sGcMi0hJvPX-8FbR3cKKLT49RJTdDnNd/view?usp=drivesdk"
};

const projects = [
  {
    number: "01",
    title: "FocusBoard",
    type: "Productivity web app",
    description: "A focused task management space to organise work, track priorities and keep daily plans moving. Built with responsive layouts and practical task interactions.",
    stack: ["React", "JavaScript", "CSS", "Vite"],
    github: "https://github.com/Manisha35263/FocusBoard",
    live: "https://focusboard-6zisq175h-manisha35263s-projects.vercel.app/",
    visual: "focus"
  },
  {
    number: "02",
    title: "Fake News Detection System",
    type: "Machine learning application",
    description: "A web application that analyses submitted news text and returns a prediction, combining text-classification models with an explainable results workflow.",
    stack: ["Python", "Flask", "MySQL", "TensorFlow", "PyTorch", "SHAP"],
    github: "",
    live: "",
    visual: "news"
  },
  {
    number: "03",
    title: "Personal Expense Tracker",
    type: "Desktop application",
    description: "A desktop tool for recording, categorising and reviewing expenses, with SQLite storage, input validation and monthly spending visualisations.",
    stack: ["Python", "Tkinter", "SQLite", "Matplotlib"],
    github: "https://github.com/Manisha35263/personal-expense-tracker",
    live: "https://personal-expense-tracker-tzvp.onrender.com/",
    visual: "expense"
  }
];

const skillGroups = [
  { title: "Languages", items: ["Python", "JavaScript", "SQL"] },
  { title: "Frontend", items: ["HTML5", "CSS3", "React"] },
  { title: "Backend & Data", items: ["Flask", "MySQL"] },
  { title: "Tools", items: ["Git", "GitHub", "MS Excel", "VS Code"] }
];

const education = [
  { date: "2026 — 2027", title: "Full Stack Python with Gen AI", place: "NxtWave Intensive · Hyderabad", note: "Currently learning and building practical full-stack applications." },
  { date: "2022 — 2026", title: "B.Tech, Computer Science & Engineering", place: "Mohan Babu University · Tirupati", note: "CGPA: 9.44 / 10" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [sent, setSent] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  const closeMenu = () => setMenuOpen(false);
  const validLink = (url) => url && !url.startsWith("ADD-") && !url.includes("ADD-YOUR");

  const submitContact = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>MR<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About Me", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer" onClick={closeMenu}>Resume <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR ENTRY-LEVEL OPPORTUNITIES</p>
            <h1>Hi, I’m Manisha.<br /><span>I build things</span><br />for the web.</h1>
            <p className="hero-intro">A Computer Science graduate who enjoys turning ideas into useful, thoughtful applications. I work across frontend, backend and data, and I’m always keen to learn by building.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="button button-light" href={profile.resume} download>Download CV <Download size={16} /></a>
              <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> Hyderabad, India</span>
              <span><Code2 size={15} /> {profile.role}</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative portrait placeholder">
            <div className="art-grid" />
            <div className="portrait-frame">
              <div className="portrait-placeholder">
  <img src="/manisha.jpeg" alt="Manisha Rupa" />
</div>
            </div>
            <div className="floating-note note-top"><Sparkles size={15} /> Curious by nature</div>
            <div className="floating-note note-bottom"><span className="mini-line" /> Learn · Build · Improve</div>
            <span className="art-index">01 / 05</span>
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>MY APPROACH</span>
            <p>Keep it useful. Keep it clear. Make every detail count.</p>
            <ArrowDownRight size={22} />
          </div>
        </section>

        <section className="section-wrap about section-pad" id="about-me">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>Building a strong<br /><em>foundation.</em></h2>
          </div>
          <div className="about-content">
            <p className="about-lead">I’m a Computer Science graduate with a strong academic foundation and hands-on experience building full-stack and desktop applications.</p>
            <p className="body-copy">I enjoy working through a problem from the first idea to the finished experience — shaping a clean interface, connecting the logic behind it and making sure the data behaves as expected. I’m now looking for an opportunity to contribute, learn from a team and grow as a developer.</p>
            <div className="quick-facts">
              <div><strong>9.44<span>/10</span></strong><small>B.Tech CGPA</small></div>
              <div><strong>50<span>+</span></strong><small>LeetCode problems</small></div>
              <div><strong>2</strong><small>Academic applications</small></div>
            </div>
          </div>
        </section>

        <section className="education-section">
          <div className="section-wrap section-pad">
            <div className="section-heading compact">
              <p className="eyebrow">THE JOURNEY SO FAR</p>
              <h2>Education &<br /><em>learning.</em></h2>
            </div>
            <div className="timeline">
              {education.map((item, index) => (
                <article className="timeline-item" key={item.title}>
                  <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
                  <div className="timeline-date">{item.date}</div>
                  <div className="timeline-detail"><h3>{item.title}</h3><p>{item.place}</p><small>{item.note}</small></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-pad skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>Tools of the<br /><em>trade.</em></h2>
          </div>
          <div className="skills-content">
            <p className="body-copy">A practical toolkit I’ve used across coursework, personal projects and internship work. I’m comfortable learning new tools when a project calls for them.</p>
            <div className="skill-grid">
              {skillGroups.map((group, index) => (
                <div className="skill-card" key={group.title}>
                  <div className="skill-card-top"><span>0{index + 1}</span><Code2 size={18} /></div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="section-wrap">
            <div className="projects-heading">
              <div className="section-heading">
                <p className="eyebrow">SELECTED WORK</p>
                <h2>Made with<br /><em>curiosity.</em></h2>
              </div>
              <p className="body-copy">A few projects where I’ve put ideas into practice — exploring interfaces, application logic and data along the way.</p>
            </div>
            <div className="project-grid">
              {visibleProjects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className={`project-visual ${project.visual}`}>
                    <div className="visual-top"><span>PROJECT / {project.number}</span><span>0{project.number}</span></div>
                    {project.visual === "focus" && <div className="mock-board"><div className="mock-sidebar"><i /><i /><i /></div><div className="mock-content"><b>Today’s focus</b><span /><span /><span /></div></div>}
                    {project.visual === "news" && <div className="news-visual"><span className="news-kicker">FACT CHECK / AI</span><strong>Truth deserves<br />a closer look.</strong><div className="news-bars"><i /><i /><i /></div></div>}
                    {project.visual === "expense" && <div className="expense-visual"><span>MONTHLY OVERVIEW</span><strong>₹ 24,850</strong><small>Total expenses</small><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div></div>}
                  </div>
                  <div className="project-info">
                    <div className="project-type">{project.type}</div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tech-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                    <div className="project-links">
  {validLink(project.github) && (
    <a href={project.github} target="_blank" rel="noreferrer">
      GitHub <Github size={15} />
    </a>
  )}
  {validLink(project.live) && (
    <a href={project.live} target="_blank" rel="noreferrer">
      Live project <ExternalLink size={14} />
    </a>
  )}
</div>
                  </div>
                </article>
              ))}
            </div>
            {projects.length > 3 && <button className="button button-light view-more" onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "View more"} <ArrowDownRight size={16} /></button>}
          </div>
        </section>

        <section className="github-section section-wrap section-pad">
          <div className="github-copy">
            <p className="eyebrow">OPEN SOURCE & PRACTICE</p>
            <h2>Small steps.<br /><em>Consistent progress.</em></h2>
            <p className="body-copy">I use GitHub to keep my work organised, track changes and learn from building in public.</p>
            <a className="button button-dark" href={profile.github} target="_blank" rel="noreferrer">Visit my GitHub <ArrowUpRight size={16} /></a>
          </div>
          <div className="github-panel">
            <div className="github-panel-head"><Github size={19} /><span>CONTRIBUTION ACTIVITY</span><span className="github-handle">@Manisha35263</span></div>
            <div className="calendar-placeholder">
              <div className="calendar-months"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
              <div className="calendar-grid">{Array.from({ length: 91 }, (_, i) => <i key={i} className={`level-${(i * 7 + Math.floor(i / 5)) % 5}`} />)}</div>
              <div className="calendar-foot"><span>Contribution calendar preview</span><span>Less <i className="level-0" /><i className="level-1" /><i className="level-2" /><i className="level-3" /><i className="level-4" /> More</span></div>
            </div>
            <p className="github-note">Live GitHub statistics and calendar can be connected after confirming your public profile settings.</p>
          </div>
        </section>

        <section className="experience-section">
          <div className="section-wrap experience-inner">
            <div><p className="eyebrow">EXPERIENCE</p><h2>Learning by<br /><em>doing.</em></h2></div>
            <div className="experience-detail">
              <span className="experience-date">SEP 2025 — OCT 2025</span>
              <h3>Web Development Intern</h3>
              <p className="company">EduNoVerse Tech Solutions</p>
              <p className="body-copy">Built responsive web pages using HTML, CSS and JavaScript, and tested layouts and interactive behaviour across different screen sizes.</p>
            </div>
          </div>
        </section>

        <section className="section-wrap section-pad contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">LET’S CONNECT</p>
            <h2>Have something<br /><em>in mind?</em></h2>
            <p className="body-copy contact-intro">I’m open to entry-level opportunities, collaborations and conversations about building useful things. Feel free to reach out.</p>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a>
              <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><Phone size={17} /> {profile.phone}</a>
              <span><MapPin size={17} /> {profile.location}</span>
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              {validLink(profile.linkedin) && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <label>Your name<input name="name" type="text" placeholder="What should I call you?" required /></label>
            <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
            <label>Your message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required /></label>
            <button className="button button-dark" type="submit">Send message <ArrowUpRight size={16} /></button>
            {sent && <p className="form-note"><CheckCircle2 size={15} /> Your email app should open with the message ready to send.</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner"><a className="brand" href="#home">MR<span>.</span></a><p>Designed with care · {new Date().getFullYear()}</p><a href="#home">Back to top ↑</a></div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
