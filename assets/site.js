const projects = {
  edunova: {
    kicker: 'EdTech · Founder-led product',
    title: 'EduNova',
    role: 'Founder & CEO · Product and engineering',
    status: 'In production',
    description: 'A gamified learning platform built around the study habits and practical needs of university students. It combines structured learning, progress mechanics and an AI tutor in one student-facing experience.',
    workflow: [
      'A student opens a learning area and works through the available study material.',
      'XP, daily streaks and leaderboards make progress visible and give students a reason to return.',
      'When a topic is unclear, the student can ask Nova, the Claude-powered tutor, for help.',
      'Students can access the platform through its freemium subscription model, which includes Telecel Mobile Money billing.'
    ],
    points: [
      'Took the product from concept into a live student-facing platform and led its ongoing development.',
      'Designed the learning and progression experience around XP, streaks and live leaderboards.',
      'Integrated Nova with the Claude API and connected the product to its data layer.',
      'Built the freemium subscription and Telecel Mobile Money payment journey.'
    ],
    implementation: [
      'JavaScript drives the interactive product experience; Supabase provides the hosted data layer.',
      'The tutor uses an external Claude API integration rather than a hard-coded answer list.',
      'The deployment was tuned for lower-bandwidth use, including a lightweight single-file front end.'
    ],
    stack: ['JavaScript', 'Supabase', 'Claude API', 'Tailwind CSS', 'Netlify', 'Telecel Mobile Money'],
    links: []
  },
  kingdompower: {
    kicker: 'Learning technology · Founder-led product',
    title: 'Kingdom Power Smart Campus System',
    role: 'Founder & Lead Developer',
    status: 'In production',
    description: 'An AI-supported learning management system designed around the different responsibilities of students, lecturers and administrators at UCC. The central engineering challenge is keeping those experiences distinct while sharing one coherent data model.',
    workflow: [
      'Students enter a learning space suited to their courses and learning activities.',
      'Lecturers manage learning content and use AI-supported tools to help prepare material.',
      'Administrators oversee users and the wider learning environment.',
      'Data is synchronised with the hosted backend, with local storage used to support continuity when connectivity is unreliable.'
    ],
    points: [
      'Designed the role-based product structure and separate student, lecturer and administrator experiences.',
      'Built the application data model and connected the interface to Supabase and PostgreSQL.',
      'Integrated AI-assisted content and tutoring workflows.',
      'Worked on local-first fallbacks so weak or interrupted connectivity does not immediately block the user.'
    ],
    implementation: [
      'Role-based access control separates what each user group can see and do.',
      'PostgreSQL and Supabase provide the central data and real-time synchronisation layer.',
      'Browser storage supports continuity during connectivity interruptions; it is a fallback, not a replacement for the shared database.'
    ],
    stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'Claude API', 'Netlify', 'Telecel Mobile Money'],
    links: []
  },
  kingdomflow: {
    kicker: 'Community technology · Product build',
    title: 'KingdomFlow',
    role: 'Product builder · Workflow and integrations',
    status: 'Live application · communication work in progress',
    description: 'A church and ministry operations workspace intended to bring membership, attendance, groups and follow-up work into a more organised system. The live application is evolving as communication workflows are completed.',
    workflow: [
      'A team maintains member, family and visitor records in one workspace.',
      'People are organised into departments, ministries and groups, with events and attendance tracked alongside them.',
      'Pastoral and team follow-up can be organised around member activity and prayer requests.',
      'Communication workflows are being developed across email, WhatsApp and lower-cost SMS.'
    ],
    points: [
      'Shaped the product around the practical information church teams need to manage people and activities.',
      'Organised the member, family, visitor, attendance, ministry, group and event workflows.',
      'Connected AI features and Google Workspace-oriented workflows in the Zite workspace.',
      'Selected TextBee as a lower-cost SMS integration rather than building the communication plan around Twilio.'
    ],
    implementation: [
      'Built in the Zite environment with connected workspace and AI capabilities.',
      'Google Workspace integrations support work involving Sheets and Drive.',
      'TextBee is the selected SMS provider; email and WhatsApp campaign flows are still being completed and are not represented as fully operational.'
    ],
    stack: ['Zite', 'AI integrations', 'Google Sheets & Drive', 'TextBee SMS'],
    links: [['Open KingdomFlow', 'https://kingdomflow.zite.so'], ['View source repository', 'https://github.com/degraftjohn2040-sudo/kingdomflow']]
  },
  creatorforge: {
    kicker: 'Creative technology · Product exploration',
    title: 'CreatorForge AI',
    role: 'Product exploration',
    status: 'Concept / early exploration',
    description: 'An early product concept for an AI-assisted creative workspace. The idea is to help creators move from one brief to a set of organised media outputs without presenting separate tools as one finished product.',
    workflow: [
      'A creator starts with a brief or content idea.',
      'The concept separates script, image, video and voice tasks into dedicated work areas.',
      'Generated assets would be collected into a shared project library for review and organisation.'
    ],
    points: [
      'Defined the initial product direction and the main creative work areas.',
      'Mapped the relationship between project organisation, generation tools and a shared media library.'
    ],
    implementation: [
      'This remains a concept / early exploration and is not listed as a released application.',
      'React, Firebase and Gemini were considered as the initial implementation stack; no production readiness is claimed.'
    ],
    stack: ['React (planned)', 'Firebase (planned)', 'Gemini AI (planned)'],
    links: []
  },
  queueless: {
    kicker: 'Service workflows · Software engineering project',
    title: 'QueueLess',
    role: 'Software project builder',
    status: 'Public demonstration build',
    description: 'A campus queue and service-request concept that gives each request a traceable ticket identity and separates student, staff and administrator responsibilities.',
    workflow: [
      'A student selects a service and submits a request.',
      'The system issues a unique ticket code that can be used to find the request again.',
      'Staff review the request, update its progress and communicate the outcome to the student.',
      'Administrators oversee the service queues and the activity across staff workflows.'
    ],
    points: [
      'Translated the queue problem into distinct student, staff and administrator journeys.',
      'Specified the ticket-code lifecycle, request lookup and staff review process.',
      'Designed the project around traceability and status visibility rather than a first-come paper queue.'
    ],
    implementation: [
      'The public AppDeploy URL is a demonstration build; its presence is not a claim that every institutional workflow has been production-validated.',
      'The intended data model needs a unique ticket identifier linked to the student request, service, status and staff actions.',
      'Production use would require end-to-end testing with the target office and its real service rules.'
    ],
    stack: ['AppDeploy', 'Role-based workflows', 'Ticket lifecycle design'],
    links: [['Open public demo', 'https://queueless-8uwkht.v2.appdeploy.ai/']]
  },
  mcci: {
    kicker: 'Community mobile · Product build',
    title: 'MCCI Connect',
    role: 'Product and app builder',
    status: 'Live web app · Android parity in progress',
    description: 'A mobile-first community application for Miracle City Church International. The web version is the current product reference; native Android packaging is a separate workstream.',
    workflow: [
      'A member enters the app through a simplified profile-registration flow.',
      'The registration captures the core details required by the community experience: name, email, date of birth and phone number.',
      'Members use the community-facing features provided by the web application.'
    ],
    points: [
      'Developed the mobile-first product experience and its member onboarding direction.',
      'Worked on simplifying entry so members are not forced through an unnecessary account-creation journey.',
      'Prepared the Android packaging path while keeping the AppDeploy web product as the reference for application behaviour.'
    ],
    implementation: [
      'The live web application is built on AppDeploy.',
      'The earlier Android package did not carry the full web backend behaviour; native/backend parity is therefore still in progress and is not claimed as complete.',
      'The app should be evaluated as a live web build, not as a fully verified native Android release.'
    ],
    stack: ['AppDeploy', 'Mobile-first UX', 'Web application', 'Android packaging'],
    links: [['Open MCCI Connect', 'https://mcci-connect-s7ej00.v2.appdeploy.ai/'], ['View source repository', 'https://github.com/degraftjohn2040-sudo/MCCI-CONECT-']]
  },
  penda: {
    kicker: 'Student accommodation · Black Tech · 2026',
    title: 'Penda',
    role: 'Group Leader · Black Tech',
    status: 'In development',
    description: 'A student accommodation and hostel-management product being developed by a five-member UCC software team. The project is being shaped around the search, comparison and booking needs of students, alongside tools for hostel managers.',
    workflow: [
      'A student searches available hostels and compares location, prices, facilities and availability.',
      'The student contacts a manager or submits a reservation request for a suitable property.',
      'Hostel managers maintain property information and respond to booking requests.',
      'An administrator oversees platform activity and resolves operational issues.'
    ],
    points: [
      'Lead the five-member Black Tech team and coordinate project direction and delivery priorities.',
      'Handle client-facing conversations and help translate requirements into a product scope.',
      'Coordinate the student, hostel-manager and administrator journeys so the team is building one connected service.'
    ],
    implementation: [
      'The project is in development; the feature list describes the intended product scope, not a fully released system.',
      'The target experience covers both iOS and Android, with the backend and booking/payment workflows requiring full end-to-end validation before release.'
    ],
    stack: ['Product planning', 'Team leadership', 'Hostel discovery', 'Booking workflows'],
    links: []
  },
  navigator: {
    kicker: 'Data structures & algorithms · Group 25',
    title: 'UCC Graph Navigator',
    role: 'Academic project contributor · UCC Group 25',
    status: 'University coursework',
    description: 'A campus-navigation learning project that models University of Cape Coast locations and paths as a graph. It uses a familiar campus problem to explain how graph representations support route discovery.',
    workflow: [
      'Represent each campus location as a vertex.',
      'Represent a walkable connection between two locations as an edge, with a weight when route cost or distance is modelled.',
      'Search the graph to explore reachable locations and reason about possible paths.',
      'Apply shortest-path reasoning to compare routes between a chosen start and destination.'
    ],
    points: [
      'Worked on a Group 25 Data Structures and Algorithms project using a graph model for UCC campus navigation.',
      'Explained the relationship between vertices, edges and path costs in the context of real campus places.',
      'Connected graph traversal and shortest-path concepts to a practical route-finding problem.'
    ],
    implementation: [
      'The project is academic coursework, not a published campus navigation service.',
      'The model is G = (V, E): V represents locations and E represents the connections between them.',
      'Algorithm choices and route costs must follow the actual campus data supplied to the project.'
    ],
    stack: ['Graph data structures', 'Graph traversal', 'Shortest-path algorithms'],
    links: []
  },
  hospital: {
    kicker: 'Health information systems · Early repository',
    title: 'Hospital Patient Management System',
    role: 'Early-stage project exploration',
    status: 'Repository only · not presented as a finished product',
    description: 'An early repository related to patient-information workflows. The available project material does not yet document a complete feature set or a working release.',
    workflow: [
      'The intended domain involves organising patient and hospital information.',
      'Detailed user journeys and implemented modules have not yet been published.'
    ],
    points: [
      'Created an initial repository as a starting point for exploring health information systems.'
    ],
    implementation: [
      'No production deployment, complete feature set or operational clinical workflow is claimed.'
    ],
    stack: [],
    links: [['View repository', 'https://github.com/degraftjohn2040-sudo/hospital-patient-management-system']]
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
  field('workflow').replaceChildren(...listItems(project.workflow || []));
  field('contribution').replaceChildren(...listItems(project.points || []));
  field('implementation').replaceChildren(...listItems(project.implementation || []));
  field('stack').replaceChildren(...listItems(project.stack || []));
  field('stack-wrap').hidden = !project.stack || project.stack.length === 0;
  field('links').replaceChildren(...(project.links || []).map(([label, href]) => {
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
