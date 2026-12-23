export type SkillCategoryId =
  | 'all'
  | 'automation'
  | 'api-manual'
  | 'tools-languages'
  | 'ai-agile';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  domain: string;
  platform: string;
  headline: string;
  suiteLabel: string;
  summary: string;
  validationSummary: string;
  imageUrl: string;
  imageAlt: string;
  testingTypes: string[];
  tools: string[];
  responsibilities: string[];
  proofWorkflows: string[];
  proofNote: {
    label: string;
    detail: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  typeLabel: string;
  company: string;
  project: string;
  duration: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface SkillGroup {
  id: Exclude<SkillCategoryId, 'all'>;
  category: string;
  title: string;
  items: string[];
  summary: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export const SKILL_FILTERS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'automation', label: 'Automation' },
  { id: 'api-manual', label: 'API & Manual' },
  { id: 'tools-languages', label: 'Tools & Code' },
  { id: 'ai-agile', label: 'AI & Agile' },
];

export const PROFILE = {
  name: 'Abhinav Kusuma',
  role: 'Junior Test Engineer',
  location: 'Warangal, Telangana',
  experienceYears: '1.8 Years',
  bio: 'Junior Test Engineer with 1.8 years of experience in Manual and Automation Testing across web and API applications. Skilled in Functional, Regression, Smoke, Sanity, and End-to-End Testing, with hands-on experience in Playwright (JavaScript), Selenium WebDriver (Java), API Testing, and JIRA. Passionate about identifying defects, improving test coverage, and delivering high-quality software.',
  shortTagline:
    'Manual & automation QA for web and API products, with experience across enterprise SaaS and SAP e-commerce.',
  email: 'abhinavabhi337@gmail.com',
  phone: '+ 9346404911',
  linkedin: 'https://www.linkedin.com/in/abhinav-kusuma-1ba3b0254/',
  github: 'https://github.com/abhinavkusuma',
};

export const KEY_METRICS: HighlightMetric[] = [
  {
    value: '1.8',
    label: 'YEARS EXPERIENCE',
    detail: '',
  },
  {
    value: '2',
    label: 'ENTERPRISE PROJECTS',
    detail: '',
  },
  {
    value: '2',
    label: 'AUTOMATION & API FRAMEWORKS',
    detail: '',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'automation',
    category: 'Automation',
    title: 'Automation Testing',
    summary: 'Cross-browser end-to-end test scripts structured for maintainable regression suites.',
    items: [
      'Playwright (JavaScript)',
      'Selenium WebDriver (Java)',
      'TestNG',
      'Page Object Model',
    ],
  },
  {
    id: 'api-manual',
    category: 'API Testing',
    title: 'API Testing',
    summary: 'Contract verification covering endpoints, payloads, and HTTP status expectations.',
    items: ['Swagger', 'Request / Response Validation', 'Status Code Verification'],
  },
  {
    id: 'api-manual',
    category: 'Manual Testing',
    title: 'Manual Testing & STLC',
    summary: 'Structured test scenario design across every release gate from smoke to UAT.',
    items: [
      'STLC & Test Case Design',
      'Functional & Regression',
      'Smoke & Sanity',
      'Exploratory & Integration',
      'UAT & Compatibility',
    ],
  },
  {
    id: 'tools-languages',
    category: 'Platforms & Tools',
    title: 'Platforms, Tools & Defect Tracking',
    summary: 'Daily workflow tooling for defect lifecycle tracking, builds, and source control.',
    items: ['Web Applications', 'JIRA', 'Maven', 'VS Code', 'Git', 'GitHub'],
  },
  {
    id: 'tools-languages',
    category: 'Languages',
    title: 'Languages & Data',
    summary: 'Core scripting and object-oriented foundations for test automation.',
    items: ['JavaScript', 'Core Java'],
  },
  {
    id: 'ai-agile',
    category: 'AI & Process',
    title: 'AI Tools & Agile Delivery',
    summary: 'Collaborative delivery embedded within iterative Agile/Scrum sprint cycles.',
    items: ['Claude', 'Agile / Scrum', 'Sprint Ceremonies'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-board',
    index: '01',
    title: 'SMaRT – Board Management Application',
    shortTitle: 'SMaRT Board Management',
    domain: 'Enterprise',
    platform: 'Web Application',
    headline: 'Board Management Application – Manual & Automation Testing',
    suiteLabel: 'Playwright & JavaScript Test Suite',
    summary:
      'Web-based board management application testing covering board setup, member administration, meeting management, user access controls, and email workflows.',
    validationSummary:
      'Validated business-critical workflows through manual testing and Playwright automation to ensure application functionality, reliability, and quality.',
    imageUrl: '/src/assets/images/project_smart_board_1797828333743.jpg',
    imageAlt:
      'Elevated architectural view of a sleek boardroom table with governance tablet displays',
    testingTypes: [
      'Manual Testing',
      'Automation',
      'Functional',
      'Regression',
      'Smoke',
      'Sanity',
      'Integration',
      'End-to-End',
    ],
    tools: ['Playwright', 'JavaScript', 'JIRA', 'VS Code', 'Git', 'GitHub'],
    responsibilities: [
      'Performed manual and automation testing using Playwright with JavaScript.',
      'Analyzed business requirements and prepared detailed test scenarios and test cases.',
      'Tested board creation, configuration, and board management workflows.',
      'Validated member management, user administration, and role-based access controls.',
      'Tested meeting scheduling, meeting minutes, and email workflows.',
      'Executed Functional, Regression, Smoke, Sanity, Integration, and End-to-End testing.',
      'Developed and executed Playwright automation scripts for important application workflows.',
      'Identified, reported, and tracked defects using JIRA.',
      'Collaborated with developers, Business Analysts, and Product Owners in Agile/Scrum environments.',
    ],
    proofWorkflows: [
      'Board creation, configuration & management workflows',
      'Member administration & role-based access controls',
      'Meeting scheduling, minutes & email notifications',
      'Playwright (JavaScript) regression & E2E scripts',
    ],
    proofNote: {
      label: 'Delivery & Defect Tracking',
      detail:
        'Test scenarios derived from acceptance criteria, with defects tracked and retested in JIRA across Agile/Scrum sprints.',
    },
  },
  {
    id: 'hydro-flask',
    index: '02',
    title: 'Hydro Flask – E-commerce Application',
    shortTitle: 'Hydro Flask E-commerce',
    domain: 'E-Commerce',
    platform: 'Web Application',
    headline: 'E-Commerce Website Automation Testing',
    suiteLabel: 'Selenium WebDriver Automation Suite',
    summary:
      'Manual and Selenium WebDriver automation testing for an SAP-based e-commerce application supporting product browsing, customization, shopping cart management, checkout, and secure payment workflows.',
    validationSummary:
      'Validated complete customer purchase journeys to ensure smooth functionality and reliable order processing.',
    imageUrl: '/src/assets/images/project_hydro_ecommerce_1797828335166.jpg',
    imageAlt:
      'Studio product photograph of matte insulated stainless steel flasks on a travertine plinth',
    testingTypes: ['Manual', 'Automation', 'Functional', 'Regression', 'Smoke', 'End-to-End'],
    tools: [
      'Selenium WebDriver',
      'Core Java',
      'JIRA',
      'Test Automation',
      'Manual Testing',
    ],
    responsibilities: [
      'Performed manual and automation testing using Selenium WebDriver with Java.',
      'Designed and executed test cases for e-commerce application functionalities.',
      'Automated end-to-end workflows covering login, product search, shopping cart, checkout, and order placement.',
      'Validated product browsing, customization, and shopping cart functionalities.',
      'Tested checkout and payment workflows to verify transaction-related functionality.',
      'Identified a discount calculation issue during the add-to-cart and payment workflow.',
      'Executed Functional, Regression, Smoke, and End-to-End testing.',
      'Reported, tracked, and retested defects using JIRA.',
      'Collaborated with the development team to validate defect fixes and improve application quality.',
    ],
    proofWorkflows: [
      'Login, product browsing & customization flows',
      'Shopping cart, checkout & order placement',
      'Selenium WebDriver (Java) E2E automation suite',
      'Transaction & payment detail verification',
    ],
    proofNote: {
      label: 'Key Defect Found & Retested',
      detail:
        'Identified a discount percentage calculation issue during the add-to-cart and payment workflow; logged in JIRA and verified the fix.',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'vjl-it-augments',
    role: 'Junior Test Engineer',
    typeLabel: 'Professional Experience',
    company: 'VJL IT AUGMENTS PVT LTD',
    project: 'SMaRT – Board Management Application',
    duration: '1.2 Years',
    period: 'October 7, 2025 – Present',
    location: 'Warangal, Telangana',
    highlights: [
      'Perform manual and automation testing of a web-based Board Management Application, validating board setup, member management, meeting workflows, and user administration.',
      'Design, review, and execute test scenarios and test cases based on business requirements and acceptance criteria.',
      'Automate critical application workflows using Playwright with JavaScript, improving regression testing efficiency.',
      'Conduct Functional, Regression, Smoke, Sanity, Integration, and End-to-End testing to ensure application quality.',
      'Identify, report, and track software defects using JIRA, and perform retesting and regression validation after fixes.',
      'Collaborate with developers, Business Analysts, and Product Owners to clarify requirements and resolve defects.',
      'Participate in Agile ceremonies, including sprint planning, daily stand-ups, sprint reviews, and retrospectives.',
    ],
    stack: [
      'Playwright',
      'JavaScript',
      'Manual Testing',
      'Functional Testing',
      'Regression Testing',
      'JIRA',
      'Agile/Scrum',
    ],
  },
  {
    id: 'hydro-flask-intern',
    role: 'QA Tester',
    typeLabel: 'Internship Experience',
    company: 'Rise Up Innovative Solutions',
    project: 'Hydro Flask – E-Commerce Web Application',
    duration: '6 Months',
    period: 'March 17, 2025 – September 20, 2025',
    location: 'Warangal, Telangana',
    highlights: [
      'Performed manual and automation testing of an SAP-based e-commerce application, validating end-to-end shopping and purchasing workflows.',
      'Automated key user journeys, including Login, Product Search, Add to Cart, Checkout, and Order Placement using Selenium WebDriver with Java.',
      'Designed and executed test cases to validate application functionality and ensure a smooth shopping experience.',
      'Conducted Functional, Regression, Smoke, and End-to-End testing across important e-commerce modules.',
      'Validated checkout and payment workflows, identifying issues related to discount percentage calculation and payment details.',
      'Reported and tracked defects using JIRA, performed retesting, and verified bug fixes.',
      'Collaborated with team members to improve application quality and support reliable releases.',
    ],
    stack: [
      'Selenium WebDriver',
      'Java',
      'Manual Testing',
      'Functional Testing',
      'Regression Testing',
      'JIRA',
      'E-commerce Testing',
    ],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'Bachelor of Technology (B.Tech)',
  institution: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology',
  period: '2019 – 2023',
  location: 'Chennai, Tamil Nadu',
};

export const STUDIO_MARQUEE_ITEMS = [
  'Playwright (JavaScript)',
  'Selenium WebDriver (Java)',
  'API Testing & Swagger',
  'Page Object Model',
  'TestNG & Maven',
  'Functional & Regression QA',
  'End-to-End Automation',
  'JIRA Defect Tracking',
  'Agile / Scrum Delivery',
];
