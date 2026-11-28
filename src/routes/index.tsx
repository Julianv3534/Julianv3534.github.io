import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Award, Blocks, Check, GitBranch, Github, Mail, Menu, Network, Trophy, Wrench, X } from 'lucide-react';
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
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="section">
    <div className="section-heading"><h2>{title}</h2><div className="heading-line" /></div>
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
        <a href="#home" className="logo" aria-label="Julian V. home"><span className="logo-mark" /></a>
        <nav id="portfolio-nav" aria-label="Main navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {sections.map((section) => <a key={section.id} href={`#${section.id}`} className={active === section.id ? 'active' : ''} aria-current={active === section.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{section.label}</a>)}
        </nav>
        <Button id="menu-toggle" variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="portfolio-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
    </header>
    <progress className="reading-progress" value={progress} max={1} aria-label="Page reading progress" />
    <aside className="scroll-rail" aria-label="Section navigation">{sections.map((s) => <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'active' : ''} title={s.label} aria-label={`Go to ${s.id}`} />)}</aside>
    <main>
      <section className="hero" id="home">
        <HeroScene />
        <div className="hero-copy"><p className="hero-identity">{portfolio.profile.identity}</p></div>
        <div className="hero-bottom"><a className="explore-link mx-auto" href="#experience" aria-label="Explore experience"><ArrowDown size={17} /></a></div>
      </section>
      <Section id="experience" title="Experience">
        <div className="timeline">{portfolio.experience.map((entry) => <article className="timeline-entry" key={entry.company}><span className="timeline-node" /><div className="entry-top"><div><h3>{entry.role}</h3><span className="company">{entry.company}</span></div><span className="period">{entry.period}</span></div><p className="description">{entry.summary}</p><ul className="details">{entry.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><Tags items={entry.technologies} /></article>)}</div>
      </Section>
      <Section id="education" title="Education">
        {portfolio.education.map((entry) => <article className="education-entry" key={entry.institution}><div className="entry-top"><div><h3>{entry.degree}</h3><span className="company">{entry.institution}</span></div><span className="period">{entry.period} / {entry.status}</span></div><Tags items={entry.areas} /></article>)}
      </Section>
      <Section id="certificates" title="Certificates">
        <div className="credential-grid">{portfolio.certificates.map((entry) => <article className="credential" key={entry.code}><Award className="credential-icon" size={25} /><h3>{entry.name}</h3><p>{entry.issuer}</p><div className="credential-bottom"><span>Issued {entry.date}</span><span><Check size={10} className="inline" /> Completed</span></div></article>)}</div>
      </Section>
      <Section id="achievements" title="Achievements">
        {portfolio.achievements.map((entry) => <article className="achievement" key={entry.title}><Trophy size={23} /><div><h3>{entry.title}</h3><p className="company">{entry.event}</p><p className="description">{entry.description}</p></div><span className="period">{entry.year}</span></article>)}
      </Section>
      <Section id="skills" title="Technical skills">
        <div className="skills-grid">{portfolio.skills.map((group) => <article className="skill-group" key={group.category}><h3>{group.category}</h3><div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
      </Section>
      <Section id="opensource" title="Open source">
        {portfolio.opensource.map((entry) => <a className="repo" key={entry.name} href={entry.url} target="_blank" rel="noopener noreferrer"><GitBranch size={22} /><div><h3>{entry.name}</h3><p className="description">{entry.description}</p><div className="repo-languages">{entry.languages.map((language) => <span key={language}>{language}</span>)}</div></div><ArrowUpRight size={17} /></a>)}
      </Section>
      <Section id="projects" title="Selected projects">
        <div className="project-grid">{portfolio.projects.map((project) => <a href={project.url} target="_blank" rel="noopener noreferrer" className="project" key={project.name}><div className={`project-art ${project.visual}`}>{project.visual === 'dashboard' ? <Blocks /> : project.visual === 'chain' ? <Network /> : <Wrench />}</div><div className="project-body"><p className="project-type">{project.type}</p><div className="project-title"><h3>{project.name}</h3><ArrowUpRight size={16} /></div><p className="description">{project.description}</p><Tags items={project.technologies} /></div></a>)}</div>
      </Section>
    </main>
    <footer className="footer"><div className="contact-row"><div><h2>Let’s build something.</h2><a className="footer-email" href={`mailto:${portfolio.profile.email}`}>{portfolio.profile.email} <ArrowUpRight className="inline" size={13} /></a></div><div className="footer-social"><Button asChild variant="outline" size="icon"><a href={portfolio.profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><Github /></a></Button><Button asChild variant="outline" size="icon"><a href={`mailto:${portfolio.profile.email}`} aria-label="Email Julian" title="Email"><Mail /></a></Button><Button asChild variant="ghost" size="icon"><a href="#home" aria-label="Return to top" title="Return to top"><ArrowUp /></a></Button></div></div><div className="footer-end"><span>© 2026 {portfolio.profile.name}</span></div></footer>
  </>;
}
