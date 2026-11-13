(function (g) {
  'use strict';
  const { createElement: h, useState, useEffect, useRef } = g.React;
  const c = g.PORTFOLIO;
  const Arrow = ({ diagonal = false }) => h('span', { 'aria-hidden': 'true', className: 'arrow' }, diagonal ? '↗' : '↗');
  const Eyebrow = ({ children, className = '' }) => h('p', { className: 'eyebrow ' + className }, children);
  const External = ({ href, children, className = '' }) => h('a', { href, className }, children, h(Arrow));
  const SectionHeading = ({ number, label, title }) => h('div', { className: 'section-heading' },
    h(Eyebrow, null, h('span', null, number), ' / ', label), h('h2', null, title));

  function Nav() {
    const [open, setOpen] = useState(false);
    const menuButton = useRef(null);
    useEffect(() => {
      function onEscape(e) { if (e.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); } }
      function onResize() { if (window.innerWidth > 680) setOpen(false); }
      document.addEventListener('keydown', onEscape);
      window.addEventListener('resize', onResize);
      return () => { document.removeEventListener('keydown', onEscape); window.removeEventListener('resize', onResize); };
    }, [open]);
    return h('header', { className: 'header' }, h('div', { className: 'nav-wrap' },
      h('a', { href: '#top', className: 'wordmark', 'aria-label': 'Vivek SD, back to top' }, h('span', { className: 'brand-mark', 'aria-hidden': 'true' }, 'v.'), '~/viveksd'),
      h('button', { className: 'menu-toggle', ref: menuButton, 'aria-expanded': open, 'aria-controls': 'main-nav', onClick: () => setOpen(!open) }, open ? 'Close −' : 'Menu +'),
      h('nav', { id: 'main-nav', 'aria-label': 'Main navigation', className: open ? 'nav open' : 'nav' },
        [['#projects', 'Work'], ['#about', 'About'], ['#blog', 'Notes'], ['#contact', 'Let’s talk']].map(([href, label]) =>
          h('a', { key: href, href, className: href === '#contact' ? 'nav-contact' : '', onClick: () => setOpen(false) }, label, href === '#contact' && h(Arrow))))));
  }

  function Hero() {
    const artifact = c.featured.artifacts[0];
    return h('section', { className: 'hero wrap', 'aria-labelledby': 'hero-title' },
      h('div', { className: 'hero-topline' }, h(Eyebrow, null, c.name, ' / ', c.role), h('span', { className: 'location' }, c.location, ' ↗')),
      h('div', { className: 'hero-grid' },
        h('div', { className: 'hero-copy' },
          h('h1', { id: 'hero-title' }, 'Just a ', h('em', null, 'thought.'), h('br'), 'Then I', h('br'), ' build it', h('span', { className: 'green-period' }, '.')),
          h('p', { className: 'intro' }, c.intro),
          h('div', { className: 'hero-actions' }, h('a', { href: '#everforest', className: 'button button-dark' }, 'Explore my work', h('span', { 'aria-hidden': true }, '↓')), h('a', { href: '#contact', className: 'text-link' }, 'Get in touch', h(Arrow)))),
        h('a', { href: '#everforest', className: 'hero-art', 'aria-label': 'Explore Everforest, my personal Linux workspace' },
          h('div', { className: 'art-topline' }, h('span', null, 'ON MY DESKTOP'), h('span', { 'aria-hidden': true }, '01 — 03')),
          h('div', { className: 'hero-art-title' }, 'A little more', h('br'), h('em', null, 'personal.')),
          h('div', { className: 'hero-screens' }, h('img', { className: 'hero-wallpaper', src: artifact.image, alt: artifact.alt, width: artifact.width, height: artifact.height, fetchPriority: 'high' }), h('img', { className: 'hero-power', src: c.featured.artifacts[1].image, alt: '', width: 1040, height: 391 })),
          h('div', { className: 'art-caption' }, h('div', null, h('strong', null, 'Everforest / Hyprland'), h('span', null, 'My tools. My workspace. My way.')), h('span', { className: 'circle-arrow', 'aria-hidden': true }, '↗')))),
      h('div', { className: 'hero-foot' }, h('p', null, h('span', { className: 'status-dot', 'aria-hidden': true }), c.availability), h('a', { href: '#projects' }, 'SCROLL TO EXPLORE', h('span', { 'aria-hidden': true }, ' ↓'))));
  }

  function ArtifactGallery() {
    const [active, setActive] = useState(0);
    const item = c.featured.artifacts[active];
    return h('div', { className: 'artifact-gallery' },
      h('div', { className: 'artifact-toolbar' }, h('span', { className: 'mono' }, 'A CLOSER LOOK'), h('div', { className: 'artifact-switches', role: 'group', 'aria-label': 'Choose a project screenshot' },
        c.featured.artifacts.map((a, i) => h('button', { key: a.id, 'aria-pressed': i === active, onClick: () => setActive(i), 'aria-controls': 'artifact-image' }, a.label)))),
      h('figure', { className: 'artifact-figure' },
        h('div', { className: 'artifact-stage', id: 'artifact-image' }, h('img', { src: item.image, width: item.width, height: item.height, alt: item.alt, loading: 'lazy' })),
        h('figcaption', { 'aria-live': 'polite', 'aria-atomic': true }, h('span', null, item.caption), h('a', { href: item.image, target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Open ' + item.label + ' image in a new tab' }, 'Full size ↗'))));
  }

  function Feature() {
    const f = c.featured;
    return h('article', { id: 'everforest', className: 'feature' },
      h('div', { className: 'feature-top' },
        h('div', null, h(Eyebrow, null, '01 / ', f.category), h('h3', null, f.name, h('span', { className: 'feature-asterisk', 'aria-hidden': true }, '✳')), h('p', { className: 'feature-subtitle' }, f.subtitle)),
        h('div', { className: 'feature-intro' }, h('p', null, f.summary), h('p', { className: 'mono' }, f.tech), h(External, { href: f.url, className: 'text-link' }, 'Explore the repository'))),
      h(ArtifactGallery),
      h('div', { className: 'case-story' }, h('div', { className: 'case-context' }, h(Eyebrow, null, 'THE IDEA'), h('h4', null, 'A good workspace should be worth keeping.'), h('p', null, f.problem), h('span', { className: 'mono' }, f.date)),
        h('div', { className: 'case-details' },
          h('div', null, h('h4', null, 'What I worked on'), h('p', null, f.contribution)),
          h('div', null, h('h4', null, 'The decision that mattered'), h('p', null, f.decision)),
          h('div', null, h('h4', null, 'Where it landed'), h('p', null, f.outcome), h(External, { href: f.validationUrl, className: 'text-link small-link' }, 'Read the validation notes')))),
      h('p', { className: 'artifact-credit' }, 'Built on open-source tools and themes. ', h('a', { href: f.creditsUrl }, 'Upstream credits & artwork sources ↗')));
  }

  function ProjectVisual({ kind }) {
    if (kind === 'campus') return h('div', { className: 'campus-visual', role: 'img', 'aria-label': 'Project concept diagram: campus skills, activities, and conversations' },
      h('span', { className: 'diagram-label mono' }, 'THE IDEA, CONNECTED'),
      h('div', { className: 'campus-map' }, h('div', { className: 'campus-node node-one' }, 'Share a skill'), h('div', { className: 'campus-node node-two' }, 'Find your people'), h('div', { className: 'campus-center' }, 'GTA', h('span', null, 'GO TO APP')), h('div', { className: 'campus-node node-three' }, 'Make something happen')),
      h('span', { className: 'diagram-foot mono' }, 'RNSIT / STUDENT SKILL EXCHANGE'));
    return h('div', { className: 'nlp-visual', role: 'img', 'aria-label': 'Matching pipeline: resume and job description to text similarity and skill overlap, producing a reviewable match' },
      h('span', { className: 'diagram-label mono' }, 'UNDER THE HOOD'),
      h('div', { className: 'pipeline' }, h('div', { className: 'pipeline-inputs' }, h('span', null, 'resume.txt'), h('span', null, 'job_description.txt')), h('div', { className: 'pipeline-arrow', 'aria-hidden': true }, '↓'), h('div', { className: 'pipeline-model' }, h('span', null, 'Text similarity'), h('span', { 'aria-hidden': true }, '+'), h('span', null, 'Skill overlap')), h('div', { className: 'pipeline-arrow', 'aria-hidden': true }, '↓'), h('div', { className: 'pipeline-result' }, 'A match you can inspect', h('span', { 'aria-hidden': true }, '↗'))),
      h('span', { className: 'diagram-foot mono' }, 'CONCEPT DIAGRAM / NO LIVE CANDIDATE DATA'));
  }

  function SelectedWork() {
    return h('section', { id: 'projects', className: 'work wrap', 'aria-labelledby': 'work-title' },
      h('div', { className: 'work-heading' }, h('div', null, h(Eyebrow, null, '01 / SELECTED WORK'), h('h2', { id: 'work-title' }, 'Built out of curiosity.')), h('p', null, 'Different problems. The same impulse:', h('br'), 'make something useful, then make it better.')),
      h(Feature),
      h('div', { className: 'other-projects' }, c.projects.map(p => h('article', { className: 'project-row ' + p.kind, key: p.name },
        h('div', { className: 'project-copy' }, h(Eyebrow, null, p.number, ' / ', p.category), h('h3', null, p.name), h('h4', null, p.headline), h('p', null, p.description), h('p', { className: 'project-note' }, p.note), h('p', { className: 'mono project-tech' }, p.tech), h(External, { href: p.url, className: 'text-link' }, 'View project on GitHub')),
        h(ProjectVisual, { kind: p.kind })))));
  }

  function About() {
    return h('section', { id: 'about', className: 'about', 'aria-labelledby': 'about-title' }, h('div', { className: 'wrap about-grid' },
      h('div', { className: 'about-title' }, h(Eyebrow, null, '02 / THE PERSON BEHIND THE CODE'), h('h2', { id: 'about-title' }, 'A builder.', h('br'), 'Always a', h('br'), h('em', null, 'learner.')), h('p', { className: 'about-signature' }, 'Vivek SD', h('span', null, ' / JustAthought00'))),
      h('div', { className: 'about-copy' }, h('p', { className: 'about-lead' }, c.bio), h('p', null, c.bioSecond),
        h('div', { id: 'experience', className: 'education' }, h(Eyebrow, null, 'EDUCATION / ', c.education.dates), h('h3', null, c.education.title), h('p', null, c.education.place)),
        h('div', { id: 'stack', className: 'stack' }, h(Eyebrow, null, 'MY WORKING TOOLKIT'),
          h('dl', null, h('div', null, h('dt', null, 'On the web'), h('dd', null, 'React, JavaScript, TypeScript, HTML & CSS')), h('div', null, h('dt', null, 'With data'), h('dd', null, 'Python, SQL, Streamlit, scikit-learn')), h('div', null, h('dt', null, 'Underneath'), h('dd', null, 'Linux, Git, Shell, Lua')))))));
  }

  function Notes() {
    return h('section', { id: 'blog', className: 'notes wrap', 'aria-labelledby': 'notes-title' },
      h('div', { className: 'notes-intro' }, h(Eyebrow, null, '03 / BUILD NOTES'), h('h2', { id: 'notes-title' }, 'The thinking', h('br'), 'behind the doing.'), h('p', null, 'A few useful entry points into how these projects work.')),
      h('div', { className: 'note-list' }, c.notes.map(n => h('a', { href: n.url, className: 'note-link', key: n.title }, h(Eyebrow, null, n.label), h('h3', null, n.title, h(Arrow)), h('p', null, n.description)))));
  }

  function Contact() {
    const [message, setMessage] = useState('');
    async function copyEmail() {
      try { await navigator.clipboard.writeText(c.email); setMessage('Email address copied.'); }
      catch { setMessage('Copy this address: ' + c.email); }
    }
    return h('section', { id: 'contact', className: 'contact', 'aria-labelledby': 'contact-title' }, h('div', { className: 'wrap' },
      h(Eyebrow, null, '04 / START A CONVERSATION'),
      h('div', { className: 'contact-grid' }, h('h2', { id: 'contact-title' }, 'Got a thought?', h('br'), h('em', null, 'Let’s build on it.')), h('div', null, h('p', null, 'An engineering role, a web project, or an idea involving Python and AI—tell me what you’re working on and where I could help.'), h('p', { className: 'contact-availability' }, c.availability))),
      h('div', { className: 'contact-bottom' }, h('div', { className: 'email-wrap' }, h('a', { className: 'email-link', href: 'mailto:' + c.email }, c.email, h(Arrow)), h('button', { className: 'copy-button', onClick: copyEmail, 'aria-label': 'Copy email address' }, 'Copy email'), h('p', { className: 'copy-status', role: 'status' }, message)), h('div', { className: 'social-links' }, c.links.map(l => h(External, { key: l.label, href: l.url }, l.label))))));
  }

  function App() {
    return h(React.Fragment, null,
      h('a', { className: 'skip-link', href: '#main' }, 'Skip to content'), h(Nav),
      h('main', { id: 'main', tabIndex: -1 }, h(Hero), h(SelectedWork), h(About), h(Notes), h(Contact)),
      h('footer', { className: 'footer wrap' }, h('p', null, '© 2026 ', c.name), h('p', null, 'Made with intention. Still a work in progress.'), h('a', { href: '#top' }, 'Back to top ↑')));
  }
  g.PortfolioApp = App;
  if (typeof document !== 'undefined') {
    ReactDOM.hydrateRoot(document.getElementById('root'), h(App));
    document.documentElement.classList.add('js');
  }
})(globalThis);
