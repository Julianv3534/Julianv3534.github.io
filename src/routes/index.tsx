import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Mail, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroScene } from '@/components/portfolio/hero-scene';
import { portfolio, sections, scrollProgress } from '@/content/portfolio';
import walkerSprite from '@/assets/walker-sprite-sheet.png';
import julianCharacter from '@/assets/julian-bitfinding.png';
import julianWizardStudy from '@/assets/julian-wizard-study.png';
import julianDetective from '@/assets/julian-detective.png';
import julianAchievements from '@/assets/julian-achievements.png';
import julianCertificate from '@/assets/julian-certificate.png';
import julianProjects from '@/assets/julian-projects.png';
import julianOpenSource from '@/assets/julian-open-source.png';
import clippyCharacter from '@/assets/clippy.png';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Julian Vazquez — Software Engineer' },
    { name: 'description', content: 'Explore Julian Vazquez’s software engineering experience, education, open-source contributions and Rust projects.' },
    { property: 'og:title', content: 'Julian Vazquez — Software Engineer' },
    { property: 'og:description', content: 'Software engineering, blockchain security, open-source contributions and systems projects.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: PortfolioPage,
});

function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>;
}
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="section">
    <div className="section-heading"><h2>{title}</h2></div>
    {children}
  </section>;
}
function XIcon() {
  return <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" aria-hidden="true" focusable="false"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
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
        <nav id="portfolio-nav" aria-label="Main navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {sections.map((section) => <a key={section.id} href={`#${section.id}`} className={active === section.id ? 'active' : ''} aria-current={active === section.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{section.label}</a>)}
        </nav>
        <Button id="menu-toggle" variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="portfolio-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
    </header>
    <progress className="reading-progress" value={progress} max={1} aria-label="Page reading progress" />
    <main>
      <section className="hero" id="home">
        <HeroScene />
        <span className="walker" aria-hidden="true" style={{ backgroundImage: `url(${walkerSprite})` }} />
        <div className="hero-copy"><p className="hero-identity">{portfolio.profile.identity}</p></div>
        <div className="hero-bottom"><a className="explore-link mx-auto" href="#experience" aria-label="Explore experience"><span>Scroll down</span><ArrowDown size={17} /></a></div>
      </section>
      <Section id="experience" title="Experience">
        <div className="character-layout">
        <div className="entries">{portfolio.experience.map((entry) => <article className="entry" key={entry.company}><div className="entry-top">{entry.url ? <a className="entry-heading" href={entry.url} target="_blank" rel="noopener noreferrer"><h3>{entry.role}</h3><span className="company">{entry.company}</span></a> : <div><h3>{entry.role}</h3><span className="company">{entry.company}</span></div>}<span className="period">{entry.period}</span></div><p className="description">{entry.summary}</p><ul className="details">{entry.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><Tags items={entry.technologies} /></article>)}</div>
        <img className="section-character julian-character" src={julianCharacter} alt="Pixel-art Julian holding a Rubik’s cube" width={506} height={1264} />
        </div>
      </Section>
      <Section id="education" title="Education">
        <div className="character-layout">
        <div className="entries">{portfolio.education.map((entry) => <article className="entry" key={entry.institution}><div className="entry-top"><div><h3>{entry.degree}</h3><span className="company">{entry.institution}</span></div><span className="period">{entry.period} / {entry.status}</span></div><Tags items={entry.areas} /></article>)}</div>
        <img className="section-character wizard-character" src={julianWizardStudy} alt="Pixel-art Julian studying by candlelight with a quill" width={1302} height={1192} />
        </div>
      </Section>
      <Section id="certificates" title="Certificates">
        <div className="character-layout">
        <div className="entries">{portfolio.certificates.map((entry) => {
          const content = <><div className="entry-top"><div><h3>{entry.name}</h3><span className="company">{entry.issuer}</span></div><span className="period">{entry.date}</span></div></>;
          return entry.url
            ? <a className="entry entry-link" key={entry.code} href={entry.url} target="_blank" rel="noopener noreferrer">{content}</a>
            : <article className="entry" key={entry.code}>{content}</article>;
        })}</div>
        <img className="section-character certificate-character" src={julianCertificate} alt="Pixel-art Julian holding a certificate" width={1122} height={1376} />
        </div>
      </Section>
      <Section id="achievements" title="Achievements">
        <div className="character-layout">
        <div className="entries">{portfolio.achievements.map((entry) => <a className="entry entry-link" key={entry.title} href={entry.url} target="_blank" rel="noopener noreferrer"><div className="entry-top"><div><h3>{entry.title}</h3><span className="company">{entry.event}</span></div><span className="period">{entry.year}</span></div><p className="description">{entry.description}</p></a>)}</div>
        <img className="section-character wide-character" src={julianAchievements} alt="Pixel-art Julian celebrating an achievement" width={1514} height={1015} />
        </div>
      </Section>
      <Section id="opensource" title={'Open source contributions\n\n'}>
        <div className="character-layout">
        <div className="entries">{portfolio.opensource.map((entry) => <a className="entry entry-link" key={entry.name} href={entry.url} target="_blank" rel="noopener noreferrer"><div className="entry-top"><div><h3>{entry.name}</h3><span className="company">{entry.languages.join(' · ')}</span></div><span className="period">{entry.period}</span></div><p className="description">{entry.description}</p></a>)}</div>
        <img className="section-character wide-character" src={julianOpenSource} alt="Pixel-art Julian contributing to open source" width={1522} height={1024} />
        </div>
      </Section>
      <Section id="projects" title="My projects">
        <div className="character-layout">
        <div className="entries">{portfolio.projects.map((project) => <a className="entry entry-link" href={project.url} target="_blank" rel="noopener noreferrer" key={project.name}><div className="entry-top"><div><h3>{project.name}</h3><span className="company">{project.type}</span></div></div><p className="description">{project.description}</p><Tags items={project.technologies} /></a>)}</div>
        <img className="section-character certificate-character" src={julianProjects} alt="Pixel-art Julian working on his projects" width={1086} height={1383} />
        </div>
      </Section>
      <Section id="contact" title="Contact">
        <div className="character-layout contact-layout">
        <div className="entries">
          <a className="entry entry-link" href={`mailto:${portfolio.profile.email}`}><div className="entry-top"><div><h3>Email</h3><span className="company">{portfolio.profile.email}</span></div></div></a>
          <a className="entry entry-link" href={portfolio.profile.github} target="_blank" rel="noopener noreferrer"><div className="entry-top"><div><h3>GitHub</h3><span className="company">{portfolio.profile.github.replace('https://', '')}</span></div></div></a>
          <a className="entry entry-link" href={portfolio.profile.twitter} target="_blank" rel="noopener noreferrer"><div className="entry-top"><div><h3>X</h3><span className="company">{portfolio.profile.twitter.replace('https://', '')}</span></div></div></a>
        </div>
        <img className="section-character detective-character" src={julianDetective} alt="Pixel-art Julian as a detective at a desk with a laptop and a ringing phone" width={1297} height={1193} />
        </div>
      </Section>
    </main>
    <footer className="footer"><div className="contact-row"><div><h2>Let’s build something.</h2><a className="footer-email" href={`mailto:${portfolio.profile.email}`}>{portfolio.profile.email} <ArrowUpRight className="inline" size={13} /></a></div><img className="footer-clippy" src={clippyCharacter} alt="" aria-hidden="true" /><div className="footer-social"><Button asChild variant="outline" size="icon"><a href={portfolio.profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><Github /></a></Button><Button asChild variant="outline" size="icon"><a href={portfolio.profile.twitter} target="_blank" rel="noopener noreferrer" aria-label="X" title="X"><XIcon /></a></Button><Button asChild variant="outline" size="icon"><a href={`mailto:${portfolio.profile.email}`} aria-label="Email Julian" title="Email"><Mail /></a></Button><Button asChild variant="ghost" size="icon"><a href="#home" aria-label="Return to top" title="Return to top"><ArrowUp /></a></Button></div></div></footer>
  </>;
}
