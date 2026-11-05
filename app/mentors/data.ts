export interface Mentor {
  id: string
  name: string
  role: string
  company: string
  companyLogo?: string
  avatar: string
  rating: number
  reviewsCount: number
  menteesCount: number
  price: string
  priceNumber: number
  category: "all" | "backend" | "frontend" | "product" | "design" | "devops" | "mobile" | "ai" | "career"
  categoryLabel: string
  tags: string[]
  badge?: {
    text: string
    variant: "accent" | "purple" | "yellow" | "hot" | "secondary"
  }
  bio: string
  achievements: string[]
  experienceYears?: number
  isOnline?: boolean
  services: {
    title: string
    description: string
    duration: string
    price: string
  }[]
}

export const MENTOR_CATEGORIES = [
  { id: "all", label: "Все направления", count: 33 },
  { id: "backend", label: "Backend & Highload", count: 9 },
  { id: "frontend", label: "Frontend & Architecture", count: 6 },
  { id: "product", label: "Product Management", count: 5 },
  { id: "design", label: "UI/UX & Product Design", count: 4 },
  { id: "devops", label: "DevOps & Cloud SRE", count: 3 },
  { id: "ai", label: "AI / ML & LLMs", count: 3 },
  { id: "career", label: "Карьерный трекинг & Офферы", count: 3 },
]

export const MENTORS_DATA: Mentor[] = [
  {
    id: "elena-karpova",
    name: "Карпова Елена",
    role: "Staff Engineering Lead",
    company: "FAANG / ex-Яндекс",
    avatar: "/assets/406bd.png",
    rating: 5.0,
    reviewsCount: 84,
    menteesCount: 156,
    price: "7 500 ₽",
    priceNumber: 7500,
    category: "career",
    categoryLabel: "Карьера & FAANG",
    tags: ["FAANG", "Mock-интервью", "System Design", "Soft Skills", "Релокация", "Английский"],
    badge: {
      text: "🔥 150+ офферов в бигтех",
      variant: "accent",
    },
    bio: "Помогла более 150 кандидатам успешно пройти технические и поведенческие интервью в FAANG (Meta, Google, Amazon) и европейский бигтех. Специализируюсь на упаковке опыта и сложных переговорах по зарплате.",
    achievements: [
      "156 подтвержденных офферов в международные компании",
      "Средний рост вилки подопечных: +45% к текущей ставке",
      "Автор методики деконструкции Behavioral & Leadership Principles интервью",
    ],
    services: [
      {
        title: "Mock Interview (FAANG / BigTech)",
        description: "Полная симуляция реального технического или поведенческого собеседования с подробным скорингом и разбором ошибок.",
        duration: "75 минут",
        price: "7 500 ₽",
      },
      {
        title: "Стратегия выхода на международный рынок",
        description: "Аудит LinkedIn, резюме под ATS-сканеры, стратегия холодного аутрича к нанимающим менеджерам.",
        duration: "60 минут",
        price: "6 500 ₽",
      },
    ],
  },
  {
    id: "mariya-lidina",
    name: "Лидина Мария",
    role: "Head of Product Design",
    company: "VK / ex-Тинькофф",
    avatar: "/assets/da9a7.png",
    rating: 5.0,
    reviewsCount: 62,
    menteesCount: 112,
    price: "5 500 ₽",
    priceNumber: 5500,
    category: "design",
    categoryLabel: "UI/UX & Design",
    tags: ["Figma", "Design Systems", "Product Design", "Портфолио-ревью", "UX Research", "CJM"],
    badge: {
      text: "⭐ Топ-ментор по дизайну",
      variant: "purple",
    },
    bio: "Руковожу продуктовым дизайном в экосистеме VK. Автор методик по подготовке портфолио, которое продает вас за 30 секунд. Учу мыслить метриками и бизнес-результатом, а не только пикселями.",
    achievements: [
      "Спроектировала и внедрила Design System для 40M+ пользователей",
      "Подготовила более 100 дизайнеров к переходу на грейды Senior и Lead",
      "Спикер Design Weekend и Dprofile Conf",
    ],
    services: [
      {
        title: "Глубокое портфолио-ревью",
        description: "Анализ кейсов, сторителлинга и визуальной подачи. Устранение слабых мест и адаптация под целевые студии/продукты.",
        duration: "60 минут",
        price: "5 500 ₽",
      },
      {
        title: "Подготовка к Design Challenge & Белой Доске",
        description: "Практика решения дизайн-тестовых в реальном времени с фокусом на UX-архитектуру.",
        duration: "90 минут",
        price: "7 000 ₽",
      },
    ],
  },
  {
    id: "artem-ivanov",
    name: "Иванов Артем",
    role: "Principal Go Architect",
    company: "Т-Банк",
    avatar: "/assets/5eee9.png",
    rating: 5.0,
    reviewsCount: 78,
    menteesCount: 134,
    price: "6 900 ₽",
    priceNumber: 6900,
    category: "backend",
    categoryLabel: "Backend & Highload",
    tags: ["Go", "Distributed Systems", "PostgreSQL", "Kafka", "System Design", "Highload"],
    badge: {
      text: "⚡ Highload 100k+ RPS",
      variant: "accent",
    },
    bio: "Архитектор финтех-платформы биллинга с нагрузкой свыше 120 000 RPS. Помогаю Middle и Senior разработчикам прокачать System Design, понимание Concurrency, баз данных и закрывать офферы от 450 000 ₽.",
    achievements: [
      "10+ лет в распределенных системах и финтехе",
      "Помог 85+ инженерам закрыть офферы уровня Senior Go в Т-Банк, Авито, Ozon",
      "Регулярный спикер Golang Conf и HighLoad++",
    ],
    services: [
      {
        title: "System Design Mock Interview",
        description: "Реальная сессия проектирования распределенной системы масштаба Twitter/Uber с разбором узких мест и компромиссов.",
        duration: "90 минут",
        price: "6 900 ₽",
      },
      {
        title: "Архитектурный аудит и код-ревью проекта",
        description: "Разбор вашего пет-проекта или боевых кейсов, рекомендации по паттернам отказоустойчивости.",
        duration: "60 минут",
        price: "5 500 ₽",
      },
    ],
  },
  {
    id: "dmitry-volkov",
    name: "Волков Дмитрий",
    role: "Chief Product Officer (CPO)",
    company: "Авито / ex-Яндекс Маркет",
    avatar: "/assets/62b76.png",
    rating: 4.9,
    reviewsCount: 45,
    menteesCount: 88,
    price: "8 900 ₽",
    priceNumber: 8900,
    category: "product",
    categoryLabel: "Product Management",
    tags: ["Product Strategy", "Unit Economics", "A/B Testing", "CPO", "PLG", "Монетизация"],
    badge: {
      text: "💼 CPO Практик",
      variant: "yellow",
    },
    bio: "Управлял продуктовыми кластерами с GMV более 100 млрд рублей. Обучаю продакт-менеджеров продуктовой интуиции, расчету юнит-экономики, продуктовой стратегии и защите роадмапа перед советом директоров.",
    achievements: [
      "Масштабировал 3 продукта от стадии MVP до мультимиллиардной выручки",
      "Ментор 40+ Head of Product и Senior PM в топовых технологических компаниях",
    ],
    services: [
      {
        title: "Разбор продуктового кейса и стратегии",
        description: "Анализ метрик, поиск точек кратного роста монетизации и структурирование роадмапа.",
        duration: "60 минут",
        price: "8 900 ₽",
      },
      {
        title: "Подготовка к интервью на CPO / Lead PM",
        description: "Проработка кейсов на продуктовую стратегию, оценку рынков и лидерские компетенции.",
        duration: "90 минут",
        price: "11 500 ₽",
      },
    ],
  },
  {
    id: "konstantin-morozov",
    name: "Морозов Константин",
    role: "Staff Frontend Architect",
    company: "Яндекс",
    avatar: "/assets/9ff3d.png",
    rating: 5.0,
    reviewsCount: 56,
    menteesCount: 97,
    price: "6 000 ₽",
    priceNumber: 6000,
    category: "frontend",
    categoryLabel: "Frontend Architecture",
    tags: ["React 19", "Next.js", "TypeScript", "Microfrontends", "Performance", "Web Vitals"],
    badge: {
      text: "⚡ Core Web Vitals 99+",
      variant: "accent",
    },
    bio: "Ведущий архитектор фронтенд-инфраструктуры в Яндексе. Эксперт по React Compiler, Server Components, SSR/SSG оптимизации и ускорению рендеринга высоконагруженных веб-сервисов.",
    achievements: [
      "Оптимизировал FCP и LCP для главной страницы с 60 млн пользователей в день",
      "Автор популярного открытого фреймворка микрофронтендов",
      "Подготовил десятки инженеров к прохождению секции Frontend Architecture",
    ],
    services: [
      {
        title: "Frontend Architecture & Coding Mock",
        description: "Проектирование сложного клиентского приложения (State Management, кэширование, offline-first, безопасность).",
        duration: "75 минут",
        price: "6 000 ₽",
      },
      {
        title: "Аудит производительности и Web Vitals",
        description: "Поиск утечек памяти, устранение тяжелых ререндеров, оптимизация бандла и загрузки скриптов.",
        duration: "60 минут",
        price: "5 500 ₽",
      },
    ],
  },
  {
    id: "sergey-grigoriev",
    name: "Григорьев Сергей",
    role: "Head of Infrastructure & SRE",
    company: "Ozon Tech",
    avatar: "/assets/da9a7.png",
    rating: 4.9,
    reviewsCount: 39,
    menteesCount: 71,
    price: "7 000 ₽",
    priceNumber: 7000,
    category: "devops",
    categoryLabel: "DevOps & SRE",
    tags: ["Kubernetes", "Terraform", "CI/CD", "Observability", "Prometheus", "Chaos Eng"],
    badge: {
      text: "🛡️ 99.999% SLA",
      variant: "secondary",
    },
    bio: "Руковожу SRE-платформой в одном из крупнейших маркетплейсов Европы. Специализируюсь на отказоустойчивости кластеров Kubernetes, FinOps (оптимизации облачных счетов) и построении платформенных команд.",
    achievements: [
      "Управление кластером из 15 000+ подов без простоев в Black Friday",
      "Сократил инфраструктурные затраты компании на 35 млн рублей в год",
    ],
    services: [
      {
        title: "SRE & DevOps Mock Interview",
        description: "Разбор инцидентов, траблшутинг в Kubernetes, вопросы по сетям, Linux kernel и надежности систем.",
        duration: "80 минут",
        price: "7 000 ₽",
      },
    ],
  },
  {
    id: "anna-kuznetsova",
    name: "Кузнецова Анна",
    role: "Lead AI/ML Research Scientist",
    company: "Сбер AI Lab / ex-Сколтех",
    avatar: "/assets/406bd.png",
    rating: 5.0,
    reviewsCount: 31,
    menteesCount: 64,
    price: "8 000 ₽",
    priceNumber: 8000,
    category: "ai",
    categoryLabel: "AI & Data Science",
    tags: ["LLM", "RAG", "PyTorch", "Fine-Tuning", "Agentic AI", "NLP", "LangChain"],
    badge: {
      text: "🤖 LLM & Agents Expert",
      variant: "purple",
    },
    bio: "Занимаюсь разработкой агентных ИИ-систем и файнтюнингом больших языковых моделей. Консультирую по переходу в AI-инженерию из классического бэкенда и подготовке к исследовательским собеседованиям.",
    achievements: [
      "Автор 6 научных публикаций на ведущих международных конференциях (NeurIPS, EMNLP)",
      "Разработка корпоративной RAG-системы с обработкой миллионов запросов",
    ],
    services: [
      {
        title: "ML System Design & RAG архитектура",
        description: "Проектирование производственных пайплайнов на базе LLM, векторизации и умного поиска.",
        duration: "75 минут",
        price: "8 000 ₽",
      },
    ],
  },
  {
    id: "mihail-smirnov",
    name: "Смирнов Михаил",
    role: "Senior Tech Career Strategist",
    company: "Jobyte Career Hub / ex-HRD",
    avatar: "/assets/5eee9.png",
    rating: 5.0,
    reviewsCount: 94,
    menteesCount: 210,
    price: "4 900 ₽",
    priceNumber: 4900,
    category: "career",
    categoryLabel: "Карьерный трекинг & Офферы",
    tags: ["Зарплатные переговоры", "Резюме под ATS", "Свитчинг", "HeadHunter", "Оффер +50%"],
    badge: {
      text: "💰 +30–50% к офферу",
      variant: "accent",
    },
    bio: "Бывший HR-директор продуктовых IT-компаний. Знаю всю изнанку нанимающих комиссий, грейдинга и зарплатных фондов. Учу кандидатов не соглашаться на первую вилку и выбивать топовые компенсации и sign-on бонусы.",
    achievements: [
      "Помог подопечным суммарно заработать более 85 млн рублей на разнице в офферах",
      "Рекордный кейс: повышение предложения от работодателя с 280k до 420k ₽ за счет правильного контр-оффера",
    ],
    services: [
      {
        title: "Торги по офферу и стратегия переговоров",
        description: "Анализ полученного предложения, формулирование контр-оффера, аргументация ценности.",
        duration: "50 минут",
        price: "4 900 ₽",
      },
      {
        title: "Полная переупаковка резюме под ключ",
        description: "Аудит опыта, подгонка под ATS-фильтры, акцентирование измеримых бизнес-результатов.",
        duration: "60 минут",
        price: "4 500 ₽",
      },
    ],
  },
]
