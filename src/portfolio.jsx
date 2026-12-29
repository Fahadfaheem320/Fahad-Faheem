import { useEffect, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Check,
  Code2, Download, ExternalLink, Github, GraduationCap, Laptop2, MapPin, Menu, Moon, Send,
  Sparkles, Sun, X,
} from 'lucide-react';

const email = 'fahadfaheem137@gmail.com';
const resumePath = '/assets/fahad-faheem-cv-redacted.pdf';
const lifeLinkRepository = 'https://github.com/Fahadfaheem320/Life-Link';

const skills = [
  { title: 'Programming', items: ['Python'], note: 'Building a strong programming foundation.' },
  { title: 'Web development', items: ['Flask', 'HTML', 'CSS', 'JavaScript'], note: 'Applied in practical web projects.' },
  { title: 'Data', items: ['SQLite'], note: 'Relational data for application projects.' },
  { title: 'Ways of working', items: ['AI-assisted development', 'Vibe coding'], note: 'Using modern tools while growing core development skills.' },
];

const lifeLinkScreenshots = [
  { src: '/assets/lifelink-homepage.png', alt: 'LifeLink home page with donor-search and donor-registration actions' },
  { src: '/assets/lifelink-how-it-works.png', alt: 'LifeLink process section describing donor search, blood requests, and coordination' },
  { src: '/assets/lifelink-footer.png', alt: 'LifeLink community sign-up callout and site footer' },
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
        <a className="nav-resume" href={resumePath} download>Download CV <Download size={14} /></a>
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
        <h1>Hi, I am Fahad,<br /><span>AI Student &amp;</span><br />Developer.</h1>
        <span className="hero-accent" />
        <p className="hero-name">I’m an Artificial Intelligence student focused on Python and practical software. I enjoy building useful tools and learning through hands-on projects.</p>
        <div className="hero-stats" aria-label="Portfolio highlights">
          <div><strong>02</strong><span>Featured projects</span></div>
          <div><strong>03</strong><span>Certificates</span></div>
        </div>
      </div>
      <div className="hero-art">
        <img className="hero-portrait" src="/assets/fahad-faheem-profile.webp" alt="Portrait of Fahad Faheem" />
      </div>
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
          <a className="button button-dark project-repository" href={lifeLinkRepository} target="_blank" rel="noreferrer">
            <Github size={16} /> View source on GitHub <ExternalLink size={14} />
          </a>
          <p className="project-note">A live demo link has not been provided.</p>
        </div>
      </section>
    </div>
  );
}

function Projects() {
  const [showDetails, setShowDetails] = useState(false);
  const [filter, setFilter] = useState('All');
  const [lifeLinkScreenshot, setLifeLinkScreenshot] = useState(0);
  const closeDetails = () => setShowDetails(false);
  const changeLifeLinkScreenshot = (offset) => {
    setLifeLinkScreenshot((current) => (current + offset + lifeLinkScreenshots.length) % lifeLinkScreenshots.length);
  };
  const projectItems = [
    {
      id: 'lifelink',
      title: 'LifeLink',
      subtitle: 'Blood Donor Finder',
      description: 'A donor-finding web application with donor registration, blood-group filters, and city-based search.',
      category: 'Web apps',
      technologies: ['Python', 'Flask', 'SQLite'],
      repository: lifeLinkRepository,
    },
    {
      id: 'portfolio',
      title: 'Developer Portfolio',
      subtitle: 'Personal website',
      description: 'A responsive React portfolio with a Node.js contact API, project highlights, and certificate previews.',
      category: 'React + Node',
      technologies: ['React', 'Vite', 'Node.js', 'Express'],
      repository: 'https://github.com/Fahadfaheem320/Fahad-Faheem',
    },
  ];
  const filters = ['All', 'Web apps', 'Python', 'React + Node'];
  const visibleProjects = filter === 'All' ? projectItems : projectItems.filter((project) => (
    project.category === filter || project.technologies.includes(filter)
  ));
  return (
    <section className="projects-section section-pad" id="projects">
      <div className="page-width">
        <div className="projects-gallery">
          <div className="gallery-heading">
            <h2>Featured Projects</h2>
            <p>A selection of my work, built while learning and exploring.</p>
          </div>
          <div className="project-filters" aria-label="Filter projects">
            {filters.map((item) => <button
              className={filter === item ? 'active' : ''}
              key={item}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >{item}</button>)}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => <article className="gallery-card" key={project.id}>
              <div className={`gallery-image gallery-image-${project.id}`}>
                {project.id === 'lifelink' ? (
                  <div className="lifelink-screenshot-gallery">
                    <img src={lifeLinkScreenshots[lifeLinkScreenshot].src} alt={lifeLinkScreenshots[lifeLinkScreenshot].alt} />
                    <div className="life-image-controls" role="group" aria-label="LifeLink project screenshots">
                      <button type="button" onClick={() => changeLifeLinkScreenshot(-1)} aria-label="Previous LifeLink screenshot"><ArrowRight className="rotate-left" size={13} /></button>
                      <div className="life-image-dots">
                        {lifeLinkScreenshots.map((screenshot, index) => <button
                          type="button"
                          className={index === lifeLinkScreenshot ? 'active' : ''}
                          key={screenshot.src}
                          onClick={() => setLifeLinkScreenshot(index)}
                          aria-label={`Show LifeLink screenshot ${index + 1}`}
                          aria-pressed={index === lifeLinkScreenshot}
                        />)}
                      </div>
                      <button type="button" onClick={() => changeLifeLinkScreenshot(1)} aria-label="Next LifeLink screenshot"><ArrowRight size={13} /></button>
                    </div>
                  </div>
                ) : (
                  <div className="mini-portfolio" aria-hidden="true">
                    <div className="mini-portfolio-nav"><b>ff.</b><span>ABOUT&nbsp;&nbsp; WORK&nbsp;&nbsp; CONTACT</span></div>
                    <div className="mini-portfolio-body"><div><small>AI STUDENT · DEVELOPER</small><strong>Hi, I am Fahad.</strong><i>Curious mind.<br />Building useful things.</i></div><img src="/assets/fahad-faheem-profile.webp" alt="" /></div>
                  </div>
                )}
              </div>
              <div className="gallery-card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="gallery-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="gallery-actions">
                  {project.id === 'lifelink' && <button className="gallery-button primary" onClick={() => setShowDetails(true)}>Project details <ArrowRight size={14} /></button>}
                  <a className="gallery-button secondary" href={project.repository} target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a>
                </div>
              </div>
            </article>)}
            {visibleProjects.length === 0 && <p className="no-projects">No projects match this filter yet.</p>}
          </div>
          <div className="project-pagination" aria-label="Project count">Showing {visibleProjects.length} of {projectItems.length} projects</div>
        </div>
      </div>
      {showDetails && <ProjectModal onClose={closeDetails} />}
    </section>
  );
}

function Education() {
  return (
    <section className="education-section section-pad" id="education">
      <div className="page-width education-layout">
        <div><SectionHeading number="03" eyebrow="THE LEARNING PATH" title={<>A foundation for<br /><span>what comes next.</span></>} description="My academic journey so far." /></div>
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

const certificates = [
  {
    id: 'coursera',
    category: 'COURSE · COURSERA',
    title: 'Introduction to AI for Beginners',
    issuer: 'SkillsBooster Academy via Coursera',
    date: '23 Dec 2026',
    detail: 'Credential ID · 59F1I1BYJDQO',
    file: '/assets/coursera-introduction-to-ai.pdf',
    verification: 'https://coursera.org/verify/59F1I1BYJDQO',
    format: 'pdf',
  },
  {
    id: 'python',
    category: 'DIGISKILLS TRAINING',
    title: 'Artificial Intelligence Using Python',
    issuer: 'DigiSkills Training Program · DSTP 3.0, Batch 03',
    date: '20 Jul 2026',
    detail: 'Certificate ID · JXRPZYQMK · Apr–Jul 2026',
    file: '/assets/digiskills-ai-using-python.jpg',
    verification: 'https://digiskills.pk/verify',
    format: 'image',
  },
  {
    id: 'digital-literacy',
    category: 'DIGISKILLS TRAINING',
    title: 'Digital Literacy',
    issuer: 'DigiSkills Training Program · DSTP 3.0, Batch 04',
    date: '18 Nov 2026',
    detail: 'Certificate ID · 6EUU8STMK · Aug–Oct 2026',
    file: '/assets/digiskills-digital-literacy.pdf',
    verification: 'https://digiskills.pk/verify',
    format: 'pdf',
  },
];

function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    const close = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', close);
    document.body.classList.add('modal-open');
    return () => { window.removeEventListener('keydown', close); document.body.classList.remove('modal-open'); };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-title">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close certificate preview"><X size={19} /></button>
        <div className="certificate-file-preview">
          {certificate.format === 'image'
            ? <img src={certificate.file} alt={`${certificate.title} certificate`} />
            : <iframe src={`${certificate.file}#toolbar=0&navpanes=0`} title={`${certificate.title} certificate preview`} />}
        </div>
        <div className="certificate-modal-footer">
          <span>{certificate.detail}</span>
          <a className="button button-dark" href={certificate.file} download>Download certificate <Download size={15} /></a>
        </div>
      </section>
    </div>
  );
}

function Learning() {
  const [activeCertificate, setActiveCertificate] = useState(null);
  const closeCertificate = () => setActiveCertificate(null);
  return (
    <section className="learning-section section-pad" id="learning">
      <div className="page-width learning-layout">
        <SectionHeading number="04" eyebrow="ALWAYS IN PROGRESS" title={<>Keep learning.<br /><span>Keep moving.</span></>} description="Courses and training that are part of my ongoing learning journey." />
        <div className="learning-list">
          {certificates.map((certificate, index) => <article className="learning-item" key={certificate.id}>
            <div className={`learning-mark ${index === 0 ? 'coursera-mark' : ''}`}>{index === 0 ? 'C' : index === 1 ? <BrainCircuit size={21} /> : <Laptop2 size={20} />}</div>
            <div className="learning-main"><span>{certificate.category}</span><h3>{certificate.title}</h3><p>{certificate.issuer} <i>·</i> {certificate.date}</p></div>
            <div className="learning-actions">
              <button onClick={() => setActiveCertificate(certificate)}>View certificate <ArrowUpRight size={15} /></button>
              <a href={certificate.verification} target="_blank" rel="noreferrer">Verify <ExternalLink size={14} /></a>
            </div>
          </article>)}
        </div>
      </div>
      {activeCertificate && <CertificateModal certificate={activeCertificate} onClose={closeCertificate} />}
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
          <SectionHeading number="05" eyebrow="SAY HELLO" title={<>Good things start<br /><span>with a conversation.</span></>} description="Open to entry-level opportunities and thoughtful conversations about software, AI, and learning." light />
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
