/* Smart Media CRM simulation — training only. Frontend-only mock data, no APIs or auth.
   Layer B: follows the uploaded CRM screenshots. Do not restyle to the training theme. */

const C = {
  navy: '#1E2A3A', navyDeep: '#18222F', blue: '#2563EB', blueSoft: '#3B82F6', green: '#22A05B',
  page: '#F1F4F8', line: '#E4E8EF', text: '#33415C', muted: '#8A94A6', amber: '#F0A500',
};

const LINKS = {
  system: 'https://system.smartmediajo.com/',
  smJO: 'https://smartmediajo.com/',
  smSA: 'https://smartmedia.sa/',
  zenhr: 'https://app.zenhr.com/ar/users/sign_in',
  jisr: 'https://www.jisr.net/ar',
  tplPlan: 'https://drive.google.com/drive/folders/1I3YFt-blYHIf78B8k1VooXcdWWK3kr3K',
  tplLetterhead: 'https://drive.google.com/drive/folders/1hTamRGv3IkyxLD5eqG_GxVvlZv-Pt4ls?usp=sharing',
  tplIdentity: 'https://drive.google.com/drive/folders/1aWP8mW80qHa83A_WNYlczfYO-uyHq-29',
  meetingJO: 'https://docs.google.com/document/d/1t8xyNjK9n4FrqQJa7KwvzCPUNpyMZOx5/edit',
  meetingSA: 'https://docs.google.com/document/d/1yuSTkzgHK2IsbaGOCHW2j5wg5yyj2T5d/edit',
  planJO: 'https://docs.google.com/presentation/d/1rxid7CBUxTSEK6GAr68Yzz6CQtm9ML5J/edit#slide=id.g324e89f6498_0_0',
  report: 'https://docs.google.com/presentation/d/1W-wExspWui51jWHhkNPQB1d2geNrxWYw/edit?usp=drive_link&ouid=109440531292443587871&rtpof=true&sd=true',
  publishing: 'https://drive.google.com/drive/folders/1k4hQNytiEU2DCLM7NMMz2Ym4rfNw8loT?zx=622oq0w7vaux',
  motion: 'https://docs.google.com/document/d/1pLcPxXTRH8UQb1WRdiw96OoQWfDh-5Cb/edit',
};

const PDFS = {
  gws: { url: 'uploads/Google-Workspace.pdf', title: 'Google Workspace-...' },
  kpi: { url: 'uploads/KPI.pdf', title: 'KPI' },
  policies: { url: 'uploads/Company-Policies.pdf', title: 'Company Policies' },
};

const ICONS = {
  menu: 'M4 6h16M4 12h10M4 18h16', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5',
  plus: 'M12 5v14M5 12h14',
  share: 'M15 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM15 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8.7 10.7l5.6-2.4M8.7 13.3l5.6 2.4',
  check: 'M4 12l5 5L20 6', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  bell: 'M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0',
  home: 'M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z',
  link: 'M9.5 14.5l5-5M10 6l1.5-1.5a4 4 0 1 1 5.5 5.5L15.5 11M8.5 13L7 14.5A4 4 0 1 0 12.5 20L14 18.5',
  file: 'M13 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8zM13 3v5h5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1',
  chart: 'M5 4v15a1 1 0 0 0 1 1h14M9 15l3-4 3 3 4-6',
  taskCheck: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8.5 12.2l2.4 2.4 4.6-4.8',
  support: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2M8.8 15.2l-3.2 3.2',
  leads: 'M4 6h16v12H4zM8 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
  utilities: 'M10.3 4.3a2 2 0 0 1 3.4 0l.6 1.1 1.2-.2a2 2 0 0 1 2.3 2.3l-.2 1.2 1.1.6a2 2 0 0 1 0 3.4l-1.1.6.2 1.2a2 2 0 0 1-2.3 2.3l-1.2-.2-.6 1.1a2 2 0 0 1-3.4 0l-.6-1.1-1.2.2a2 2 0 0 1-2.3-2.3l.2-1.2-1.1-.6a2 2 0 0 1 0-3.4l1.1-.6-.2-1.2a2 2 0 0 1 2.3-2.3l1.2.2zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
  chevronL: 'M15 6l-6 6 6 6', chevronR: 'M9 6l6 6-6 6', chevronD: 'M6 9l6 6 6-6',
  refresh: 'M20 12a8 8 0 1 1-2.6-5.9M20 4v4h-4',
  warning: 'M12 4l9 16H3zM12 10v4M12 17h.01', list: 'M4 6h16M4 12h16M4 18h16',
  print: 'M7 9V4h10v5M7 18H5a1 1 0 0 1-1-1v-5h16v5a1 1 0 0 1-1 1h-2M7 14h10v6H7z',
  save: 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6', dots: 'M6 12h.01M12 12h.01M18 12h.01',
  rotate: 'M4 12a8 8 0 1 0 3-6.2M4 4v4h4',
  zoomIn: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5M11 8v6M8 11h6',
  zoomOut: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5M8 11h6',
  fitWidth: 'M4 8v8M20 8v8M7 12h10M7 12l2-2M7 12l2 2M17 12l-2-2M17 12l-2 2',
  filter: 'M4 5h16l-6 7v6l-4 2v-8z', grid: 'M4 5h7v7H4zM13 5h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  x: 'M6 6l12 12M18 6L6 18', image: 'M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4M15 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2',
  external: 'M14 5h5v5M19 5l-7 7M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4',
  sortUp: 'M12 6l5 6H7z', sortDown: 'M12 18l-5-6h10z', gantt: 'M4 6h10M4 12h14M4 18h7',
  folder: 'M3 6h6l2 2h10v11H3z', trash: 'M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13',
  play: 'M8 5l11 7-11 7z', settings: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  download: 'M12 4v10M8 11l4 4 4-4M5 19h14', eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  edit: 'M4 20h4l10-10-4-4L4 16zM14 6l4 4', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 8h.01',
  upload: 'M12 20V9M8 12l4-4 4 4M5 5h14',
};

function Icon({ name, size = 16, color = 'currentColor', stroke = 1.8, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      <path d={ICONS[name] || ICONS.dots} />
    </svg>
  );
}

/* ---------- CRM feature ⇄ training lesson map ---------- */
const FEATURE_LESSON = {
  dashboard: 'Understand Your Dashboard',
  'important-links': 'Find Company Resources',
  templates: 'Use Company Templates',
  'hr-app': 'Access HR Services',
  projects: 'Work with Projects',
  tasks: 'Work with Tasks',
  support: 'Request Support',
  leads: 'Work with Leads',
  utilities: 'Use the Media Library',
};

const CHILD_VIEW = {
  gws: { feature: 'important-links', view: 'gws' },
  kpi: { feature: 'important-links', view: 'kpi' },
  policies: { feature: 'important-links', view: 'policies' },
  ticket: { feature: 'support', view: 'newTicket' },
  'util-media': { feature: 'utilities', view: 'media' },
  'util-calendar': { feature: 'utilities', view: 'calendar', lesson: 'Use the Calendar' },
};

const EXTERNAL = {
  'sm-sa': LINKS.smSA, 'sm-jo': LINKS.smJO,
  'sm-plan': LINKS.tplPlan, letterhead: LINKS.tplLetterhead, identity: LINKS.tplIdentity,
  'hr-jo': LINKS.zenhr, 'hr-sa': LINKS.jisr,
};

const SIDEBAR = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home' },
  { id: 'important-links', label: 'Important Links', icon: 'link', children: [
    { id: 'gws', label: 'Google Workspace Services' }, { id: 'kpi', label: "KPI's" },
    { id: 'policies', label: 'Policies' }, { id: 'sm-sa', label: 'Smart Media SA website' },
    { id: 'sm-jo', label: 'Smart Media Jo website' }, { id: 'ticket', label: 'Open Ticket' }] },
  { id: 'templates', label: 'Templates', icon: 'link', children: [
    { id: 'sm-plan', label: 'Smart Media SM Plan' }, { id: 'letterhead', label: 'SM Letterhead' },
    { id: 'identity', label: 'SM Logo & Identity' }] },
  { id: 'hr-app', label: 'HR App', icon: 'user', children: [
    { id: 'hr-jo', label: 'Jordan' }, { id: 'hr-sa', label: 'Saudi Arabia' }] },
  { id: 'projects', label: 'Projects', icon: 'chart' },
  { id: 'tasks', label: 'Tasks', icon: 'taskCheck' },
  { id: 'support', label: 'Support', icon: 'support' },
  { id: 'leads', label: 'Leads', icon: 'leads' },
  { id: 'utilities', label: 'Utilities', icon: 'utilities', children: [
    { id: 'util-media', label: 'Media' }, { id: 'util-calendar', label: 'Calendar' }] },
];

/* ---------------- fictional demo data ---------------- */

const PROJECT_STATUSES = ['Not Started', 'In Progress', 'On Hold', 'Cancelled', 'Finished'];
const TASK_STATUSES = ['Not Started', 'In Progress', 'Testing', 'Awaiting Feedback', 'Complete'];
const TICKET_STATUSES = ['Open', 'In Progress', 'Answered', 'On Hold', 'Closed'];
const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];
const MEMBERS = ['Interns SM', 'Sara A.', 'Mahmoud H.', 'Lina K.', 'Rami A.'];
const DEPARTMENTS = ['Design Department', 'Social Media Department', 'Motion Graphics Department', 'IT Support', 'HR'];

const SEED_PROJECTS = [
  { id: 41, name: 'August Social Media Campaign', customer: 'Bloom Cafe', tags: ['Social'], start: '2026-08-01', deadline: '2026-08-31', members: ['SA', 'LK'], status: 'In Progress' },
  { id: 42, name: 'Branding Revision', customer: 'Nasser Motors', tags: ['Branding'], start: '2026-07-06', deadline: '2026-09-15', members: ['MH'], status: 'In Progress' },
  { id: 43, name: 'Website Banner Update', customer: 'Reem Clinics', tags: ['Web'], start: '2026-08-03', deadline: '2026-08-24', members: ['RA'], status: 'Not Started' },
  { id: 44, name: 'Product Design Line', customer: 'Karam Sweets', tags: ['Product'], start: '2026-05-11', deadline: '2026-07-30', members: ['MH', 'RA'], status: 'Finished' },
  { id: 45, name: 'Client Presentation Update', customer: 'Fares Realty', tags: ['Presentation'], start: '2026-04-14', deadline: '2026-06-28', members: ['SA'], status: 'On Hold' },
  { id: 46, name: 'Visual Identity Refresh', customer: 'Hamdan Electronics', tags: ['Branding'], start: '2026-03-02', deadline: '2026-05-19', members: ['LK', 'MH'], status: 'Cancelled' },
  { id: 47, name: 'Video Reel Series', customer: 'Bloom Cafe', tags: ['Video'], start: '2026-07-21', deadline: '2026-09-05', members: ['RA', 'SA'], status: 'In Progress' },
  { id: 48, name: 'Monthly Plan — September', customer: 'Reem Clinics', tags: ['Social'], start: '2026-08-18', deadline: '2026-08-31', members: ['LK'], status: 'Not Started' },
  { id: 49, name: 'Campaign Print Package', customer: 'Karam Sweets', tags: ['Print'], start: '2026-02-10', deadline: '2026-04-02', members: ['MH'], status: 'Finished' },
  { id: 50, name: 'Expo Booth Concept', customer: 'Nasser Motors', tags: ['Event'], start: '2026-06-18', deadline: '2026-08-08', members: ['SA', 'LK'], status: 'On Hold' },
];

const SEED_TASKS = [
  { id: 1, name: 'Design Training Task', project: 'August Social Media Campaign', status: 'In Progress', start: '2026-08-10', due: '2026-08-15', assigned: 'Sara A.', tags: ['Design'], priority: 'Medium' },
  { id: 21, name: 'Prepare monthly content plan', project: 'August Social Media Campaign', status: 'In Progress', start: '2026-08-03', due: '2026-08-12', assigned: 'Sara A.', tags: ['Social'], priority: 'High' },
  { id: 22, name: 'Design campaign posts', project: 'August Social Media Campaign', status: 'In Progress', start: '2026-08-05', due: '2026-08-20', assigned: 'Lina K.', tags: ['Social'], priority: 'Medium' },
  { id: 23, name: 'Edit campaign reel', project: 'Video Reel Series', status: 'Testing', start: '2026-08-01', due: '2026-08-18', assigned: 'Rami A.', tags: ['Video'], priority: 'High' },
  { id: 24, name: 'Client revision', project: 'August Social Media Campaign', status: 'Awaiting Feedback', start: '2026-07-30', due: '2026-08-11', assigned: 'Mahmoud H.', tags: ['Social'], priority: 'Urgent' },
  { id: 25, name: 'Branding Revision — logo sheet', project: 'Branding Revision', status: 'Awaiting Feedback', start: '2026-07-28', due: '2026-08-14', assigned: 'Mahmoud H.', tags: ['Branding'], priority: 'High' },
  { id: 26, name: 'Website Banner Update', project: 'Website Banner Update', status: 'Not Started', start: '2026-08-10', due: '2026-08-26', assigned: 'Rami A.', tags: ['Web'], priority: 'Low' },
  { id: 27, name: 'Product Post Design', project: 'Product Design Line', status: 'Complete', start: '2026-06-15', due: '2026-07-10', assigned: 'Sara A.', tags: ['Product'], priority: 'Medium' },
  { id: 28, name: 'Client Presentation Update', project: 'Client Presentation Update', status: 'Not Started', start: '2026-08-17', due: '2026-09-02', assigned: 'Lina K.', tags: ['Presentation'], priority: 'Medium' },
  { id: 29, name: 'Campaign print files', project: 'Campaign Print Package', status: 'Complete', start: '2026-05-04', due: '2026-05-29', assigned: 'Sara A.', tags: ['Print'], priority: 'Low' },
  { id: 30, name: 'Motion request — opener', project: 'Video Reel Series', status: 'Testing', start: '2026-08-06', due: '2026-08-24', assigned: 'Mahmoud H.', tags: ['Motion'], priority: 'Medium' },
  { id: 31, name: 'Expo booth 3D mockup', project: 'Expo Booth Concept', status: 'In Progress', start: '2026-07-20', due: '2026-08-29', assigned: 'Rami A.', tags: ['Event'], priority: 'Urgent' },
  { id: 32, name: 'Brand guidelines export', project: 'Visual Identity Refresh', status: 'Complete', start: '2026-07-01', due: '2026-07-22', assigned: 'Lina K.', tags: ['Branding'], priority: 'Low' },
];

const SEED_TICKETS = [
  { id: 41, subject: 'Adobe licence renewal', tags: ['IT'], department: 'IT Support', service: 'Software', contact: 'Sara A.', status: 'Open', priority: 'High', lastReply: '2026-08-11', created: '2026-08-09', day: 'Sunday' },
  { id: 42, subject: 'Drive folder permissions', tags: ['Access'], department: 'IT Support', service: 'Workspace', contact: 'Mahmoud H.', status: 'In Progress', priority: 'Medium', lastReply: '2026-08-11', created: '2026-08-10', day: 'Monday' },
  { id: 43, subject: 'Motion request — reel opener', tags: ['Motion'], department: 'Motion Graphics Department', service: 'Motion', contact: 'Lina K.', status: 'Answered', priority: 'Low', lastReply: '2026-08-09', created: '2026-08-08', day: 'Saturday' },
  { id: 44, subject: 'Timesheet correction — July', tags: ['HR'], department: 'HR', service: 'Timesheets', contact: 'Rami A.', status: 'On Hold', priority: 'Medium', lastReply: '2026-08-05', created: '2026-08-04', day: 'Tuesday' },
  { id: 45, subject: 'CRM login issue', tags: ['Access'], department: 'IT Support', service: 'CRM', contact: 'Sara A.', status: 'Closed', priority: 'High', lastReply: '2026-07-30', created: '2026-08-05', day: 'Wednesday' },
  { id: 46, subject: 'Approved font licence', tags: ['Design'], department: 'Design Department', service: 'Assets', contact: 'Mahmoud H.', status: 'Open', priority: 'Urgent', lastReply: '2026-08-12', created: '2026-08-12', day: 'Thursday' },
];

const SEED_LEADS = [
  { id: 61, name: 'Hala Odeh', company: 'Bloom Cafe', email: 'hala@bloomcafe.jo', phone: '+962 7 9000 1122', value: 1800, tags: ['Cafe'], assigned: 'Interns SM', status: 'Lead', source: 'General', last: '2026-08-11' },
  { id: 62, name: 'Omar Nasser', company: 'Nasser Motors', email: 'omar@nassermotors.com', phone: '+962 7 9111 3344', value: 6500, tags: ['Automotive'], assigned: 'Sara A.', status: 'Web Lead', source: 'Website', last: '2026-08-09' },
  { id: 63, name: 'Reem Saleh', company: 'Reem Clinics', email: 'reem@reemclinics.com', phone: '+962 7 9222 5566', value: 3200, tags: ['Medical'], assigned: 'Lina K.', status: 'Customer', source: 'Referral', last: '2026-08-06' },
  { id: 64, name: 'Yousef Karam', company: 'Karam Sweets', email: 'yousef@karamsweets.jo', phone: '+962 7 9333 7788', value: 900, tags: ['Retail'], assigned: 'Interns SM', status: 'Lead', source: 'Instagram', last: '2026-08-03' },
  { id: 65, name: 'Dana Fares', company: 'Fares Realty', email: 'dana@faresrealty.com', phone: '+962 7 9444 9900', value: 4100, tags: ['Real Estate'], assigned: 'Mahmoud H.', status: 'Lost Leads', source: 'General', last: '2026-07-25' },
  { id: 66, name: 'Tariq Hamdan', company: 'Hamdan Electronics', email: 'tariq@hamdanelec.com', phone: '+962 7 9555 2211', value: 2400, tags: ['Retail'], assigned: 'Sara A.', status: 'Web Lead', source: 'Website', last: '2026-08-08' },
];

const SEED_TODOS = [
  { id: 1, text: 'Send Bloom Cafe campaign files', done: false },
  { id: 2, text: 'Prepare Branding Revision presentation', done: false },
  { id: 3, text: 'Export Product Design Line dielines', done: true },
];

const MOCK_EVENTS = {
  '2026-08-11': ['Design stand-up — 09:30', 'Campaign review — 11:00'],
  '2026-08-12': ['Monthly content plan delivery'],
  '2026-08-14': ['Branding Revision presentation — 13:00'],
  '2026-08-18': ['Campaign reel delivery'],
  '2026-08-20': ['Campaign posts handover'],
  '2026-08-26': ['Website banner internal review'],
  '2026-09-02': ['Client presentation due'],
};

const SEED_MEDIA = {
  'interns-sm': [
    { name: 'campaign-post-01.png', size: '2.4 MB', date: '2026-08-10', kind: 'Image' },
    { name: 'branding-revision.ai', size: '18.4 MB', date: '2026-08-09', kind: 'Illustrator' },
    { name: 'monthly-plan-aug.pptx', size: '9.1 MB', date: '2026-08-05', kind: 'Presentation' },
  ],
  public: [
    { name: 'CRM Signature.jpg', size: '340 KB', date: '2026-07-30', kind: 'Image' },
    { name: 'logo1.png', size: '120 KB', date: '2026-07-30', kind: 'Image' },
    { name: 'logo11.png', size: '118 KB', date: '2026-07-30', kind: 'Image' },
  ],
};

/* ---------------- shared bits ---------------- */

const cardStyle = { background: '#fff', border: `1px solid ${C.line}`, borderRadius: 6 };
const ctrl = { height: 34, border: `1px solid ${C.line}`, borderRadius: 5, fontSize: 13, color: C.text, background: '#fff' };
const btnPrimary = { background: C.blue, color: '#fff', height: 38, padding: '0 18px', borderRadius: 5, display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer' };
const fieldStyle = { width: '100%', height: 40, border: `1px solid ${C.line}`, borderRadius: 6, padding: '0 12px', fontSize: 14, color: C.text, outline: 'none', boxSizing: 'border-box', background: '#fff' };
const labelStyle = { fontSize: 14, color: C.text, marginBottom: 7 };

const STATUS_COLORS = {
  'Not Started': '#7A8698', 'In Progress': '#0B84D6', 'On Hold': '#E08A00', Cancelled: '#8A94A6',
  Finished: '#3F9E2C', Testing: '#0B84D6', 'Awaiting Feedback': '#57A700', Complete: '#3F9E2C',
  Open: '#D6403E', Answered: '#2563EB', Closed: '#22A0C8', Lead: '#22C0DC', 'Web Lead': '#0FA5C4',
  Customer: '#F58B00', 'Lost Leads': '#F0325B',
};
const StatusText = ({ value }) => <span style={{ color: STATUS_COLORS[value] || C.text }}>{value}</span>;
const Chips = ({ items }) => (
  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {items.map(t => <span key={t} style={{ background: '#EEF2F8', borderRadius: 4, padding: '2px 7px', fontSize: 12 }}>{t}</span>)}
  </div>
);

function downloadCsv(filename, columns, rows) {
  const cols = columns.filter(c => c.key !== 'sel');
  const body = rows.map(r => cols.map(c => {
    const v = r[c.key];
    return '"' + String(Array.isArray(v) ? v.join(' ') : (v ?? '')).replace(/"/g, '""') + '"';
  }).join(',')).join('\n');
  const blob = new Blob([cols.map(c => c.label).join(',') + '\n' + body], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function useSort() {
  const [sort, setSort] = React.useState({ key: null, dir: 1 });
  const toggle = key => setSort(s => s.key === key ? { key, dir: -s.dir } : { key, dir: 1 });
  const apply = rows => {
    if (!sort.key) return rows;
    return [...rows].sort((a, b) => {
      const av = a[sort.key], bv = b[sort.key];
      const an = typeof av === 'number' ? av : String(av), bn = typeof bv === 'number' ? bv : String(bv);
      return an < bn ? -sort.dir : an > bn ? sort.dir : 0;
    });
  };
  return { sort, toggle, apply };
}

function Dropdown({ items, onPick, width = 240, style }) {
  return (
    <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: 6, width, background: '#fff', border: `1px solid ${C.line}`, borderRadius: 6, boxShadow: '0 6px 20px rgba(20,30,50,0.14)', zIndex: 20, overflow: 'hidden', ...style }}>
      {items.map(it => it === '-' ? <div key={Math.random()} style={{ height: 1, background: C.line }} />
        : <div key={it} onClick={() => onPick && onPick(it)}
          style={{ padding: '11px 16px', fontSize: 14, color: C.text, cursor: 'pointer' }}>{it}</div>)}
    </div>
  );
}

function DataTable({ columns, rows, renderRow, empty = 'No entries found', scrollX, sort, onSort }) {
  return (
    <div style={{ overflowX: scrollX ? 'auto' : 'visible' }}>
      <div style={{ minWidth: scrollX || 'auto' }}>
        <div style={{ display: 'flex', background: '#F7F9FC', borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, fontSize: 13.5, fontWeight: 600, color: C.text }}>
          {columns.map((c, i) => (
            <div key={c.key} onClick={() => c.sortable && onSort && onSort(c.key)}
              style={{ flex: c.w ? `0 0 ${c.w}px` : 1, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 4, borderRight: i < columns.length - 1 ? `1px solid ${C.line}` : 'none', cursor: c.sortable ? 'pointer' : 'default' }}>
              {c.label}
              {c.sortable && sort && sort.key === c.key && <Icon name={sort.dir === 1 ? 'sortUp' : 'sortDown'} size={12} color={C.blue} />}
            </div>
          ))}
        </div>
        {rows.length === 0 && <div style={{ padding: '18px 14px', fontSize: 14, color: C.text }}>{empty}</div>}
        {rows.map((r, ri) => (
          <div key={r.id || ri} style={{ display: 'flex', borderBottom: `1px solid ${C.line}`, fontSize: 13.5, color: C.text, background: ri % 2 ? '#FBFCFE' : '#fff' }}>
            {columns.map((c, i) => (
              <div key={c.key} style={{ flex: c.w ? `0 0 ${c.w}px` : 1, padding: '12px 14px', borderRight: i < columns.length - 1 ? `1px solid ${C.line}` : 'none', overflow: 'hidden' }}>
                {renderRow(r, c.key)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ title, items, activeStatus, onStatus }) {
  return (
    <div>
      <div style={{ padding: '18px 20px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Icon name="file" size={19} color={C.text} />
        <div style={{ fontSize: 18, fontWeight: 600, color: C.text, flex: 1 }}>{title}</div>
      </div>
      <div style={{ display: 'flex', padding: '0 20px 18px' }}>
        {items.map((it, i) => {
          const on = activeStatus === it.label;
          return (
            <div key={it.label} onClick={() => onStatus && onStatus(on ? 'All' : it.label)}
              style={{ flex: 1, padding: i ? '6px 0 6px 20px' : '6px 0', borderLeft: i ? `1px solid ${C.line}` : 'none', cursor: onStatus ? 'pointer' : 'default', background: on ? '#F3F7FF' : 'transparent' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                <div style={{ fontSize: 22, fontWeight: 600, color: C.text }}>{it.value}</div>
                <div style={{ fontSize: 14.5, color: it.color }}>{it.label}</div>
              </div>
              {it.sub && <div style={{ fontSize: 12.5, color: C.muted, marginTop: 4 }}>{it.sub}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TableToolbar({ search, onSearch, size, onSize, onRefresh, onExport, extra }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 20px', borderTop: `1px solid ${C.line}`, flexWrap: 'wrap' }}>
      <select value={size} onChange={e => onSize(Number(e.target.value))} style={{ ...ctrl, padding: '0 8px' }}>
        <option>5</option><option>10</option><option>25</option><option>50</option>
      </select>
      <div onClick={onExport} style={{ ...ctrl, padding: '0 14px', display: 'flex', alignItems: 'center', cursor: 'pointer' }}>Export</div>
      {extra}
      <div onClick={onRefresh} title="Reset filters and demo data" style={{ ...ctrl, width: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <Icon name="refresh" size={15} color={C.text} />
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ ...ctrl, width: 38, borderRadius: '5px 0 0 5px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="search" size={15} color={C.text} />
        </div>
        <input value={search} onChange={e => onSearch(e.target.value)} placeholder="Search.."
          style={{ ...ctrl, width: 170, borderLeft: 'none', borderRadius: '0 5px 5px 0', padding: '0 10px', outline: 'none' }} />
      </div>
    </div>
  );
}

const PageShell = ({ children, actions }) => (
  <div style={{ padding: 20 }}>
    {actions && <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>{actions}</div>}
    {children}
  </div>
);

const FilterPanel = ({ open, children }) => !open ? null : (
  <div style={{ padding: '16px 20px', borderTop: `1px solid ${C.line}`, background: '#F7F9FC', display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-end' }}>{children}</div>
);
const Labeled = ({ label, children }) => (
  <div><div style={{ fontSize: 12.5, color: C.muted, marginBottom: 6 }}>{label}</div>{children}</div>
);

/* ---------------- CRM chrome ---------------- */

function CrmSidebar({ activeId, activeChildId, expandedId, onFeature }) {
  return (
    <div style={{ width: 210, flexShrink: 0, background: C.navy, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      <div style={{ height: 84, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.navyDeep }}>
        <img src="assets/logo-white.png" alt="Smart Media" style={{ height: 52, width: 'auto', objectFit: 'contain' }} />
      </div>
      <div style={{ padding: '8px 0' }}>
        {SIDEBAR.map(item => {
          const isActive = activeId === item.id;
          const isOpen = expandedId === item.id;
          return (
            <div key={item.id}>
              <div onClick={() => onFeature(item.id)}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 18px', cursor: 'pointer',
                  color: isActive || isOpen ? '#fff' : 'rgba(255,255,255,0.78)',
                  background: isOpen || isActive ? 'rgba(255,255,255,0.07)' : 'transparent', fontSize: 14, fontWeight: 500 }}>
                <Icon name={item.icon} size={18} stroke={1.6} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.children && <Icon name={isOpen ? 'chevronD' : 'chevronL'} size={14} stroke={2} />}
              </div>
              {item.children && isOpen && (
                <div style={{ padding: '2px 10px 8px' }}>
                  {item.children.map(child => {
                    const on = activeChildId === child.id;
                    const ext = EXTERNAL[child.id];
                    return (
                      <div key={child.id} onClick={() => onFeature(child.id)} title={ext ? 'Opens ' + ext : ''}
                        style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 14px', margin: '2px 0',
                          borderRadius: on ? 20 : 6, fontSize: 13.5, cursor: 'pointer',
                          background: on ? C.blue : 'transparent', color: on ? '#fff' : 'rgba(255,255,255,0.7)', fontWeight: on ? 500 : 400 }}>
                        <span style={{ flex: 1 }}>{child.label}</span>
                        {ext && <Icon name="external" size={12} stroke={1.8} />}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function CrmTopBar({ timer, onStart, onStopClick, onNewTicket, onTodos, onTimesheets }) {
  const [open, setOpen] = React.useState(null);
  const box = { width: 34, height: 34, borderRadius: 6, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' };
  const t = o => setOpen(s => s === o ? null : o);
  return (
    <div style={{ height: 60, flexShrink: 0, background: '#fff', borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', position: 'relative', zIndex: 10 }}>
      <Icon name="menu" size={20} color={C.text} />
      <div style={{ flex: 1, maxWidth: 460, height: 38, background: '#F1F4F8', borderRadius: 6, display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10 }}>
        <span style={{ flex: 1, color: C.muted, fontSize: 14 }}>Search...</span>
        <Icon name="search" size={17} color={C.text} />
      </div>
      <div style={{ position: 'relative' }}>
        <div onClick={() => t('create')} style={{ width: 34, height: 34, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Icon name="plus" size={18} color="#fff" stroke={2.2} />
        </div>
        {open === 'create' && (
          <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: 8, width: 190, background: '#fff', border: `1px solid ${C.line}`, borderRadius: 6, boxShadow: '0 6px 20px rgba(20,30,50,0.14)', zIndex: 30 }}>
            <div style={{ padding: '12px 16px', fontSize: 15, fontWeight: 600, color: C.text }}>Quick Create</div>
            <div onClick={() => { setOpen(null); onNewTicket(); }} style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, color: C.text, cursor: 'pointer', borderTop: `1px solid ${C.line}` }}>
              <Icon name="support" size={16} color={C.text} />Ticket
            </div>
          </div>
        )}
      </div>
      <div style={{ flex: 1 }} />
      <Icon name="share" size={18} color={C.text} />
      <div onClick={onTodos} style={{ cursor: 'pointer' }} title="Todo items"><Icon name="check" size={18} color={C.text} /></div>
      <div style={{ position: 'relative' }}>
        <div onClick={() => t('profile')} style={{ width: 34, height: 34, borderRadius: '50%', background: '#DCE3EC', border: `2px solid ${C.blueSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Icon name="user" size={17} color="#7C8798" />
        </div>
        {open === 'profile' && <Dropdown width={200} items={['My Profile', 'My Timesheets', 'Edit Profile', 'Language', '-', 'Logout']} onPick={v => { setOpen(null); if (v === 'My Timesheets' && onTimesheets) onTimesheets(); }} />}
      </div>
      <div style={{ position: 'relative' }}>
        <div onClick={() => t('timer')} style={box}>
          <Icon name="clock" size={17} color={C.text} />
          {timer.running && <span style={{ position: 'absolute', top: -6, right: -6, background: '#2BA24C', color: '#fff', fontSize: 10, borderRadius: 9, padding: '1px 5px' }}>1</span>}
        </div>
        {open === 'timer' && (
          <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: 8, width: 300, background: '#fff', border: `1px solid ${C.line}`, borderRadius: 6, boxShadow: '0 6px 20px rgba(20,30,50,0.14)', padding: 18, zIndex: 30, textAlign: timer.running ? 'left' : 'center' }}>
            {!timer.running ? (
              <>
                <Icon name="file" size={26} color={C.muted} />
                <div style={{ fontSize: 14.5, color: C.text, margin: '10px 0 14px' }}>No started timers found</div>
                <div onClick={() => { onStart(); }} style={{ ...btnPrimary, justifyContent: 'center' }}>
                  <Icon name="clock" size={15} color="#fff" />Start Timer
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 14.5, color: C.text }}>Started at {timer.startedAt}</div>
                <div style={{ fontSize: 14.5, color: '#22A05B', marginTop: 4 }}>Total logged time: {fmtTime(timer.seconds)}</div>
                <div onClick={() => { setOpen(null); onStopClick(); }}
                  style={{ marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 8, background: '#FDECEC', color: '#D6403E', borderRadius: 5, padding: '8px 14px', fontSize: 14, cursor: 'pointer' }}>
                  <Icon name="clock" size={15} color="#D6403E" />Stop Timer
                </div>
              </>
            )}
          </div>
        )}
      </div>
      <div style={{ position: 'relative' }}>
        <div onClick={() => t('bell')} style={box}><Icon name="bell" size={17} color={C.text} /></div>
        {open === 'bell' && (
          <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: 8, width: 320, background: '#fff', border: `1px solid ${C.line}`, borderRadius: 6, boxShadow: '0 6px 20px rgba(20,30,50,0.14)', zIndex: 30 }}>
            <div style={{ padding: '12px 16px', textAlign: 'right', color: C.blue, fontSize: 14 }}>Mark all as read</div>
            <div style={{ padding: '18px 16px', display: 'flex', alignItems: 'center', gap: 10, borderTop: `1px solid ${C.line}`, fontSize: 14.5, color: C.text }}>
              <Icon name="info" size={16} color={C.muted} />No notifications found
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Login ---------------- */

function LoginScreen({ onLogin }) {
  const [mode, setMode] = React.useState('login');
  const [email, setEmail] = React.useState('');
  const [pass, setPass] = React.useState('');
  const [remember, setRemember] = React.useState(false);
  const [msg, setMsg] = React.useState('');
  const submit = () => {
    if (!email.trim() || !pass.trim()) { setMsg('Enter any demo email and password to continue.'); return; }
    onLogin();
  };
  return (
    <div style={{ height: '100%', background: C.page, overflowY: 'auto', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: 430, paddingTop: 56, paddingBottom: 40 }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ background: '#000', borderRadius: 10, padding: '18px 26px' }}>
            <img src="assets/logo-white.png" alt="Smart Media" style={{ height: 62, width: 'auto', objectFit: 'contain', display: 'block' }} />
          </div>
        </div>
        <div style={{ textAlign: 'center', fontSize: 26, fontWeight: 700, color: '#33415C', margin: '30px 0 24px' }}>
          {mode === 'login' ? 'Login' : 'Forgot Password'}
        </div>
        <div style={{ background: '#fff', borderRadius: 8, border: `1px solid ${C.line}`, padding: 28, boxShadow: '0 1px 3px rgba(20,30,50,0.05)' }}>
          <div style={labelStyle}>Email Address</div>
          <input value={email} onChange={e => { setEmail(e.target.value); setMsg(''); }} style={fieldStyle} />
          {mode === 'login' && (
            <>
              <div style={{ ...labelStyle, marginTop: 18 }}>Password</div>
              <input type="password" value={pass} onChange={e => { setPass(e.target.value); setMsg(''); }} style={fieldStyle} />
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0', fontSize: 15, color: C.text, cursor: 'pointer' }}>
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ width: 17, height: 17 }} />
                Remember me
              </label>
              <div onClick={submit} style={{ background: C.blue, color: '#fff', height: 44, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Login</div>
              <div onClick={() => { setMode('forgot'); setMsg(''); }} style={{ color: C.blue, fontSize: 15, marginTop: 18, cursor: 'pointer' }}>Forgot Password?</div>
            </>
          )}
          {mode === 'forgot' && (
            <>
              <div onClick={() => setMsg(email.trim() ? 'Training demo — a reset link would be sent to ' + email : 'Enter your company email.')}
                style={{ marginTop: 20, background: C.blue, color: '#fff', height: 44, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Confirm</div>
              <div onClick={() => { setMode('login'); setMsg(''); }} style={{ color: C.blue, fontSize: 15, marginTop: 18, cursor: 'pointer' }}>Back to Login</div>
            </>
          )}
          {msg && <div style={{ marginTop: 14, fontSize: 13.5, color: '#B4531B', background: '#FDF3E7', border: '1px solid #F3DDC2', borderRadius: 6, padding: '10px 12px' }}>{msg}</div>}
        </div>
      </div>
    </div>
  );
}

/* ---------------- PDF viewer ---------------- */

function PdfDoc({ url, page, zoom, onPages }) {
  const hostRef = React.useRef(null);
  const [status, setStatus] = React.useState('loading');
  React.useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    const wait = () => new Promise((res, rej) => {
      let n = 0;
      const tick = () => { if (window.pdfjsLib) return res(window.pdfjsLib); if (++n > 100) return rej(); setTimeout(tick, 100); };
      tick();
    });
    (async () => {
      try {
        setStatus('loading');
        const lib = await wait();
        if (lib.GlobalWorkerOptions && !lib.GlobalWorkerOptions.workerSrc)
          lib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        const pdf = await lib.getDocument(url).promise;
        if (cancelled) return;
        onPages && onPages(pdf.numPages);
        host.innerHTML = '';
        const width = Math.max(500, (host.clientWidth - 24) * zoom);
        for (let p = 1; p <= pdf.numPages; p++) {
          const pg = await pdf.getPage(p);
          const base = pg.getViewport({ scale: 1 });
          const viewport = pg.getViewport({ scale: width / base.width });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width; canvas.height = viewport.height;
          canvas.dataset.page = p;
          Object.assign(canvas.style, { width: '100%', maxWidth: width + 'px', height: 'auto', display: 'block', margin: '0 auto 14px', background: '#fff', boxShadow: '0 1px 6px rgba(0,0,0,0.4)' });
          host.appendChild(canvas);
          const task = pg.render({ canvasContext: canvas.getContext('2d'), viewport, intent: 'print' });
          task.onContinue = cb => cb();
          await task.promise;
          if (cancelled) return;
          if (p === 1) setStatus('ready');
        }
        setStatus('ready');
      } catch (e) { if (!cancelled) setStatus('error'); }
    })();
    return () => { cancelled = true; };
  }, [url, zoom]);
  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const el = host.querySelector('canvas[data-page="' + page + '"]');
    if (el) host.parentElement.scrollTop = el.offsetTop - 12;
  }, [page]);
  return (
    <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', background: '#525659', padding: 12 }}>
      <div ref={hostRef} style={{ width: '100%' }} />
      {status === 'loading' && <div style={{ color: '#DADCE0', fontSize: 14, textAlign: 'center', padding: 40 }}>Loading document…</div>}
      {status === 'error' && <div style={{ color: '#DADCE0', fontSize: 14, textAlign: 'center', padding: 40 }}>{url} could not be rendered here.</div>}
    </div>
  );
}

function PdfViewer({ url, title }) {
  const [pages, setPages] = React.useState(1);
  const [page, setPage] = React.useState(1);
  const [zoom, setZoom] = React.useState(1);
  const tool = { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 30, borderRadius: 4, cursor: 'pointer' };
  const sep = { width: 1, height: 20, background: '#4B4F52', margin: '0 8px' };
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#525659' }}>
      <div style={{ height: 44, flexShrink: 0, background: '#323639', display: 'flex', alignItems: 'center', gap: 4, padding: '0 12px', color: '#DADCE0' }}>
        <div style={tool}><Icon name="menu" size={17} /></div>
        <div style={{ fontSize: 14, marginLeft: 8, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</div>
        <div style={sep} />
        <input value={page} onChange={e => setPage(Math.min(pages, Math.max(1, Number(e.target.value) || 1)))}
          style={{ background: '#26292B', border: '1px solid #4B4F52', borderRadius: 3, width: 34, textAlign: 'center', fontSize: 13, padding: '3px 0', color: '#fff' }} />
        <div style={{ fontSize: 13, marginLeft: 6 }}>/ {pages}</div>
        <div style={sep} />
        <div style={tool} onClick={() => setZoom(z => Math.max(0.5, +(z - 0.15).toFixed(2)))}><Icon name="zoomOut" size={17} /></div>
        <div style={{ background: '#26292B', borderRadius: 3, padding: '3px 8px', fontSize: 13 }}>{Math.round(zoom * 82)}%</div>
        <div style={tool} onClick={() => setZoom(z => Math.min(2, +(z + 0.15).toFixed(2)))}><Icon name="zoomIn" size={17} /></div>
        <div style={tool} onClick={() => setZoom(1)}><Icon name="fitWidth" size={17} /></div>
        <div style={tool}><Icon name="rotate" size={17} /></div>
        <div style={{ flex: 1 }} />
        <div style={tool}><Icon name="search" size={17} /></div>
        <div style={tool}><Icon name="download" size={17} /></div>
        <div style={tool}><Icon name="print" size={17} /></div>
        <div style={tool}><Icon name="dots" size={17} /></div>
      </div>
      <PdfDoc url={url} page={page} zoom={zoom} onPages={setPages} />
    </div>
  );
}


/* ===== part 2 appended below ===== */

/* ---------------- Dashboard ---------------- */

function StatCard({ icon, label, value, pct }) {
  return (
    <div style={{ ...cardStyle, flex: 1, padding: '16px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icon name={icon} size={20} color={C.text} />
        <div style={{ flex: 1, fontSize: 15, fontWeight: 600, color: C.text }}>{label}</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: C.text }}>{value}</div>
      </div>
      <div style={{ height: 6, background: '#EEF1F6', borderRadius: 3, marginTop: 14, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: pct + '%', background: C.blueSoft }} />
      </div>
    </div>
  );
}

function DashboardTabs({ tasks, projects, tickets }) {
  const [tab, setTab] = React.useState('My Tasks');
  const tabs = ['My Tasks', 'My Projects', 'My Reminders', 'Tickets', 'Announcements'];
  let rows = [], columns = [];
  if (tab === 'My Tasks') {
    rows = tasks.slice(0, 5);
    columns = [{ key: 'id', label: '#', w: 56 }, { key: 'name', label: 'Name' }, { key: 'status', label: 'Status', w: 130 }, { key: 'start', label: 'Start Date', w: 110 }, { key: 'tags', label: 'Tags', w: 100 }, { key: 'priority', label: 'Priority', w: 90 }];
  } else if (tab === 'My Projects') {
    rows = projects.slice(0, 4);
    columns = [{ key: 'id', label: '#', w: 56 }, { key: 'name', label: 'Project Name' }, { key: 'status', label: 'Status', w: 130 }, { key: 'start', label: 'Start Date', w: 110 }, { key: 'deadline', label: 'Deadline', w: 110 }];
  } else if (tab === 'Tickets') {
    rows = tickets.slice(0, 4);
    columns = [{ key: 'id', label: '#', w: 56 }, { key: 'subject', label: 'Subject' }, { key: 'status', label: 'Status', w: 120 }, { key: 'created', label: 'Created', w: 110 }];
  } else if (tab === 'My Reminders') {
    rows = [{ id: 'r1', name: 'Send monthly report to Reem Clinics', start: '2026-08-14' }, { id: 'r2', name: 'Follow up Bloom Cafe revision', start: '2026-08-13' }];
    columns = [{ key: 'name', label: 'Description' }, { key: 'start', label: 'Date', w: 130 }];
  } else {
    rows = [{ id: 'a1', name: 'Team meeting moved to Sunday 10:00', start: '2026-08-10' }];
    columns = [{ key: 'name', label: 'Announcement' }, { key: 'start', label: 'Date', w: 130 }];
  }
  return (
    <div style={{ ...cardStyle }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, borderBottom: `1px solid ${C.line}`, padding: '0 12px' }}>
        <Icon name="chevronL" size={16} color={C.muted} />
        {tabs.map(t => (
          <div key={t} onClick={() => setTab(t)} style={{
            padding: '14px 12px', fontSize: 14, cursor: 'pointer', whiteSpace: 'nowrap',
            color: tab === t ? C.amber : C.text, fontWeight: tab === t ? 600 : 400,
            borderBottom: tab === t ? '2px solid ' + C.amber : '2px solid transparent' }}>{t}</div>
        ))}
        <div style={{ flex: 1 }} />
        <Icon name="chevronR" size={16} color={C.muted} />
      </div>
      <div style={{ padding: '14px 16px 0', color: C.blue, fontSize: 14 }}>View All</div>
      <DataTable columns={columns} rows={rows}
        renderRow={(r, k) => k === 'status' ? <StatusText value={r.status} /> : k === 'tags' ? <Chips items={r.tags} /> : String(r[k] ?? '')} />
    </div>
  );
}

function LegendCard({ icon, title, items }) {
  const total = items.reduce((a, b) => a + b.value, 0) || 1;
  return (
    <div style={{ ...cardStyle }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderBottom: `1px solid ${C.line}` }}>
        <Icon name={icon} size={18} color={C.text} />
        <div style={{ fontSize: 15, fontWeight: 600, color: C.text }}>{title}</div>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', height: 14, borderRadius: 3, overflow: 'hidden' }}>
          {items.map(it => <div key={it.label} title={it.label + ': ' + it.value} style={{ width: (it.value / total * 100) + '%', background: it.color }} />)}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 16px', justifyContent: 'center', marginTop: 16 }}>
          {items.map(it => (
            <div key={it.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: C.text }}>
              <div style={{ width: 26, height: 11, background: it.color }} />{it.label} ({it.value})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TodoCard({ todos, onNew, onExpand }) {
  const open = todos.filter(t => !t.done), done = todos.filter(t => t.done);
  return (
    <div style={{ ...cardStyle }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderBottom: `1px solid ${C.line}`, flexWrap: 'wrap' }}>
        <Icon name="taskCheck" size={18} color={C.text} />
        <div style={{ flex: 1, fontSize: 15, fontWeight: 600, color: C.text }}>My To Do Items</div>
        <div onClick={onExpand} style={{ fontSize: 13.5, color: C.blue, cursor: 'pointer' }}>View All</div>
        <div style={{ color: C.line }}>|</div>
        <div onClick={onNew} style={{ fontSize: 13.5, color: C.blue, cursor: 'pointer' }}>New To Do</div>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: C.amber, fontSize: 14.5, fontWeight: 600 }}>
          <Icon name="warning" size={16} color={C.amber} />Latest to do's
        </div>
        <div style={{ fontSize: 13.5, color: C.text, padding: '10px 0 18px', lineHeight: 1.9 }}>
          {open.length ? open.map(t => <div key={t.id}>{t.text}</div>) : <span style={{ color: C.muted }}>No todos found</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#22A06B', fontSize: 14.5, fontWeight: 600 }}>
          <Icon name="check" size={16} color="#22A06B" />Latest finished to do's
        </div>
        <div style={{ fontSize: 13.5, color: C.muted, padding: '10px 0 2px', lineHeight: 1.9 }}>
          {done.length ? done.map(t => <div key={t.id}>{t.text}</div>) : 'No finished todos found'}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Calendar ---------------- */

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const iso = (y, m, d) => y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');

function MonthGrid({ year, month, selected, onSelect, events }) {
  const startIdx = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const prev = new Date(year, month, 0).getDate();
  const total = Math.ceil((startIdx + days) / 7) * 7;
  const cells = [];
  for (let i = 0; i < total; i++) {
    const n = i - startIdx + 1, inM = n >= 1 && n <= days;
    cells.push({ label: inM ? n : n < 1 ? prev + n : n - days, inM, key: inM ? iso(year, month, n) : null });
  }
  return (
    <div style={{ border: `1px solid ${C.line}`, borderBottom: 'none', borderRight: 'none' }}>
      <div style={{ display: 'flex' }}>
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} style={{ flex: 1, textAlign: 'center', padding: '8px 0', fontSize: 13.5, color: C.blue, borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>{d}</div>
        ))}
      </div>
      {Array.from({ length: cells.length / 7 }).map((_, w) => (
        <div key={w} style={{ display: 'flex' }}>
          {cells.slice(w * 7, w * 7 + 7).map((c, i) => {
            const evs = (c.key && events[c.key]) || [];
            const sel = c.key && c.key === selected;
            return (
              <div key={i} onClick={() => c.key && onSelect(c.key)}
                style={{ flex: 1, minHeight: 64, padding: '6px 8px', fontSize: 13, cursor: c.key ? 'pointer' : 'default',
                  color: c.inM ? C.blue : '#B9C2CF', background: sel ? '#EAF1FE' : evs.length ? '#FCF8E8' : '#fff',
                  borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
                <div style={{ textAlign: 'right' }}>{c.label}</div>
                {evs.slice(0, 2).map(e => (
                  <div key={e} style={{ marginTop: 3, background: C.blue, color: '#fff', borderRadius: 3, padding: '2px 5px', fontSize: 11, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e}</div>
                ))}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function CalendarBlock({ compact }) {
  const [ym, setYm] = React.useState({ y: 2026, m: 7 });
  const [view, setView] = React.useState('Month');
  const [sel, setSel] = React.useState('2026-08-12');
  const [filter, setFilter] = React.useState('All');
  const btn = { padding: '9px 14px', fontSize: 13.5, cursor: 'pointer', color: '#fff' };
  const shift = d => {
    if (view === 'Month') { const n = new Date(ym.y, ym.m + d, 1); setYm({ y: n.getFullYear(), m: n.getMonth() }); }
    else {
      const n = new Date(sel); n.setDate(n.getDate() + d * (view === 'Week' ? 7 : 1));
      setSel(iso(n.getFullYear(), n.getMonth(), n.getDate())); setYm({ y: n.getFullYear(), m: n.getMonth() });
    }
  };
  const events = React.useMemo(() => {
    if (filter === 'All') return MOCK_EVENTS;
    const out = {};
    Object.entries(MOCK_EVENTS).forEach(([k, v]) => {
      const f = v.filter(e => filter === 'Deliveries' ? /deliver|handover|due/i.test(e) : /review|stand-up|meeting/i.test(e));
      if (f.length) out[k] = f;
    });
    return out;
  }, [filter]);
  const weekDays = React.useMemo(() => {
    const b = new Date(sel); b.setDate(b.getDate() - b.getDay());
    return Array.from({ length: 7 }).map((_, i) => { const d = new Date(b); d.setDate(b.getDate() + i); return iso(d.getFullYear(), d.getMonth(), d.getDate()); });
  }, [sel]);
  const evs = events[sel] || [];
  return (
    <div style={{ ...cardStyle, padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', borderRadius: 5, overflow: 'hidden' }}>
          <div onClick={() => shift(-1)} style={{ ...btn, background: '#2F3A4A' }}><Icon name="chevronL" size={14} color="#fff" /></div>
          <div onClick={() => shift(1)} style={{ ...btn, background: '#2F3A4A' }}><Icon name="chevronR" size={14} color="#fff" /></div>
        </div>
        <div onClick={() => { setYm({ y: 2026, m: 7 }); setSel('2026-08-12'); }} style={{ ...btn, background: '#6B7684', borderRadius: 5 }}>Today</div>
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: compact ? 20 : 26, color: C.text }}>{MONTHS[ym.m]} {ym.y}</div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', borderRadius: 5, overflow: 'hidden' }}>
          {['Month', 'Week', 'Day'].map(v => (
            <div key={v} onClick={() => setView(v)} style={{ ...btn, background: view === v ? '#2F3A4A' : '#4A5666' }}>{v}</div>
          ))}
          <select value={filter} onChange={e => setFilter(e.target.value)}
            style={{ ...btn, background: '#5A6674', border: 'none', outline: 'none', appearance: 'none' }}>
            {['All', 'Deliveries', 'Meetings'].map(o => <option key={o} value={o} style={{ color: C.text }}>{o === 'All' ? 'Filter By' : o}</option>)}
          </select>
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        {view === 'Month' && <MonthGrid year={ym.y} month={ym.m} selected={sel} onSelect={setSel} events={events} />}
        {view === 'Week' && (
          <div style={{ display: 'flex', border: `1px solid ${C.line}`, borderRight: 'none' }}>
            {weekDays.map(d => (
              <div key={d} onClick={() => setSel(d)} style={{ flex: 1, minHeight: 150, padding: 8, borderRight: `1px solid ${C.line}`, background: d === sel ? '#EAF1FE' : '#fff', cursor: 'pointer' }}>
                <div style={{ fontSize: 12.5, color: C.blue, marginBottom: 6 }}>{d.slice(5)}</div>
                {(events[d] || []).map(e => <div key={e} style={{ background: C.blue, color: '#fff', borderRadius: 3, padding: '3px 5px', fontSize: 11, marginBottom: 4 }}>{e}</div>)}
              </div>
            ))}
          </div>
        )}
        {view === 'Day' && (
          <div style={{ border: `1px solid ${C.line}`, padding: 20, minHeight: 150 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 12 }}>{sel}</div>
            {evs.length ? evs.map(e => <div key={e} style={{ background: '#EAF1FE', borderLeft: '3px solid ' + C.blue, padding: '8px 12px', marginBottom: 8, fontSize: 13.5, color: C.text }}>{e}</div>)
              : <div style={{ fontSize: 14, color: C.muted }}>No events for this day.</div>}
          </div>
        )}
      </div>
    </div>
  );
}

function DashboardBody({ tasks, projects, leads, tickets, todos, onNewTodo, onExpandTodos }) {
  const [widgets, setWidgets] = React.useState({ 'Quick Statistics': true, 'User Widget': true, Calendar: true, 'My To Do Items': true, 'Leads Chart': true, 'Projects Chart': true, 'Latest Project Activity': true });
  const [showOptions, setShowOptions] = React.useState(false);
  const inProgress = projects.filter(p => p.status === 'In Progress').length;
  const notFinished = tasks.filter(t => t.status !== 'Complete').length;
  const customers = leads.filter(l => l.status === 'Customer').length;
  const toggle = k => setWidgets(w => ({ ...w, [k]: !w[k] }));
  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12, position: 'relative' }}>
        <div onClick={() => setShowOptions(s => !s)} style={{ ...ctrl, height: 36, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <Icon name="settings" size={15} color={C.text} />Dashboard Options
        </div>
      </div>
      {showOptions && (
        <div style={{ ...cardStyle, padding: 20, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, fontWeight: 600, color: C.text }}>
              <Icon name="info" size={18} color={C.text} />Widgets
            </div>
            <div onClick={() => setWidgets(Object.fromEntries(Object.keys(widgets).map(k => [k, true])))} style={{ color: C.blue, fontSize: 14, cursor: 'pointer' }}>Reset Dashboard</div>
            <div style={{ color: C.blue, fontSize: 14, cursor: 'pointer' }}>View Widgetable Area</div>
          </div>
          {Object.keys(widgets).map(k => (
            <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '5px 0', fontSize: 15, color: C.text, cursor: 'pointer' }}>
              <input type="checkbox" checked={widgets[k]} onChange={() => toggle(k)} />{k}
            </label>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {widgets['Quick Statistics'] && (
            <div style={{ display: 'flex', gap: 16 }}>
              <StatCard icon="chart" label="Converted Leads" value={customers + ' / ' + leads.length} pct={customers / leads.length * 100} />
              <StatCard icon="utilities" label="Projects In Progress" value={inProgress + ' / ' + projects.length} pct={inProgress / projects.length * 100} />
              <StatCard icon="file" label="Tasks Not Finished" value={notFinished + ' / ' + tasks.length} pct={notFinished / tasks.length * 100} />
            </div>
          )}
          {widgets['User Widget'] && <DashboardTabs tasks={tasks} projects={projects} tickets={tickets} />}
          {widgets.Calendar && <CalendarBlock compact />}
        </div>
        <div style={{ width: 300, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {widgets['My To Do Items'] && <TodoCard todos={todos} onNew={onNewTodo} onExpand={onExpandTodos} />}
          {widgets['Leads Chart'] && (
            <LegendCard icon="leads" title="Leads Overview" items={[
              { label: 'Lead', color: '#22C0DC', value: leads.filter(l => l.status === 'Lead').length },
              { label: 'Web Lead', color: '#0FA5C4', value: leads.filter(l => l.status === 'Web Lead').length },
              { label: 'Customer', color: '#F58B00', value: leads.filter(l => l.status === 'Customer').length },
              { label: 'Lost Leads', color: '#F0325B', value: leads.filter(l => l.status === 'Lost Leads').length }]} />
          )}
          {widgets['Projects Chart'] && (
            <LegendCard icon="list" title="Statistics by Project Status" items={[
              { label: 'Not Started', color: '#9AA3AF', value: projects.filter(p => p.status === 'Not Started').length },
              { label: 'In Progress', color: '#00A8F0', value: inProgress },
              { label: 'On Hold', color: '#F58B00', value: projects.filter(p => p.status === 'On Hold').length },
              { label: 'Cancelled', color: '#B4BCC7', value: projects.filter(p => p.status === 'Cancelled').length },
              { label: 'Finished', color: '#7CC13B', value: projects.filter(p => p.status === 'Finished').length }]} />
          )}
          {widgets['Latest Project Activity'] && (
            <div style={{ ...cardStyle, padding: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 10 }}>Latest Project Activity</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.9 }}>
                <div>Sara A. logged 01:20 on Prepare monthly content plan</div>
                <div>Rami A. moved Edit campaign reel to Testing</div>
                <div>Lina K. completed Brand guidelines export</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TodoPage({ todos, onNew, onToggle }) {
  const open = todos.filter(t => !t.done), done = todos.filter(t => t.done);
  const head = (bg, icon, label) => (
    <div style={{ background: bg, color: '#fff', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 15.5, fontWeight: 600 }}>
      <Icon name={icon} size={16} color="#fff" />{label}
    </div>
  );
  const col = (bg, icon, label, items, emptyText) => (
    <div style={{ flex: 1 }}>
      {head(bg, icon, label)}
      <div style={{ background: '#fff', border: `1px solid ${C.line}`, borderTop: 'none' }}>
        {items.length === 0 && <div style={{ padding: '18px', color: C.muted, fontSize: 14 }}>{emptyText}</div>}
        {items.map(t => (
          <label key={t.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '14px 18px', borderBottom: `1px solid ${C.line}`, fontSize: 14, color: C.text, cursor: 'pointer' }}>
            <input type="checkbox" checked={t.done} onChange={() => onToggle(t.id)} />{t.text}
          </label>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}>
        <div style={{ ...ctrl, height: 38, padding: '0 20px', display: 'flex', alignItems: 'center', color: C.muted }}>Load More</div>
      </div>
    </div>
  );
  return (
    <PageShell actions={<div onClick={onNew} style={btnPrimary}>New To Do</div>}>
      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        {col('#C8880B', 'warning', "Unfinished to do's", open, 'No todos found')}
        {col('#0C82BE', 'check', "Latest finished to do's", done, 'No finished todos found')}
      </div>
    </PageShell>
  );
}

/* ---------------- Projects ---------------- */

function GanttView({ projects }) {
  const min = new Date('2026-02-01').getTime(), max = new Date('2026-10-15').getTime();
  const span = max - min;
  return (
    <div style={{ ...cardStyle, padding: 20 }}>
      <div style={{ fontSize: 16, fontWeight: 600, color: C.text, marginBottom: 16 }}>Projects Gantt</div>
      <div style={{ display: 'flex', fontSize: 12, color: C.muted, marginBottom: 8, paddingLeft: 220 }}>
        {['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map(m => <div key={m} style={{ flex: 1 }}>{m}</div>)}
      </div>
      {projects.map(p => {
        const s = (new Date(p.start).getTime() - min) / span * 100;
        const w = Math.max(2, (new Date(p.deadline).getTime() - new Date(p.start).getTime()) / span * 100);
        return (
          <div key={p.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ width: 220, fontSize: 13, color: C.text, paddingRight: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
            <div style={{ flex: 1, height: 20, background: '#F1F4F8', borderRadius: 3, position: 'relative' }}>
              <div title={p.start + ' → ' + p.deadline}
                style={{ position: 'absolute', left: s + '%', width: w + '%', top: 3, height: 14, borderRadius: 3, background: STATUS_COLORS[p.status] }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProjectsPage({ projects, onReset }) {
  const [search, setSearch] = React.useState('');
  const [size, setSize] = React.useState(10);
  const [from, setFrom] = React.useState('');
  const [to, setTo] = React.useState('');
  const [status, setStatus] = React.useState('All');
  const [menu, setMenu] = React.useState(false);
  const [gantt, setGantt] = React.useState(false);
  const { sort, toggle, apply } = useSort();
  const filtered = projects.filter(p => {
    const q = search.trim().toLowerCase();
    const okQ = !q || [p.name, p.customer, p.status, ...p.tags].join(' ').toLowerCase().includes(q);
    return okQ && (!from || p.start >= from) && (!to || p.start <= to) && (status === 'All' || p.status === status);
  });
  const rows = apply(filtered).slice(0, size);
  const counts = PROJECT_STATUSES.map(s => ({ label: s, value: filtered.filter(r => r.status === s).length, color: STATUS_COLORS[s] }));
  const columns = [
    { key: 'id', label: '#', w: 60, sortable: true }, { key: 'name', label: 'Project Name', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true }, { key: 'tags', label: 'Tags', w: 110 },
    { key: 'start', label: 'Start Date', w: 110, sortable: true }, { key: 'deadline', label: 'Deadline', w: 110, sortable: true },
    { key: 'members', label: 'Members', w: 110 }, { key: 'status', label: 'Status', w: 120, sortable: true }];
  const reset = () => { setSearch(''); setFrom(''); setTo(''); setStatus('All'); onReset(); };
  return (
    <PageShell actions={<>
      <div onClick={() => setGantt(g => !g)} title="Gantt"
        style={{ ...ctrl, width: 42, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderColor: gantt ? C.blueSoft : C.line }}>
        <Icon name="gantt" size={17} color={C.text} />
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ position: 'relative' }}>
        <div onClick={() => setMenu(m => !m)} title="Filter by"
          style={{ ...ctrl, width: 42, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderColor: menu ? C.blueSoft : C.line }}>
          <Icon name="filter" size={16} color={C.navy} />
        </div>
        {menu && <Dropdown width={200} items={['All', ...PROJECT_STATUSES]} onPick={v => { setStatus(v); setMenu(false); }} />}
      </div>
    </>}>
      {gantt ? <GanttView projects={filtered} /> : (
        <div style={{ ...cardStyle }}>
          <SummaryCard title="Projects Summary" items={counts} activeStatus={status} onStatus={setStatus} />
          <TableToolbar search={search} onSearch={setSearch} size={size} onSize={setSize} onRefresh={reset}
            onExport={() => downloadCsv('projects-demo.csv', columns, filtered)}
            extra={<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="date" value={from} onChange={e => setFrom(e.target.value)} style={{ ...ctrl, padding: '0 8px' }} />
              <span style={{ fontSize: 13, color: C.text }}>to</span>
              <input type="date" value={to} onChange={e => setTo(e.target.value)} style={{ ...ctrl, padding: '0 8px' }} />
            </div>} />
          <DataTable columns={columns} rows={rows} sort={sort} onSort={toggle}
            renderRow={(r, k) => k === 'tags' || k === 'members' ? <Chips items={r[k]} /> : k === 'status' ? <StatusText value={r.status} /> : String(r[k])} />
          <div style={{ padding: '12px 20px', fontSize: 13, color: C.muted }}>Showing {rows.length} of {filtered.length} filtered · {projects.length} total</div>
        </div>
      )}
    </PageShell>
  );
}

/* ---------------- Tasks ---------------- */

const TASK_FILTERS = ['All', ...TASK_STATUSES, "Today's tasks", 'Due Date Passed', 'Upcoming Tasks', 'Tasks assigned to me', "Tasks i'm following"];
const TODAY = '2026-08-12';

function applyTaskFilter(tasks, f) {
  if (f === 'All') return tasks;
  if (TASK_STATUSES.includes(f)) return tasks.filter(t => t.status === f);
  if (f === "Today's tasks") return tasks.filter(t => t.due === TODAY || t.start === TODAY);
  if (f === 'Due Date Passed') return tasks.filter(t => t.due < TODAY && t.status !== 'Complete');
  if (f === 'Upcoming Tasks') return tasks.filter(t => t.start > TODAY);
  if (f === 'Tasks assigned to me') return tasks.filter(t => t.assigned === 'Sara A.');
  return tasks.filter(t => t.assigned !== 'Sara A.');
}

function TaskKanban({ tasks, search, onSearch, onList, onOpen }) {
  const colors = { 'Not Started': '#6B7684', 'In Progress': '#3B82F6', Testing: '#0C82BE', 'Awaiting Feedback': '#77C043', Complete: '#22A05B' };
  const rows = tasks.filter(t => !search.trim() || t.name.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <PageShell actions={<>
      <div onClick={onList} title="Switch to list"
        style={{ ...ctrl, width: 42, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <Icon name="list" size={17} color={C.text} />
      </div>
      <div style={{ flex: 1 }} />
      <input value={search} onChange={e => onSearch(e.target.value)} placeholder="Search Tasks"
        style={{ ...ctrl, height: 40, width: 260, padding: '0 14px', outline: 'none' }} />
    </>}>
      <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 12 }}>
        {TASK_STATUSES.map(s => {
          const items = rows.filter(t => t.status === s);
          return (
            <div key={s} style={{ width: 260, flexShrink: 0 }}>
              <div style={{ background: colors[s], color: '#fff', padding: '12px 14px', fontSize: 14.5, fontWeight: 600, borderRadius: '4px 4px 0 0' }}>
                {s} - {items.length} Tasks
              </div>
              <div style={{ background: '#DFE6EE', minHeight: 320, padding: 10, borderRadius: '0 0 4px 4px' }}>
                {items.length === 0 && <div style={{ textAlign: 'center', color: '#8894A5', fontSize: 15, padding: '60px 0' }}>No Tasks Found</div>}
                {items.map(t => (
                  <div key={t.id} onClick={() => onOpen && onOpen(t)} style={{ background: '#fff', borderTop: '2px solid ' + colors[s], borderRadius: 4, padding: 12, marginBottom: 10, boxShadow: '0 1px 2px rgba(20,30,50,0.08)', cursor: 'pointer' }}>
                    <div style={{ color: C.blue, fontSize: 13.5, marginBottom: 4 }}>{t.name}</div>
                    <div style={{ fontSize: 12.5, color: C.text }}>#{t.id} - {t.project}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
                      <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#DCE3EC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: C.text }}>
                        {t.assigned.split(' ').map(x => x[0]).join('')}
                      </div>
                      <div style={{ flex: 1 }} />
                      <span style={{ fontSize: 12, color: C.muted }}>{t.priority}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}

function TasksList({ tasks, onOverview, onKanban, onReset, onOpen }) {
  const [search, setSearch] = React.useState('');
  const [size, setSize] = React.useState(10);
  const [filter, setFilter] = React.useState('All');
  const [menu, setMenu] = React.useState(false);
  const [selected, setSelected] = React.useState([]);
  const [bulkMsg, setBulkMsg] = React.useState('');
  const { sort, toggle, apply } = useSort();
  const base = applyTaskFilter(tasks, filter);
  const filtered = base.filter(t => {
    const q = search.trim().toLowerCase();
    return !q || [t.name, t.status, t.assigned, t.priority, t.project, ...t.tags].join(' ').toLowerCase().includes(q);
  });
  const rows = apply(filtered).slice(0, size);
  const counts = TASK_STATUSES.map(s => ({
    label: s, value: filtered.filter(r => r.status === s).length, color: STATUS_COLORS[s],
    sub: 'Tasks assigned to me: ' + filtered.filter(r => r.status === s && r.assigned === 'Sara A.').length }));
  const columns = [
    { key: 'sel', label: '', w: 46 }, { key: 'id', label: '#', w: 56, sortable: true }, { key: 'name', label: 'Name', sortable: true },
    { key: 'status', label: 'Status', w: 130, sortable: true }, { key: 'start', label: 'Start Date', w: 110, sortable: true },
    { key: 'due', label: 'Due Date', w: 110, sortable: true }, { key: 'assigned', label: 'Assigned to', w: 120, sortable: true },
    { key: 'tags', label: 'Tags', w: 100 }, { key: 'priority', label: 'Priority', w: 90, sortable: true }];
  const reset = () => { setSearch(''); setFilter('All'); setSelected([]); setBulkMsg(''); onReset(); };
  return (
    <PageShell actions={<>
      <div onClick={onKanban} title="Switch to Kanban"
        style={{ ...ctrl, width: 42, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <Icon name="grid" size={17} color={C.text} />
      </div>
      <div style={{ flex: 1 }} />
      <div onClick={onOverview} style={{ ...btnPrimary, background: C.green, height: 40 }}>Tasks Overview</div>
      <div style={{ position: 'relative' }}>
        <div onClick={() => setMenu(m => !m)} title="Filter by"
          style={{ ...ctrl, width: 42, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderColor: menu ? C.blueSoft : C.line }}>
          <Icon name="filter" size={16} color={C.navy} />
        </div>
        {menu && <Dropdown width={230} items={TASK_FILTERS} onPick={v => { setFilter(v); setMenu(false); }} />}
      </div>
    </>}>
      <div style={{ ...cardStyle }}>
        <SummaryCard title="Tasks Summary" items={counts} activeStatus={filter} onStatus={setFilter} />
        {filter !== 'All' && (
          <div style={{ padding: '0 20px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div onClick={() => setFilter('All')} style={{ ...ctrl, padding: '0 12px', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              {filter}<Icon name="x" size={12} color={C.text} />
            </div>
          </div>
        )}
        <TableToolbar search={search} onSearch={setSearch} size={size} onSize={setSize} onRefresh={reset}
          onExport={() => downloadCsv('tasks-demo.csv', columns, filtered)}
          extra={<select value="" onChange={e => e.target.value && setBulkMsg(e.target.value + ' applied to ' + selected.length + ' task(s) — demo only.')} style={{ ...ctrl, padding: '0 8px' }}>
            <option value="">Bulk Actions{selected.length ? ' (' + selected.length + ')' : ''}</option>
            <option>Mark Complete</option><option>Assign to me</option><option>Delete</option>
          </select>} />
        {bulkMsg && <div style={{ padding: '10px 20px', fontSize: 13, color: '#1E6B39', background: '#EAF7EE' }}>{bulkMsg}</div>}
        <DataTable columns={columns} rows={rows} sort={sort} onSort={toggle}
          renderRow={(r, k) => k === 'sel'
            ? <input type="checkbox" checked={selected.includes(r.id)} onChange={() => setSelected(s => s.includes(r.id) ? s.filter(x => x !== r.id) : [...s, r.id])} />
            : k === 'name' ? <span onClick={() => onOpen && onOpen(r)} style={{ color: C.blue, cursor: 'pointer' }}>{r.name}</span>
            : k === 'status' ? <StatusText value={r.status} /> : k === 'tags' ? <Chips items={r.tags} /> : String(r[k])} />
        <div style={{ padding: '12px 20px', fontSize: 13, color: C.muted }}>Showing {rows.length} of {filtered.length} filtered · {tasks.length} total — click a task name to open it</div>
      </div>
    </PageShell>
  );
}

function TasksOverview({ tasks, onBack }) {
  const [month, setMonth] = React.useState('August');
  const [year, setYear] = React.useState('2026');
  const [cat, setCat] = React.useState('All');
  const [result, setResult] = React.useState(null);
  const run = () => {
    const prefix = year + '-' + String(MONTHS.indexOf(month) + 1).padStart(2, '0');
    setResult(tasks.filter(t => t.due.startsWith(prefix) && (cat === 'All' || t.status === cat)));
  };
  const sel = { ...ctrl, height: 40, padding: '0 10px', minWidth: 140 };
  return (
    <PageShell>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, flexWrap: 'wrap' }}>
        <div onClick={onBack} style={{ ...ctrl, height: 40, padding: '0 16px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 14 }}>Back to tasks list</div>
        <select value={month} onChange={e => setMonth(e.target.value)} style={sel}>{MONTHS.map(m => <option key={m}>{m}</option>)}</select>
        <select value={cat} onChange={e => setCat(e.target.value)} style={sel}>{['All', ...TASK_STATUSES].map(s => <option key={s}>{s}</option>)}</select>
        <select value={year} onChange={e => setYear(e.target.value)} style={sel}>{['2025', '2026', '2027'].map(y => <option key={y}>{y}</option>)}</select>
        <div onClick={run} style={{ ...btnPrimary, height: 40, padding: '0 34px' }}>Filter</div>
      </div>
      <div style={{ ...cardStyle, minHeight: 140, padding: result ? 0 : 20 }}>
        {!result && <div style={{ fontSize: 14, color: C.muted }}>Choose a month, status and year, then click Filter.</div>}
        {result && (
          <>
            <div style={{ padding: '16px 20px', fontSize: 15, fontWeight: 600, color: C.text }}>
              {month} {year} — {cat} · {result.length} task{result.length === 1 ? '' : 's'}
            </div>
            <DataTable
              columns={[{ key: 'id', label: '#', w: 56 }, { key: 'name', label: 'Name' }, { key: 'status', label: 'Status', w: 140 }, { key: 'due', label: 'Due Date', w: 110 }, { key: 'assigned', label: 'Assigned to', w: 120 }]}
              rows={result} empty="No tasks for this period."
              renderRow={(r, k) => k === 'status' ? <StatusText value={r.status} /> : String(r[k])} />
          </>
        )}
      </div>
    </PageShell>
  );
}

/* ---------------- Support ---------------- */

const TICKET_FILTERS = ['All', 'Tickets assigned to me', 'Merged', ...TICKET_STATUSES];
const PREDEFINED = ['Insert predefined reply', 'Received — under review', 'Please share the source files', 'Resolved — closing the ticket'];
const KB = ['Insert knowledge base link', 'How to log time on a task', 'Where to save project files', 'Requesting design assets'];

function WeeklyStats({ tickets }) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const data = days.map(d => tickets.filter(t => t.day === d).length);
  const max = Math.max(1, ...data);
  const w = 720, h = 220;
  const pts = data.map((v, i) => [40 + i * ((w - 60) / 6), h - 30 - (v / max) * (h - 60)]);
  return (
    <div style={{ ...cardStyle, padding: 20, marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 17, fontWeight: 600, color: C.text, marginBottom: 12 }}>
        <Icon name="chart" size={18} color={C.text} />Weekly Ticket Openings Statistics
      </div>
      <svg viewBox={'0 0 ' + w + ' ' + h} style={{ width: '100%', height: 220 }}>
        {[0, 1, 2, 3, 4].map(i => (
          <line key={i} x1="40" x2={w - 20} y1={h - 30 - i * (h - 60) / 4} y2={h - 30 - i * (h - 60) / 4} stroke="#E4E8EF" />
        ))}
        <polyline fill="none" stroke="#E0218A" strokeWidth="2" points={pts.map(p => p.join(',')).join(' ')} />
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="#fff" stroke="#E0218A" strokeWidth="2" />)}
        {days.map((d, i) => <text key={d} x={pts[i][0]} y={h - 8} fontSize="11" fill="#8A94A6" textAnchor="middle">{d}</text>)}
        {[0, 1, 2, 3, 4].map(i => (
          <text key={i} x="30" y={h - 26 - i * (h - 60) / 4} fontSize="11" fill="#8A94A6" textAnchor="end">{Math.round(max * i / 4)}</text>
        ))}
      </svg>
    </div>
  );
}

function SupportList({ tickets, onNew, onReset, flash }) {
  const [search, setSearch] = React.useState('');
  const [size, setSize] = React.useState(10);
  const [filter, setFilter] = React.useState('All');
  const [menu, setMenu] = React.useState(false);
  const [stats, setStats] = React.useState(false);
  const [selected, setSelected] = React.useState([]);
  const [bulkMsg, setBulkMsg] = React.useState('');
  const { sort, toggle, apply } = useSort();
  const base = filter === 'All' ? tickets
    : filter === 'Tickets assigned to me' ? tickets.filter(t => t.contact === 'Sara A.')
    : filter === 'Merged' ? [] : tickets.filter(t => t.status === filter);
  const filtered = base.filter(t => {
    const q = search.trim().toLowerCase();
    return !q || [t.subject, t.department, t.service, t.contact, t.status, t.priority].join(' ').toLowerCase().includes(q);
  });
  const rows = apply(filtered).slice(0, size);
  const counts = TICKET_STATUSES.map(s => ({ label: s, value: filtered.filter(r => r.status === s).length, color: STATUS_COLORS[s] }));
  const columns = [
    { key: 'sel', label: '', w: 46 }, { key: 'id', label: '#', w: 56, sortable: true }, { key: 'subject', label: 'Subject', sortable: true },
    { key: 'tags', label: 'Tags', w: 100 }, { key: 'department', label: 'Department', w: 170, sortable: true },
    { key: 'service', label: 'Service', w: 110 }, { key: 'contact', label: 'Contact', w: 110, sortable: true },
    { key: 'status', label: 'Status', w: 110, sortable: true }, { key: 'priority', label: 'Priority', w: 90, sortable: true },
    { key: 'lastReply', label: 'Last Reply', w: 110 }, { key: 'created', label: 'Created', w: 110, sortable: true }];
  const reset = () => { setSearch(''); setFilter('All'); setSelected([]); setBulkMsg(''); onReset(); };
  return (
    <PageShell actions={<>
      <div onClick={onNew} style={btnPrimary}><Icon name="plus" size={15} color="#fff" stroke={2.2} />New Ticket</div>
      <div onClick={() => setStats(s => !s)} title="Weekly Stats"
        style={{ ...ctrl, width: 42, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderColor: stats ? C.blueSoft : C.line }}>
        <Icon name="chart" size={16} color={C.text} />
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ position: 'relative' }}>
        <div onClick={() => setMenu(m => !m)} title="Filter by"
          style={{ ...ctrl, width: 42, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderColor: menu ? C.blueSoft : C.line }}>
          <Icon name="filter" size={16} color={C.navy} />
        </div>
        {menu && <Dropdown width={220} items={TICKET_FILTERS} onPick={v => { setFilter(v); setMenu(false); }} />}
      </div>
    </>}>
      {flash && <div style={{ marginBottom: 14, fontSize: 13.5, color: '#1E6B39', background: '#EAF7EE', border: '1px solid #C6E7D1', borderRadius: 6, padding: '10px 12px' }}>{flash}</div>}
      {stats && <WeeklyStats tickets={tickets} />}
      <div style={{ ...cardStyle }}>
        <SummaryCard title="Tickets Summary" items={counts} activeStatus={filter} onStatus={setFilter} />
        <TableToolbar search={search} onSearch={setSearch} size={size} onSize={setSize} onRefresh={reset}
          onExport={() => downloadCsv('tickets-demo.csv', columns, filtered)}
          extra={<select value="" onChange={e => e.target.value && setBulkMsg(e.target.value + ' applied to ' + selected.length + ' ticket(s) — demo only.')} style={{ ...ctrl, padding: '0 8px' }}>
            <option value="">Bulk Actions{selected.length ? ' (' + selected.length + ')' : ''}</option>
            <option>Close tickets</option><option>Assign to me</option>
          </select>} />
        {bulkMsg && <div style={{ padding: '10px 20px', fontSize: 13, color: '#1E6B39', background: '#EAF7EE' }}>{bulkMsg}</div>}
        <DataTable columns={columns} rows={rows} scrollX={1320} sort={sort} onSort={toggle}
          renderRow={(r, k) => k === 'sel'
            ? <input type="checkbox" checked={selected.includes(r.id)} onChange={() => setSelected(s => s.includes(r.id) ? s.filter(x => x !== r.id) : [...s, r.id])} />
            : k === 'tags' ? <Chips items={r.tags} /> : k === 'status' ? <StatusText value={r.status} /> : String(r[k])} />
      </div>
    </PageShell>
  );
}

function TicketForm({ onSubmit, onCancel }) {
  const [f, setF] = React.useState({ subject: '', contact: 'Non selected', name: '', email: '', department: 'Non selected', cc: '', assign: 'Interns SM', priority: 'Medium', service: 'Non selected', tags: '', body: '' });
  const [file, setFile] = React.useState('');
  const [err, setErr] = React.useState('');
  const set = (k, v) => { setF(s => ({ ...s, [k]: v })); setErr(''); };
  const submit = () => {
    if (!f.subject.trim()) { setErr('Subject is required.'); return; }
    if (f.department === 'Non selected') { setErr('Choose a Department.'); return; }
    onSubmit(f);
  };
  const L = ({ children }) => <div style={labelStyle}>{children}</div>;
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
        <div onClick={onCancel} style={{ ...ctrl, height: 36, padding: '0 14px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 14 }}>Back to tickets</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.text }}>Ticket Information</div>
        <div style={{ ...ctrl, height: 36, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
          <Icon name="file" size={14} color={C.text} />Ticket without contact
        </div>
      </div>
      <div style={{ ...cardStyle, padding: 24 }}>
        <div style={{ display: 'flex', gap: 30 }}>
          <div style={{ flex: 1 }}>
            <L><span style={{ color: '#D6403E' }}>* </span>Subject</L>
            <input value={f.subject} onChange={e => set('subject', e.target.value)} style={fieldStyle} />
            <div style={{ marginTop: 16 }}><L>Contact</L>
              <select value={f.contact} onChange={e => set('contact', e.target.value)} style={{ ...fieldStyle, padding: '0 8px' }}>
                {['Non selected', 'Hala Odeh', 'Omar Nasser', 'Reem Saleh'].map(o => <option key={o}>{o}</option>)}
              </select></div>
            <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
              <div style={{ flex: 1 }}><L>Name</L><input value={f.name} onChange={e => set('name', e.target.value)} style={{ ...fieldStyle, background: '#EEF1F6' }} /></div>
              <div style={{ flex: 1 }}><L>Email address</L><input value={f.email} onChange={e => set('email', e.target.value)} style={{ ...fieldStyle, background: '#EEF1F6' }} /></div>
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
              <div style={{ flex: 1 }}><L><span style={{ color: '#D6403E' }}>* </span>Department</L>
                <select value={f.department} onChange={e => set('department', e.target.value)} style={{ ...fieldStyle, padding: '0 8px' }}>
                  {['Non selected', ...DEPARTMENTS].map(o => <option key={o}>{o}</option>)}
                </select></div>
              <div style={{ flex: 1 }}><L>CC</L><input value={f.cc} onChange={e => set('cc', e.target.value)} style={fieldStyle} /></div>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, ...labelStyle }}><Icon name="filter" size={14} color={C.text} />Tags</div>
            <input value={f.tags} onChange={e => set('tags', e.target.value)} placeholder="Tag" style={fieldStyle} />
            <div style={{ marginTop: 16 }}><L>Assign ticket (default is current user)</L>
              <select value={f.assign} onChange={e => set('assign', e.target.value)} style={{ ...fieldStyle, padding: '0 8px' }}>
                {MEMBERS.map(o => <option key={o}>{o}</option>)}
              </select></div>
            <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
              <div style={{ flex: 1 }}><L>Priority</L>
                <select value={f.priority} onChange={e => set('priority', e.target.value)} style={{ ...fieldStyle, padding: '0 8px' }}>
                  {PRIORITIES.map(o => <option key={o}>{o}</option>)}
                </select></div>
              <div style={{ flex: 1 }}><L>Service</L>
                <div style={{ display: 'flex' }}>
                  <select value={f.service} onChange={e => set('service', e.target.value)} style={{ ...fieldStyle, padding: '0 8px', borderRadius: '6px 0 0 6px' }}>
                    {['Non selected', 'Software', 'Workspace', 'CRM', 'Assets', 'Motion'].map(o => <option key={o}>{o}</option>)}
                  </select>
                  <div style={{ ...fieldStyle, width: 44, flex: 'none', borderRadius: '0 6px 6px 0', borderLeft: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="plus" size={14} color={C.text} />
                  </div>
                </div></div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${C.line}`, margin: '24px -24px 20px' }} />
        <div style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 14 }}>Ticket Body</div>
        <div style={{ display: 'flex', gap: 30 }}>
          <select value="" onChange={e => e.target.value && set('body', (f.body ? f.body + '\n' : '') + e.target.value)} style={{ ...fieldStyle, flex: 1, padding: '0 8px' }}>
            {PREDEFINED.map((r, i) => <option key={r} value={i ? r : ''}>{r}</option>)}
          </select>
          <select value="" onChange={e => e.target.value && set('body', (f.body ? f.body + ' ' : '') + '[' + e.target.value + ']')} style={{ ...fieldStyle, flex: 1, padding: '0 8px' }}>
            {KB.map((r, i) => <option key={r} value={i ? r : ''}>{r}</option>)}
          </select>
        </div>
        <div style={{ marginTop: 14, border: `1px solid ${C.line}`, borderRadius: 4 }}>
          <div style={{ display: 'flex', gap: 6, padding: '8px 12px', borderBottom: `1px solid ${C.line}` }}>
            {['File', 'Edit', 'View', 'Insert', 'Format', 'Tools', 'Table'].map(m => <div key={m} style={{ fontSize: 13.5, color: C.text, cursor: 'pointer' }}>{m} ▾</div>)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 12px', borderBottom: `1px solid ${C.line}`, fontSize: 13, color: C.text }}>
            <span>Verdana ▾</span><span>12pt ▾</span>
            <strong style={{ cursor: 'pointer' }}>B</strong><em style={{ cursor: 'pointer' }}>I</em>
            <Icon name="list" size={15} color={C.text} /><Icon name="image" size={15} color={C.text} /><Icon name="link" size={15} color={C.text} />
          </div>
          <textarea value={f.body} onChange={e => set('body', e.target.value)} placeholder="Describe your request…"
            style={{ width: '100%', minHeight: 160, border: 'none', outline: 'none', resize: 'vertical', padding: 14, fontSize: 14, color: C.text, fontFamily: 'inherit', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
          <div>
            <L>Attachments</L>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="file" onChange={e => setFile(e.target.files[0] ? e.target.files[0].name : '')} style={{ fontSize: 13 }} />
              {file && <span style={{ fontSize: 12.5, color: C.muted }}>{file}</span>}
            </div>
          </div>
        </div>
        {err && <div style={{ marginTop: 16, fontSize: 13.5, color: '#B4531B', background: '#FDF3E7', border: '1px solid #F3DDC2', borderRadius: 6, padding: '10px 12px' }}>{err}</div>}
        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <div onClick={onCancel} style={{ ...ctrl, height: 42, padding: '0 20px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 15 }}>Cancel</div>
          <div onClick={submit} style={{ ...btnPrimary, height: 42, padding: '0 26px', fontSize: 15 }}>Open Ticket</div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Leads ---------------- */

function LeadField({ label, k, req, f, set }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={labelStyle}>{req && <span style={{ color: '#D6403E' }}>* </span>}{label}</div>
      <input value={f[k]} onChange={e => set(k, e.target.value)} style={fieldStyle} />
    </div>
  );
}
function LeadSelect({ label, k, options, req, f, set }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={labelStyle}>{req && <span style={{ color: '#D6403E' }}>* </span>}{label}</div>
      <select value={f[k]} onChange={e => set(k, e.target.value)} style={{ ...fieldStyle, padding: '0 8px' }}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

function NewLeadModal({ onClose, onSubmit }) {
  const [f, setF] = React.useState({ status: 'Lead', source: 'General', assigned: 'Interns SM', tags: '', name: '', address: '', position: '', city: '', email: '', state: '', website: '', country: 'Jordan', phone: '', zip: '', value: '', language: 'System Default', company: '', description: '', pub: false, contacted: true });
  const [err, setErr] = React.useState('');
  const set = (k, v) => { setF(s => ({ ...s, [k]: v })); setErr(''); };
  const submit = () => { if (!f.name.trim()) { setErr('Name is required.'); return; } onSubmit(f); };
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(40,50,66,0.55)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '30px 40px', overflowY: 'auto', zIndex: 40 }}>
      <div style={{ width: 840, background: '#fff', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ background: '#FFC42E', padding: '16px 22px', display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1, fontSize: 19, fontWeight: 600, color: '#1B1B1B' }}>Add new lead</div>
          <div onClick={onClose} style={{ cursor: 'pointer' }}><Icon name="x" size={20} color="#1B1B1B" /></div>
        </div>
        <div style={{ padding: 22 }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <LeadSelect label="Status" k="status" req options={['Lead', 'Web Lead', 'Customer', 'Lost Leads']} f={f} set={set} />
            <LeadSelect label="Source" k="source" req options={['General', 'Website', 'Instagram', 'Referral']} f={f} set={set} />
            <LeadSelect label="Assigned" k="assigned" options={MEMBERS} f={f} set={set} />
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, ...labelStyle }}><Icon name="filter" size={14} color={C.text} />Tags</div>
            <input value={f.tags} onChange={e => set('tags', e.target.value)} placeholder="Tag" style={fieldStyle} />
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 16 }}><LeadField label="Name" k="name" req f={f} set={set} /><LeadField label="Address" k="address" f={f} set={set} /></div>
          <div style={{ display: 'flex', gap: 16, marginTop: 16 }}><LeadField label="Position" k="position" f={f} set={set} /><LeadField label="City" k="city" f={f} set={set} /></div>
          <div style={{ display: 'flex', gap: 16, marginTop: 16 }}><LeadField label="Email Address" k="email" f={f} set={set} /><LeadField label="State" k="state" f={f} set={set} /></div>
          <div style={{ display: 'flex', gap: 16, marginTop: 16 }}><LeadField label="Website" k="website" f={f} set={set} /><LeadSelect label="Country" k="country" options={['Jordan', 'Saudi Arabia', 'UAE', 'Egypt']} f={f} set={set} /></div>
          <div style={{ display: 'flex', gap: 16, marginTop: 16 }}><LeadField label="Phone" k="phone" f={f} set={set} /><LeadField label="Zip Code" k="zip" f={f} set={set} /></div>
          <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
            <div style={{ flex: 1 }}>
              <div style={labelStyle}>Lead value</div>
              <div style={{ display: 'flex' }}>
                <input value={f.value} onChange={e => set('value', e.target.value)} style={{ ...fieldStyle, borderRadius: '6px 0 0 6px' }} />
                <div style={{ ...fieldStyle, width: 56, flex: 'none', borderRadius: '0 6px 6px 0', borderLeft: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>JD</div>
              </div>
            </div>
            <LeadSelect label="Default Language" k="language" options={['System Default', 'English', 'Arabic']} f={f} set={set} />
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 16 }}><LeadField label="Company" k="company" f={f} set={set} /><div style={{ flex: 1 }} /></div>
          <div style={{ marginTop: 16 }}>
            <div style={labelStyle}>Description</div>
            <textarea value={f.description} onChange={e => set('description', e.target.value)} style={{ ...fieldStyle, height: 110, padding: 12, resize: 'vertical', fontFamily: 'inherit' }} />
          </div>
          <div style={{ display: 'flex', gap: 22, marginTop: 18 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: C.text, cursor: 'pointer' }}>
              <input type="checkbox" checked={f.pub} onChange={e => set('pub', e.target.checked)} />Public
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: C.text, cursor: 'pointer' }}>
              <input type="checkbox" checked={f.contacted} onChange={e => set('contacted', e.target.checked)} />Contacted Today
            </label>
          </div>
          {err && <div style={{ marginTop: 16, fontSize: 13.5, color: '#B4531B', background: '#FDF3E7', border: '1px solid #F3DDC2', borderRadius: 6, padding: '10px 12px' }}>{err}</div>}
        </div>
        <div style={{ borderTop: `1px solid ${C.line}`, padding: '14px 22px', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <div onClick={onClose} style={{ ...ctrl, height: 40, padding: '0 20px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 14.5 }}>Close</div>
          <div onClick={submit} style={{ ...btnPrimary, height: 40, padding: '0 24px', fontSize: 14.5 }}>Submit</div>
        </div>
      </div>
    </div>
  );
}

function LeadsKanban({ leads, search, onSearch, onList, onSummary, onNew }) {
  const cols = [{ k: 'Lead', c: '#22C0DC' }, { k: 'Web Lead', c: '#0FA5C4' }, { k: 'Customer', c: '#F58B00' }];
  const [sortBy, setSortBy] = React.useState('Date Created');
  const rows = leads.filter(l => !search.trim() || (l.name + l.company).toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <PageShell actions={<>
      <div onClick={onNew} style={btnPrimary}><Icon name="plus" size={15} color="#fff" stroke={2.2} />New Lead</div>
      <div onClick={onSummary} title="Leads Summary" style={{ ...ctrl, width: 42, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="chart" size={16} color={C.text} /></div>
      <div onClick={onList} title="Switch to list" style={{ ...ctrl, width: 42, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="list" size={16} color={C.text} /></div>
      <div style={{ flex: 1 }} />
      <input value={search} onChange={e => onSearch(e.target.value)} placeholder="Search Leads" style={{ ...ctrl, height: 38, width: 250, padding: '0 14px', outline: 'none' }} />
    </>}>
      <div style={{ fontSize: 14, color: C.text, marginBottom: 12 }}>
        Sort By: {['Date Created', 'Kanban Order', 'Last Contact'].map((s, i) => (
          <span key={s}>
            {i ? ' | ' : ' '}
            <span onClick={() => setSortBy(s)} style={{ color: C.blue, cursor: 'pointer', fontWeight: sortBy === s ? 600 : 400 }}>{s}</span>
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 12 }}>
        {cols.map(col => {
          let items = rows.filter(l => l.status === col.k);
          if (sortBy === 'Last Contact') items = [...items].sort((a, b) => b.last.localeCompare(a.last));
          const val = items.reduce((a, b) => a + b.value, 0);
          return (
            <div key={col.k} style={{ width: 300, flexShrink: 0 }}>
              <div style={{ background: col.c, color: '#fff', padding: '12px 14px', fontSize: 14.5, fontWeight: 600, borderRadius: '4px 4px 0 0', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="list" size={14} color="#fff" />{col.k} - JD{val.toFixed(2)} - {items.length} Leads
              </div>
              <div style={{ background: '#DFE6EE', minHeight: 300, padding: 10, borderRadius: '0 0 4px 4px' }}>
                {items.length === 0 && <div style={{ textAlign: 'center', color: '#8894A5', fontSize: 15, padding: '60px 0' }}>No Leads Found</div>}
                {items.map(l => (
                  <div key={l.id} style={{ background: '#fff', borderRadius: 4, padding: 12, marginBottom: 10 }}>
                    <div style={{ color: C.blue, fontSize: 14 }}>{l.name}</div>
                    <div style={{ fontSize: 12.5, color: C.text, marginTop: 3 }}>{l.company}</div>
                    <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>JD{l.value.toFixed(2)} · {l.source} · {l.last}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}

function LeadsList({ leads, onNew, onReset, onKanban, flash }) {
  const [search, setSearch] = React.useState('');
  const [size, setSize] = React.useState(10);
  const [type, setType] = React.useState('Lead, Web Lead');
  const [source, setSource] = React.useState('All');
  const [extra, setExtra] = React.useState('None');
  const [summary, setSummary] = React.useState(true);
  const [selected, setSelected] = React.useState([]);
  const [bulkMsg, setBulkMsg] = React.useState('');
  const { sort, toggle, apply } = useSort();
  const filtered = leads.filter(l => {
    const q = search.trim().toLowerCase();
    const okQ = !q || [l.name, l.company, l.email, l.status, l.source, ...l.tags].join(' ').toLowerCase().includes(q);
    const okType = type === 'All' ? true : type === 'Lead, Web Lead' ? (l.status === 'Lead' || l.status === 'Web Lead') : l.status === type;
    const okSource = source === 'All' || l.source === source;
    const okExtra = extra === 'None' ? true : extra === 'Contacted today' ? l.last === '2026-08-11' : l.assigned === 'Sara A.';
    return okQ && okType && okSource && okExtra;
  });
  const rows = apply(filtered).slice(0, size);
  const sel = { ...ctrl, height: 40, padding: '0 10px', minWidth: 170 };
  const columns = [
    { key: 'sel', label: '', w: 46 }, { key: 'id', label: '#', w: 56, sortable: true }, { key: 'name', label: 'Name', w: 130, sortable: true },
    { key: 'company', label: 'Company', w: 150, sortable: true }, { key: 'email', label: 'Email', w: 200 }, { key: 'phone', label: 'Phone', w: 150 },
    { key: 'value', label: 'Value', w: 100 }, { key: 'tags', label: 'Tags', w: 110 }, { key: 'assigned', label: 'Assigned', w: 120, sortable: true },
    { key: 'status', label: 'Status', w: 110, sortable: true }, { key: 'source', label: 'Source', w: 100, sortable: true }, { key: 'last', label: 'Last Contact', w: 120, sortable: true }];
  const reset = () => { setSearch(''); setType('Lead, Web Lead'); setSource('All'); setExtra('None'); setSelected([]); setBulkMsg(''); onReset(); };
  const lostPct = Math.round(leads.filter(l => l.status === 'Lost Leads').length / leads.length * 100);
  return (
    <PageShell actions={<>
      <div onClick={onNew} style={btnPrimary}><Icon name="plus" size={15} color="#fff" stroke={2.2} />New Lead</div>
      <div onClick={() => setSummary(s => !s)} title="Leads Summary" style={{ ...ctrl, width: 42, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderColor: summary ? C.blueSoft : C.line }}><Icon name="chart" size={16} color={C.text} /></div>
      <div onClick={onKanban} title="Switch to Kanban" style={{ ...ctrl, width: 42, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="grid" size={16} color={C.text} /></div>
    </>}>
      {flash && <div style={{ marginBottom: 14, fontSize: 13.5, color: '#1E6B39', background: '#EAF7EE', border: '1px solid #C6E7D1', borderRadius: 6, padding: '10px 12px' }}>{flash}</div>}
      {summary && (
        <div style={{ ...cardStyle, padding: '16px 20px', marginBottom: 16 }}>
          <div style={{ fontSize: 17, fontWeight: 600, color: C.text, marginBottom: 12 }}>Leads Summary</div>
          <div style={{ display: 'flex' }}>
            {[{ l: 'Lead', c: '#22C0DC' }, { l: 'Web Lead', c: '#0FA5C4' }, { l: 'Customer', c: '#F58B00' }].map((x, i) => (
              <div key={x.l} style={{ flex: 1, borderLeft: i ? `1px solid ${C.line}` : 'none', paddingLeft: i ? 20 : 0, display: 'flex', gap: 8, alignItems: 'baseline' }}>
                <div style={{ fontSize: 22, fontWeight: 600, color: C.text }}>{leads.filter(l => l.status === x.l).length}</div>
                <div style={{ fontSize: 14.5, color: x.c }}>{x.l}</div>
              </div>
            ))}
            <div style={{ flex: 1, borderLeft: `1px solid ${C.line}`, paddingLeft: 20, display: 'flex', gap: 8, alignItems: 'baseline' }}>
              <div style={{ fontSize: 22, fontWeight: 600, color: C.text }}>{lostPct}%</div>
              <div style={{ fontSize: 14.5, color: '#F0325B' }}>Lost Leads</div>
            </div>
          </div>
        </div>
      )}
      <div style={{ ...cardStyle }}>
        <div style={{ padding: '18px 20px' }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: C.text, marginBottom: 12 }}>Filter by</div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <select value={type} onChange={e => setType(e.target.value)} style={sel}>
              {['All', 'Lead, Web Lead', 'Lead', 'Web Lead', 'Customer', 'Lost Leads'].map(o => <option key={o}>{o}</option>)}
            </select>
            <select value={source} onChange={e => setSource(e.target.value)} style={sel}>
              {['All', 'General', 'Website', 'Instagram', 'Referral'].map(o => <option key={o} value={o}>{o === 'All' ? 'Source' : o}</option>)}
            </select>
            <select value={extra} onChange={e => setExtra(e.target.value)} style={sel}>
              {['None', 'Assigned to me', 'Contacted today'].map(o => <option key={o} value={o}>{o === 'None' ? 'Additional Filters' : o}</option>)}
            </select>
          </div>
        </div>
        <TableToolbar search={search} onSearch={setSearch} size={size} onSize={setSize} onRefresh={reset}
          onExport={() => downloadCsv('leads-demo.csv', columns, filtered)}
          extra={<select value="" onChange={e => e.target.value && setBulkMsg(e.target.value + ' applied to ' + selected.length + ' lead(s) — demo only.')} style={{ ...ctrl, padding: '0 8px' }}>
            <option value="">Bulk Actions{selected.length ? ' (' + selected.length + ')' : ''}</option>
            <option>Assign to me</option><option>Mark as Customer</option>
          </select>} />
        {bulkMsg && <div style={{ padding: '10px 20px', fontSize: 13, color: '#1E6B39', background: '#EAF7EE' }}>{bulkMsg}</div>}
        <DataTable columns={columns} rows={rows} scrollX={1500} sort={sort} onSort={toggle}
          renderRow={(r, k) => k === 'sel'
            ? <input type="checkbox" checked={selected.includes(r.id)} onChange={() => setSelected(s => s.includes(r.id) ? s.filter(x => x !== r.id) : [...s, r.id])} />
            : k === 'tags' ? <Chips items={r.tags} /> : k === 'status' ? <StatusText value={r.status} />
            : k === 'value' ? 'JD' + r.value.toFixed(2) : String(r[k])} />
        <div style={{ padding: '12px 20px', fontSize: 13, color: C.muted }}>Showing {rows.length} of {filtered.length} filtered · {leads.length} total</div>
      </div>
    </PageShell>
  );
}

/* ---------------- Media library ---------------- */

function MediaPage() {
  const [folder, setFolder] = React.useState('public');
  const [files, setFiles] = React.useState(SEED_MEDIA);
  const [sel, setSel] = React.useState(null);
  const [q, setQ] = React.useState('');
  const [view, setView] = React.useState('grid');
  const [msg, setMsg] = React.useState('');
  const list = (files[folder] || []).filter(f => f.name.toLowerCase().includes(q.trim().toLowerCase()));
  const act = (icon, title, fn) => (
    <div key={title} title={title} onClick={fn} style={{ width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderRadius: 3 }}>
      <Icon name={icon} size={17} color="#D8DBDE" />
    </div>
  );
  const need = fn => () => { if (!sel) { setMsg('Select a file first.'); return; } fn(); };
  const upload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = () => {
      const f = input.files[0];
      if (!f) return;
      setFiles(s => ({ ...s, [folder]: [{ name: f.name, size: Math.round(f.size / 1024) + ' KB', date: '2026-08-12', kind: 'Upload' }, ...s[folder]] }));
      setMsg('Uploaded ' + f.name + ' into ' + folder + ' (demo only).');
    };
    input.click();
  };
  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: '#fff', border: `1px solid ${C.line}`, borderRadius: 4, padding: 16 }}>
        <div style={{ background: '#3C4348', display: 'flex', alignItems: 'center', gap: 2, padding: '6px 10px', borderRadius: '3px 3px 0 0' }}>
          {act('chevronL', 'Back', () => setSel(null))}
          {act('chevronR', 'Forward', () => {})}
          {act('folder', 'New folder', () => setMsg('New folder — demo only.'))}
          {act('file', 'New file', () => setMsg('New file — demo only.'))}
          {act('upload', 'Upload', upload)}
          {act('download', 'Download', need(() => setMsg('Downloading ' + sel.name + ' (demo only).')))}
          {act('eye', 'Preview', need(() => setMsg('Preview: ' + sel.name)))}
          {act('edit', 'Rename', need(() => {
            const n = prompt('Rename file', sel.name);
            if (!n) return;
            setFiles(s => ({ ...s, [folder]: s[folder].map(f => f.name === sel.name ? { ...f, name: n } : f) }));
            setSel({ ...sel, name: n });
          }))}
          {act('trash', 'Delete', need(() => {
            setFiles(s => ({ ...s, [folder]: s[folder].filter(f => f.name !== sel.name) }));
            setMsg('Deleted ' + sel.name + ' (demo only).');
            setSel(null);
          }))}
          {act('list', 'Change view', () => setView(v => v === 'grid' ? 'list' : 'grid'))}
          {act('info', 'Information', need(() => setMsg(sel.name + ' · ' + sel.kind + ' · ' + sel.size + ' · ' + sel.date)))}
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', background: '#2F353A', borderRadius: 3, padding: '0 8px' }}>
            <Icon name="search" size={15} color="#D8DBDE" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search"
              style={{ background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: 13, padding: '6px 8px', width: 130 }} />
          </div>
          {act('x', 'Close search', () => setQ(''))}
        </div>
        <div style={{ display: 'flex', minHeight: 380 }}>
          <div style={{ width: 240, background: '#4A5257', padding: 8 }}>
            {Object.keys(files).map(f => (
              <div key={f} onClick={() => { setFolder(f); setSel(null); }}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', fontSize: 14, color: '#fff', cursor: 'pointer', background: folder === f ? '#5A6469' : 'transparent', borderRadius: 3 }}>
                <Icon name="folder" size={15} color="#D8DBDE" />{f}
              </div>
            ))}
          </div>
          <div style={{ flex: 1, background: '#D7D9DC', padding: 16 }}>
            {list.length === 0 && <div style={{ color: '#5A6469', fontSize: 14 }}>No files found.</div>}
            <div style={{ display: view === 'grid' ? 'grid' : 'block', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 14 }}>
              {list.map(f => (
                <div key={f.name} onClick={() => { setSel(f); setMsg(''); }}
                  style={{ padding: 8, borderRadius: 3, cursor: 'pointer', background: sel && sel.name === f.name ? '#B9C3CC' : 'transparent',
                    display: 'flex', flexDirection: view === 'grid' ? 'column' : 'row', alignItems: 'center', gap: 10, marginBottom: view === 'grid' ? 0 : 6 }}>
                  <div style={{ width: view === 'grid' ? 76 : 34, height: view === 'grid' ? 76 : 34, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #B9C3CC' }}>
                    <Icon name="image" size={view === 'grid' ? 26 : 16} color="#7A8698" />
                  </div>
                  <div style={{ fontSize: 12.5, color: '#2F353A', textAlign: view === 'grid' ? 'center' : 'left', marginTop: view === 'grid' ? 8 : 0, flex: view === 'grid' ? 'none' : 1 }}>{f.name}</div>
                  {view === 'list' && <div style={{ fontSize: 12, color: '#5A6469' }}>{f.size} · {f.date}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
        {msg && <div style={{ marginTop: 12, fontSize: 13.5, color: C.text, background: '#EEF2F8', borderRadius: 4, padding: '10px 12px' }}>{msg}</div>}
      </div>
    </div>
  );
}

/* ---------------- resource pages ---------------- */

function ResourceCards({ title, note, links }) {
  return (
    <PageShell>
      <div style={{ ...cardStyle, padding: 26 }}>
        <div style={{ fontSize: 19, fontWeight: 600, color: C.text }}>{title}</div>
        {note && <div style={{ fontSize: 14, color: C.muted, marginTop: 10, lineHeight: 1.6, maxWidth: 680 }}>{note}</div>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14, marginTop: 20 }}>
          {links.map(l => (
            <div key={l.label} onClick={() => window.open(l.url, '_blank', 'noopener')}
              style={{ border: `1px solid ${C.line}`, borderRadius: 6, padding: 16, cursor: 'pointer', background: '#FAFBFD' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 600, color: C.text }}>
                <Icon name={l.icon || 'link'} size={16} color={C.blue} />{l.label}
              </div>
              {l.sub && <div style={{ fontSize: 13, color: C.muted, marginTop: 6, lineHeight: 1.5 }}>{l.sub}</div>}
              <div style={{ fontSize: 12, color: C.blue, marginTop: 10, wordBreak: 'break-all' }}>{l.url}</div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function FolderTree({ title, note, tree, rules }) {
  const [open, setOpen] = React.useState({});
  const Node = ({ node, depth }) => {
    const id = depth + '-' + node.name;
    const isOpen = open[id] !== false;
    return (
      <div style={{ marginLeft: depth ? 22 : 0 }}>
        <div onClick={() => node.children && setOpen(o => ({ ...o, [id]: !isOpen }))}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', fontSize: 14, color: C.text, cursor: node.children ? 'pointer' : 'default', borderRadius: 4, background: depth === 0 ? '#EEF2F8' : 'transparent' }}>
          <Icon name={node.children ? 'folder' : 'file'} size={16} color={node.children ? C.amber : C.muted} />
          <span style={{ fontWeight: depth === 0 ? 600 : 400 }}>{node.name}</span>
          {node.hint && <span style={{ fontSize: 12, color: C.muted }}>— {node.hint}</span>}
        </div>
        {node.children && isOpen && node.children.map(c => <Node key={c.name} node={c} depth={depth + 1} />)}
      </div>
    );
  };
  return (
    <PageShell>
      <div style={{ ...cardStyle, padding: 26 }}>
        <div style={{ fontSize: 19, fontWeight: 600, color: C.text }}>{title}</div>
        {note && <div style={{ fontSize: 14, color: C.muted, marginTop: 8, lineHeight: 1.6, maxWidth: 680 }}>{note}</div>}
        <div style={{ marginTop: 18, border: `1px solid ${C.line}`, borderRadius: 6, padding: 12 }}>
          {tree.map(n => <Node key={n.name} node={n} depth={0} />)}
        </div>
        {rules && (
          <div style={{ marginTop: 18 }}>
            {rules.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13.5, color: C.text, marginBottom: 8 }}>
                <Icon name="check" size={14} color={C.green} style={{ marginTop: 3 }} />{r}
              </div>
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}

function PendingWorkTable({ title, rows, note }) {
  return (
    <PageShell>
      <div style={{ ...cardStyle }}>
        <div style={{ padding: '20px 20px 6px', fontSize: 19, fontWeight: 600, color: C.text }}>{title}</div>
        {note && <div style={{ padding: '0 20px 16px', fontSize: 14, color: C.muted, lineHeight: 1.6, maxWidth: 720 }}>{note}</div>}
        <DataTable
          columns={[{ key: 'task', label: 'Task' }, { key: 'client', label: 'Client', w: 170 }, { key: 'member', label: 'Assigned member', w: 150 }, { key: 'due', label: 'Deadline', w: 120 }, { key: 'status', label: 'Status', w: 140 }]}
          rows={rows} renderRow={(r, k) => k === 'status' ? <StatusText value={r.status} /> : String(r[k])} />
      </div>
    </PageShell>
  );
}

function RuleCards({ title, intro, rules, allowed }) {
  return (
    <PageShell>
      <div style={{ ...cardStyle, padding: 26 }}>
        <div style={{ fontSize: 19, fontWeight: 600, color: C.text }}>{title}</div>
        {intro && <div style={{ fontSize: 14, color: C.muted, marginTop: 8, lineHeight: 1.6, maxWidth: 700 }}>{intro}</div>}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 20 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#D6403E', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 }}>Not allowed</div>
            {rules.map(r => (
              <div key={r} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', border: '1px solid #F2D5D5', background: '#FDF6F6', borderRadius: 6, padding: 12, marginBottom: 8, fontSize: 13.5, color: C.text }}>
                <Icon name="x" size={14} color="#D6403E" style={{ marginTop: 2 }} />{r}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.green, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 10 }}>What to do instead</div>
            {allowed.map(r => (
              <div key={r} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', border: '1px solid #CDE7D6', background: '#F6FBF8', borderRadius: 6, padding: 12, marginBottom: 8, fontSize: 13.5, color: C.text }}>
                <Icon name="check" size={14} color={C.green} style={{ marginTop: 2 }} />{r}
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function VideoPanel({ title, note }) {
  return (
    <PageShell>
      <div style={{ ...cardStyle, padding: 26 }}>
        <div style={{ fontSize: 19, fontWeight: 600, color: C.text }}>{title}</div>
        <div style={{ fontSize: 14, color: C.muted, marginTop: 8, lineHeight: 1.6, maxWidth: 680 }}>{note}</div>
        <div style={{ marginTop: 20, background: '#111', borderRadius: 8, height: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <div style={{ width: 62, height: 62, borderRadius: '50%', background: 'rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="play" size={26} color="#fff" />
          </div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Video will be embedded here once supplied</div>
        </div>
      </div>
    </PageShell>
  );
}

function HrPanel() {
  const [country, setCountry] = React.useState('Jordan');
  const feats = ['Company announcements', 'Employee directory', 'Leave balance', 'Leave requests', 'Financial requests', 'Reimbursements', 'Overtime', 'Loans', 'Flight tickets', 'Payslips', 'Attendance', 'Contracts & employee documents'];
  const url = country === 'Jordan' ? LINKS.zenhr : LINKS.jisr;
  const name = country === 'Jordan' ? 'ZenHR' : 'Jisr';
  return (
    <PageShell>
      <div style={{ ...cardStyle, padding: 26 }}>
        <div style={{ fontSize: 19, fontWeight: 600, color: C.text }}>HR App</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          {['Jordan', 'Saudi Arabia'].map(c => (
            <div key={c} onClick={() => setCountry(c)}
              style={{ padding: '10px 20px', borderRadius: 6, fontSize: 14.5, cursor: 'pointer', border: '1px solid ' + (country === c ? C.blue : C.line), background: country === c ? '#EEF4FE' : '#fff', color: C.text, fontWeight: country === c ? 600 : 400 }}>{c}</div>
          ))}
        </div>
        <div style={{ marginTop: 20, border: `1px solid ${C.line}`, borderRadius: 6, padding: 18 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: C.text }}>{name}</div>
          <div onClick={() => window.open(url, '_blank', 'noopener')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 10, color: C.blue, fontSize: 14, cursor: 'pointer' }}>
            <Icon name="external" size={14} color={C.blue} />{url}
          </div>
          {country === 'Jordan' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10, marginTop: 18 }}>
              {feats.map(f => (
                <div key={f} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13.5, color: C.text, background: '#F7F9FC', borderRadius: 5, padding: '9px 12px' }}>
                  <Icon name="check" size={14} color={C.green} />{f}
                </div>
              ))}
            </div>
          )}
          {country !== 'Jordan' && (
            <div style={{ fontSize: 13.5, color: C.muted, marginTop: 16, lineHeight: 1.6, maxWidth: 620 }}>
              Jisr is the HR destination for Smart Media Saudi Arabia. Sign in with your company account from the link above.
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}

function ResourcesLanding() {
  return (
    <ResourceCards title="Important Links"
      note="Every company resource is reachable from the Important Links menu in the sidebar. Documents open inside the system; websites open in a new tab; Open Ticket goes to Support."
      links={[
        { label: 'Google Workspace Services', url: 'Sidebar → Important Links → Google Workspace Services', sub: 'Opens the Google Workspace guide in the document viewer.', icon: 'file' },
        { label: "KPI's", url: 'Sidebar → Important Links → KPI\'s', sub: 'Key performance indicators per department.', icon: 'file' },
        { label: 'Policies', url: 'Sidebar → Important Links → Policies', sub: 'Company policies document.', icon: 'file' },
        { label: 'Smart Media SA website', url: LINKS.smSA, icon: 'external' },
        { label: 'Smart Media Jo website', url: LINKS.smJO, icon: 'external' },
        { label: 'Open Ticket', url: 'Sidebar → Important Links → Open Ticket', sub: 'Quick access to ticket submission. The full workflow is in Request Support.', icon: 'support' },
      ]} />
  );
}

/* ---------------- department training panels ---------------- */

const PANELS = {
  DESIGN_FILES: () => (
    <FolderTree title="Saving project files (except social media)"
      note="Follow this structure exactly so any team member can find a file."
      tree={[{ name: 'All Client', children: [
        { name: 'Client folder', hint: 'check it does not already exist', children: [
          { name: 'Employee / designer folder', children: [
            { name: 'Branding.ai', hint: 'saved under the task name' },
            { name: 'Website.psd' },
            { name: 'Source file' }] }] }] }]}
      rules={['Check whether the client / project folder already exists before creating one.',
        'Create the client folder when it is required.',
        "Create a folder with the employee / designer's name inside it.",
        'Save files according to the task name, such as Branding or Website.',
        'Include and upload the source file.']} />
  ),
  SOCIAL_DESIGN_FILES: () => (
    <FolderTree title="Saving social media design files" note="Social media design files are organized by year, then by month."
      tree={[{ name: '2026', children: [{ name: 'January' }, { name: 'February' }, { name: 'August', children: [{ name: 'campaign-post-01.png' }] }] }]}
      rules={['Put the year name in the folder.', 'Then put the month name inside that folder.']} />
  ),
  PRESENTATIONS: () => (
    <ResourceCards title="Approved presentations"
      note="Only Smart Media presentations may be sent or used. Saudi Arabia presentations have a corresponding Jordan version carrying the Jordan Smart Media logo and website information."
      links={[{ label: 'Smart Media SM Plan', url: LINKS.tplPlan, sub: 'Approved plan presentation template.' },
        { label: 'SM Letterhead', url: LINKS.tplLetterhead, sub: 'Approved letterhead.' },
        { label: 'SM Logo & Identity', url: LINKS.tplIdentity, sub: 'Logo in all approved forms.' }]} />
  ),
  PENDING_DESIGN: () => (
    <PendingWorkTable title="Pending design work"
      note="This table tracks the design team's pending tasks, the deadline for each one and the member responsible on each day."
      rows={[
        { id: 1, task: 'Social media plan — September', client: 'Bloom Cafe', member: 'Sara A.', due: '2026-08-20', status: 'In Progress' },
        { id: 2, task: 'Campaign content design', client: 'Reem Clinics', member: 'Lina K.', due: '2026-08-18', status: 'In Progress' },
        { id: 3, task: 'Rebranding — logo & visual identity', client: 'Nasser Motors', member: 'Mahmoud H.', due: '2026-08-24', status: 'Awaiting Feedback' },
        { id: 4, task: 'Product design', client: 'Karam Sweets', member: 'Rami A.', due: '2026-08-26', status: 'Not Started' },
        { id: 5, task: 'Advertisement set', client: 'Hamdan Electronics', member: 'Sara A.', due: '2026-08-28', status: 'Not Started' }]} />
  ),
  PENDING_MOTION: () => (
    <PendingWorkTable title="Pending video / motion work"
      note="This table tracks the video production team's pending tasks, the deadline for each one and the member responsible on each day."
      rows={[
        { id: 1, task: 'Campaign reel edit', client: 'Bloom Cafe', member: 'Rami A.', due: '2026-08-18', status: 'Testing' },
        { id: 2, task: 'Reel opener motion', client: 'Reem Clinics', member: 'Mahmoud H.', due: '2026-08-24', status: 'In Progress' },
        { id: 3, task: 'Product video cutdowns', client: 'Karam Sweets', member: 'Rami A.', due: '2026-08-29', status: 'Not Started' }]} />
  ),
  SOCIAL_FILES: () => (
    <FolderTree title="Organizing client files on Google Drive"
      note="Open a folder for every client inside the main Smart Media folder, then a folder for the working year."
      tree={[{ name: 'Smart Media (Shared Drive)', children: [
        { name: 'Bloom Cafe', hint: 'client name', children: [
          { name: '2026', children: [
            { name: 'Social Media Plans', children: [{ name: 'Bloom Cafe August 2026' }] },
            { name: 'Monthly Reports', children: [{ name: 'Bloom Cafe August 2026' }] },
            { name: 'Meeting Summaries', children: [{ name: 'Bloom Cafe August 2026' }] }] }] }] }]}
      rules={['Create a dedicated folder for every client inside the main Smart Media folder, named after the client.',
        'Open a folder for the year you are working in.',
        'File names follow: Client Name + Month + Year.',
        'All files are saved on Google Drive only, using the approved company templates.',
        'Share files with clients through Google Drive links only — never from My Drive.']} />
  ),
  MEETING_SUMMARY: () => (
    <div>
      <ResourceCards title="Meeting summaries"
        note="After any meeting, send the client a meeting summary by email using the template for the right region."
        links={[{ label: 'Jordan meeting summary', url: LINKS.meetingJO }, { label: 'Saudi meeting summary', url: LINKS.meetingSA }]} />
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{ ...cardStyle, padding: 22 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 12 }}>The summary must include</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
            {['Attendance', 'Day, date and time', 'People who attended', 'Discussions', 'Agreements', 'Important details'].map(x => (
              <div key={x} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13.5, color: C.text, background: '#F7F9FC', borderRadius: 5, padding: '10px 12px' }}>
                <Icon name="check" size={14} color={C.green} />{x}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ),
  MONTHLY_PLAN: () => (
    <div>
      <ResourceCards title="Monthly plans"
        note="After the plan is agreed with the client, deliver it using the Smart Media template for the client's region."
        links={[{ label: 'Jordan monthly plan template', url: LINKS.planJO }]} />
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{ ...cardStyle, padding: 22 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 12 }}>Plan requirements</div>
          {[['Complete and detailed plan', ''], ['Poppins, font size 12', ''],
            ['Slide 1', 'Smart Media logo'], ['Slide 2', 'agreements from the meeting'],
            ['Slide 3', 'client profile picture and cover photo'], ['Slide 4', 'Posts Link'],
            ['Slide 5', 'Reels Link'], ['Per post', 'post number, platforms, publishing date, caption']].map(([a, b]) => (
            <div key={a} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '9px 0', borderBottom: `1px solid ${C.line}`, fontSize: 13.5 }}>
              <div style={{ width: 140, color: C.muted }}>{a}</div>
              <div style={{ flex: 1, color: C.text }}>{b || '—'}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  MONTHLY_REPORT: () => (
    <ResourceCards title="Monthly reports & publishing"
      note="Use the approved report and send it to the client every month. Publishing activity is tracked and documented daily in the client calendar."
      links={[{ label: 'Approved monthly report', url: LINKS.report, sub: 'Send monthly to the client.' },
        { label: 'Approved publishing folder', url: LINKS.publishing, sub: 'Daily publishing tracking and documentation.' }]} />
  ),
  MOTION_REQUEST: () => (
    <ResourceCards title="Motion requests"
      note="Write all motion details precisely using the approved template."
      links={[{ label: 'Motion request template', url: LINKS.motion }]} />
  ),
  PAYMENT_CARDS: () => (
    <RuleCards title="Client payment cards"
      intro="These rules protect both the client and the employee. Nothing beyond them is permitted."
      rules={['Using a personal card on the client account.', "Using a Smart Media company card for the client's account.", "Requesting or viewing any of the client's private card information."]}
      allowed={['The client adds the card to their own account themselves.', 'Send an instructional video showing how to link the card.', 'If they still have difficulty, they can visit Smart Media or hold a remote meeting — without giving card details to the employee.']} />
  ),
  ZENHR_VIDEO: () => (
    <VideoPanel title="ZenHR — watch the full video"
      note="The training source asks every employee to watch the full ZenHR video for more information." />
  ),
};

/* ---------------- root ---------------- */

const FEATURE_STATE = {
  LOGIN: { screen: 'login' },
  DASHBOARD: { feature: 'dashboard', view: 'dashboard' },
  TIMER: { feature: 'tasks', view: 'task' },
  PROJECTS: { feature: 'projects', view: 'list' },
  TASKS: { feature: 'tasks', view: 'list' },
  RESOURCES: { feature: 'important-links', view: 'menu' },
  TEMPLATES: { feature: 'templates', view: 'menu' },
  HR: { feature: 'hr-app', view: 'menu' },
  SUPPORT: { feature: 'support', view: 'list' },
  LEADS: { feature: 'leads', view: 'list' },
  MEDIA: { feature: 'utilities', view: 'media' },
  CALENDAR: { feature: 'utilities', view: 'calendar' },
};

const DOC_VIEWS = { gws: PDFS.gws, kpi: PDFS.kpi, policies: PDFS.policies };

function SmartMediaDemo({ demoState = 'DASHBOARD', initialView = '', designWidth = 1240, onNavigate, onSubState }) {
  const panel = PANELS[demoState];
  const base = FEATURE_STATE[demoState] || FEATURE_STATE.DASHBOARD;
  const [view, setView] = React.useState(initialView || base.view);
  const [projects, setProjects] = React.useState(SEED_PROJECTS);
  const [tasks] = React.useState(SEED_TASKS);
  const [tickets, setTickets] = React.useState(SEED_TICKETS);
  const [leads, setLeads] = React.useState(SEED_LEADS);
  const [todos, setTodos] = React.useState(SEED_TODOS);
  const [modal, setModal] = React.useState(null);
  const [flash, setFlash] = React.useState('');
  const [kanbanSearch, setKanbanSearch] = React.useState('');
  const [sheets, setSheets] = React.useState([]);
  const [nonce, setNonce] = React.useState(0);
  const [timer, setTimer] = React.useState({ running: false, seconds: 0, startedAt: '' });
  const [stopOpen, setStopOpen] = React.useState(false);
  const [openTask, setOpenTask] = React.useState(null);
  const [toast, setToast] = React.useState('');
  const wrapRef = React.useRef(null);
  const [box, setBox] = React.useState({ w: 0, h: 0 });

  React.useEffect(() => { if ((initialView || base.view) === 'task') setOpenTask(SEED_TASKS.find(t => t.name === 'Design Training Task') || SEED_TASKS[0]); setView(initialView || base.view); setFlash(''); setModal(null); setKanbanSearch(''); setToast(''); }, [demoState, initialView]);
  React.useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 6000); return () => clearTimeout(id); }, [toast]);
  React.useEffect(() => { if (typeof onSubState === 'function') onSubState(view); }, [view]);
  React.useEffect(() => {
    if (!timer.running) return;
    const id = setInterval(() => setTimer(t => ({ ...t, seconds: t.seconds + 1 })), 1000);
    return () => clearInterval(id);
  }, [timer.running]);
  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setBox({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  const scale = box.w ? Math.min(1, box.w / designWidth) : 1;
  const innerH = box.h ? box.h / scale : 760;
  const nav = (label, v) => { if (typeof onNavigate === 'function') onNavigate(label, v || ''); };
  const resetData = () => { setProjects(SEED_PROJECTS); setTickets(SEED_TICKETS); setLeads(SEED_LEADS); setFlash(''); setNonce(n => n + 1); };

  const startTimer = () => setTimer({ running: true, seconds: 0, startedAt: '2026-08-12 1:01 PM' });
  const confirmStop = (taskName, note) => {
    const logged = fmtTime(timer.seconds);
    setSheets(s2 => [{ id: Date.now(), task: taskName || 'No task selected', note: note || '—',
      startedAt: timer.startedAt || '2026-08-12 1:01 PM', logged, date: '2026-08-12' }, ...s2]);
    setTimer({ running: false, seconds: 0, startedAt: '' });
    setStopOpen(false);
    setToast('Timer stopped. ' + logged + ' logged on "' + (taskName || 'no task') + '" — a timesheet entry was created (demo only).');
  };

  const handleFeature = id => {
    const ext = EXTERNAL[id];
    if (ext) { window.open(ext, '_blank', 'noopener'); return; }
    const child = CHILD_VIEW[id];
    if (child) {
      if (child.feature === base.feature && !child.lesson) { setView(child.view); return; }
      nav(child.lesson || FEATURE_LESSON[child.feature], child.view);
      return;
    }
    const lesson = FEATURE_LESSON[id];
    if (!lesson) return;
    if (id === base.feature) { setView(base.view); return; }
    nav(lesson);
  };

  let content;
  if (panel) {
    content = <div style={{ height: '100%', overflowY: 'auto', background: C.page }}>{panel()}</div>;
  } else if (base.screen === 'login') {
    content = <LoginScreen onLogin={() => nav('Understand Your Dashboard')} />;
  } else {
    let main = null, activeChildId = null;
    const f = base.feature;
    if (f === 'dashboard') {
      main = view === 'timesheets'
        ? <TimesheetsPage sheets={sheets} onBack={() => setView('dashboard')} />
        : view === 'todos'
        ? <TodoPage todos={todos} onNew={() => setModal('todo')} onToggle={id => setTodos(t => t.map(x => x.id === id ? { ...x, done: !x.done } : x))} />
        : <DashboardBody tasks={tasks} projects={projects} leads={leads} tickets={tickets} todos={todos}
            onNewTodo={() => setModal('todo')} onExpandTodos={() => setView('todos')} />;
    }
    if (f === 'important-links') {
      if (DOC_VIEWS[view]) { activeChildId = view; main = <PdfViewer url={DOC_VIEWS[view].url} title={DOC_VIEWS[view].title} />; }
      else main = <ResourcesLanding />;
    }
    if (f === 'templates') main = (
      <ResourceCards title="Templates"
        note="The approved Smart Media templates live on Google Drive. Each item in the expanded menu opens its Drive location in a new tab."
        links={[{ label: 'Smart Media SM Plan', url: LINKS.tplPlan }, { label: 'SM Letterhead', url: LINKS.tplLetterhead }, { label: 'SM Logo & Identity', url: LINKS.tplIdentity }]} />
    );
    if (f === 'hr-app') main = <HrPanel />;
    if (f === 'projects') main = <ProjectsPage key={nonce} projects={projects} onReset={resetData} />;
    if (f === 'tasks') {
      const open = t => { setOpenTask(t); setView('task'); };
      main = view === 'task' && openTask ? <TaskDetails task={openTask} onBack={() => setView('list')} />
        : view === 'overview' ? <TasksOverview tasks={tasks} onBack={() => setView('list')} />
        : view === 'kanban' ? <TaskKanban tasks={tasks} search={kanbanSearch} onSearch={setKanbanSearch} onList={() => setView('list')} onOpen={open} />
        : <TasksList key={nonce} tasks={tasks} onOverview={() => setView('overview')} onKanban={() => setView('kanban')} onReset={resetData} onOpen={open} />;
    }
    if (f === 'support') {
      main = view === 'newTicket'
        ? <TicketForm onCancel={() => setView('list')} onSubmit={form => {
            const id = Math.max(...tickets.map(t => t.id)) + 1;
            setTickets(t => [{ id, subject: form.subject, tags: form.tags ? [form.tags] : ['New'], department: form.department,
              service: form.service === 'Non selected' ? 'General' : form.service, contact: form.name || 'Sara A.',
              status: 'Open', priority: form.priority, lastReply: '2026-08-12', created: '2026-08-12', day: 'Wednesday' }, ...t]);
            setFlash('Ticket "' + form.subject + '" opened — demo only, nothing was sent.');
            setView('list');
          }} />
        : <SupportList key={nonce} tickets={tickets} flash={flash} onNew={() => { setFlash(''); setView('newTicket'); }} onReset={resetData} />;
    }
    if (f === 'leads') {
      main = view === 'kanban'
        ? <LeadsKanban leads={leads} search={kanbanSearch} onSearch={setKanbanSearch} onList={() => setView('list')} onSummary={() => setView('list')} onNew={() => setModal('lead')} />
        : <LeadsList key={nonce} leads={leads} flash={flash} onNew={() => { setFlash(''); setModal('lead'); }} onKanban={() => { setFlash(''); setView('kanban'); }} onReset={resetData} />;
    }
    if (f === 'utilities') {
      activeChildId = view === 'calendar' ? 'util-calendar' : 'util-media';
      main = view === 'calendar' ? <PageShell><CalendarBlock /></PageShell> : <MediaPage />;
    }
    const expandedId = SIDEBAR.find(i => i.id === f && i.children) ? f : null;

    content = (
      <div style={{ height: '100%', display: 'flex', overflow: 'hidden', position: 'relative' }}>
        <CrmSidebar activeId={f} activeChildId={activeChildId} expandedId={expandedId} onFeature={handleFeature} />
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', background: C.page }}>
          <CrmTopBar timer={timer} onStart={startTimer} onStopClick={() => setStopOpen(true)}
            onNewTicket={() => nav('Request Support', 'newTicket')} onTodos={() => nav('Understand Your Dashboard', 'todos')}
            onTimesheets={() => nav('Track Your Work Time', 'timesheets')} />
          <div style={{ flex: 1, minHeight: 0, overflowY: DOC_VIEWS[view] && f === 'important-links' ? 'hidden' : 'auto' }}>{main}</div>
        </div>
        {modal === 'lead' && (
          <NewLeadModal onClose={() => setModal(null)} onSubmit={form => {
            const id = Math.max(...leads.map(l => l.id)) + 1;
            setLeads(l => [{ id, name: form.name, company: form.company || '—', email: form.email || '—', phone: form.phone || '—',
              value: Number(form.value) || 0, tags: form.tags ? [form.tags] : ['New'], assigned: form.assigned,
              status: form.status, source: form.source, last: form.contacted ? '2026-08-12' : '—' }, ...l]);
            setFlash('Lead "' + form.name + '" added to the demo table.');
            setModal(null); setView('list');
          }} />
        )}
        {modal === 'todo' && <TodoModal onClose={() => setModal(null)} onSubmit={text => {
          setTodos(t => [{ id: Date.now(), text, done: false }, ...t]); setModal(null);
        }} />}
        {toast && (
          <div style={{ position: 'absolute', left: 226, bottom: 20, zIndex: 50, maxWidth: 520,
            background: '#0F2D1C', color: '#E6F7EC', border: '1px solid #2C6B45', borderRadius: 8,
            padding: '13px 16px', display: 'flex', alignItems: 'flex-start', gap: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.28)' }}>
            <Icon name="check" size={16} color="#5BD48A" style={{ marginTop: 2 }} />
            <div style={{ fontSize: 13.5, lineHeight: 1.5, flex: 1 }}>{toast}</div>
            <div onClick={() => setToast('')} style={{ cursor: 'pointer' }}><Icon name="x" size={14} color="#8FB9A2" /></div>
          </div>
        )}
        {stopOpen && <StopTimerModal tasks={tasks} onClose={() => setStopOpen(false)} onConfirm={confirmStop} />}
      </div>
    );
  }

  return (
    <div ref={wrapRef} style={{ width: '100%', height: '100%', overflow: 'hidden', background: '#fff', fontFamily: 'Poppins, system-ui, sans-serif', direction: 'ltr' }}>
      <div style={{ width: designWidth, height: innerH, transform: 'scale(' + scale + ')', transformOrigin: 'top left' }}>
        {content}
      </div>
    </div>
  );
}

const hms = sec => [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60].map(n => String(n).padStart(2, '0')).join(':');
const clock12 = d => {
  let h = d.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return h + ':' + String(d.getMinutes()).padStart(2, '0') + ':' + String(d.getSeconds()).padStart(2, '0') + ' ' + ap;
};
const dmy = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();

function InfoCell({ label, value }) {
  return (
    <div style={{ background: '#F7F9FC', border: `1px solid ${C.line}`, borderRadius: 8, padding: '12px 14px' }}>
      <div style={{ fontSize: 12.5, color: C.muted }}>{label}</div>
      <div style={{ fontSize: 15.5, fontWeight: 700, color: C.text, marginTop: 4 }}>{value}</div>
    </div>
  );
}

function StopTimerNotesModal({ onCancel, onSave }) {
  const [note, setNote] = React.useState('');
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(40,50,66,0.55)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 50, zIndex: 50 }}>
      <div style={{ width: 620, background: '#fff', borderRadius: 6, overflow: 'hidden' }}>
        <div style={{ background: '#FFC42E', padding: '18px 24px', display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1, fontSize: 20, fontWeight: 700, color: '#1B1B1B' }}>Stop Timer</div>
          <div onClick={onCancel} style={{ cursor: 'pointer' }}><Icon name="x" size={20} color="#1B1B1B" stroke={2.4} /></div>
        </div>
        <div style={{ padding: 24 }}>
          <div style={{ fontSize: 15.5, color: C.text, marginBottom: 10 }}>Notes</div>
          <textarea value={note} onChange={e => setNote(e.target.value)} autoFocus placeholder="Write what you worked on..."
            style={{ ...fieldStyle, height: 170, padding: 14, resize: 'vertical', fontFamily: 'inherit', fontSize: 15 }} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 22 }}>
            <div onClick={onCancel} style={{ ...ctrl, height: 44, padding: '0 24px', display: 'flex', alignItems: 'center', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>Cancel</div>
            <div onClick={() => onSave(note.trim())} style={{ ...btnPrimary, height: 44, padding: '0 30px', fontSize: 16, fontWeight: 700 }}>Save</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskDetails({ task, onBack }) {
  const [seconds, setSeconds] = React.useState(0);
  const [running, setRunning] = React.useState(false);
  const [startedAt, setStartedAt] = React.useState(null);
  const [stopOpen, setStopOpen] = React.useState(false);
  const [sheets, setSheets] = React.useState([]);
  const [comments, setComments] = React.useState([]);
  const [cText, setCText] = React.useState('');
  const [cLink, setCLink] = React.useState('');
  const [logged, setLogged] = React.useState(0);

  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds(x => x + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const start = () => { setSeconds(0); setStartedAt(new Date()); setRunning(true); };
  const save = note => {
    const end = new Date();
    setSheets(s2 => [...s2, { id: s2.length + 1, date: dmy(end), start: clock12(startedAt || end), end: clock12(end), duration: hms(seconds), notes: note || '—' }]);
    setLogged(l => l + seconds);
    setRunning(false); setSeconds(0); setStopOpen(false); setStartedAt(null);
  };
  const addComment = () => {
    if (!cText.trim()) return;
    setComments(c => [...c, { id: c.length + 1, text: cText.trim(), link: cLink.trim() }]);
    setCText(''); setCLink('');
  };
  const H = ({ children }) => <div style={{ fontSize: 19, fontWeight: 700, color: C.text, marginBottom: 12 }}>{children}</div>;
  const person = (init, name) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: C.text }}>
      <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#DCE3EC', color: '#5A6577', fontSize: 12.5, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{init}</div>
      {name}
    </div>
  );
  const badge = (
    <span style={{ background: '#E4F1FB', color: '#2C87C9', borderRadius: 14, padding: '5px 14px', fontSize: 14 }}>{task.status}</span>
  );
  return (
    <div style={{ padding: 20, position: 'relative' }}>
      <div onClick={onBack} style={{ ...ctrl, height: 42, padding: '0 18px', display: 'inline-flex', alignItems: 'center', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginBottom: 16 }}>Back to tasks list</div>
      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0, ...cardStyle, borderRadius: 8 }}>
          <div style={{ padding: '20px 24px', borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: 23, fontWeight: 700, color: C.text }}>{task.name}</div>
            {badge}
          </div>
          <div style={{ padding: '22px 24px', borderBottom: `1px solid ${C.line}` }}>
            <H>Task Information</H>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <InfoCell label="Status" value={task.status} />
              <InfoCell label="Priority" value={task.priority} />
              <InfoCell label="Start Date" value={task.start} />
              <InfoCell label="Due Date" value={task.due} />
              <InfoCell label="Your logged time" value={hms(logged + (running ? seconds : 0))} />
              <InfoCell label="Total logged time" value={hms(logged + (running ? seconds : 0))} />
            </div>
          </div>
          <div style={{ padding: '22px 24px', borderBottom: `1px solid ${C.line}` }}>
            <H>Comments</H>
            <div style={{ fontSize: 15, color: C.muted, marginBottom: 14 }}>Write what was completed and add the link only.</div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <input value={cText} onChange={e => setCText(e.target.value)} placeholder="What was completed"
                style={{ ...fieldStyle, flex: '1 1 200px', width: 'auto' }} />
              <input value={cLink} onChange={e => setCLink(e.target.value)} placeholder="https://"
                style={{ ...fieldStyle, flex: '0 1 170px', width: 'auto' }} />
              <div onClick={addComment} style={{ ...btnPrimary, height: 40, padding: '0 20px', fontWeight: 700 }}>Add Comment</div>
            </div>
            <div style={{ marginTop: 14 }}>
              {comments.length === 0 && <div style={{ fontSize: 15, color: C.muted }}>No comments yet.</div>}
              {comments.map(c => (
                <div key={c.id} style={{ borderTop: `1px solid ${C.line}`, padding: '10px 0', fontSize: 14, color: C.text }}>
                  {c.text}
                  {c.link && <a href={c.link} target="_blank" rel="noopener" style={{ marginInlineStart: 10, color: C.blue, fontSize: 13 }}>{c.link}</a>}
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: '22px 24px' }}>
            <H>Timesheets</H>
            <div style={{ overflowX: 'auto' }}>
              <div style={{ minWidth: 640 }}>
                <DataTable
                  columns={[{ key: 'id', label: '#', w: 56 }, { key: 'date', label: 'Date', w: 120 }, { key: 'start', label: 'Start', w: 120 }, { key: 'end', label: 'End', w: 120 }, { key: 'duration', label: 'Duration', w: 110 }, { key: 'notes', label: 'Notes' }]}
                  rows={sheets} empty="No timesheets yet." renderRow={(r, k) => String(r[k])} />
              </div>
            </div>
          </div>
        </div>

        <div style={{ width: 330, flexShrink: 0, ...cardStyle, borderRadius: 8 }}>
          <div style={{ padding: '22px 24px 26px', textAlign: 'center', borderBottom: `1px solid ${C.line}` }}>
            <div style={{ fontSize: 13.5, letterSpacing: '.06em', color: C.muted }}>WORK TIMER</div>
            <div style={{ fontSize: 40, fontWeight: 700, color: C.text, margin: '6px 0 14px', fontVariantNumeric: 'tabular-nums' }}>{hms(seconds)}</div>
            {!running ? (
              <div onClick={start} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#22A05B', color: '#fff', height: 44, padding: '0 26px', borderRadius: 6, fontSize: 17, fontWeight: 700, cursor: 'pointer' }}>Start Timer</div>
            ) : (
              <div onClick={() => setStopOpen(true)} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#E03A3A', color: '#fff', height: 44, padding: '0 26px', borderRadius: 6, fontSize: 17, fontWeight: 700, cursor: 'pointer' }}>Stop Timer</div>
            )}
            <div style={{ fontSize: 15, color: C.muted, marginTop: 16 }}>Stop the timer during breaks.</div>
          </div>
          <div style={{ padding: '20px 24px', borderBottom: `1px solid ${C.line}` }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 12 }}>Assignees</div>
            {person('TE', 'Training Employee')}
          </div>
          <div style={{ padding: '20px 24px', borderBottom: `1px solid ${C.line}` }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 12 }}>Followers</div>
            {person('TS', 'Training Supervisor')}
          </div>
          <div style={{ padding: '20px 24px' }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 12 }}>Tags</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {task.tags.map(t => <span key={t} style={{ background: '#EEF2F8', borderRadius: 14, padding: '5px 14px', fontSize: 14, color: C.text }}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
      {stopOpen && <StopTimerNotesModal onCancel={() => setStopOpen(false)} onSave={save} />}
    </div>
  );
}

function TimesheetsPage({ sheets, onBack }) {
  return (
    <PageShell actions={<>
      <div onClick={onBack} style={{ ...ctrl, height: 38, padding: '0 16px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 14 }}>Back to dashboard</div>
      <div style={{ fontSize: 18, fontWeight: 600, color: C.text }}>My Timesheets</div>
    </>}>
      <div style={{ ...cardStyle }}>
        <DataTable
          columns={[{ key: 'date', label: 'Date', w: 120 }, { key: 'task', label: 'Task' }, { key: 'startedAt', label: 'Started at', w: 190 }, { key: 'logged', label: 'Logged time', w: 130 }, { key: 'note', label: 'Note' }]}
          rows={sheets} empty="No timesheet entries yet — start and stop the timer to create one."
          renderRow={(r, k) => String(r[k])} />
        <div style={{ padding: '12px 20px', fontSize: 13, color: C.muted }}>{sheets.length} entr{sheets.length === 1 ? 'y' : 'ies'} recorded in this training session.</div>
      </div>
    </PageShell>
  );
}

function TodoModal({ onClose, onSubmit }) {
  const [text, setText] = React.useState('');
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(40,50,66,0.55)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 40, zIndex: 40 }}>
      <div style={{ width: 640, background: '#fff', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ background: '#FFC42E', padding: '16px 22px', display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1, fontSize: 19, fontWeight: 600, color: '#1B1B1B' }}>Add New Todo</div>
          <div onClick={onClose} style={{ cursor: 'pointer' }}><Icon name="x" size={20} color="#1B1B1B" /></div>
        </div>
        <div style={{ padding: 22 }}>
          <div style={labelStyle}>Description</div>
          <textarea value={text} onChange={e => setText(e.target.value)} autoFocus
            style={{ ...fieldStyle, height: 140, padding: 12, resize: 'vertical', fontFamily: 'inherit', border: '1px solid ' + C.blueSoft }} />
        </div>
        <div style={{ borderTop: '1px solid ' + C.line, padding: '14px 22px', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <div onClick={onClose} style={{ ...ctrl, height: 40, padding: '0 20px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 14.5 }}>Close</div>
          <div onClick={() => text.trim() && onSubmit(text.trim())} style={{ ...btnPrimary, height: 40, padding: '0 24px', fontSize: 14.5 }}>Submit</div>
        </div>
      </div>
    </div>
  );
}

function StopTimerModal({ tasks, onClose, onConfirm }) {
  const [task, setTask] = React.useState('');
  const [note, setNote] = React.useState('');
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', zIndex: 45, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 90 }}>
      <div onClick={onClose} style={{ position: 'absolute', top: 30, right: 40, cursor: 'pointer' }}>
        <Icon name="x" size={28} color="#9AA3AF" stroke={2} />
      </div>
      <div style={{ fontSize: 40, fontWeight: 700, color: '#4B5768' }}>Stop Timer</div>
      <div style={{ width: 480, marginTop: 40 }}>
        <select value={task} onChange={e => setTask(e.target.value)} style={{ ...fieldStyle, height: 46 }}>
          <option value="">Search Tasks</option>
          {tasks.map(t => <option key={t.id} value={t.name}>#{t.id} — {t.name}</option>)}
        </select>
        <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Note"
          style={{ ...fieldStyle, height: 130, marginTop: 18, padding: 12, resize: 'vertical', fontFamily: 'inherit' }} />
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22 }}>
          <div onClick={() => onConfirm(task, note)} style={{ ...btnPrimary, height: 44, padding: '0 30px', fontSize: 15, fontWeight: 600 }}>Confirm</div>
        </div>
      </div>
    </div>
  );
}

window.SmartMediaDemo = SmartMediaDemo;
