// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Gokul Suresh',
  role: 'Full-stack developer (MERN)',
  headline: 'Full-stack developer building production web apps with React, Node.js and MongoDB.',
  intro:
    'Three years at Urolime Technologies shipping web apps and microservices. Most recently the sole developer on the Contato web app, from its encrypted real-time chat to its subscription plans.',
  location: 'Ernakulam, Kerala, India',
  email: 'g4gokulsuresh@gmail.com',
  phone: '+91 81294 07734',
  phoneHref: 'tel:+918129407734',
  linkedin: 'https://www.linkedin.com/in/g4gokulsuresh',
  linkedinLabel: 'linkedin.com/in/g4gokulsuresh',
  resume: '/Gokul_Suresh_Resume.pdf',
}

export type ChatMessage = { from: 'visitor' | 'gokul'; text: string }

// The conversation that plays in the hero. Visitor lines are what a recruiter might ask.
export const conversation: ChatMessage[] = [
  { from: 'visitor', text: 'Hi Gokul, what do you work on?' },
  {
    from: 'gokul',
    text: 'Full-stack web apps on the MERN stack: React and Redux on the front, Node.js and Express services on the back, MongoDB underneath.',
  },
  { from: 'visitor', text: 'Anything you owned end to end?' },
  {
    from: 'gokul',
    text: 'The Contato web app. I took it over as the sole developer, built the encrypted chat, social login and subscription plans, and ran the client demos.',
  },
  { from: 'visitor', text: 'Are you open to new roles?' },
  { from: 'gokul', text: 'Yes, I’m looking for my next full-stack role. My résumé and email are on this page.' },
]

export type Feature = { title: string; detail: string }

export const featuredProject = {
  name: 'Contato',
  kind: 'Business networking platform',
  role: 'Sole web developer',
  summary:
    'A live networking product for businesses, with web and mobile apps backed by Node.js microservices. I took over the web app as its only developer and owned feature development, delivery and client demos.',
  features: [
    {
      title: 'Encrypted real-time chat',
      detail:
        'End-to-end encrypted messaging over Socket.IO with multi-device sync, offline storage in IndexedDB, and delivery and read receipts.',
    },
    {
      title: 'Social sign-in',
      detail: 'OAuth 2.0 login with Google, Microsoft and LinkedIn, plus a multi-step signup wizard on JWT authentication.',
    },
    {
      title: 'Subscription plans',
      detail: 'Plan-based feature restrictions and subscription flows that gate premium features across the whole app.',
    },
    {
      title: 'Business modules',
      detail: 'Core React modules for leads management, analytics dashboards and scheduling.',
    },
    {
      title: 'Front-end performance',
      detail: 'Route-level lazy loading, reusable layout primitives and skeleton loaders to keep the app fast as it grew.',
    },
  ] satisfies Feature[],
  stack: ['React 18', 'Redux Toolkit', 'Redux-Saga', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'IndexedDB', 'Docker'],
}

export type Project = { name: string; kind: string; role: string; points: string[]; stack: string[] }

export const otherProjects: Project[] = [
  {
    name: 'BHL',
    kind: 'Bulk cattle feed ordering platform',
    role: 'Full-stack developer',
    points: [
      'REST APIs for inventory, order management and delivery tracking.',
      'Admin portal modules for day-to-day operations and reporting.',
      'JWT authentication with role-based access control.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
  },
  {
    name: 'Verify',
    kind: 'Authentication and verification platform',
    role: 'Full-stack contributor',
    points: [
      'Contributed to a scalable verification platform built on an N-tier architecture.',
      'Built front-end screens in React and Angular, and backend APIs and services in Node.js and Express.',
    ],
    stack: ['React.js', 'Angular', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
  },
]

export const experience = [
  {
    company: 'Urolime Technologies',
    title: 'Full Stack Developer (MERN)',
    place: 'Ernakulam, Kerala',
    period: '2023 – 2026',
    points: [
      'Took over the Contato web app as its sole developer, owning core features, delivery and client demos.',
      'Designed RESTful APIs across multiple Node.js and Express microservices behind a live web and mobile product.',
      'Built reusable, responsive React components that sped up development and kept the design consistent.',
      'Tuned MongoDB performance on large datasets through schema design, aggregation pipelines and indexing.',
      'Worked with DevOps on Docker and CI/CD (GitHub, GitLab), shipping in Agile sprints tracked in Jira.',
    ],
  },
]

export const skills: { area: string; items: string[] }[] = [
  { area: 'Frontend', items: ['React 18 and Hooks', 'Redux Toolkit', 'Redux-Saga', 'React Router', 'Angular', 'Material UI', 'Bootstrap 5'] },
  { area: 'Backend', items: ['Node.js', 'Express.js', 'REST API design', 'Microservices', 'Socket.IO', 'Kafka', 'gRPC'] },
  { area: 'Data', items: ['MongoDB', 'Mongoose', 'Aggregation pipelines', 'Indexing', 'Schema design', 'Query optimization'] },
  { area: 'Auth and security', items: ['JWT', 'OAuth 2.0 (Google, Microsoft MSAL, LinkedIn)', 'RBAC', 'End-to-end encryption'] },
  { area: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'SCSS'] },
  { area: 'Delivery', items: ['Docker', 'Git', 'GitHub', 'GitLab', 'CI/CD', 'Postman', 'Jira', 'Figma', 'Agile/Scrum'] },
]

export const learning = 'PostgreSQL and SQL'

export const education = {
  title: 'Diploma in Computer Engineering',
  school: 'State Board of Technical Education',
  period: '2019 – 2022',
}

export const spokenLanguages = ['English (professional working proficiency)', 'Malayalam (native)']
