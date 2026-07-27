export type Project = {
  title: string;
  category: 'Analytics' | 'BI Dashboard' | 'AI Case Study';
  stack: string[];
  description: string;
  impact: string;
  image: string;
  github?: string;
  demo?: string;
  caseStudy?: string;
};

export const personal = {
  name: 'Syed Amer',
  roles: ['Data Analyst', 'Power BI Developer', 'Business Intelligence Analyst'],
  location: 'Hyderabad, India',
  email: 'amersd26@gmail.com',
  phone: '+91 93816 00913',
  linkedin: 'https://linkedin.com/in/syed-amer-aa5a6021b',
  github: 'https://github.com/amersd26',
  resume: '/resume/Syed_Amer_Resume.pdf'
};

export const intro = `I am a data analytics and business intelligence professional focused on turning raw operational data into clear business direction. My work combines Power BI, SQL, Python, Excel, dashboard design, and AI-assisted analytics to solve business problems, streamline reporting, and surface decision-ready insights. I enjoy building executive-friendly dashboards, cleaning complex datasets, exploring patterns through EDA, and continuously learning better ways to connect analytics with business outcomes.`;

export const highlights = [
  { label: 'Reporting efficiency uplift', value: 40, suffix: '%+' },
  { label: 'Dataset accuracy maintained', value: 95, suffix: '%+' },
  { label: 'Core showcase projects', value: 6, suffix: '+' },
  { label: 'Professional roles delivered', value: 2, suffix: '+' }
];

export const skills = [
  'Power BI','Python','SQL','Excel','Pandas','NumPy','Matplotlib','Data Cleaning','Data Visualization','EDA','Dashboard Design','Business Intelligence','Statistics','DAX','Power Query','Git','GitHub','MS Office'
];

export const techStack = [
  'Next.js','React','TypeScript','Tailwind CSS','Framer Motion','GSAP','Lenis','EmailJS','Responsive UI','SEO Metadata'
];

export const experience = [
  {
    title: 'Data Analyst Intern',
    company: 'Full Stack Academy',
    location: 'Hyderabad, India',
    period: 'Jan 2026 – Present',
    bullets: [
      'Analyzed large-scale datasets with Python, SQL, and Excel to uncover business trends and support decision-making across project cycles.',
      'Built interactive dashboards and visualization reports consolidating multi-source data into stakeholder-ready outputs, reducing manual reporting effort by an estimated 40%.',
      'Automated data cleaning and EDA workflows using Python, improving processing efficiency while maintaining 95%+ dataset accuracy.',
      'Collaborated with cross-functional stakeholders to convert analysis into practical recommendations aligned with business goals.'
    ]
  },
  {
    title: 'Billing & Data Support Executive',
    company: 'AY Handloom – Wholesale Textile Store',
    location: 'Hyderabad, India',
    period: 'Sep 2023 – Jan 2026',
    bullets: [
      'Managed and validated daily sales and inventory records with high accuracy across billing and stock operations.',
      'Created Excel-based sales tracking and inventory monitoring reports for weekly operational reviews.',
      'Resolved data inconsistencies across transaction logs, improving data integrity during monthly financial audits.'
    ]
  }
];

export const education = [
  {
    degree: 'Bachelor of Technology',
    focus: 'Computer Science Engineering',
    school: 'Nawab Shah Alam Khan College of Engineering and Technology',
    location: 'Hyderabad, India',
    year: '2022'
  },
  {
    degree: 'Intermediate',
    focus: 'MPC',
    school: 'OSM Junior College',
    location: 'Hyderabad, India',
    year: '2018'
  },
  {
    degree: 'Secondary School Certificate',
    focus: 'General Education',
    school: "St Xavier's Grammar High School",
    location: 'Hyderabad, India',
    year: '2016'
  }
];

export const projects: Project[] = [
  {
    title: 'Sales Data Analysis',
    category: 'Analytics',
    stack: ['Excel', 'SQL', 'Python'],
    description: 'Cleaned and analyzed multi-period sales datasets to uncover revenue trends, top-performing categories, and monthly decision points for sales and inventory planning.',
    impact: 'Dynamic dashboards and summary reporting for stakeholder review.',
    image: '/assets/project-sales.svg',
    github: 'https://github.com/amersd26',
    demo: '#contact',
    caseStudy: '#projects'
  },
  {
    title: 'Customer Churn Analysis',
    category: 'Analytics',
    stack: ['Python', 'Pandas', 'Matplotlib'],
    description: 'Exploratory analysis project that identified churn drivers, highlighted risk segments, and translated behavioral trends into actionable retention recommendations.',
    impact: 'Customer risk segmentation with visual storytelling.',
    image: '/assets/project-churn.svg',
    github: 'https://github.com/amersd26',
    demo: '#contact',
    caseStudy: '#projects'
  },
  {
    title: 'COVID-19 Trend Analysis',
    category: 'Analytics',
    stack: ['Python', 'Pandas', 'Matplotlib'],
    description: 'Time-series analysis of global COVID-19 cases, recoveries, and mortality trends with cleaned datasets and explanatory visual reports.',
    impact: 'Trend-focused reporting for clear public-health data interpretation.',
    image: '/assets/project-covid.svg',
    github: 'https://github.com/amersd26',
    demo: '#contact',
    caseStudy: '#projects'
  },
  {
    title: 'MobilityNext AI Dashboard',
    category: 'AI Case Study',
    stack: ['Power BI', 'Python', 'SQL', 'AI Analytics'],
    description: 'Premium case-study concept for tracking smart-mobility KPIs, utilization trends, anomaly detection, and route-performance storytelling in an executive dashboard.',
    impact: 'Designed as a future-ready AI-driven command center for operational mobility insights.',
    image: '/assets/project-mobility.svg',
    github: 'https://github.com/amersd26',
    demo: '#contact',
    caseStudy: '#projects'
  },
  {
    title: 'Hospital Revenue Intelligence Dashboard',
    category: 'BI Dashboard',
    stack: ['Power BI', 'Excel', 'DAX', 'Power Query'],
    description: 'Healthcare BI showcase focused on revenue trends, department performance, payer mix visibility, and financial KPI storytelling for hospital leadership.',
    impact: 'Built as a decision-friendly dashboard narrative for healthcare finance teams.',
    image: '/assets/project-hospital.svg',
    github: 'https://github.com/amersd26',
    demo: '#contact',
    caseStudy: '#projects'
  },
  {
    title: 'Predictive Hospital Queue System',
    category: 'AI Case Study',
    stack: ['Python', 'SQL', 'Power BI', 'Forecasting'],
    description: 'Predictive operations concept to estimate patient queue pressure, appointment flow, and service bottlenecks through analytics-first monitoring.',
    impact: 'Structured as an AI-assisted healthcare operations improvement case study.',
    image: '/assets/project-queue.svg',
    github: 'https://github.com/amersd26',
    demo: '#contact',
    caseStudy: '#projects'
  }
];

export const certificates = [
  { title: 'PL-300 Power BI', status: 'Placeholder / target certificate' },
  { title: 'Google Data Analytics', status: 'Placeholder / target certificate' },
  { title: 'Microsoft Excel', status: 'Placeholder / target certificate' },
  { title: 'SQL', status: 'Placeholder / target certificate' },
  { title: 'Python', status: 'Placeholder / target certificate' },
  { title: 'Future Certificates', status: 'Ready for additions' }
];

export const services = [
  {
    title: 'Dashboard Development',
    description: 'Executive-ready Power BI and Excel dashboards focused on KPI clarity, usability, and decision support.'
  },
  {
    title: 'Business Intelligence Reporting',
    description: 'Structured reporting systems that reduce manual effort and improve stakeholder visibility.'
  },
  {
    title: 'Data Cleaning & EDA',
    description: 'Reliable preprocessing, exploratory analysis, and insight discovery with Python, SQL, and spreadsheets.'
  },
  {
    title: 'Analytics-Led Problem Solving',
    description: 'Business-focused analytics that turn operational complexity into measurable improvement opportunities.'
  }
];

export const testimonials = [
  {
    title: 'Recommendation-ready section',
    body: 'This area is intentionally prepared for future manager, mentor, or client testimonials without fabricating quotes.'
  },
  {
    title: 'Portfolio-safe placeholder',
    body: 'Real endorsements can be added here later from LinkedIn recommendations, project collaborators, or internship feedback.'
  }
];

export const navigation = [
  'Home','About','Experience','Education','Skills','Projects','Certificates','Contact'
];
