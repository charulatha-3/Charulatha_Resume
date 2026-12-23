import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Phone, MapPin,
  Download, Code2, Layers3, Sparkles, Menu, X, ExternalLink,
  GraduationCap, BriefcaseBusiness, Award, ChevronDown
} from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'CleanLoop AI',
    type: 'CAPSTONE PROJECT',
    description: 'An intelligent community waste management and smart waste reporting platform designed to make local waste collection more transparent and trackable.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Leaflet'],
    github: 'https://github.com/charulatha-3/Capstone-project/tree/ccceddd3efadae2219e892ec18c9328457f14fe5/CleanLoop/CleanLoop-AI',
    demo: 'https://capstone-project-blue-gamma.vercel.app/',
    featured: true,
    visual: 'clean'
  },
  {
    number: '02',
    name: 'Income & Expense Tracker',
    type: 'MILESTONE PROJECT 01',
    description: 'A browser-based income and expense tracker that helps users record transactions and keep an eye on their personal finances.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/charulatha-3/Milestone-projects/tree/09c9d68f8d5fb60f7a58f7e6d2fefaaa745607ad/income-expense-tracker',
    demo: 'https://milestone-projects-income-expense-t.vercel.app/',
    visual: 'finance'
  },
  {
    number: '03',
    name: 'Petal & Pocket',
    type: 'MILESTONE PROJECT 02',
    description: 'A responsive e-commerce storefront with a distinctive visual identity and a customer-focused shopping experience.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/charulatha-3/Milestone-projects/tree/09c9d68f8d5fb60f7a58f7e6d2fefaaa745607ad/Milestone1/petal-and-pocket',
    demo: 'https://milestone-projects-petal-and-pocket-jet.vercel.app/',
    visual: 'store'
  }
];

const skills = [
  { group: 'Programming languages', items: ['C', 'C++', 'Java', 'Python', 'JavaScript'] },
  { group: 'Web development', items: ['HTML5', 'CSS3', 'React.js', 'Bootstrap 5', 'Responsive design', 'DOM manipulation'] },
  { group: 'Design', items: ['UI/UX design', 'Figma', 'Graphic design'] },
  { group: 'Tools & workflow', items: ['Git', 'GitHub', 'Source code management'] }
];

const certifications = [
  ['UI/UX Designer', 'Edutantr', '2025'],
  ['Digital Marketing', 'Brand Monk Academy', '2026'],
  ['AWS Core Team Member', 'Amazon Web Services', '2026'],
  ['Solution Challenge', 'Google Developer Groups On Campus', '2025'],
  ['Java Programming Completion', 'Great Learning', '2025']
];

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading">
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
    {note && <p>{note}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navItems = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact']];

  return <>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">C.</span><span>CHARULATHA<span className="brand-dot">/</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {navItems.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-resume" href="/assets/Charulatha-S-Resume.pdf" download>Resume <Download size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Charulatha<br/><span>S.</span></h1>
          <div className="role-line"><span className="role-bar" /> Junior Software Developer</div>
          <p className="hero-description">I enjoy turning ideas into thoughtful digital experiences — combining code, creativity, and a curiosity for solving real-world problems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="/assets/Charulatha-S-Resume.pdf" download>Download CV <Download size={16}/></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/charulatha-3" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href="https://linkedin.com/in/charu-latha-806a4b352" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href="mailto:charulatha53127@gmail.com" aria-label="Email"><Mail size={18}/></a>
            <span className="social-caption">LET'S CONNECT</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="photo-frame"><img src="/assets/charulatha-profile.webp" alt="Professional portrait of Charulatha S" /></div>
          <div className="photo-tag tag-top"><Sparkles size={14}/> Developer in progress</div>
          <div className="photo-tag tag-bottom"><span className="tag-dot"/> Building with purpose</div>
          <div className="hero-index">01 <span>/ 06</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/></a>
      </section>

      <section className="about section-shell section-pad" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br/><em>Builder's mindset.</em></>} note="A quick introduction to the person behind the projects." />
        <div className="about-grid">
          <div className="about-statement"><span className="quote-mark">“</span><p>I'm a third-year Computer Science Engineering student who loves learning how technology can make everyday experiences better.</p></div>
          <div className="about-detail">
            <p>I'm currently pursuing my B.E. in Computer Science at Prathyusha Engineering College. My interests span software development, responsive web applications, and UI/UX design.</p>
            <p>Through academic and milestone projects, I've been building my skills across frontend development and programming while learning to create interfaces that feel clear, useful, and approachable.</p>
            <div className="quick-facts">
              <div><span className="fact-value">2028</span><span className="fact-label">GRADUATION</span></div>
              <div><span className="fact-value">8.14</span><span className="fact-label">GPA</span></div>
              <div><span className="fact-value">03</span><span className="fact-label">FEATURED PROJECTS</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills section-shell section-pad" id="skills">
        <SectionHeading eyebrow="WHAT I WORK WITH" title={<>Tools of my <em>trade.</em></>} note="A growing toolkit for designing, developing, and shipping useful experiences." />
        <div className="skills-grid">
          {skills.map((s, i) => <article className="skill-card" key={s.group}>
            <div className="skill-card-top"><span className="skill-number">0{i + 1}</span><Code2 size={19}/></div>
            <h3>{s.group}</h3>
            <div className="skill-tags">{s.items.map(item => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section className="projects section-shell section-pad" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Things I've <em>built.</em></>} note="A selection of academic and milestone projects — each one a chance to learn by making." />
        <div className="project-list">
          {projects.map(project => <article className={`project-card ${project.featured ? 'featured' : ''}`} key={project.number}>
            <div className={`project-art art-${project.visual}`}>
              <div className="art-window">
                <div className="window-top"><i/><i/><i/><span>{project.name}</span></div>
                {project.visual === 'clean' ? <div className="mock-map"><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-pin pin-one"/><div className="map-pin pin-two"/><div className="map-panel"><b>Community reports</b><span>Track. Report. Resolve.</span><div className="mini-bars"><i/><i/><i/></div></div></div> :
                project.visual === 'finance' ? <div className="mock-finance"><small>AVAILABLE BALANCE</small><b>₹ 24,850</b><div className="finance-line"><span>Income</span><strong>+ ₹32,000</strong></div><div className="finance-line"><span>Expenses</span><strong>− ₹7,150</strong></div><div className="finance-chart"><i/><i/><i/><i/><i/><i/><i/></div></div> :
                <div className="mock-store"><div className="store-swatch swatch-one"/><div className="store-swatch swatch-two"/><div className="store-swatch swatch-three"/><b>little things,<br/>lovely finds.</b><span>DISCOVER THE COLLECTION ↗</span></div>}
              </div>
              <span className="art-glow"/>
            </div>
            <div className="project-info">
              <div className="project-meta"><span>{project.number} / 03</span><span>{project.type}</span></div>
              <h3>{project.name}</h3>
              {project.featured && <span className="featured-label"><Sparkles size={12}/> FEATURED PROJECT</span>}
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Source code <ArrowUpRight size={14}/></a>
                <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ExternalLink size={14}/></a>
              </div>
            </div>
          </article>)}
        </div>
      </section>

      <section className="experience section-shell section-pad" id="experience">
        <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning by <em>doing.</em></>} note="Education, hands-on experience, and milestones along the way." />
        <div className="timeline">
          <article className="timeline-item"><div className="timeline-icon"><GraduationCap size={19}/></div><div className="timeline-content"><div className="timeline-date">2024 — 2028</div><h3>Bachelor of Engineering · Computer Science</h3><p>Prathyusha Engineering College</p><span className="timeline-note">GPA: 8.14</span></div></article>
          <article className="timeline-item"><div className="timeline-icon"><BriefcaseBusiness size={19}/></div><div className="timeline-content"><div className="timeline-date">MAY 2025 — JUL 2025</div><h3>UI/UX Design Intern</h3><p>Edutantr · Chennai</p><span className="timeline-note">Participated in UI/UX design activities and used Figma to support interface design tasks.</span></div></article>
        </div>
        <div className="cert-section"><div className="cert-heading"><Award size={18}/><h3>Certifications & recognition</h3></div><div className="cert-grid">
          {certifications.map(([name, org, year]) => <div className="cert-item" key={name}><span className="cert-year">{year}</span><b>{name}</b><span>{org}</span></div>)}
        </div></div>
        <div className="language-row"><span className="eyebrow">LANGUAGES</span><div><span>English · Fluent</span><span>Tamil · Fluent</span></div></div>
      </section>

      <section className="contact section-shell section-pad" id="contact">
        <div className="contact-panel">
          <div className="contact-orb"/>
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let's make<br/><em>something meaningful.</em></h2>
          <p>I'm always happy to connect, learn about opportunities, and talk about ideas worth building.</p>
          <a className="button button-primary" href="mailto:charulatha53127@gmail.com">Say hello <ArrowUpRight size={17}/></a>
        </div>
        <div className="contact-details">
          <a href="mailto:charulatha53127@gmail.com"><Mail size={18}/><span><small>EMAIL</small>charulatha53127@gmail.com</span><ArrowUpRight size={15}/></a>
          <a href="tel:+916385791665"><Phone size={18}/><span><small>PHONE</small>+91 63857 91665</span><ArrowUpRight size={15}/></a>
          <div><MapPin size={18}/><span><small>LOCATION</small>Arakkonam, Tamil Nadu, India</span></div>
          <a href="https://linkedin.com/in/charu-latha-806a4b352" target="_blank" rel="noreferrer"><Linkedin size={18}/><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={15}/></a>
          <a href="https://github.com/charulatha-3" target="_blank" rel="noreferrer"><Github size={18}/><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight size={15}/></a>
        </div>
      </section>
    </main>

    <footer className="footer section-shell">
      <a className="brand" href="#home"><span className="brand-mark">C.</span><span>CHARULATHA<span className="brand-dot">/</span></span></a>
      <span>Designed & built with curiosity.</span>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
      <span className="copyright">© {new Date().getFullYear()} CHARULATHA S</span>
    </footer>
  </>;
}

export default App;
