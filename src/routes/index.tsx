import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Award, Blocks, Check, Code2, GitBranch, Github, Mail, Menu, Network, Terminal, Trophy, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroScene } from '@/components/portfolio/hero-scene';
import { portfolio, sections, scrollProgress } from '@/content/portfolio';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Julian V. — Developer Portfolio' },
    { name: 'description', content: 'Explore Julian V.’s developer portfolio: experience, technical skills, open-source work and projects in an immersive wireframe world.' },
    { property: 'og:title', content: 'Julian V. — Developer Portfolio' },
    { property: 'og:description', content: 'Code, craft and curiosity. Explore experience, open-source work and selected projects.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: PortfolioPage,
});

function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>;
}
function Section({ id, number, title, module, children, sample = false }: { id: string; number: string; title: string; module: string; children: ReactNode; sample?: boolean }) {
  return <section id={id} className="section">
    <div className="access-line"><span>&gt;</span> ACCESSING {module}... <span>[ OK ]</span></div>
    <div className="section-heading"><span className="section-number">/{number}</span><h2>{title}</h2><div className="heading-line" />{sample && <span className="sample-label">SAMPLE DATA</span>}</div>
    {children}
  </section>;
}
function PortfolioPage() {
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const update = () => {
      setProgress(scrollProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight));
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section.id;
      }
      setActive(current);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); document.getElementById('menu-toggle')?.focus(); }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('keydown', escape);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); window.removeEventListener('keydown', escape); };
  }, []);
  return <>
    <header className="site-header">
      <div className="nav-shell">
        <a href="#home" className="logo" aria-label="Julian V. home"><span className="logo-brackets">[</span> JV<span className="logo-brackets"> ]</span><span> _</span></a>
        <nav id="portfolio-nav" aria-label="Main navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {sections.map((section) => <a key={section.id} href={`#${section.id}`} className={active === section.id ? 'active' : ''} aria-current={active === section.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{section.label}</a>)}
        </nav>
        <div className="system-status"><span className="status-dot" />SYSTEM ONLINE</div>
        <Button id="menu-toggle" variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="portfolio-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
    </header>
    <progress className="reading-progress" value={progress} max={1} aria-label="Page reading progress" />
    <aside className="scroll-rail" aria-label="Section navigation">{sections.map((s) => <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'active' : ''} title={s.label} aria-label={`Go to ${s.id}`} />)}</aside>
    <main>
      <section className="hero" id="home">
        <HeroScene />
        <div className="hero-copy"><p className="hero-access"><span>&gt;</span> INITIALIZING PERSONAL_INTERFACE <span>v.01</span></p><h1>{portfolio.profile.name}</h1><p className="hero-identity">{portfolio.profile.identity}</p></div>
        <div className="hero-bottom"><div className="coordinates">LOC: EARTH / SOL SYSTEM<br />STATUS: ALWAYS BUILDING</div><a className="explore-link" href="#experience">[ SCROLL TO EXPLORE ]<ArrowDown size={17} /></a><div className="hero-version">EST. 2026<br />PORTFOLIO_OS / 001</div></div>
      </section>
      <Section id="experience" number="01" title="Experience" module="EXPERIENCE_LOG" sample>
        <div className="timeline">{portfolio.experience.map((entry) => <article className="timeline-entry" key={entry.company}><span className="timeline-node" /><div className="entry-top"><div><h3>{entry.role}</h3><span className="company">{entry.company}</span></div><span className="period">{entry.period}</span></div><p className="description">{entry.summary}</p><ul className="details">{entry.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><Tags items={entry.technologies} /></article>)}</div>
      </Section>
      <Section id="education" number="02" title="Education" module="EDUCATION_RECORDS">
        {portfolio.education.map((entry) => <article className="education-entry" key={entry.institution}><div className="entry-top"><div><h3>{entry.degree}</h3><span className="company">{entry.institution}</span></div><span className="period">{entry.period} / {entry.status}</span></div><Tags items={entry.areas} /></article>)}
      </Section>
      <Section id="certificates" number="03" title="Certificates" module="CREDENTIAL_VAULT">
        <div className="credential-grid">{portfolio.certificates.map((entry) => <article className="credential" key={entry.code}><Award className="credential-icon" size={25} /><span className="credential-code">{entry.code}</span><h3>{entry.name}</h3><p>{entry.issuer}</p><div className="credential-bottom"><span>ISSUED {entry.date}</span><span><Check size={10} className="inline" /> COMPLETED</span></div></article>)}</div>
      </Section>
      <Section id="achievements" number="04" title="Achievements" module="ACHIEVEMENT_INDEX">
        {portfolio.achievements.map((entry) => <article className="achievement" key={entry.title}><Trophy size={23} /><div><h3>{entry.title}</h3><p className="company">{entry.event}</p><p className="description">{entry.description}</p></div><span className="period">{entry.year}</span></article>)}
      </Section>
      <Section id="skills" number="05" title="Technical skills" module="SKILL_MATRIX">
        <div className="skills-grid">{portfolio.skills.map((group) => <article className="skill-group" key={group.category}><h3>&gt; {group.category.toUpperCase()}</h3><div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
      </Section>
      <Section id="opensource" number="06" title="Open source" module="PUBLIC_REPOSITORIES">
        {portfolio.opensource.map((entry) => <a className="repo" key={entry.name} href={entry.url} target="_blank" rel="noopener noreferrer"><GitBranch size={22} /><div><h3>~/ {entry.name}</h3><p className="description">{entry.description}</p><div className="repo-languages">{entry.languages.map((language) => <span key={language}>{language}</span>)}</div></div><ArrowUpRight size={17} /></a>)}
      </Section>
      <Section id="projects" number="07" title="Selected projects" module="PROJECT_DIRECTORY">
        <div className="project-grid">{portfolio.projects.map((project, i) => <a href={project.url} target="_blank" rel="noopener noreferrer" className="project" key={project.name}><div className={`project-art ${project.visual}`}><span className="art-index">PROJECT_00{i + 1}</span>{project.visual === 'dashboard' ? <Blocks /> : project.visual === 'chain' ? <Network /> : <Terminal />}<span className="art-label">{project.visual.toUpperCase()} / BUILD_01</span></div><div className="project-body"><p className="project-type">{project.type}</p><div className="project-title"><h3>{project.name}</h3><ArrowUpRight size={16} /></div><p className="description">{project.description}</p><Tags items={project.technologies} /></div></a>)}</div>
      </Section>
    </main>
    <footer className="footer"><div className="access-line"><span>&gt;</span> OPENING COMMUNICATION_CHANNEL...</div><div className="contact-row"><div><h2>Let’s build something.</h2><a className="footer-email" href={`mailto:${portfolio.profile.email}`}>{portfolio.profile.email} <ArrowUpRight className="inline" size={13} /></a></div><div className="footer-social"><Button asChild variant="outline" size="icon"><a href={portfolio.profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><Github /></a></Button><Button asChild variant="outline" size="icon"><a href={`mailto:${portfolio.profile.email}`} aria-label="Email Julian" title="Email"><Mail /></a></Button><Button asChild variant="ghost" size="icon"><a href="#home" aria-label="Return to top" title="Return to top"><ArrowUp /></a></Button></div></div><div className="footer-end"><span className="footer-command">&gt; sudo rm -rf / --no-preserve-root<span className="text-primary"> _</span></span><span>© 2026 JULIAN V. / END OF SESSION <Code2 size={11} className="inline" /></span></div></footer>
  </>;
}
