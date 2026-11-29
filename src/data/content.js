export const img = (path, w = 900) => `https://images.pexels.com/photos/${path}?auto=compress&cs=tinysrgb&w=${w}`

export const PHOTOS = {
  about1: '5945799/pexels-photo-5945799.jpeg',
  about2: '7693692/pexels-photo-7693692.jpeg',
  b1: '12498874/pexels-photo-12498874.jpeg',
  b2: '4974912/pexels-photo-4974912.jpeg',
  b3: '7710142/pexels-photo-7710142.jpeg',
  b4: '10567169/pexels-photo-10567169.jpeg',
  b5: '6326260/pexels-photo-6326260.jpeg',
  b6: '5486096/pexels-photo-5486096.jpeg',
  t1: '7581115/pexels-photo-7581115.jpeg',
  t2: '37148308/pexels-photo-37148308/free-photo-of-portrait-of-a-business-professional-in-suit.jpeg',
  t3: '39598425/pexels-photo-39598425.jpeg',
  t4: '36712860/pexels-photo-36712860.jpeg',
}

export const LOGOS = ['Slack', 'GitHub', 'Figma', 'Google Drive', 'Notion', 'Jira', 'Zoom']

export const FEATURES = [
  { key: 'ai', title: 'AI task planner', text: 'Describe a goal in one sentence and Flowpilot turns it into tasks, owners and deadlines.' },
  { key: 'board', title: 'Boards, lists & timelines', text: 'Switch views in one click. Everyone sees the same live plan.' },
  { key: 'auto', title: 'Smart automations', text: 'Move cards, assign reviewers and send reminders without lifting a finger.' },
  { key: 'reports', title: 'Real-time reports', text: 'Velocity, workload and progress charts update as your team works.' },
  { key: 'chat', title: 'Comments & mentions', text: 'Discuss work right where it happens. No more lost Slack threads.' },
  { key: 'secure', title: 'Enterprise security', text: 'SSO, roles and permissions, audit logs and 99.9% uptime.' },
]

export const STEPS = [
  { n: '01', title: 'Describe your project', text: 'Type your goal or import from Jira, Trello or a spreadsheet.' },
  { n: '02', title: 'Let AI build the plan', text: 'Flowpilot creates tasks, estimates time and balances workload.' },
  { n: '03', title: 'Ship and track', text: 'Follow progress live and get alerts before deadlines slip.' },
]

export const TESTIMONIALS = [
  { name: 'Hannah Lee', role: 'Product Lead, Lumina', text: "Our Monday planning used to run past lunch. Now it's about 20 minutes, mostly because the first draft of the sprint is already there." },
  { name: 'Omar Siddiqui', role: 'CTO, Kraftly', text: "We moved over from Jira and a shared spreadsheet. It took a week to get used to, but nobody wants to go back." },
  { name: 'Sofia Martins', role: 'Ops Manager, Veloce', text: 'The automations are the part I would miss most. Review requests and reminders just happen now.' },
  { name: 'Daniel Brooks', role: 'Founder, Nimbus', text: "It's simple enough that our designers actually update their tasks, which was never true before." },
]

export const PLANS = [
  { id: 'starter', name: 'Starter', monthly: 0, desc: 'For individuals and small side projects.', cta: 'Start for free', features: ['Up to 3 projects', '5 team members', 'Boards & lists', 'Basic reports', 'Community support'] },
  { id: 'pro', name: 'Pro', monthly: 12, desc: 'For growing teams that ship every week.', cta: 'Start 14-day trial', popular: true, features: ['Unlimited projects', 'Unlimited members', 'AI task planner', 'Automations (1,000/mo)', 'Timelines & reports', 'Priority support'] },
  { id: 'business', name: 'Business', monthly: 24, desc: 'For companies that need control and scale.', cta: 'Contact sales', features: ['Everything in Pro', 'SSO & advanced roles', 'Unlimited automations', 'Audit logs', 'Dedicated success manager'] },
]

export const COMPARE = [
  ['Projects', '3', 'Unlimited', 'Unlimited'],
  ['Team members', '5', 'Unlimited', 'Unlimited'],
  ['AI task planner', false, true, true],
  ['Automations / month', '50', '1,000', 'Unlimited'],
  ['Timelines & Gantt', false, true, true],
  ['Real-time reports', 'Basic', 'Advanced', 'Advanced'],
  ['SSO & SAML', false, false, true],
  ['Audit logs', false, false, true],
  ['Support', 'Community', 'Priority', 'Dedicated'],
]

export const FAQ = [
  ['Is there a free plan?', 'Yes. The Starter plan is free forever for up to 3 projects and 5 team members. No credit card needed.'],
  ['How does the AI task planner work?', 'Describe your goal in plain English. Flowpilot breaks it into tasks, suggests owners and estimates timelines, which you can edit before saving.'],
  ['Can I import from other tools?', 'You can import projects from Jira, Trello, Asana and CSV files in a few clicks.'],
  ['Can I cancel anytime?', 'Absolutely. Upgrade, downgrade or cancel whenever you like. Yearly plans are refunded for unused months.'],
  ['Is my data secure?', 'All data is encrypted in transit and at rest. Business plans add SSO, audit logs and custom data retention.'],
]

export const TEAM = [
  { name: 'Ayesha Rahman', role: 'Co-founder & CEO', photo: PHOTOS.t1 },
  { name: 'James Carter', role: 'Co-founder & CTO', photo: PHOTOS.t2 },
  { name: 'Nadia Okafor', role: 'Head of Design', photo: PHOTOS.t3 },
  { name: 'Lucas Romero', role: 'Head of Growth', photo: PHOTOS.t4 },
]

export const POSTS = [
  { slug: 'plan-a-sprint-in-15-minutes', title: 'How to plan a two-week sprint in 15 minutes', cat: 'Productivity', photo: PHOTOS.b3, date: 'Nov 24, 2026', read: '6 min', author: 'Nadia Okafor', excerpt: 'A simple framework (and a little AI help) to turn messy backlogs into a focused sprint plan.' },
  { slug: 'remote-team-rituals', title: '7 rituals that keep remote teams in sync', cat: 'Remote work', photo: PHOTOS.b1, date: 'Nov 18, 2026', read: '5 min', author: 'Lucas Romero', excerpt: 'Async standups, demo days and other habits our fully remote team swears by.' },
  { slug: 'automations-that-save-hours', title: '5 automations that save our team 6 hours a week', cat: 'Automation', photo: PHOTOS.b2, date: 'Nov 10, 2026', read: '4 min', author: 'James Carter', excerpt: 'Copy these ready-made rules to stop doing repetitive project admin by hand.' },
  { slug: 'measuring-team-velocity', title: 'Measuring team velocity without the stress', cat: 'Leadership', photo: PHOTOS.b5, date: 'Nov 2, 2026', read: '7 min', author: 'Ayesha Rahman', excerpt: 'Why velocity is a planning tool, not a performance score, and how to use it well.' },
  { slug: 'designing-a-calm-workspace', title: 'Designing a calm digital workspace', cat: 'Productivity', photo: PHOTOS.b4, date: 'Oct 27, 2026', read: '5 min', author: 'Nadia Okafor', excerpt: 'Fewer notifications, clearer priorities and a tool setup that helps you focus.' },
  { slug: 'running-better-meetings', title: 'Running shorter, better project meetings', cat: 'Remote work', photo: PHOTOS.b6, date: 'Oct 19, 2026', read: '4 min', author: 'Lucas Romero', excerpt: 'Our template for 20-minute meetings that end with clear owners and next steps.' },
]
export const CATS = ['All', ...new Set(POSTS.map((p) => p.cat))]
