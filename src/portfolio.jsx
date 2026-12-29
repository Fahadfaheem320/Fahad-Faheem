import { useEffect, useState } from 'react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Check, ChevronDown,
  Code2, ExternalLink, GraduationCap, Laptop2, MapPin, Menu, Moon, Send,
  Sparkles, Sun, X,
} from 'lucide-react';

const email = 'fahadfaheem137@gmail.com';

const skills = [
  { title: 'Programming', items: ['Python'], note: 'Building a strong programming foundation.' },
  { title: 'Web development', items: ['Flask', 'HTML', 'CSS', 'JavaScript'], note: 'Applied in practical web projects.' },
  { title: 'Data', items: ['SQLite'], note: 'Relational data for application projects.' },
  { title: 'Ways of working', items: ['AI-assisted development', 'Vibe coding'], note: 'Using modern tools while growing core development skills.' },
];

const education = [
  { credential: 'BS in Artificial Intelligence', institution: 'Brains Institute Peshawar', date: 'Currently studying', current: true },
  { credential: 'FSc (Pre-Medical)', institution: 'Ghazali Science College Charsadda', date: '2025' },
  { credential: 'Matriculation (Science)', institution: 'Govt High School Charsadda Khas', date: '2023' },
];

function useTheme() {
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') === 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
  }, [dark]);
  return [dark, () => setDark((value) => !value)];
}

function Nav({ dark, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Education', '#education']];
  useEffect(() => {
    const close = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label="Fahad Faheem, home">
        <span className="wordmark-icon">ff.</span>
        <span>FAHAD FAHEEM</span>
      </a>
      <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={14} /></a>
      </nav>
      <div className="nav-actions">
        <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon-button menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero page-width" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> INTRODUCING MYSELF</div>
        <h1>Curious mind.<br /><span>Building what’s next.</span></h1>
        <p className="hero-name">I’m <strong>Fahad Faheem</strong> — an Artificial Intelligence student with a growing focus on Python and thoughtful software.</p>
        <div className="hero-buttons">
          <a className="button button-dark" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
          <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
        </div>
        <div className="availability"><span className="availability-dot" /> Open to entry-level opportunities</div>
      </div>
      <div className="hero-art" aria-label="Abstract illustration representing learning and software development">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="art-grid" />
        <div className="art-card art-card-main">
          <div className="art-card-top"><span className="art-window-dots">● ● ●</span><span>learning.log</span></div>
          <div className="code-lines">
            <p><i>01</i><span><b>from</b> ideas <b>import</b> impact</span></p>
            <p><i>02</i><span><b>def</b> keep_building():</span></p>
            <p><i>03</i><span className="indent"><b>return</b> curiosity</span></p>
            <p><i>04</i><span className="indent">.and_practice()</span></p>
          </div>
          <div className="art-card-footer"><span className="footer-dot" /> Always learning</div>
        </div>
        <div className="floating-chip chip-ai"><BrainCircuit size={17} /><span>AI &amp; ideas</span></div>
        <div className="floating-chip chip-python"><Code2 size={17} /><span>Python</span></div>
        <div className="art-index">01 <span>—</span> PORTFOLIO</div>
        <div className="art-stamp">LEARN<br />BUILD<br />REPEAT<span>↗</span></div>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></a>
    </section>
  );
}

function SectionHeading({ number, eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? 'heading-light' : ''}`}>
      <span className="section-number">{number} / {eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  const cards = [
    { icon: <GraduationCap />, title: 'AI student', text: 'Exploring how intelligent systems can solve practical problems.' },
    { icon: <Code2 />, title: 'Python learner', text: 'Growing through hands-on programming and application building.' },
    { icon: <Sparkles />, title: 'AI-assisted', text: 'Learning to work thoughtfully with emerging development tools.' },
  ];
  return (
    <section className="about-section section-pad" id="about">
      <div className="page-width">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title={<>Grounded in learning.<br /><span>Motivated by possibility.</span></>} />
        <div className="about-layout">
          <div className="about-copy">
            <p className="lead">I’m currently pursuing a BS in Artificial Intelligence and building my foundation in software development, one practical project at a time.</p>
            <p>I’m especially interested in Python, useful applications, and the ways AI can support better software development. My goal is to keep learning, contribute to real work, and grow into an opportunity where I can put that curiosity to use.</p>
            <div className="location-note"><MapPin size={16} /><span>Charsadda, Khyber Pakhtunkhwa, Pakistan</span></div>
          </div>
          <div className="about-cards">
            {cards.map((card, index) => <article className="about-card" key={card.title}>
              <span className="card-index">0{index + 1}</span><div className="card-icon">{card.icon}</div>
              <h3>{card.title}</h3><p>{card.text}</p>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section section-pad" id="skills">
      <div className="page-width">
        <SectionHeading number="02" eyebrow="TOOLS & APPROACH" title={<>A toolkit in<br /><span>the making.</span></>} description="A snapshot of what I use and what I’m actively learning. No inflated levels — just honest progress." />
        <div className="skills-grid">
          {skills.map((group, index) => <article className="skill-group" key={group.title}>
            <div className="skill-group-head"><span className="skill-count">0{index + 1}</span><h3>{group.title}</h3></div>
            <div className="skill-tags">{group.items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}</div>
            <p>{group.note}</p>
          </article>)}
        </div>
        <div className="languages-row"><span className="languages-label">LANGUAGES</span><span>Urdu</span><span>Pashto</span><span>English <small>— Basic</small></span></div>
      </div>
    </section>
  );
}

function ProjectModal({ onClose }) {
  useEffect(() => {
    const close = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', close);
    document.body.classList.add('modal-open');
    return () => { window.removeEventListener('keydown', close); document.body.classList.remove('modal-open'); };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close project details"><X size={19} /></button>
        <div className="modal-art"><div className="lifeline">L<span>+</span></div><div className="pulse-line" /></div>
        <div className="modal-content">
          <span className="section-number">FEATURED PROJECT · HEALTHCARE</span>
          <h2 id="modal-title">LifeLink — Blood Donor Finder</h2>
          <p>LifeLink is a web application developed to help people find available blood donors during emergencies. It brings donor registration and practical search filters together in one place.</p>
          <h3>What it includes</h3>
          <ul className="feature-list">
            <li><Check size={15} /> Donor registration</li><li><Check size={15} /> Blood group filtering</li>
            <li><Check size={15} /> City-based donor search</li><li><Check size={15} /> Donor availability status</li>
            <li><Check size={15} /> Database-backed donor information</li>
          </ul>
          <div className="modal-tech"><span>Python</span><span>Flask</span><span>SQLite</span></div>
          <p className="project-note">Repository and live demo links have not been provided.</p>
        </div>
      </section>
    </div>
  );
}

function Projects() {
  const [showDetails, setShowDetails] = useState(false);
  const closeDetails = () => setShowDetails(false);
  return (
    <section className="projects-section section-pad" id="projects">
      <div className="page-width">
        <div className="projects-heading">
          <SectionHeading number="03" eyebrow="SELECTED WORK" title={<>Useful things,<br /><span>built with purpose.</span></>} description="A practical project focused on helping people find blood donors when time matters." />
          <span className="project-total">01 <span>PROJECT</span></span>
        </div>
        <article className="project-card">
          <div className="project-visual">
            <div className="project-visual-label"><span>CASE STUDY / 001</span><span>HEALTHCARE</span></div>
            <div className="project-illustration">
              <div className="blood-drop">+</div>
              <div className="map-path path-a" /><div className="map-path path-b" />
              <div className="map-pin pin-a"><MapPin size={17} /></div><div className="map-pin pin-b"><MapPin size={17} /></div>
              <div className="donor-card"><span className="donor-avatar">A</span><span><b>Donor nearby</b><small>Availability tracked</small></span><span className="donor-group">B+</span></div>
              <div className="project-visual-caption">Connecting people<br />to a helping hand.</div>
            </div>
            <span className="visual-foot">LIFELINK <span>↗</span></span>
          </div>
          <div className="project-info">
            <div className="project-meta"><span>01 — FEATURED PROJECT</span><span className="status-tag">Web application</span></div>
            <h3>LifeLink</h3>
            <h4>Blood Donor Finder</h4>
            <p>A web application developed to help users locate available blood donors through donor registration, blood group filters, and city-based search.</p>
            <div className="project-stack"><span>Python</span><span>Flask</span><span>SQLite</span></div>
            <button className="project-link" onClick={() => setShowDetails(true)}>Explore project <ArrowRight size={17} /></button>
          </div>
        </article>
        <div className="project-caption"><span>01 / 01</span><span>More projects will appear here as I build them.</span></div>
      </div>
      {showDetails && <ProjectModal onClose={closeDetails} />}
    </section>
  );
}

function Education() {
  return (
    <section className="education-section section-pad" id="education">
      <div className="page-width education-layout">
        <div><SectionHeading number="04" eyebrow="THE LEARNING PATH" title={<>A foundation for<br /><span>what comes next.</span></>} description="My academic journey so far." /></div>
        <div className="timeline">
          {education.map((item, index) => <article className={`timeline-item ${item.current ? 'timeline-current' : ''}`} key={item.credential}>
            <span className="timeline-marker">{item.current ? <GraduationCap size={17} /> : <span>{String(index + 1).padStart(2, '0')}</span>}</span>
            <div className="timeline-content">
              <div className="timeline-date">{item.date}{item.current && <span className="current-pill">IN PROGRESS</span>}</div>
              <h3>{item.credential}</h3><p>{item.institution}</p>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function Learning() {
  const [showCertificate, setShowCertificate] = useState(false);
  return (
    <section className="learning-section section-pad" id="learning">
      <div className="page-width learning-layout">
        <SectionHeading number="05" eyebrow="ALWAYS IN PROGRESS" title={<>Keep learning.<br /><span>Keep moving.</span></>} description="Courses and training that are part of my ongoing learning journey." />
        <div className="learning-list">
          <article className="learning-item certificate-item">
            <div className="learning-mark coursera-mark">C</div>
            <div className="learning-main"><span>COURSE · COURSERA</span><h3>Introduction to AI for Beginners</h3><p>SkillsBooster Academy <i>·</i> Dec 23, 2026</p></div>
            <div className="learning-actions"><button onClick={() => setShowCertificate(true)}>Certificate <ArrowUpRight size={15} /></button><a href="https://coursera.org/verify/59F1I1BYJDQO" target="_blank" rel="noreferrer">Verify <ExternalLink size={14} /></a></div>
          </article>
          <article className="learning-item"><div className="learning-mark"><BrainCircuit size={21} /></div><div className="learning-main"><span>TRAINING</span><h3>AI Using Python</h3><p>Training details not provided</p></div></article>
          <article className="learning-item"><div className="learning-mark"><Laptop2 size={20} /></div><div className="learning-main"><span>TRAINING</span><h3>Digital Literacy</h3><p>Training details not provided</p></div></article>
        </div>
      </div>
      {showCertificate && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowCertificate(false); }}>
        <section className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-title">
          <button className="icon-button modal-close" onClick={() => setShowCertificate(false)} aria-label="Close certificate details"><X size={19} /></button>
          <div className="certificate-preview"><span className="certificate-seal">C</span><span className="certificate-overline">CERTIFICATE OF COMPLETION</span><h2 id="certificate-title">Introduction to AI for Beginners</h2><p>Issued by SkillsBooster Academy via Coursera</p><div className="certificate-rule" /><span>DECEMBER 23, 2026</span><small>Credential ID · 59F1I1BYJDQO</small></div>
          <p className="certificate-disclaimer">Preview recreated from the provided course details. Original certificate file was not included.</p>
          <a className="button button-dark verify-button" href="https://coursera.org/verify/59F1I1BYJDQO" target="_blank" rel="noreferrer">Verify on Coursera <ExternalLink size={15} /></a>
        </section>
      </div>}
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [state, setState] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const update = (event) => setForm((value) => ({ ...value, [event.target.name]: event.target.value }));
  async function submit(event) {
    event.preventDefault();
    setState('sending');
    setFeedback('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Your message could not be sent.');
      setState('sent');
      setFeedback('Thanks — your message has been received.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setState('error');
      setFeedback(error.message === 'Failed to fetch' ? 'The message service is unavailable. Please email me directly.' : error.message);
    }
  }
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="page-width contact-layout">
        <div className="contact-copy">
          <SectionHeading number="06" eyebrow="SAY HELLO" title={<>Good things start<br /><span>with a conversation.</span></>} description="Open to entry-level opportunities and thoughtful conversations about software, AI, and learning." light />
          <a className="contact-email" href={`mailto:${email}`}>{email}<ArrowUpRight size={18} /></a>
          <span className="contact-location"><MapPin size={15} /> Charsadda, Pakistan</span>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-row">
            <label>Your name<input name="name" value={form.name} onChange={update} required minLength="2" maxLength="100" autoComplete="name" placeholder="How should I address you?" /></label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={update} required maxLength="254" autoComplete="email" placeholder="you@example.com" /></label>
          </div>
          <label>Subject<input name="subject" value={form.subject} onChange={update} required minLength="2" maxLength="160" placeholder="What’s on your mind?" /></label>
          <label>Message<textarea name="message" value={form.message} onChange={update} required minLength="10" maxLength="5000" rows="4" placeholder="Share a little context..." /></label>
          <div className="form-bottom"><button className="button button-accent" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'} <Send size={15} /></button>
            {feedback && <span className={`form-feedback ${state}`} role="status">{feedback}</span>}</div>
          <span className="form-privacy">Your message is stored securely. No email will be claimed as sent unless email delivery is configured.</span>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="footer"><div className="page-width footer-inner"><a className="footer-brand" href="#home">ff.<span> FAHAD FAHEEM</span></a><span>Designed &amp; developed with care.</span><span>© {new Date().getFullYear()} Fahad Faheem</span><a className="back-top" href="#home" aria-label="Back to top">Back to top ↑</a></div></footer>;
}

export default function App() {
  const [dark, toggleTheme] = useTheme();
  return <><Nav dark={dark} toggleTheme={toggleTheme} /><main><Hero /><About /><Skills /><Projects /><Education /><Learning /><Contact /></main><Footer /></>;
}
