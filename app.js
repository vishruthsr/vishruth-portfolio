/**
 * Vishruth SR — Quality Assurance & Automation Test Engineer Portfolio
 * JavaScript-driven rendering, state management, interactive filters,
 * accordion controls, case-study modal, resume view/download, and theme persistence.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: 'Vishruth SR',
    role: 'Quality Assurance Engineer',
    headlinePrefix: 'Building reliable software through',
    headlineHighlight: 'automation & performance QA',
    location: 'Bengaluru, India',
    email: 'srvishruth@gmail.com',
    phone: '+91-9663742432',
    linkedinUrl: 'https://www.linkedin.com/in/vishruth-s-r-57b763222/',
    githubUrl: 'https://github.com/vishruthsr',
    resumePdf: 'Vishruth_SR_Resume.pdf',
    resumeDownloadName: 'Vishruth_SR_Resume.pdf',
    availabilityBadge: 'Open to QA Automation & SDET Roles',
    summary:
      'Automation Test Engineer with experience in automating web applications using Selenium WebDriver, Playwright and executing performance testing suites. Proficient in Java, Python, TestNG, Cucumber BDD, Apache JMeter, Maven, and Git, with proven expertise in designing data-driven and POM frameworks. Skilled in evaluating system performance metrics, conducting load and endurance tests, writing robust XPath locators, and performing root-cause analysis. Strong understanding of Agile (Scrum) and Waterfall methodologies, with hands-on experience in defect tracking using JIRA across the complete STLC. Experienced in configuring and integrating automated performance and regression suites with CI/CD pipelines using Jenkins.',
  },

  metrics: [
    {
      value: '40%',
      label: 'Test Script Maintenance Reduction',
      detail: 'Scalable Python + PyTest automation framework built from scratch',
      accent: 'emerald',
    },
    {
      value: '20%',
      label: 'Database Downtime Reduction',
      detail: 'Complex SQL validation & integrity checks on MS SQL Server',
      accent: 'cyan',
    },
    {
      value: '2+',
      label: 'Enterprise Domain Tenures',
      detail: 'GovTech HRMS & BFSI lending/D2C platforms in Bengaluru',
      accent: 'emerald',
    },
    {
      value: 'Full STLC',
      label: 'UI, API, Load & CI/CD',
      detail: 'Playwright, Selenium, JMeter, Postman, SQL & Jenkins',
      accent: 'cyan',
    },
  ],

  navigation: [
    { id: 'about', label: 'Overview' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'credentials', label: 'Credentials' },
    { id: 'contact', label: 'Contact' },
  ],

  skills: [
    {
      category: 'Languages',
      icon: 'fa-code',
      items: ['JavaScript', 'Python', 'SQL', 'C', 'C++', 'Java'],
    },
    {
      category: 'Testing Tools',
      icon: 'fa-vial-circle-check',
      items: [
        'Selenium WebDriver',
        'Playwright',
        'Apache JMeter',
        'PyTest',
        'Cucumber BDD',
        'TestNG',
        'Maven',
        'Postman',
        'JIRA Xray',
      ],
    },
    {
      category: 'Testing Types',
      icon: 'fa-shield-halved',
      items: [
        'Automation Testing',
        'Performance Testing (Load/Stress)',
        'API Testing',
        'Manual Testing',
      ],
    },
    {
      category: 'CI/CD & DevOps',
      icon: 'fa-gears',
      items: ['Jenkins', 'GitLab', 'Git'],
    },
    {
      category: 'Databases',
      icon: 'fa-database',
      items: ['Oracle SQL Developer', 'Microsoft SQL Server'],
    },
    {
      category: 'IDE',
      icon: 'fa-laptop-code',
      items: ['Eclipse', 'PyCharm', 'VS Code'],
    },
  ],

  experience: [
    {
      id: 'kellton-tech',
      role: 'Software Quality Analyst',
      company: 'Kellton Tech',
      location: 'Bengaluru (On site)',
      period: 'August 2025 – Present',
      current: true,
      stack: [
        'Playwright',
        'Apache JMeter',
        'Jenkins',
        'Oracle DB',
        'Microsoft SQL',
        'JIRA',
        'Postman',
      ],
      highlights: [
        'Automated web application modules using Playwright test.',
        'Designed and executed performance, load, and stress test cases using Apache JMeter to analyze system bottlenecks and server response times under peak user loads.',
        'Performed functional, performance, and automation testing across major HRMS modules including Payroll, Insurance, Leave Management, and other employee-centric workflows.',
        'Involved in test case design, test execution, and development of robust automation scripts to ensure high-quality deliverables.',
        'Configured and implemented a new CI/CD pipeline in Jenkins to execute regression and performance automation suites across multiple environments.',
        'Conducted database testing using complex SQL queries on Oracle DB and Microsoft SQL to validate data integrity across all HRMS modules.',
        'Identified, reported, and tracked software defects using JIRA while working closely with development teams for timely fixes.',
        'Performed REST API testing using Postman, including preparing and executing requests, validating responses, and automating test suites with test scripts.',
      ],
    },
    {
      id: 'lt-finance',
      role: 'QA Test Engineer',
      company: 'L&T Finance',
      location: 'Bengaluru',
      period: 'July 2023 – August 2025',
      current: false,
      stack: [
        'Python',
        'PyTest',
        'Selenium WebDriver',
        'Postman',
        'Jenkins',
        'GitLab',
        'Microsoft SQL Server',
        'JIRA',
      ],
      highlights: [
        'Developed a scalable and maintainable test automation framework from scratch using Python with PyTest, reducing test script maintenance efforts by 40%.',
        'Authored and executed automated test suites using PyTest features such as fixtures for efficient setup / teardown, markers for grouping tests, and parametrisation to cover a wide range of test data.',
        'Used Selenium WebDriver with Python to automate critical business scenarios, streamlining end-to-end regression testing and CI/CD processes.',
        'Performed comprehensive manual testing alongside automation, including exploratory, functional, regression, and integration testing to thoroughly validate new features and ensure overall product quality.',
        'Designed detailed manual test cases and test scenarios based on software requirements and user stories, executing them to uncover defects not always detected by automation.',
        'Leveraged Postman for REST API testing, including creating and executing requests, validating responses, and writing test scripts to automate backend validation.',
        'Integrated PyTest with CI/CD pipelines such as Jenkins & GitLab to ensure automated test execution upon code commits, providing rapid feedback to the development team.',
        'Conducted database testing using complex SQL queries on Microsoft SQL Server, reducing database downtime by 20%.',
        'Identified, documented, and tracked software defects using JIRA, collaborating closely with developers to ensure timely resolution.',
      ],
    },
  ],

  projects: [
    {
      id: 'hrms-2-karnataka',
      title: 'HRMS-2 for Karnataka State',
      organization: 'Kellton Tech',
      domain: 'GovTech / Enterprise HRMS',
      summary:
        'End-to-end functional, regression, and performance validation of Karnataka State’s HRMS-2 platform across go-live, Change Requests (CRs), and New Requirements (NRs).',
      responsibilities: [
        'Collaborated closely with government officials and Business Analysts to thoroughly understand client requirements and execute comprehensive functional and performance test scripts.',
        'Performed end-to-end testing of the HRMS-2 application during the initial go-live phase and for subsequent Change Requests (CRs) and New Requirements (NRs).',
      ],
      tags: ['Functional Testing', 'Performance Testing', 'E2E Validation', 'CR & NR Testing'],
    },
    {
      id: 'd2c-planet-app',
      title: 'D2C PLANET App',
      organization: 'L&T Finance',
      domain: 'BFSI / Lending & LMS Integration',
      summary:
        'Backend API verification, Loan Management System (LMS) integration validation, and UI automation for high-impact financial customer journeys.',
      responsibilities: [
        'Performed comprehensive back-end API testing to ensure data integrity and seamless integration between the application and the LMS backend system.',
        'Managed high-impact financial processes, including loan sourcing, loan payments, and line-of-business (LOB) system integration.',
        'Designed and executed detailed UI test cases using Selenium, identifying and resolving critical issues to enhance overall system stability and integration.',
      ],
      tags: ['API Testing', 'LMS Integration', 'Selenium', 'Loan Workflows'],
    },
    {
      id: 'malware-variant-classifier',
      title: 'Deep Learning Based Malware Variant Classifier',
      organization: 'Nitte Meenakshi Institute of Technology',
      domain: 'Cybersecurity / Deep Learning',
      summary:
        'Deep neural network classifier for detecting and classifying malware variants in Portable Executable (PE) files beyond signature-based detection limits.',
      responsibilities: [
        'Developed a deep learning-based classifier for detecting and classifying malware variants in Portable Executable (PE) files.',
        'Leveraged deep neural networks to automatically extract complex features and patterns from large datasets to improve malware detection accuracy by overcoming limitations of traditional signature-based methods.',
        'Trained the model on a diverse dataset of labeled PE files, including multiple malware families and legitimate software.',
      ],
      tags: ['Deep Learning', 'PE File Analysis', 'Malware Classification', 'Neural Networks'],
    },
  ],

  education: [
    {
      institution: 'Nitte Meenakshi Institute of Technology',
      degree: 'B.E in Information Science and Engineering',
      period: '2019–2023',
      highlight: 'GPA: 7.31, First Class',
      coursework:
        'Data Structures and Algorithms, Object-Oriented Programming, Software Engineering, Network Programming, Business Analytics',
    },
    {
      institution: 'Sindhi High School',
      degree: 'High School (Grade 10 & Grade 12)',
      period: '2016–2019',
      highlight: 'Grade 10 & Grade 12',
      coursework: '',
    },
  ],

  internship: {
    role: 'STEM Connect Virtual Experience Program',
    company: 'Deloitte (via Forage)',
    period: 'Feb 2023 – Mar 2023',
    summary:
      "Completed Deloitte's Virtual Experience Program focused on technology consulting and innovation, gaining exposure to real-world business challenges and solutions.",
    bullets: [
      'Analyzed client business needs and provided insights on digital transformation strategies using case-based scenarios and industry-standard methodologies.',
    ],
  },

  certifications: [
    {
      title: 'Selenium Web-driver with Python',
      issuer: 'Udemy',
      period: 'Mar 2025 – May 2025',
      credentialLabel: 'Certificate Link',
      credentialUrl: 'https://www.udemy.com/certificate/UC-afda06a9-e3ea-4fde-b57a-285899600b64/',
    },
    {
      title: 'Cucumber BDD + Automation framework design',
      issuer: 'Coursera',
      period: 'Aug 2025 – Oct 2025',
      credentialLabel: 'Certificate Link',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/certificate/ESTNDXME8EKZ',
    },
    {
      title: 'Entrepreneurship Essentials',
      issuer: 'NPTEL [IIT Kharagpur]',
      period: 'Jan 2022 – May 2022',
      credentialLabel: 'Credential ID: NPTEL22GE03S13191028',
      credentialUrl: null,
    },
  ],
};

const STORAGE_KEYS = {
  theme: 'vishruth_portfolio_theme',
};

const state = {
  theme: getInitialTheme(),
  activeCategory: 'All',
  searchQuery: '',
  expandedExp: {
    'kellton-tech': true,
    'lt-finance': true,
  },
  selectedProjectId: null,
  activeSection: 'about',
  mobileMenuOpen: false,
};

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (_) {
    // Ignore storage access restrictions
  }
  return 'dark';
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch (_) {
    // Ignore storage access restrictions
  }
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isMobileDevice() {
  const ua = navigator.userAgent || navigator.vendor || '';
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
  const coarsePointer = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  return mobileRegex.test(ua) || (coarsePointer && window.innerWidth < 1024);
}

function getExternalLinkAttrs(url) {
  const safeUrl = escapeHtml(url);
  if (isMobileDevice()) {
    return `href="${safeUrl}"`;
  }
  return `href="${safeUrl}" target="_blank" rel="noopener noreferrer"`;
}

function showToast(message) {
  let toast = document.getElementById('portfolio-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'portfolio-toast';
    toast.className =
      'fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-zinc-900 px-4 py-3 text-sm font-medium text-emerald-300 shadow-xl transition-all duration-200 opacity-0 translate-y-2 pointer-events-none';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400"></i><span>${escapeHtml(message)}</span>`;
  requestAnimationFrame(() => {
    toast.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');
  });

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
  }, 2400);
}

async function copyToClipboard(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard`);
  } catch (_) {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    showToast(`${label} copied to clipboard`);
  }
}

function renderNavbar() {
  const { profile, navigation } = PORTFOLIO_DATA;
  const linksHtml = navigation
    .map((item) => {
      const isActive = state.activeSection === item.id;
      const activeClasses = isActive
        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-zinc-800/60';
      return `<a href="#${item.id}" data-nav-link="${item.id}" class="rounded-lg px-3 py-1.5 text-sm font-medium transition ${activeClasses}">${escapeHtml(item.label)}</a>`;
    })
    .join('');

  const mobileLinksHtml = navigation
    .map(
      (item) =>
        `<a href="#${item.id}" data-mobile-nav="${item.id}" class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-200/70 dark:hover:bg-zinc-800/70">${escapeHtml(item.label)}</a>`
    )
    .join('');

  return `
    <header class="sticky top-0 z-40 border-b border-slate-200/80 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#about" class="flex items-center gap-2.5 group">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 group-hover:border-emerald-400 transition">
            VS
          </span>
          <div>
            <span class="block text-sm font-bold tracking-tight text-slate-900 dark:text-white">${escapeHtml(profile.name)}</span>
            <span class="block font-mono text-[11px] text-slate-500 dark:text-zinc-400">${escapeHtml(profile.role)}</span>
          </div>
        </a>

        <nav class="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
          ${linksHtml}
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            data-action="toggle-theme"
            aria-label="Toggle color theme"
            class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-100/80 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-500 transition"
          >
            <i class="fa-solid ${state.theme === 'dark' ? 'fa-sun' : 'fa-moon'} text-sm"></i>
          </button>

          <a
            href="${escapeHtml(profile.resumePdf)}"
            download="${escapeHtml(profile.resumeDownloadName)}"
            data-action="resume-download-toast"
            class="hidden sm:inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition shadow-sm"
          >
            <i class="fa-solid fa-file-arrow-down"></i>
            <span>Resume PDF</span>
          </a>

          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-label="Toggle navigation menu"
            aria-expanded="${state.mobileMenuOpen}"
            class="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-100/80 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300"
          >
            <i class="fa-solid ${state.mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-sm"></i>
          </button>
        </div>
      </div>

      ${
        state.mobileMenuOpen
          ? `<div class="md:hidden border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 space-y-1">${mobileLinksHtml}</div>`
          : ''
      }
    </header>
  `;
}

function renderHero() {
  const { profile, metrics } = PORTFOLIO_DATA;
  const gridClass = state.theme === 'dark' ? 'grid-pattern-dark' : 'grid-pattern-light';

  const metricsHtml = metrics
    .map((m) => {
      const isEmerald = m.accent === 'emerald';
      const valueColor = isEmerald
        ? 'text-emerald-600 dark:text-emerald-400'
        : 'text-cyan-600 dark:text-cyan-400';
      const borderHover = isEmerald
        ? 'hover:border-emerald-500/40'
        : 'hover:border-cyan-500/40';

      return `
        <div class="rounded-2xl border border-slate-200/90 dark:border-zinc-800/90 bg-white/80 dark:bg-zinc-900/70 p-5 backdrop-blur-sm ${borderHover} transition">
          <div class="font-mono text-2xl sm:text-3xl font-bold ${valueColor}">${escapeHtml(m.value)}</div>
          <div class="mt-1 text-sm font-semibold text-slate-900 dark:text-zinc-100">${escapeHtml(m.label)}</div>
          <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">${escapeHtml(m.detail)}</p>
        </div>
      `;
    })
    .join('');

  return `
    <section id="about" class="relative overflow-hidden border-b border-slate-200/80 dark:border-zinc-800/80 ${gridClass}">
      <div class="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"></div>

      <div class="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 fade-in-up">
        <div class="flex flex-wrap items-center gap-3">
          <span class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            ${escapeHtml(profile.availabilityBadge)}
          </span>
          <span class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-3 py-1 text-xs text-slate-600 dark:text-zinc-400">
            <i class="fa-solid fa-location-dot text-cyan-500"></i>
            ${escapeHtml(profile.location)}
          </span>
        </div>

        <div class="mt-6 max-w-4xl">
          <p class="font-mono text-sm font-medium text-emerald-600 dark:text-emerald-400">
            ${escapeHtml(profile.name)} — ${escapeHtml(profile.role)}
          </p>
          <h1 class="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            ${escapeHtml(profile.headlinePrefix)}
            <span class="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
              ${escapeHtml(profile.headlineHighlight)}
            </span>.
          </h1>
          <p class="mt-5 text-base leading-relaxed text-slate-600 dark:text-zinc-300 sm:text-lg">
            ${escapeHtml(profile.summary)}
          </p>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="${escapeHtml(profile.resumePdf)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition shadow-glow-emerald"
          >
            <i class="fa-regular fa-file-pdf"></i>
            <span>View Resume</span>
          </a>

          <a
            href="${escapeHtml(profile.resumePdf)}"
            download="${escapeHtml(profile.resumeDownloadName)}"
            data-action="resume-download-toast"
            class="inline-flex items-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition"
          >
            <i class="fa-solid fa-download"></i>
            <span>Download Resume</span>
          </a>

          <a
            ${getExternalLinkAttrs(profile.linkedinUrl)}
            class="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-zinc-200 hover:border-cyan-500/60 transition"
          >
            <i class="fa-brands fa-linkedin text-[#0A66C2] dark:text-sky-400"></i>
            <span>LinkedIn</span>
          </a>

          <a
            ${getExternalLinkAttrs(profile.githubUrl)}
            class="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-zinc-200 hover:border-cyan-500/60 transition"
          >
            <i class="fa-brands fa-github text-slate-900 dark:text-white"></i>
            <span>GitHub</span>
          </a>

          <button
            type="button"
            data-action="copy-email"
            class="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-100/90 dark:bg-zinc-900/70 px-4 py-3 font-mono text-xs text-slate-700 dark:text-zinc-300 hover:border-emerald-500/50 transition"
            title="Copy email address"
          >
            <i class="fa-regular fa-envelope text-emerald-500"></i>
            <span>${escapeHtml(profile.email)}</span>
            <i class="fa-regular fa-copy text-slate-400"></i>
          </button>
        </div>

        <div class="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${metricsHtml}
        </div>
      </div>
    </section>
  `;
}

function renderSkills() {
  const categories = ['All', ...PORTFOLIO_DATA.skills.map((s) => s.category)];
  const query = state.searchQuery.trim().toLowerCase();

  const tabsHtml = categories
    .map((cat) => {
      const active = state.activeCategory === cat;
      const cls = active
        ? 'bg-emerald-500 text-zinc-950 font-semibold border-emerald-500'
        : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-zinc-800 hover:border-emerald-500/40 hover:text-slate-900 dark:hover:text-white';
      return `<button type="button" data-skill-category="${escapeHtml(cat)}" class="rounded-lg border px-3 py-1.5 text-xs transition ${cls}">${escapeHtml(cat)}</button>`;
    })
    .join('');

  const filteredGroups = PORTFOLIO_DATA.skills
    .filter((group) => state.activeCategory === 'All' || group.category === state.activeCategory)
    .map((group) => {
      const matchingItems = query
        ? group.items.filter(
            (item) =>
              item.toLowerCase().includes(query) || group.category.toLowerCase().includes(query)
          )
        : group.items;
      return { ...group, items: matchingItems };
    })
    .filter((group) => group.items.length > 0);

  const cardsHtml =
    filteredGroups.length > 0
      ? filteredGroups
          .map(
            (group) => `
          <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 transition hover:border-emerald-500/40">
            <div class="flex items-center gap-2.5">
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <i class="fa-solid ${escapeHtml(group.icon)} text-sm"></i>
              </span>
              <h3 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(group.category)}</h3>
            </div>
            <div class="mt-4 flex flex-wrap gap-2">
              ${group.items
                .map(
                  (skill) => `
                <span class="rounded-md border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-zinc-300">
                  ${escapeHtml(skill)}
                </span>
              `
                )
                .join('')}
            </div>
          </div>
        `
          )
          .join('')
      : `
        <div class="col-span-full rounded-2xl border border-dashed border-slate-300 dark:border-zinc-800 p-8 text-center">
          <p class="text-sm text-slate-600 dark:text-zinc-400">No skills match "<span class="font-mono text-emerald-500">${escapeHtml(state.searchQuery)}</span>".</p>
          <button type="button" data-action="reset-skill-filter" class="mt-3 rounded-lg bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 transition">
            Reset Filters
          </button>
        </div>
      `;

  return `
    <section id="skills" class="border-b border-slate-200/80 dark:border-zinc-800/80 py-16 sm:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Core Skills</span>
            <h2 class="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">Technical Toolkit &amp; Testing Stack</h2>
          </div>

          <div class="relative w-full md:w-72">
            <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400"></i>
            <input
              type="text"
              data-role="skill-search"
              value="${escapeHtml(state.searchQuery)}"
              placeholder="Filter skills (e.g. Playwright, SQL)..."
              class="w-full rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-2 pl-9 pr-8 text-xs text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
            />
            ${
              state.searchQuery
                ? `<button type="button" data-action="clear-skill-search" aria-label="Clear skill filter" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200"><i class="fa-solid fa-xmark text-xs"></i></button>`
                : ''
            }
          </div>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
          ${tabsHtml}
        </div>

        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}

function renderExperience() {
  const allExpanded = PORTFOLIO_DATA.experience.every((item) => Boolean(state.expandedExp[item.id]));

  const itemsHtml = PORTFOLIO_DATA.experience
    .map((exp) => {
      const isOpen = Boolean(state.expandedExp[exp.id]);
      const bulletsHtml = exp.highlights
        .map(
          (point) => `
          <li class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"></span>
            <span>${escapeHtml(point)}</span>
          </li>
        `
        )
        .join('');

      const stackHtml = exp.stack
        .map(
          (tech) => `
          <span class="rounded-md bg-slate-100 dark:bg-zinc-800/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-zinc-300">
            ${escapeHtml(tech)}
          </span>
        `
        )
        .join('');

      return `
        <article
          data-open="${isOpen}"
          class="accordion-item rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 sm:p-6 transition hover:border-emerald-500/35"
        >
          <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-lg font-bold text-slate-950 dark:text-white">${escapeHtml(exp.role)}</h3>
                ${
                  exp.current
                    ? `<span class="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">Current</span>`
                    : ''
                }
              </div>
              <p class="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                ${escapeHtml(exp.company)} <span class="text-slate-400 dark:text-zinc-500">•</span> <span class="text-slate-600 dark:text-zinc-400">${escapeHtml(exp.location)}</span>
              </p>
            </div>

            <div class="flex items-center gap-3">
              <span class="rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 px-3 py-1 font-mono text-xs text-slate-600 dark:text-zinc-400">
                ${escapeHtml(exp.period)}
              </span>
              <button
                type="button"
                data-toggle-exp="${escapeHtml(exp.id)}"
                aria-expanded="${isOpen}"
                aria-label="Toggle details for ${escapeHtml(exp.company)}"
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:border-emerald-500/50 hover:text-emerald-500 transition"
              >
                <i class="fa-solid fa-chevron-down accordion-chevron text-xs"></i>
              </button>
            </div>
          </div>

          <div class="mt-4 flex flex-wrap gap-1.5">
            ${stackHtml}
          </div>

          <div class="accordion-content">
            <div class="accordion-inner">
              <ul class="mt-4 space-y-2.5 border-t border-slate-200/80 dark:border-zinc-800/80 pt-4">
                ${bulletsHtml}
              </ul>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section id="experience" class="border-b border-slate-200/80 dark:border-zinc-800/80 py-16 sm:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Professional Experience</span>
            <h2 class="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">Career &amp; Quality Engineering Impact</h2>
          </div>

          <button
            type="button"
            data-action="toggle-all-exp"
            class="self-start sm:self-auto rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2 font-mono text-xs text-slate-700 dark:text-zinc-300 hover:border-emerald-500/50 transition"
          >
            ${allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div class="mt-8 space-y-5">
          ${itemsHtml}
        </div>
      </div>
    </section>
  `;
}

function renderProjects() {
  const cardsHtml = PORTFOLIO_DATA.projects
    .map(
      (proj) => `
      <article class="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 transition hover:-translate-y-0.5 hover:border-cyan-500/50">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] font-medium text-cyan-600 dark:text-cyan-400">${escapeHtml(proj.domain)}</span>
            <span class="text-xs font-medium text-slate-500 dark:text-zinc-400">${escapeHtml(proj.organization)}</span>
          </div>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">${escapeHtml(proj.title)}</h3>
          <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">${escapeHtml(proj.summary)}</p>

          <div class="mt-4 flex flex-wrap gap-1.5">
            ${proj.tags
              .map(
                (tag) =>
                  `<span class="rounded-md border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:text-zinc-400">${escapeHtml(tag)}</span>`
              )
              .join('')}
          </div>
        </div>

        <div class="mt-6 border-t border-slate-200/80 dark:border-zinc-800/80 pt-4">
          <button
            type="button"
            data-open-project="${escapeHtml(proj.id)}"
            class="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <span>Inspect Scope &amp; Highlights</span>
            <i class="fa-solid fa-arrow-right text-[11px]"></i>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  return `
    <section id="projects" class="border-b border-slate-200/80 dark:border-zinc-800/80 py-16 sm:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Key Projects</span>
          <h2 class="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">Enterprise Platforms &amp; Research</h2>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}

function renderCredentials() {
  const { education, internship, certifications } = PORTFOLIO_DATA;

  const eduHtml = education
    .map(
      (ed) => `
      <div class="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-950/60 p-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h4 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(ed.institution)}</h4>
          <span class="font-mono text-xs text-slate-500 dark:text-zinc-400">${escapeHtml(ed.period)}</span>
        </div>
        <p class="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          ${escapeHtml(ed.degree)} • ${escapeHtml(ed.highlight)}
        </p>
        ${
          ed.coursework
            ? `<p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-400"><span class="font-semibold text-slate-700 dark:text-zinc-300">Coursework:</span> ${escapeHtml(ed.coursework)}</p>`
            : ''
        }
      </div>
    `
    )
    .join('');

  const certsHtml = certifications
    .map(
      (cert) => `
      <div class="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-950/60 p-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h4 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(cert.title)}</h4>
            <p class="mt-0.5 text-xs text-cyan-700 dark:text-cyan-400">${escapeHtml(cert.issuer)} <span class="text-slate-400 dark:text-zinc-500">•</span> <span class="text-slate-500 dark:text-zinc-400">${escapeHtml(cert.period)}</span></p>
          </div>
        </div>
        <div class="mt-2.5">
          ${
            cert.credentialUrl
              ? `<a href="${escapeHtml(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-400 hover:underline"><i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i><span>${escapeHtml(cert.credentialLabel)}</span></a>`
              : `<span class="font-mono text-xs text-slate-600 dark:text-zinc-400">${escapeHtml(cert.credentialLabel)}</span>`
          }
        </div>
      </div>
    `
    )
    .join('');

  return `
    <section id="credentials" class="border-b border-slate-200/80 dark:border-zinc-800/80 py-16 sm:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Credentials</span>
          <h2 class="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">Education, Internship &amp; Certifications</h2>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 space-y-4">
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-graduation-cap text-emerald-500"></i>
              <h3 class="text-base font-bold text-slate-950 dark:text-white">Education</h3>
            </div>
            ${eduHtml}
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5">
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-briefcase text-cyan-500"></i>
              <h3 class="text-base font-bold text-slate-950 dark:text-white">Internship</h3>
            </div>
            <div class="mt-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-950/60 p-4">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h4 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(internship.role)}</h4>
                <span class="font-mono text-xs text-slate-500 dark:text-zinc-400">${escapeHtml(internship.period)}</span>
              </div>
              <p class="mt-1 text-xs font-medium text-cyan-700 dark:text-cyan-400">${escapeHtml(internship.company)}</p>
              <p class="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">${escapeHtml(internship.summary)}</p>
              <ul class="mt-3 space-y-2">
                ${internship.bullets
                  .map(
                    (b) =>
                      `<li class="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-zinc-300"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"></span><span>${escapeHtml(b)}</span></li>`
                  )
                  .join('')}
              </ul>
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 space-y-4">
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-award text-emerald-500"></i>
              <h3 class="text-base font-bold text-slate-950 dark:text-white">Certifications</h3>
            </div>
            ${certsHtml}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContact() {
  const { profile } = PORTFOLIO_DATA;

  return `
    <section id="contact" class="py-16 sm:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-6 sm:p-10">
          <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div class="max-w-2xl">
              <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Contact &amp; Resume</span>
              <h2 class="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">Let’s Connect on QA &amp; Automation</h2>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                Available for Quality Assurance Engineer, SDET, and Test Automation opportunities in Bengaluru or remote/hybrid setups.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <a
                href="${escapeHtml(profile.resumePdf)}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:border-emerald-500/60 transition"
              >
                <i class="fa-regular fa-eye text-emerald-500"></i>
                <span>View PDF</span>
              </a>
              <a
                href="${escapeHtml(profile.resumePdf)}"
                download="${escapeHtml(profile.resumeDownloadName)}"
                data-action="resume-download-toast"
                class="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition"
              >
                <i class="fa-solid fa-download"></i>
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div class="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 p-4">
              <div class="min-w-0">
                <span class="block font-mono text-[11px] text-slate-500 dark:text-zinc-400">Email</span>
                <a href="mailto:${escapeHtml(profile.email)}" class="mt-0.5 block truncate text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-500">
                  ${escapeHtml(profile.email)}
                </a>
              </div>
              <button
                type="button"
                data-action="copy-email"
                aria-label="Copy email address"
                class="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:border-emerald-500/50 hover:text-emerald-500 transition"
              >
                <i class="fa-regular fa-copy text-xs"></i>
              </button>
            </div>

            <div class="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 p-4">
              <div>
                <span class="block font-mono text-[11px] text-slate-500 dark:text-zinc-400">Phone</span>
                <a href="tel:${escapeHtml(profile.phone)}" class="mt-0.5 block font-mono text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-500">
                  ${escapeHtml(profile.phone)}
                </a>
              </div>
              <button
                type="button"
                data-action="copy-phone"
                aria-label="Copy phone number"
                class="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:border-emerald-500/50 hover:text-emerald-500 transition"
              >
                <i class="fa-regular fa-copy text-xs"></i>
              </button>
            </div>

            <a
              ${getExternalLinkAttrs(profile.linkedinUrl)}
              class="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 p-4 hover:border-emerald-500/50 transition"
            >
              <div>
                <span class="block font-mono text-[11px] text-slate-500 dark:text-zinc-400">LinkedIn</span>
                <span class="mt-0.5 block text-sm font-semibold text-slate-900 dark:text-white">vishruth-s-r-57b763222</span>
              </div>
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2]/15 text-[#0A66C2] dark:text-sky-400">
                <i class="fa-brands fa-linkedin-in text-sm"></i>
              </span>
            </a>

            <a
              ${getExternalLinkAttrs(profile.githubUrl)}
              class="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 p-4 hover:border-emerald-500/50 transition"
            >
              <div>
                <span class="block font-mono text-[11px] text-slate-500 dark:text-zinc-400">GitHub</span>
                <span class="mt-0.5 block text-sm font-semibold text-slate-900 dark:text-white">vishruthsr</span>
              </div>
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900/10 text-slate-900 dark:bg-white/10 dark:text-white">
                <i class="fa-brands fa-github text-sm"></i>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFooter() {
  const { name, role } = PORTFOLIO_DATA.profile;
  return `
    <footer class="border-t border-slate-200/80 dark:border-zinc-800/80 py-6 text-center text-xs text-slate-500 dark:text-zinc-400">
      <div class="mx-auto max-w-6xl px-4">
        ${escapeHtml(name)} • ${escapeHtml(role)}
      </div>
    </footer>
  `;
}

function renderProjectModal() {
  if (!state.selectedProjectId) return '';
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === state.selectedProjectId);
  if (!project) return '';

  return `
    <div
      id="project-modal-backdrop"
      data-action="close-modal-backdrop"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div class="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-2xl fade-in-up">
        <div class="flex items-start justify-between gap-4">
          <div>
            <span class="font-mono text-xs text-cyan-600 dark:text-cyan-400">${escapeHtml(project.domain)} • ${escapeHtml(project.organization)}</span>
            <h3 id="modal-project-title" class="mt-1 text-xl font-bold text-slate-950 dark:text-white">${escapeHtml(project.title)}</h3>
          </div>
          <button
            type="button"
            data-action="close-modal"
            aria-label="Close modal"
            class="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <p class="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">${escapeHtml(project.summary)}</p>

        <ul class="mt-4 space-y-2.5 border-t border-slate-200 dark:border-zinc-800 pt-4">
          ${project.responsibilities
            .map(
              (item) =>
                `<li class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"></span><span>${escapeHtml(item)}</span></li>`
            )
            .join('')}
        </ul>

        <div class="mt-5 flex flex-wrap gap-1.5">
          ${project.tags
            .map(
              (tag) =>
                `<span class="rounded-md bg-slate-100 dark:bg-zinc-800 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-zinc-300">${escapeHtml(tag)}</span>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}

function renderApp() {
  applyTheme(state.theme);

  const root = document.getElementById('app');
  if (!root) return;

  const activeEl = document.activeElement;
  const wasSkillInput = activeEl && activeEl.getAttribute('data-role') === 'skill-search';
  const selectionStart = wasSkillInput ? activeEl.selectionStart : null;
  const selectionEnd = wasSkillInput ? activeEl.selectionEnd : null;

  root.innerHTML = `
    ${renderNavbar()}
    <main>
      ${renderHero()}
      ${renderSkills()}
      ${renderExperience()}
      ${renderProjects()}
      ${renderCredentials()}
      ${renderContact()}
    </main>
    ${renderFooter()}
    ${renderProjectModal()}
  `;

  if (wasSkillInput) {
    const inputEl = root.querySelector('[data-role="skill-search"]');
    if (inputEl) {
      inputEl.focus();
      if (selectionStart !== null && selectionEnd !== null) {
        inputEl.setSelectionRange(selectionStart, selectionEnd);
      }
    }
  }
}

function updateActiveNavLinks() {
  document.querySelectorAll('[data-nav-link]').forEach((el) => {
    const id = el.getAttribute('data-nav-link');
    const isActive = id === state.activeSection;
    el.className = `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-zinc-800/60'
    }`;
  });
}

function setupScrollSpy() {
  const sections = PORTFOLIO_DATA.navigation
    .map((n) => document.getElementById(n.id))
    .filter(Boolean);

  if (!sections.length || typeof IntersectionObserver === 'undefined') return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target?.id && state.activeSection !== visible[0].target.id) {
        state.activeSection = visible[0].target.id;
        updateActiveNavLinks();
      }
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function attachGlobalListeners() {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('button, a');
    if (!target) return;

    const action = target.getAttribute('data-action');
    const skillCat = target.getAttribute('data-skill-category');
    const expId = target.getAttribute('data-toggle-exp');
    const projectId = target.getAttribute('data-open-project');
    const mobileNav = target.getAttribute('data-mobile-nav');
    const navLink = target.getAttribute('data-nav-link');

    if (action === 'toggle-theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      renderApp();
      setupScrollSpy();
      return;
    }

    if (action === 'toggle-mobile-menu') {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      renderApp();
      setupScrollSpy();
      return;
    }

    if (mobileNav || navLink) {
      state.activeSection = mobileNav || navLink;
      state.mobileMenuOpen = false;
      updateActiveNavLinks();
      return;
    }

    if (action === 'copy-email') {
      copyToClipboard(PORTFOLIO_DATA.profile.email, 'Email');
      return;
    }

    if (action === 'copy-phone') {
      copyToClipboard(PORTFOLIO_DATA.profile.phone, 'Phone number');
      return;
    }

    if (action === 'resume-download-toast') {
      showToast('Downloading Vishruth_SR_Resume.pdf');
      return;
    }

    if (skillCat) {
      state.activeCategory = skillCat;
      renderApp();
      setupScrollSpy();
      return;
    }

    if (action === 'clear-skill-search' || action === 'reset-skill-filter') {
      state.searchQuery = '';
      state.activeCategory = 'All';
      renderApp();
      setupScrollSpy();
      return;
    }

    if (expId) {
      state.expandedExp[expId] = !state.expandedExp[expId];
      renderApp();
      setupScrollSpy();
      return;
    }

    if (action === 'toggle-all-exp') {
      const allOpen = PORTFOLIO_DATA.experience.every((item) => Boolean(state.expandedExp[item.id]));
      PORTFOLIO_DATA.experience.forEach((item) => {
        state.expandedExp[item.id] = !allOpen;
      });
      renderApp();
      setupScrollSpy();
      return;
    }

    if (projectId) {
      state.selectedProjectId = projectId;
      renderApp();
      setupScrollSpy();
      return;
    }

    if (action === 'close-modal' || (action === 'close-modal-backdrop' && event.target === target)) {
      state.selectedProjectId = null;
      renderApp();
      setupScrollSpy();
    }
  });

  document.addEventListener('input', (event) => {
    const input = event.target.closest('[data-role="skill-search"]');
    if (!input) return;
    state.searchQuery = input.value;
    renderApp();
    setupScrollSpy();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.selectedProjectId) {
      state.selectedProjectId = null;
      renderApp();
      setupScrollSpy();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  attachGlobalListeners();
  setupScrollSpy();
});
