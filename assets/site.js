const projects = {
  edunova: {
    kicker: 'EdTech · 2024 — Present',
    title: 'EduNova',
    role: 'Founder & CEO',
    status: 'In production',
    description: 'A gamified learning platform for African university students. It pairs structured courses with progress mechanics and an AI tutor so study support is available outside lecture hours.',
    points: [
      'Designed and launched XP points, daily streaks and live leaderboards to keep students coming back.',
      'Integrated Nova, a Claude-powered AI tutor serving 30+ active students with 95%+ reported satisfaction.',
      'Built a freemium subscription model with Telecel Mobile Money and an end-to-end billing workflow.',
      'Optimised a single-file deployment for low-bandwidth networks, cutting load times by 60%.'
    ],
    stack: ['JavaScript', 'Claude AI', 'Supabase', 'Tailwind CSS', 'Netlify', 'Telecel Mobile Money'],
    links: []
  },
  kingdompower: {
    kicker: 'Learning technology · 2024 — Present',
    title: 'Kingdom Power Smart Campus System',
    role: 'Founder & Lead Developer',
    status: 'In production',
    description: 'An AI-supported learning management system built around the University of Cape Coast, with distinct experiences for students, lecturers and administrators.',
    points: [
      'Architected student, lecturer and administrator roles with tailored dashboards and workflows.',
      'Integrated Claude AI for content generation and tutoring — an estimated 50% reduction in manual lecturer content creation.',
      'Designed PostgreSQL schemas, role-based access control and real-time synchronisation.',
      'Paired local storage with Supabase cloud data so the app stays usable on unreliable connections.'
    ],
    stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'Claude AI', 'Netlify', 'Telecel Mobile Money'],
    links: []
  },
  kingdomflow: {
    kicker: 'Community technology · 2024 — Present',
    title: 'KingdomFlow',
    role: 'Product builder',
    status: 'Live application',
    description: 'A church and ministry operations workspace that helps teams coordinate people, participation and communication in one place.',
    points: [
      'Member, family, visitor, attendance and follow-up management.',
      'Departments, ministries, groups, events, prayer requests and contributions.',
      'A communication centre covering email, WhatsApp and lower-cost SMS.',
      'AI assistance and Google Workspace-connected features in the evolving product.'
    ],
    stack: ['Zite', 'AI integrations', 'Google Workspace', 'TextBee SMS'],
    links: [['Open KingdomFlow', 'https://kingdomflow.zite.so'], ['View on GitHub', 'https://github.com/degraftjohn2040-sudo/kingdomflow']]
  },
  creatorforge: {
    kicker: 'Creative technology · 2026',
    title: 'CreatorForge AI',
    role: 'Product builder',
    status: 'In development',
    description: 'An AI-assisted production workspace that takes one idea and helps creators turn it into scripts, video, images and voice — then manage the output.',
    points: [
      'Separate studios for scriptwriting, video, image and voice.',
      'Thumbnail design, video editing and a shared media library.',
      'Project organisation, brand kits, integrations and an AI copilot.'
    ],
    stack: ['React', 'Firebase', 'Gemini AI'],
    links: []
  },
  queueless: {
    kicker: 'Service workflows · 2026',
    title: 'QueueLess',
    role: 'Software project builder',
    status: 'Public demo',
    description: 'A queue and service-request platform for campus offices, with separate journeys for students, staff and administrators.',
    points: [
      'Students create requests and receive a unique, traceable ticket code.',
      'Staff review, approve and notify students of progress.',
      'Administrators monitor queues and oversee service levels.',
      'Ticket lookup and downloadable ticket details.'
    ],
    stack: ['AppDeploy', 'Role-based access', 'Ticket workflows'],
    links: [['Open live demo', 'https://queueless-8uwkht.v2.appdeploy.ai/']]
  },
  mcci: {
    kicker: 'Community mobile · 2026',
    title: 'MCCI Connect',
    role: 'Product & app builder',
    status: 'Live web application',
    description: 'A mobile-first community app for Miracle City Church International that makes member access and church communication simpler.',
    points: [
      'Community connection and member onboarding.',
      'Simplified member registration and sign-in.',
      'Android packaging work to align the native shell with the web app.'
    ],
    stack: ['AppDeploy', 'Mobile-first UX', 'Android / PWA'],
    links: [['Open MCCI Connect', 'https://mcci-connect-s7ej00.v2.appdeploy.ai/'], ['View on GitHub', 'https://github.com/degraftjohn2040-sudo/MCCI-CONECT-']]
  },
  penda: {
    kicker: 'Student accommodation · Black Tech · 2026',
    title: 'Penda',
    role: 'Group Leader, Black Tech',
    status: 'In development',
    description: 'A hostel discovery and management platform being built by the Black Tech team for students looking for accommodation near campus.',
    points: [
      'Lead a five-member team and own direction and delivery priorities.',
      'Plan hostel discovery with price, facility and availability comparisons.',
      'Shape contact and reservation flows between students and hostel managers.',
      'Run client-facing coordination and project planning.'
    ],
    stack: ['Product planning', 'Team leadership', 'Reservation workflows'],
    links: []
  },
  navigator: {
    kicker: 'Data structures & algorithms · Group 25',
    title: 'UCC Graph Navigator',
    role: 'Academic project contributor',
    status: 'University coursework',
    description: 'A campus navigation project that models University of Cape Coast locations as a graph to explore routing between them.',
    points: [
      'Represent campus locations as vertices and paths as weighted edges.',
      'Apply graph traversal and shortest-path algorithms.',
      'Show how graph models support route discovery and navigation.'
    ],
    stack: ['Graph data structures', 'Graph traversal', 'Shortest-path algorithms'],
    links: []
  },
  hospital: {
    kicker: 'Health information systems',
    title: 'Hospital Patient Management System',
    role: 'Project exploration',
    status: 'Early-stage repository',
    description: 'An early repository in my interest in practical information systems. Detailed modules and implementation status are not yet published, so they are intentionally not claimed here.',
    points: ['Repository created; feature set and release status to be published.'],
    stack: [],
    links: [['View on GitHub', 'https://github.com/degraftjohn2040-sudo/hospital-patient-management-system']]
  }
};

const header = document.querySelector('[data-header]');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const nav = document.getElementById('site-nav');
const navToggle = document.querySelector('[data-nav-toggle]');
const setNav = (open) => {
  nav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
};
navToggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
nav.addEventListener('click', (event) => { if (event.target.closest('a')) setNav(false); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); navToggle.focus(); } });

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

const dialog = document.querySelector('[data-case]');
const field = (name) => dialog.querySelector(`[data-case-${name}]`);
const listItems = (items) => items.map((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  return li;
});

const openCase = (key) => {
  const project = projects[key];
  if (!project) return;
  field('kicker').textContent = project.kicker;
  field('title').textContent = project.title;
  field('role').textContent = project.role;
  field('status').textContent = project.status;
  field('desc').textContent = project.description;
  field('points').replaceChildren(...listItems(project.points));
  field('stack').replaceChildren(...listItems(project.stack));
  field('stack-wrap').hidden = project.stack.length === 0;
  field('links').replaceChildren(...project.links.map(([label, href]) => {
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = `${label} ↗`;
    return a;
  }));
  dialog.showModal();
  dialog.scrollTop = 0;
};

document.querySelectorAll('[data-project]').forEach((trigger) => {
  trigger.addEventListener('click', () => openCase(trigger.dataset.project));
});
dialog.querySelector('[data-case-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
