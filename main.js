/* ==========================================================================
   JOBYTE INTERACTIVE ENGINE (MAIN.JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // DATA PRESETS & CODE TEMPLATES
  // --------------------------------------------------------------------------
  const PRESETS = {
    python_backend: {
      url: 'hh.ru/vacancy/python-senior-backend',
      title: 'Senior Python / FastAPI Engineer',
      company: 'TechCore AI',
      salary: '$4,500 - $6,000 / mo',
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Redis', 'Kafka'],
      matchScore: '98%',
      markdown: `# Senior Python / FastAPI Engineer\n\n**Company:** TechCore AI\n**Location:** Remote (Global / CIS)\n**Salary:** $4,500 - $6,000 / month\n\n## Requirements\n- 4+ years of experience with Python 3.11+\n- Strong knowledge of FastAPI, AsyncIO, and SQLAlchemy\n- Hands-on experience with PostgreSQL query optimization & Redis caching\n- Docker, Kubernetes, and GitHub Actions CI/CD pipelines\n\n*Parsed & Verified by Jobyte AI in 118ms*`,
      json: `{\n  "status": "success",\n  "vacancy_id": "job_py_8921",\n  "title": "Senior Python / FastAPI Engineer",\n  "company": "TechCore AI",\n  "salary": {\n    "currency": "USD",\n    "from": 4500,\n    "to": 6000,\n    "period": "month"\n  },\n  "stack": ["Python", "FastAPI", "PostgreSQL", "Docker", "Redis", "Kafka"],\n  "remote": true,\n  "telegram_synced": ["@jobyte_jobs", "@jobyte_backend"]\n}`,
      matrix: `{\n  "compatibility_score": 0.98,\n  "verified_skills": {\n    "Python": "Expert (5 yrs)",\n    "FastAPI": "Advanced",\n    "PostgreSQL": "Advanced",\n    "Kubernetes": "Intermediate"\n  },\n  "salary_percentile": "85th percentile for CIS/Remote Python Roles"\n}`
    },
    frontend_react: {
      url: 'habr.com/career/frontend-nextjs-lead',
      title: 'Lead Frontend Engineer (React / Next.js)',
      company: 'Vortex Digital',
      salary: '$5,000 - $6,500 / mo',
      tags: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Zustand', 'WebSockets'],
      matchScore: '95%',
      markdown: `# Lead Frontend Engineer (React / Next.js)\n\n**Company:** Vortex Digital\n**Location:** Hybrid / Moscow / Remote\n**Salary:** $5,000 - $6,500 / month\n\n## Key Responsibilities\n- Architecture design for high-load web application dashboard\n- Performance optimization, SSR/SSG caching in Next.js 14\n- Mentoring junior & middle frontend developers\n\n*Parsed & Verified by Jobyte AI in 104ms*`,
      json: `{\n  "status": "success",\n  "vacancy_id": "job_fe_3341",\n  "title": "Lead Frontend Engineer (React / Next.js)",\n  "company": "Vortex Digital",\n  "salary": {\n    "currency": "USD",\n    "from": 5000,\n    "to": 6500\n  },\n  "stack": ["React", "Next.js", "TypeScript", "Tailwind", "Zustand"],\n  "telegram_synced": ["@jobyte_jobs", "@jobyte_frontend"]\n}`,
      matrix: `{\n  "compatibility_score": 0.95,\n  "verified_skills": {\n    "React": "Expert (6 yrs)",\n    "TypeScript": "Expert",\n    "Next.js": "Advanced"\n  },\n  "salary_percentile": "90th percentile for Lead Frontend Roles"\n}`
    },
    devops_infra: {
      url: 'linkedin.com/jobs/devops-kubernetes-architect',
      title: 'DevOps / Site Reliability Architect',
      company: 'CloudScale Systems',
      salary: '$6,000 - $8,000 / mo',
      tags: ['DevOps', 'Kubernetes', 'Terraform', 'AWS', 'Ansible', 'Prometheus'],
      matchScore: '99%',
      markdown: `# DevOps / Site Reliability Architect\n\n**Company:** CloudScale Systems\n**Location:** Remote (Worldwide)\n**Salary:** $6,000 - $8,000 / month\n\n## Role Summary\nManage multi-region K8s clusters, implement Infrastructure as Code using Terraform, and maintain 99.99% system uptime.\n\n*Parsed & Verified by Jobyte AI in 142ms*`,
      json: `{\n  "status": "success",\n  "vacancy_id": "job_infra_1120",\n  "title": "DevOps / Site Reliability Architect",\n  "company": "CloudScale Systems",\n  "salary": {\n    "currency": "USD",\n    "from": 6000,\n    "to": 8000\n  },\n  "stack": ["Kubernetes", "Terraform", "AWS", "Ansible", "Prometheus"],\n  "telegram_synced": ["@jobyte_jobs", "@jobyte_infra"]\n}`,
      matrix: `{\n  "compatibility_score": 0.99,\n  "verified_skills": {\n    "Kubernetes": "Expert",\n    "Terraform": "Expert",\n    "AWS": "Architect Certified"\n  },\n  "salary_percentile": "95th percentile for SRE/DevOps Roles"\n}`
    },
    junior_qa: {
      url: 't.me/jobyte_juniors/1842',
      title: 'Junior QA Automation Engineer (Python / Playwright)',
      company: 'FinTech Startup',
      salary: '$1,200 - $1,800 / mo',
      tags: ['Python', 'Playwright', 'PyTest', 'Git', 'REST API', 'Postman'],
      matchScore: '92%',
      markdown: `# Junior QA Automation Engineer\n\n**Company:** FinTech Startup\n**Location:** Remote\n**Salary:** $1,200 - $1,800 / month\n\n## Requirements\n- Basic Python knowledge and PyTest framework\n- Understanding of REST API testing and Postman\n- Eagerness to learn Playwright web automation\n\n*Parsed & Verified by Jobyte AI in 92ms*`,
      json: `{\n  "status": "success",\n  "vacancy_id": "job_qa_9912",\n  "title": "Junior QA Automation Engineer",\n  "company": "FinTech Startup",\n  "salary": {\n    "currency": "USD",\n    "from": 1200,\n    "to": 1800\n  },\n  "stack": ["Python", "Playwright", "PyTest", "REST API"],\n  "telegram_synced": ["@jobyte_juniors"]\n}`,
      matrix: `{\n  "compatibility_score": 0.92,\n  "verified_skills": {\n    "Python": "Intermediate",\n    "PyTest": "Intermediate",\n    "REST API": "Fundamental"\n  },\n  "salary_percentile": "75th percentile for Junior QA Roles"\n}`
    }
  };

  const CODE_TEMPLATES = {
    python: (mode, target) => {
      if (mode === 'cvcheck') {
        return `from jobyte import JobyteClient\n\nclient = JobyteClient(api_key="jb-YOUR_API_KEY")\n\n# Analyze candidate CV and calculate skill compatibility\nresult = client.cv_check(\n    cv_text="""Senior Python Developer with 5 yrs experience...""",\n    target_role="Senior Python Engineer",\n    options={"extract_salary": True, "normalize_stack": True}\n)\nprint("CV Match Score:", result["compatibility_score"])`;
      } else if (mode === 'telegram') {
        return `from jobyte import JobyteClient\n\nclient = JobyteClient(api_key="jb-YOUR_API_KEY")\n\n# Broadcast job post across Jobyte Telegram Mesh\nbroadcast = client.telegram_mesh.post_job(\n    vacancy_id="job_py_8921",\n    target_channels=["@jobyte_jobs", "@jobyte_backend"]\n)\nprint("Telegram Post Status:", broadcast["status"])`;
      } else if (mode === 'match') {
        return `from jobyte import JobyteClient\n\nclient = JobyteClient(api_key="jb-YOUR_API_KEY")\n\n# AI auto-match candidates for target vacancy\nmatches = client.matchmaker.find_candidates(\n    vacancy_url="${target}",\n    min_score=0.85\n)\nprint("Found Matches:", len(matches))`;
      } else {
        return `from jobyte import JobyteClient\n\nclient = JobyteClient(api_key="jb-YOUR_API_KEY")\n\n# Parse job listing into clean structured JSON\njob_data = client.scrape_vacancy(\n    url="${target}",\n    params={"extract_stack": True, "format": "json"}\n)\nprint(job_data)`;
      }
    },
    javascript: (mode, target) => {
      if (mode === 'cvcheck') {
        return `import { JobyteSDK } from '@jobyte/sdk';\n\nconst jobyte = new JobyteSDK({ apiKey: 'jb-YOUR_API_KEY' });\n\nconst cvResult = await jobyte.cvCheck({\n  cvText: 'Senior React Developer with Next.js & TypeScript...',\n  targetRole: 'Frontend Lead'\n});\nconsole.log(cvResult.verifiedSkills);`;
      } else {
        return `import { JobyteSDK } from '@jobyte/sdk';\n\nconst jobyte = new JobyteSDK({ apiKey: 'jb-YOUR_API_KEY' });\n\nconst job = await jobyte.scrapeVacancy('${target}');\nconsole.log(job.stack, job.salary);`;
      }
    },
    curl: (mode, target) => {
      return `curl -X POST https://api.jobyte.app/v2/scrape \\\n  -H "Authorization: Bearer jb-YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{\n    "url": "${target}",\n    "parse_salary": true,\n    "sync_telegram": true\n  }'`;
    },
    telegram: (mode, target) => {
      return `// Jobyte Telegram Bot API Integration\nPOST https://api.telegram.org/bot<YOUR_BOT_TOKEN>/sendMessage\n{\n  "chat_id": "@jobyte_jobs",\n  "text": "⚡ NEW OFFER: ${target}\\nSalary: $4,500/mo\\nApply via @jobyte_bot",\n  "parse_mode": "HTML"\n}`;
    }
  };

  // --------------------------------------------------------------------------
  // PLAYGROUND STATE & HANDLERS
  // --------------------------------------------------------------------------
  let currentMode = 'scrape';
  let currentLang = 'python';
  let currentOutputTab = 'json';
  let currentPresetKey = 'python_backend';

  const modeTabs = document.querySelectorAll('.mode-tab');
  const langTabs = document.querySelectorAll('.lang-tab');
  const outputTabs = document.querySelectorAll('.output-tab');
  const presetSelect = document.getElementById('preset-select');
  const targetInput = document.getElementById('target-query-input');
  const runBtn = document.getElementById('run-api-btn');
  const codeDisplay = document.getElementById('code-snippet-display');
  const outputDisplay = document.getElementById('output-code-display');
  const statusText = document.getElementById('status-text');
  const loadingOverlay = document.getElementById('api-loading-overlay');
  const loadingStepsText = document.getElementById('loading-steps-text');
  const copyCodeBtn = document.getElementById('copy-code-btn');
  const toast = document.getElementById('toast-notification');

  function updateCodeSnippet() {
    const rawTarget = targetInput.value.trim() || 'https://hh.ru/vacancy/python-senior-backend';
    const code = CODE_TEMPLATES[currentLang](currentMode, rawTarget);
    codeDisplay.textContent = code;
  }

  function updateOutputDisplay() {
    const preset = PRESETS[currentPresetKey] || PRESETS.python_backend;
    if (currentOutputTab === 'markdown') {
      outputDisplay.textContent = preset.markdown;
    } else if (currentOutputTab === 'matrix') {
      outputDisplay.textContent = preset.matrix;
    } else {
      outputDisplay.textContent = preset.json;
    }
  }

  // Event Listeners for Playground Controls
  modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      modeTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentMode = tab.dataset.mode;
      updateCodeSnippet();
    });
  });

  langTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      langTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentLang = tab.dataset.lang;
      updateCodeSnippet();
    });
  });

  outputTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      outputTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentOutputTab = tab.dataset.output;
      updateOutputDisplay();
    });
  });

  presetSelect.addEventListener('change', (e) => {
    currentPresetKey = e.target.value;
    const preset = PRESETS[currentPresetKey];
    if (preset) {
      targetInput.value = preset.url;
      updateCodeSnippet();
      triggerSimulatedRun();
    }
  });

  function triggerSimulatedRun() {
    loadingOverlay.classList.add('active');
    loadingStepsText.textContent = 'Parsing job requirements & matching tech stack...';

    setTimeout(() => {
      loadingStepsText.textContent = 'Normalizing salary benchmarks & Telegram sync...';
    }, 300);

    setTimeout(() => {
      loadingOverlay.classList.remove('active');
      updateOutputDisplay();
      statusText.textContent = `Status: 200 OK (${Math.floor(Math.random() * 40 + 90)}ms)`;
    }, 650);
  }

  runBtn.addEventListener('click', () => {
    triggerSimulatedRun();
  });

  copyCodeBtn.addEventListener('click', () => {
    const textToCopy = codeDisplay.textContent;
    navigator.clipboard.writeText(textToCopy).then(() => {
      showToast('Code copied to clipboard! 📋');
    });
  });

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  // Initialize Playground
  updateCodeSnippet();
  updateOutputDisplay();

  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // LIVE JOBS & CANDIDATES DUAL SEARCH ENGINE
  // --------------------------------------------------------------------------
  const JOBS_DATA = [
    {
      id: 1,
      title: 'Senior Python / FastAPI Architect',
      company: 'TechCore AI',
      companyLogo: 'TC',
      category: 'backend',
      salary: '$4,500 - $6,000 / mo',
      rawSalary: 5250,
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AsyncIO'],
      matchScore: '98% Match',
      verifiedScore: '9.8',
      date: '10 мин назад'
    },
    {
      id: 2,
      title: 'Lead Frontend Engineer (Next.js 14)',
      company: 'Vortex Digital',
      companyLogo: 'VD',
      category: 'frontend',
      salary: '$5,000 - $6,500 / mo',
      rawSalary: 5750,
      tags: ['React', 'Next.js', 'TypeScript', 'Zustand', 'Tailwind'],
      matchScore: '95% Match',
      verifiedScore: '9.5',
      date: '25 мин назад'
    },
    {
      id: 3,
      title: 'DevOps / Kubernetes SRE Lead',
      company: 'CloudScale Systems',
      companyLogo: 'CS',
      category: 'qa',
      salary: '$6,000 - $8,000 / mo',
      rawSalary: 7000,
      tags: ['Kubernetes', 'Terraform', 'AWS', 'Ansible', 'Helm'],
      matchScore: '99% Match',
      verifiedScore: '9.9',
      date: '1 час назад'
    },
    {
      id: 4,
      title: 'Junior QA Automation (Python / Playwright)',
      company: 'FinTech Startup',
      companyLogo: 'FS',
      category: 'junior',
      salary: '$1,200 - $1,800 / mo',
      rawSalary: 1500,
      tags: ['Python', 'PyTest', 'Playwright', 'Postman', 'Git'],
      matchScore: '92% Match',
      verifiedScore: '9.2',
      date: '2 часа назад'
    },
    {
      id: 5,
      title: 'Go / Golang High-Load Developer',
      company: 'Fintech Core',
      companyLogo: 'FC',
      category: 'backend',
      salary: '$5,500 - $7,200 / mo',
      rawSalary: 6350,
      tags: ['Go', 'gRPC', 'Kafka', 'ClickHouse', 'Redis'],
      matchScore: '97% Match',
      verifiedScore: '9.7',
      date: '3 часа назад'
    },
    {
      id: 6,
      title: 'Fullstack AI Engineer (Python + React)',
      company: 'Neural Labs',
      companyLogo: 'NL',
      category: 'frontend',
      salary: '$4,800 - $6,200 / mo',
      rawSalary: 5500,
      tags: ['Python', 'LangChain', 'React', 'Tailwind', 'VectorDB'],
      matchScore: '96% Match',
      verifiedScore: '9.6',
      date: '4 часа назад'
    }
  ];

  const CANDIDATES_DATA = [
    {
      id: 101,
      name: 'Алексей М.',
      title: 'Senior Python & FastAPI Architect',
      experience: '6+ лет опыта',
      grade: 'senior',
      salary: 'от $5,000 / мес',
      rawSalary: 5000,
      location: 'Remote (CIS / Worldwide)',
      status: '🔥 В активном поиске',
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes', 'AsyncIO'],
      matchScore: '98% AI Match',
      verifiedScore: '9.8 / 10',
      lastActive: '5 мин назад',
      avatarGradient: 'linear-gradient(135deg, #FF7A00, #FF3D00)',
      initials: 'AM',
      isRemote: true,
      summary: 'Архитектор высоконагруженных бэкенд-систем. Опыт построения microservices на FastAPI и gRPC с очередями Kafka и кешированием Redis. Успешно перевел монолит на 40+ микросервисов.'
    },
    {
      id: 102,
      name: 'Елена К.',
      title: 'Lead Frontend Engineer (React / Next.js)',
      experience: '8+ лет опыта',
      grade: 'senior',
      salary: 'от $5,500 / мес',
      rawSalary: 5500,
      location: 'Remote / Москва (Гибрид)',
      status: '💼 Открыта к офферам',
      tags: ['React', 'Next.js 14', 'TypeScript', 'Tailwind', 'Zustand', 'GraphQL'],
      matchScore: '97% AI Match',
      verifiedScore: '9.7 / 10',
      lastActive: '12 мин назад',
      avatarGradient: 'linear-gradient(135deg, #A855F7, #6366F1)',
      initials: 'EK',
      isRemote: true,
      summary: 'Tech Lead фронтенд команды из 8 инженеров. Специализируется на SSR/SSG оптимизации, Design Systems и микрофронтендах. Создала UI-библиотеку на 100+ компонентов.'
    },
    {
      id: 103,
      name: 'Дмитрий В.',
      title: 'DevOps & Site Reliability Architect',
      experience: '7+ лет опыта',
      grade: 'senior',
      salary: 'от $6,500 / мес',
      rawSalary: 6500,
      location: 'Remote (Worldwide)',
      status: '⚡ Готов к выходу за 3 дня',
      tags: ['Kubernetes', 'Terraform', 'AWS', 'Ansible', 'Prometheus', 'Helm'],
      matchScore: '99% AI Match',
      verifiedScore: '9.9 / 10',
      lastActive: '30 мин назад',
      avatarGradient: 'linear-gradient(135deg, #06B6D4, #3B82F6)',
      initials: 'DV',
      isRemote: true,
      summary: 'SRE-инженер с опытом проектирования fault-tolerant инфраструктуры под 100k+ RPS. Настройка GitOps (ArgoCD), Terraform модулей и Zero-Downtime деплоев.'
    },
    {
      id: 104,
      name: 'Максим С.',
      title: 'Go / Golang High-Load Backend Dev',
      experience: '4+ года опыта',
      grade: 'middle',
      salary: 'от $4,200 / мес',
      rawSalary: 4200,
      location: 'Remote / СПб',
      status: '🔥 В активном поиске',
      tags: ['Go', 'gRPC', 'Kafka', 'ClickHouse', 'PostgreSQL', 'Docker'],
      matchScore: '95% AI Match',
      verifiedScore: '9.4 / 10',
      lastActive: '1 час назад',
      avatarGradient: 'linear-gradient(135deg, #10B981, #059669)',
      initials: 'MS',
      isRemote: true,
      summary: 'Разработчик высоконагруженных финансовых сервисов на Go. Проектирование event-driven архитектуры с обработкой 50,000 транзакций в секунду.'
    },
    {
      id: 105,
      name: 'Анна П.',
      title: 'Junior QA Automation Engineer (Python)',
      experience: '1.5 года опыта',
      grade: 'junior',
      salary: 'от $1,500 / мес',
      rawSalary: 1500,
      location: 'Remote (CIS)',
      status: '💼 Ищет стажировку / Джун роль',
      tags: ['Python', 'PyTest', 'Playwright', 'Postman', 'Git', 'Allure'],
      matchScore: '92% AI Match',
      verifiedScore: '9.1 / 10',
      lastActive: '2 часа назад',
      avatarGradient: 'linear-gradient(135deg, #EC4899, #8B5CF6)',
      initials: 'AP',
      isRemote: true,
      summary: 'QA Automation специалист. Написала 300+ автотестов API и UI на PyTest + Playwright. Интегрировала прогон тестов в CI/CD GitHub Actions.'
    },
    {
      id: 106,
      name: 'Игорь Р.',
      title: 'Staff Fullstack AI Developer (Python + React)',
      experience: '9+ лет опыта',
      grade: 'senior',
      salary: 'от $7,500 / мес',
      rawSalary: 7500,
      location: 'Remote (Worldwide)',
      status: '⚡ Рассматривает топовые предложения',
      tags: ['Python', 'LangChain', 'LlamaIndex', 'React', 'OpenAI API', 'VectorDB'],
      matchScore: '97% AI Match',
      verifiedScore: '9.8 / 10',
      lastActive: '3 часа назад',
      avatarGradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
      initials: 'IR',
      isRemote: true,
      summary: 'AI-разработчик и исследователь LLM-агентов. Внедрил мульти-агентные пайплайны и RAG-системы в 3 крупнобюджетных SaaS-продуктах.'
    }
  ];

  // State Management
  let currentTargetMode = 'jobs'; // 'jobs' | 'candidates'
  let activeCategory = 'all';
  let searchQuery = '';
  let currentSort = 'relevance';

  const jobsGrid = document.getElementById('jobs-grid');
  const categoryPillsContainer = document.getElementById('category-pills');
  const searchFilterInput = document.getElementById('search-filter');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const switchJobsBtn = document.getElementById('switch-jobs');
  const switchCandidatesBtn = document.getElementById('switch-candidates');
  const radarLiveText = document.getElementById('radar-live-text');
  const radarSortSelect = document.getElementById('radar-sort-select');

  const CATEGORIES_JOBS = [
    { id: 'all', label: 'Все вакансии' },
    { id: 'backend', label: 'Backend & Infra' },
    { id: 'frontend', label: 'Frontend & Mobile' },
    { id: 'qa', label: 'DevOps & QA' },
    { id: 'junior', label: 'Junior & Interns' }
  ];

  const CATEGORIES_CANDIDATES = [
    { id: 'all', label: 'Все соискатели' },
    { id: 'senior', label: 'Senior / Tech Lead' },
    { id: 'middle', label: 'Middle Engineers' },
    { id: 'junior', label: 'Junior / Interns' },
    { id: 'remote', label: 'Только Remote' }
  ];

  function renderCategories() {
    if (!categoryPillsContainer) return;
    categoryPillsContainer.innerHTML = '';
    const cats = currentTargetMode === 'jobs' ? CATEGORIES_JOBS : CATEGORIES_CANDIDATES;
    
    cats.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = `pill-btn ${activeCategory === cat.id ? 'active' : ''}`;
      btn.dataset.cat = cat.id;
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.pill-btn').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = cat.id;
        renderRadarGrid();
      });
      categoryPillsContainer.appendChild(btn);
    });
  }

  function renderRadarGrid() {
    if (!jobsGrid) return;
    jobsGrid.innerHTML = '';

    if (currentTargetMode === 'jobs') {
      renderJobsGrid();
    } else {
      renderCandidatesGrid();
    }
  }

  function renderJobsGrid() {
    let filtered = JOBS_DATA.filter(job => {
      const matchCat = activeCategory === 'all' || job.category === activeCategory;
      const matchSearch = searchQuery === '' || 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });

    if (currentSort === 'salary') {
      filtered.sort((a, b) => b.rawSalary - a.rawSalary);
    } else if (currentSort === 'date') {
      filtered.sort((a, b) => a.id - b.id);
    }

    if (radarLiveText) {
      radarLiveText.innerHTML = `Показано <strong>${filtered.length}</strong> проверенных вакансий для соискателей`;
    }

    if (filtered.length === 0) {
      jobsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 50px 20px; background: var(--bg-card); border: 1px dashed var(--border-light); border-radius: 12px;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 12px; opacity: 0.5;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <div style="font-size: 1.1rem; font-weight: 600; color: #fff; margin-bottom: 4px;">Вакансий по запросу не найдено</div>
          <p style="font-size: 0.9rem;">Попробуйте сбросить фильтр или ввести популярный стек: Python, React, Go, DevOps</p>
        </div>`;
      return;
    }

    filtered.forEach(job => {
      const card = document.createElement('div');
      card.className = 'job-card';
      card.innerHTML = `
        <div>
          <div class="job-card-top">
            <div class="company-badge">
              <div class="company-logo">${job.companyLogo}</div>
              <div class="company-info">
                <h4>${job.company}</h4>
                <span>${job.date}</span>
              </div>
            </div>
            <span class="match-score">${job.matchScore}</span>
          </div>

          <h3 class="job-title">${job.title}</h3>
          <div class="job-salary">${job.salary}</div>

          <div class="job-tags">
            ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>

        <div class="job-footer">
          <span>Synced to @jobyte_jobs</span>
          <button class="btn btn-primary btn-sm apply-btn" data-title="${job.title}" style="padding: 6px 14px; font-size: 0.825rem;">Откликнуться с AI CV</button>
        </div>
      `;
      jobsGrid.appendChild(card);
    });

    document.querySelectorAll('.apply-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const title = e.currentTarget.dataset.title;
        openCvModal(title);
      });
    });
  }

  function renderCandidatesGrid() {
    let filtered = CANDIDATES_DATA.filter(cand => {
      let matchCat = true;
      if (activeCategory === 'senior') matchCat = cand.grade === 'senior';
      else if (activeCategory === 'middle') matchCat = cand.grade === 'middle';
      else if (activeCategory === 'junior') matchCat = cand.grade === 'junior';
      else if (activeCategory === 'remote') matchCat = cand.isRemote === true;

      const matchSearch = searchQuery === '' || 
        cand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cand.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cand.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cand.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });

    if (currentSort === 'salary') {
      filtered.sort((a, b) => b.rawSalary - a.rawSalary);
    } else if (currentSort === 'date') {
      filtered.sort((a, b) => a.id - b.id);
    }

    if (radarLiveText) {
      radarLiveText.innerHTML = `Показано <strong>${filtered.length}</strong> профилей соискателей в базе резюме для компаний`;
    }

    if (filtered.length === 0) {
      jobsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 50px 20px; background: var(--bg-card); border: 1px dashed var(--border-light); border-radius: 12px;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 12px; opacity: 0.5;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          <div style="font-size: 1.1rem; font-weight: 600; color: #fff; margin-bottom: 4px;">Соискателей не найдено</div>
          <p style="font-size: 0.9rem;">Попробуйте выбрать другой грейд или очистить поиск по технологиям</p>
        </div>`;
      return;
    }

    filtered.forEach(cand => {
      const card = document.createElement('div');
      card.className = 'candidate-card';
      card.innerHTML = `
        <div>
          <div class="candidate-card-top">
            <div class="candidate-profile-badge">
              <div class="candidate-avatar" style="background: ${cand.avatarGradient}">${cand.initials}</div>
              <div class="candidate-meta">
                <div class="candidate-name-row">
                  <h4>${cand.name}</h4>
                  <span class="candidate-verified-pill">⭐ ${cand.verifiedScore}</span>
                </div>
                <span class="candidate-last-active">${cand.lastActive}</span>
              </div>
            </div>
            <span class="candidate-status-tag">${cand.status}</span>
          </div>

          <h3 class="candidate-role-title">${cand.title}</h3>
          
          <div class="candidate-info-row">
            <span class="candidate-exp-badge">${cand.experience}</span>
            <span class="candidate-salary-badge">${cand.salary}</span>
          </div>

          <p class="candidate-summary-snippet">${cand.summary}</p>

          <div class="job-tags" style="margin-top: 12px;">
            ${cand.tags.map(tag => `<span class="tag tag-purple">${tag}</span>`).join('')}
          </div>
        </div>

        <div class="candidate-card-footer">
          <button class="btn btn-secondary btn-sm view-candidate-btn" data-id="${cand.id}">AI-Резюме</button>
          <button class="btn btn-primary btn-sm invite-candidate-btn" data-id="${cand.id}" data-name="${cand.name}" data-role="${cand.title}">Пригласить</button>
        </div>
      `;
      jobsGrid.appendChild(card);
    });

    document.querySelectorAll('.view-candidate-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id, 10);
        const cand = CANDIDATES_DATA.find(c => c.id === id);
        if (cand) openCandidateModal(cand);
      });
    });

    document.querySelectorAll('.invite-candidate-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id, 10);
        const cand = CANDIDATES_DATA.find(c => c.id === id);
        if (cand) openInviteModal(cand);
      });
    });
  }

  // Switcher Handlers
  function setTargetMode(mode) {
    currentTargetMode = mode;
    activeCategory = 'all';
    searchQuery = '';
    if (searchFilterInput) {
      searchFilterInput.value = '';
      if (mode === 'jobs') {
        searchFilterInput.placeholder = 'Поиск вакансий по стеку или должности (Python, React, DevOps)...';
      } else {
        searchFilterInput.placeholder = 'Поиск соискателей по стеку, роли и опыту (Senior Backend, Lead React, Golang)...';
      }
    }
    if (searchClearBtn) searchClearBtn.style.display = 'none';

    if (switchJobsBtn && switchCandidatesBtn) {
      if (mode === 'jobs') {
        switchJobsBtn.classList.add('active');
        switchCandidatesBtn.classList.remove('active');
      } else {
        switchCandidatesBtn.classList.add('active');
        switchJobsBtn.classList.remove('active');
      }
    }

    renderCategories();
    renderRadarGrid();
  }

  if (switchJobsBtn) switchJobsBtn.addEventListener('click', () => setTargetMode('jobs'));
  if (switchCandidatesBtn) switchCandidatesBtn.addEventListener('click', () => setTargetMode('candidates'));

  // Header Nav & Hero CTA links
  const navLinkJobs = document.getElementById('nav-link-jobs');
  const navLinkCandidates = document.getElementById('nav-link-candidates');
  const heroCtaJobs = document.getElementById('hero-cta-search-jobs');
  const heroCtaCandidates = document.getElementById('hero-cta-search-candidates');

  if (navLinkJobs) navLinkJobs.addEventListener('click', () => setTargetMode('jobs'));
  if (navLinkCandidates) navLinkCandidates.addEventListener('click', () => setTargetMode('candidates'));
  if (heroCtaJobs) heroCtaJobs.addEventListener('click', () => setTargetMode('jobs'));
  if (heroCtaCandidates) heroCtaCandidates.addEventListener('click', () => setTargetMode('candidates'));

  if (searchFilterInput) {
    searchFilterInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (searchClearBtn) searchClearBtn.style.display = searchQuery.length > 0 ? 'block' : 'none';
      renderRadarGrid();
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      if (searchFilterInput) searchFilterInput.value = '';
      searchQuery = '';
      searchClearBtn.style.display = 'none';
      renderRadarGrid();
    });
  }

  if (radarSortSelect) {
    radarSortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderRadarGrid();
    });
  }

  // Candidate Modal Logic
  const candidateModal = document.getElementById('candidate-modal');
  const candidateModalClose = document.getElementById('candidate-modal-close');
  const candidateModalCloseBtn = document.getElementById('candidate-modal-close-btn');
  const candidateModalInviteBtn = document.getElementById('candidate-modal-invite-btn');
  const modalCandidateHeader = document.getElementById('modal-candidate-header');
  const modalCandidateBody = document.getElementById('modal-candidate-body');
  let selectedCandidateForInvite = null;

  function openCandidateModal(cand) {
    selectedCandidateForInvite = cand;
    if (modalCandidateHeader) {
      modalCandidateHeader.innerHTML = `
        <div style="display: flex; align-items: center; gap: 16px;">
          <div class="candidate-avatar" style="width: 54px; height: 54px; font-size: 1.25rem; background: ${cand.avatarGradient}">${cand.initials}</div>
          <div>
            <h3 style="font-size: 1.35rem; font-weight: 800; color: #fff;">${cand.name}</h3>
            <p style="color: var(--brand-cyan); font-weight: 600; font-size: 0.925rem;">${cand.title}</p>
          </div>
        </div>
        <span class="candidate-status-tag" style="background: rgba(255, 122, 0, 0.12); color: #FF7A00; border: 1px solid rgba(255, 122, 0, 0.3); padding: 4px 12px; border-radius: 9999px; font-size: 0.8rem; font-weight: 700;">${cand.status}</span>
      `;
    }

    if (modalCandidateBody) {
      modalCandidateBody.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 20px; background: rgba(255,255,255,0.02); padding: 14px; border-radius: 10px; border: 1px solid var(--border-light);">
          <div><span style="color: var(--text-muted); font-size: 0.775rem; display: block; text-transform: uppercase; letter-spacing: 0.05em;">Опыт работы:</span><strong style="color: #fff; font-size: 0.95rem;">${cand.experience}</strong></div>
          <div><span style="color: var(--text-muted); font-size: 0.775rem; display: block; text-transform: uppercase; letter-spacing: 0.05em;">Ожидаемая вилка:</span><strong style="color: var(--brand-orange-light); font-size: 0.95rem;">${cand.salary}</strong></div>
          <div><span style="color: var(--text-muted); font-size: 0.775rem; display: block; text-transform: uppercase; letter-spacing: 0.05em;">Локация & Режим:</span><strong style="color: #fff; font-size: 0.95rem;">${cand.location}</strong></div>
          <div><span style="color: var(--text-muted); font-size: 0.775rem; display: block; text-transform: uppercase; letter-spacing: 0.05em;">AI Индекс соответствия:</span><strong style="color: #10B981; font-size: 0.95rem;">⭐ ${cand.verifiedScore}</strong></div>
        </div>

        <h4 style="font-size: 1rem; font-weight: 700; color: #fff; margin-bottom: 8px;">Саммари профиля & Опыт</h4>
        <p style="color: var(--text-secondary); font-size: 0.925rem; line-height: 1.6; margin-bottom: 20px;">${cand.summary}</p>

        <h4 style="font-size: 1rem; font-weight: 700; color: #fff; margin-bottom: 10px;">Проверенный стек технологий</h4>
        <div class="job-tags" style="margin-bottom: 20px;">
          ${cand.tags.map(tag => `<span class="tag tag-purple" style="padding: 6px 14px; font-size: 0.85rem;">${tag}</span>`).join('')}
        </div>

        <div style="background: var(--bg-code); padding: 14px; border-radius: 10px; border: 1px solid var(--border-light); font-family: var(--font-mono); font-size: 0.825rem; color: #CBD5E1;">
          <div style="color: var(--brand-cyan); font-weight: 700; margin-bottom: 4px;">// Jobyte Verified Skill Matrix</div>
          <div>{ "candidate_id": "${cand.id}", "verified_status": "active_talent", "match_confidence": "${cand.matchScore}" }</div>
        </div>
      `;
    }

    if (candidateModal) candidateModal.classList.add('active');
  }

  function closeCandidateModal() {
    if (candidateModal) candidateModal.classList.remove('active');
  }

  if (candidateModalClose) candidateModalClose.addEventListener('click', closeCandidateModal);
  if (candidateModalCloseBtn) candidateModalCloseBtn.addEventListener('click', closeCandidateModal);
  if (candidateModal) {
    candidateModal.addEventListener('click', (e) => {
      if (e.target === candidateModal) closeCandidateModal();
    });
  }

  if (candidateModalInviteBtn) {
    candidateModalInviteBtn.addEventListener('click', () => {
      closeCandidateModal();
      if (selectedCandidateForInvite) {
        openInviteModal(selectedCandidateForInvite);
      }
    });
  }

  // Recruiter Invite Modal Logic
  const inviteModal = document.getElementById('invite-modal');
  const inviteModalClose = document.getElementById('invite-modal-close');
  const inviteCandidateSubtitle = document.getElementById('invite-candidate-subtitle');
  const inviteRoleSalary = document.getElementById('invite-role-salary');
  const inviteSubmitBtn = document.getElementById('invite-submit-btn');

  function openInviteModal(cand) {
    if (inviteCandidateSubtitle) {
      inviteCandidateSubtitle.textContent = `Приглашение для соискателя: ${cand.name} (${cand.title})`;
    }
    if (inviteRoleSalary) {
      inviteRoleSalary.value = `${cand.title} (${cand.salary})`;
    }
    if (inviteModal) inviteModal.classList.add('active');
  }

  function closeInviteModal() {
    if (inviteModal) inviteModal.classList.remove('active');
  }

  if (inviteModalClose) inviteModalClose.addEventListener('click', closeInviteModal);
  if (inviteModal) {
    inviteModal.addEventListener('click', (e) => {
      if (e.target === inviteModal) closeInviteModal();
    });
  }

  if (inviteSubmitBtn) {
    inviteSubmitBtn.addEventListener('click', () => {
      closeInviteModal();
      showToast('⚡ Приглашение успешно отправлено соискателю через Telegram Mesh!');
    });
  }

  // --------------------------------------------------------------------------
  // PRICING TOGGLE SWITCH
  // --------------------------------------------------------------------------
  const pricingToggleSwitch = document.getElementById('pricing-toggle-switch');
  const pricePro = document.getElementById('price-pro');
  const priceEnterprise = document.getElementById('price-enterprise');
  let isAnnual = false;

  if (pricingToggleSwitch) {
    pricingToggleSwitch.addEventListener('click', () => {
      isAnnual = !isAnnual;
      pricingToggleSwitch.classList.toggle('active', isAnnual);
      if (isAnnual) {
        if (pricePro) pricePro.innerHTML = '$23 <span>/ mo</span>';
        if (priceEnterprise) priceEnterprise.innerHTML = '$119 <span>/ mo</span>';
        showToast('Annual billing activated (20% discount applied!) 🎉');
      } else {
        if (pricePro) pricePro.innerHTML = '$29 <span>/ mo</span>';
        if (priceEnterprise) priceEnterprise.innerHTML = '$149 <span>/ mo</span>';
      }
    });
  }

  // --------------------------------------------------------------------------
  // FAQ ACCORDION
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        item.classList.toggle('open');
      });
    }
  });

  // --------------------------------------------------------------------------
  // CV CHECK MODAL HANDLERS
  // --------------------------------------------------------------------------
  const cvModal = document.getElementById('cv-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const heroCtaCv = document.getElementById('hero-cta-cv');
  const modalSubmitCv = document.getElementById('modal-submit-cv');

  function openCvModal(targetRole = '') {
    if (cvModal) cvModal.classList.add('active');
    const input = document.getElementById('cv-text-input');
    if (input && targetRole) {
      input.placeholder = `Evaluating CV match for role: ${targetRole}...`;
    }
  }

  function closeCvModal() {
    if (cvModal) cvModal.classList.remove('active');
  }

  if (heroCtaCv) heroCtaCv.addEventListener('click', () => openCvModal());
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCvModal);
  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) closeCvModal();
    });
  }

  if (modalSubmitCv) {
    modalSubmitCv.addEventListener('click', () => {
      closeCvModal();
      showToast('AI CV-Check complete! 98.4% match confidence score recorded.');
    });
  }

  // Navbar scroll background effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // Initialize Dual Radar Engine
  renderCategories();
  renderRadarGrid();
});
