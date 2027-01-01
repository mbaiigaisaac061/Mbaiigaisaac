import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, BriefcaseBusiness, CheckCircle2, Code2, Database, GitBranch, Layers3,
  Mail, Menu, Monitor, MoveUpRight, Server,
  Sparkles, X, XIcon, Zap
} from 'lucide-react';
import './styles.css';

const Github = GitBranch;

const skills = [
  { group: 'Frontend', icon: Monitor, items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS'] },
  { group: 'Backend', icon: Server, items: ['Node.js', 'Express.js', 'Python', 'REST APIs'] },
  { group: 'Database', icon: Database, items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase'] },
  { group: 'Tools & Technologies', icon: Layers3, items: ['Git & GitHub', 'Docker', 'Figma', 'VS Code', 'Postman', 'Cloud deployment'] },
];

const projects = [
  { number: '01', type: 'E-commerce platform', title: 'E-commerce Website', description: 'Sample project placeholder — a fast, conversion-focused shopping experience.', tags: ['React', 'Node.js', 'PostgreSQL'], tone: 'blue' },
  { number: '02', type: 'Operations / SaaS', title: 'Business Management Dashboard', description: 'Sample project placeholder — a clear command centre for modern teams.', tags: ['Next.js', 'TypeScript', 'Charts'], tone: 'violet' },
  { number: '03', type: 'Fintech / Product', title: 'Personal Finance Application', description: 'Sample project placeholder — helping people understand and act on their money.', tags: ['React', 'Express', 'MongoDB'], tone: 'green' },
];

type Service = readonly [string, typeof Code2, string, string];

const services: Service[] = [
  ['01', Code2, 'Full-Stack Development', 'Robust, maintainable products from first interface to final API.'],
  ['02', Monitor, 'Frontend Development', 'Responsive, accessible interfaces with an exceptional feel.'],
  ['03', Server, 'Backend & APIs', 'Secure services, integrations, and reliable data flows.'],
  ['04', Zap, 'Optimization', 'Performance-minded improvements that make products feel effortless.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="app-shell">
      <div className="noise" />
      <header className="nav-wrap">
        <nav className="nav container">
          <button className="brand" onClick={() => scrollTo('top')} aria-label="Back to top"><span className="brand-mark">M</span><span>MBAIIGA<span className="brand-dot">.</span></span></button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {['about', 'work', 'services', 'contact'].map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}
            <button className="nav-cta" onClick={() => scrollTo('contact')}>Let’s talk <ArrowUpRight size={15} /></button>
          </div>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> Available for new opportunities</div>
            <p className="hero-kicker">Full-Stack Developer <span>·</span> Software Engineer</p>
            <h1>Building powerful<br /><em>digital experiences.</em></h1>
            <p className="hero-lede">I design and develop modern, scalable, and user-focused web applications that transform ideas into powerful digital solutions.</p>
            <div className="hero-actions"><button className="btn btn-primary" onClick={() => scrollTo('work')}>View my projects <ArrowUpRight size={17} /></button><button className="btn btn-ghost" onClick={() => scrollTo('contact')}>Let’s work together <MoveUpRight size={16} /></button></div>
            <div className="social-row"><span>Find me on</span><a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><GitBranch size={18} /></a><a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={18} /></a><a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><XIcon size={16} /></a><a href="mailto:hello@example.com" aria-label="Email"><Mail size={18} /></a></div>
          </div>
          <div className="hero-art" aria-label="Developer terminal illustration">
            <div className="orb orb-one" /><div className="orb orb-two" />
            <div className="terminal">
              <div className="terminal-bar"><span className="terminal-title"><span className="dot red" /><span className="dot yellow" /><span className="dot green" /> isaac.dev — bash</span><span>•••</span></div>
              <div className="terminal-body"><p><span className="code-muted">01</span> <span className="purple">const</span> <span className="blue">developer</span> <span className="white">=</span> <span className="green">{`{`}</span></p><p><span className="code-muted">02</span> &nbsp; <span className="blue">name</span><span className="white">:</span> <span className="orange">'Mbaiiga Isaac'</span><span className="white">,</span></p><p><span className="code-muted">03</span> &nbsp; <span className="blue">focus</span><span className="white">:</span> <span className="orange">'Full-Stack'</span><span className="white">,</span></p><p><span className="code-muted">04</span> &nbsp; <span className="blue">mindset</span><span className="white">:</span> <span className="orange">'Build better'</span></p><p><span className="code-muted">05</span> <span className="green">{`}`}</span></p><br /><p><span className="code-muted">06</span> <span className="purple">await</span> <span className="blue">createSomethingGreat</span><span className="white">();</span><span className="cursor" /></p></div>
            </div>
            <div className="art-caption"><span className="caption-icon"><Code2 size={15} /></span><span><strong>Turning ideas into impact</strong><small>One line of code at a time.</small></span><CheckCircle2 size={20} className="caption-check" /></div>
          </div>
        </section>

        <section className="trusted-strip"><div className="container trusted-inner"><span>What I bring to every project</span><b>Thoughtful engineering</b><b>Clean interfaces</b><b>Built to scale</b></div></section>

        <section id="about" className="section container about-section"><div className="section-label">01 / About me</div><div className="about-grid"><div><h2>Curious by nature.<br /><em>Precise by craft.</em></h2></div><div className="about-copy"><p className="lead">I’m Mbaiiga Isaac, a full-stack developer passionate about turning complex problems into simple, meaningful digital experiences.</p><p>From the first line of code to the final deployed product, I care about the details that make software feel intuitive, reliable, and ready for what comes next. I combine frontend craft with backend thinking to build products that work beautifully for the people using them.</p><button className="text-link" onClick={() => alert('CV placeholder — add your CV file here.')}>Download CV <ArrowUpRight size={16} /></button></div></div></section>

        <section className="section skills-section"><div className="container"><div className="section-label">02 / Capabilities</div><div className="section-heading"><h2>Tools for turning<br /><em>ideas into reality.</em></h2><p>A practical toolkit for building thoughtful, resilient digital products. Technologies listed are editable as my expertise evolves.</p></div><div className="skills-grid">{skills.map(({ group, icon: Icon, items }) => <div className="skill-card" key={group}><div className="skill-head"><Icon size={20} /><span>{group}</span></div><div className="skill-list">{items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></div></section>

        <section id="work" className="section container work-section"><div className="section-label">03 / Selected work</div><div className="section-heading"><h2>Projects that speak<br /><em>for my code.</em></h2><p>Sample project directions shown as placeholders until real projects and links are supplied.</p></div><div className="projects-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className={`project-visual ${project.tone}`}><span className="project-number">{project.number}</span><div className="mock-ui"><div className="mock-top"><span /><span /><span /></div><div className="mock-lines"><i /><i /><i /></div><div className="mock-chart" /></div><span className="project-arrow"><ArrowUpRight size={19} /></span></div><div className="project-meta"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href="#contact">Live demo <ArrowUpRight size={14} /></a><a href="#contact">Source code <Github size={14} /></a></div></div></article>)}</div><div className="more-projects">More project placeholders coming soon <span>→</span></div></section>

        <section id="services" className="section services-section"><div className="container"><div className="section-label">04 / What I do</div><div className="services-top"><h2>Good software is<br /><em>felt, not just seen.</em></h2><p>Every engagement is a chance to make something clearer, faster, and more useful. Here’s where I can help.</p></div><div className="services-grid">{services.map(([number, Icon, title, text]) => <div className="service-card" key={title}><span className="service-number">{number}</span><Icon size={24} /><h3>{title as string}</h3><p>{text as string}</p><ArrowUpRight size={18} className="service-arrow" /></div>)}</div></div></section>

        <section id="contact" className="section container contact-section"><div className="contact-panel"><div className="contact-info"><div className="section-label">05 / Start a conversation</div><h2>Have a project in mind?<br /><em>Let’s build something.</em></h2><p>I’m always interested in exploring innovative ideas, collaborating on exciting projects, and creating digital solutions that make a difference.</p><a href="mailto:hello@example.com" className="email-link"><Mail size={17} /> hello@example.com</a><div className="contact-social"><a href="https://github.com" aria-label="GitHub"><GitBranch size={17} /></a><a href="https://linkedin.com" aria-label="LinkedIn"><BriefcaseBusiness size={17} /></a><a href="https://x.com" aria-label="X"><XIcon size={15} /></a></div></div><form className="contact-form" onSubmit={(e) => { e.preventDefault(); const form = e.currentTarget; const data = new FormData(form); const subject = encodeURIComponent(String(data.get('subject') ?? 'Portfolio enquiry')); const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`); window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`; setSent(true); }}><div className="form-row"><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" required type="email" placeholder="you@company.com" /></label></div><label>Subject<input name="subject" required placeholder="What can I help with?" /></label><label>Message<textarea name="message" required rows={4} placeholder="Tell me a little about your project..." /></label><button type="submit" className="btn btn-primary">{sent ? 'Message ready to send' : 'Send message'} {sent ? <CheckCircle2 size={17} /> : <ArrowUpRight size={17} />}</button>{sent && <small className="form-note">Your email app should open with the message pre-filled.</small>}</form></div></section>
      </main>
      <footer><div className="container footer-inner"><div><button className="brand" onClick={() => scrollTo('top')}><span className="brand-mark">M</span><span>MBAIIGA<span className="brand-dot">.</span></span></button><p>Turning ideas into impactful digital experiences.</p></div><div className="footer-nav"><a href="#about">About</a><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></div><div className="footer-copy">© 2027 Mbaiiga Isaac<br />Built with intention.</div></div></footer>
    </div>
  );
}

export default App;

createRoot(document.getElementById('root')!).render(<App />);
