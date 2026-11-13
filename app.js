(function (g) {
  'use strict';
  const { createElement: h, useState, useEffect, useRef } = g.React;
  const c = g.PORTFOLIO;
  const Arrow = () => h('span', { 'aria-hidden': true, className: 'arrow' }, '↗');
  const Eyebrow = ({ children, className = '' }) => h('p', { className: 'eyebrow ' + className }, children);
  const External = ({ href, children, className = '' }) => h('a', { href, className }, children, h(Arrow));
  function ThemeIcon({ name }) {
    const paths = {
      light: [h('circle', { key: 'c', cx: 12, cy: 12, r: 4 }), h('path', { key: 'p', d: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5' })],
      dark: [h('path', { key: 'p', d: 'M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z' })],
      system: [h('rect', { key: 'r', x: 3, y: 4, width: 18, height: 13, rx: 2 }), h('path', { key: 'p', d: 'M8 21h8m-4-4v4' })]
    };
    return h('svg', { width: 17, height: 17, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, paths[name]);
  }
  function ThemeControl() {
    const [choice, setChoice] = useState('system');
    useEffect(() => {
      const sync = () => setChoice(g.portfolioTheme.getChoice());
      sync(); window.addEventListener('portfolio-theme-change', sync);
      return () => window.removeEventListener('portfolio-theme-change', sync);
    }, []);
    return h('div', { className: 'theme-control', role: 'group', 'aria-label': 'Color theme' },
      ['light', 'dark', 'system'].map(name => h('button', { key: name, type: 'button', title: name[0].toUpperCase() + name.slice(1) + ' theme', 'aria-label': name[0].toUpperCase() + name.slice(1) + ' theme', 'aria-pressed': choice === name, onClick: () => g.portfolioTheme.setChoice(name) }, h(ThemeIcon, { name }))));
  }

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
      h('nav', { id: 'main-nav', 'aria-label': 'Main navigation', className: open ? 'nav open' : 'nav' },
        [['#projects', 'Work'], ['#about', 'About'], ['#blog', 'Notes'], ['#contact', 'Let’s talk']].map(([href, label]) =>
          h('a', { key: href, href, className: href === '#contact' ? 'nav-contact' : '', onClick: () => setOpen(false) }, label, href === '#contact' && h(Arrow)))),
      h('div', { className: 'nav-tools' }, h(ThemeControl), h('button', { className: 'menu-toggle', ref: menuButton, 'aria-expanded': open, 'aria-controls': 'main-nav', onClick: () => setOpen(!open) }, open ? 'Close' : 'Menu'))));
  }

  function Hero() {
    const artifact = c.featured.artifacts[0];
    return h('section', { className: 'hero wrap', 'aria-labelledby': 'hero-title' },
      h('div', { className: 'hero-copy' },
        h(Eyebrow, null, h('span', { className: 'status-dot', 'aria-hidden': true }), 'VIVEK SD · SOFTWARE DEVELOPER'),
        h('h1', { id: 'hero-title' }, 'Built with logic.', h('br'), h('span', null, 'Made with care.')),
        h('p', { className: 'intro' }, c.intro),
        h('div', { className: 'hero-actions' }, h('a', { href: '#projects', className: 'button button-dark' }, 'Explore my work', h('span', { 'aria-hidden': true }, '↓')), h('a', { href: '#contact', className: 'button button-secondary' }, 'Let’s talk', h(Arrow)))),
      h('div', { className: 'workspace-showcase' },
        h('div', { className: 'workspace-bar' }, h('span', { className: 'window-dots', 'aria-hidden': true }, h('i'), h('i'), h('i')), h('span', null, 'a thought, in progress'), h('span', { className: 'workspace-language' }, 'VIVEK / WORKSPACE')),
        h('div', { className: 'workspace-grid' },
          h('div', { className: 'source-panel' }, h('div', { className: 'file-tab' }, h('span', { 'aria-hidden': true }, '⌘'), ' restore.py', h('span', { className: 'source-tag' }, 'SOURCE EXCERPT')),
            h('div', { className: 'source-code' }, h('span', { className: 'code-comment' }, '# Make the next rebuild reversible.'), h('br'), h('br'), h('span', { className: 'code-keyword' }, 'def '), h('span', { className: 'code-function' }, 'digest'), '(path):', h('br'), '    ', h('span', { className: 'code-keyword' }, 'return '), 'hashlib.sha256(', h('br'), '        path.read_bytes()', h('br'), '    ).hexdigest()'),
            h('div', { className: 'source-footer' }, h('span', { className: 'source-icon', 'aria-hidden': true }, '↳'), h('p', null, 'The small details', h('br'), h('span', null, 'are the whole point.')))),
          h('div', { className: 'workspace-preview' }, h('div', { className: 'preview-label' }, h('span', null, 'EVERFOREST / HYPRLAND'), h('span', null, '01')), h('img', { src: artifact.image, alt: artifact.alt, width: artifact.width, height: artifact.height, fetchPriority: 'high' }))),
        h('a', { className: 'workspace-caption', href: '#everforest' }, h('span', null, 'My daily workspace, thoughtfully rebuilt.'), h('span', null, 'Explore Everforest ', h(Arrow)))),
      h('div', { className: 'hero-foot' }, h('p', null, 'WEB ENGINEERING', h('span', { 'aria-hidden': true }, '/'), 'PYTHON & AI', h('span', { 'aria-hidden': true }, '/'), 'LINUX TOOLING'), h('span', null, c.location)));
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
        h('div', null, h(Eyebrow, null, '01 / ', f.category), h('h3', null, f.name), h('p', { className: 'feature-subtitle' }, f.subtitle)),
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
      h('span', { className: 'diagram-label mono' }, 'PROJECT CONCEPT'),
      h('div', { className: 'campus-map' }, h('div', { className: 'campus-node node-one' }, 'Share a skill'), h('div', { className: 'campus-node node-two' }, 'Find your people'), h('div', { className: 'campus-center' }, 'GTA', h('span', null, 'GO TO APP')), h('div', { className: 'campus-node node-three' }, 'Make something happen')),
      h('span', { className: 'diagram-foot mono' }, 'SKILLS · PEOPLE · POSSIBILITIES'));
    return h('div', { className: 'nlp-visual', role: 'img', 'aria-label': 'Matching pipeline: resume and job description to text similarity and skill overlap, producing a reviewable match' },
      h('span', { className: 'diagram-label mono' }, 'UNDER THE HOOD'),
      h('div', { className: 'pipeline' }, h('div', { className: 'pipeline-inputs' }, h('span', null, 'resume.txt'), h('span', null, 'job_description.txt')), h('div', { className: 'pipeline-arrow', 'aria-hidden': true }, '↓'), h('div', { className: 'pipeline-model' }, h('span', null, 'Text similarity'), h('span', { 'aria-hidden': true }, '+'), h('span', null, 'Skill overlap')), h('div', { className: 'pipeline-arrow', 'aria-hidden': true }, '↓'), h('div', { className: 'pipeline-result' }, 'A match you can inspect', h('span', { 'aria-hidden': true }, '↗'))),
      h('span', { className: 'diagram-foot mono' }, 'CONCEPT DIAGRAM / NO LIVE CANDIDATE DATA'));
  }

  function SelectedWork() {
    return h('section', { id: 'projects', className: 'work wrap', 'aria-labelledby': 'work-title' },
      h('div', { className: 'work-heading' }, h('div', null, h(Eyebrow, null, '01 / SELECTED WORK'), h('h2', { id: 'work-title' }, 'A few thoughts, made real.')), h('p', null, 'Different problems. The same impulse:', h('br'), 'make something useful, then make it better.')),
      h(Feature),
      h('div', { className: 'other-projects' }, c.projects.map(p => h('article', { className: 'project-row ' + p.kind, key: p.name },
        h('div', { className: 'project-copy' }, h(Eyebrow, null, p.number, ' / ', p.category), h('h3', null, p.name), h('h4', null, p.headline), h('p', null, p.description), h('p', { className: 'project-note' }, p.note), h('p', { className: 'mono project-tech' }, p.tech), h(External, { href: p.url, className: 'text-link' }, 'View project on GitHub')),
        h(ProjectVisual, { kind: p.kind })))));
  }

  function About() {
    return h('section', { id: 'about', className: 'about', 'aria-labelledby': 'about-title' }, h('div', { className: 'wrap about-grid' },
      h('div', { className: 'about-title' }, h(Eyebrow, null, '02 / THE PERSON BEHIND THE CODE'), h('h2', { id: 'about-title' }, 'Curiosity is', h('br'), 'the common', h('br'), h('em', null, 'thread.')), h('p', { className: 'about-signature' }, 'Vivek SD', h('span', null, ' / JustAthought00'))),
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
