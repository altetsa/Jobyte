export interface Mentor {
  id: string
  name: string
  role: string
  specialization: string
  specializationLabel: string
  location: string
  company: string
  companyLogos: string[]
  avatar: string
  rating: number
  reviewsCount: number
  menteesCount: number
  price: string
  priceNumber: number
  priceZoom: string
  tags: string[]
  badge?: {
    text: string
    variant: "accent" | "purple" | "yellow" | "hot" | "secondary"
  }
  bio: string
  helpList: string[]
  cases?: {
    label: string
    url: string
  }[]
  achievements?: string[]
  experienceYears?: number
  isOnline?: boolean
  services: {
    title: string
    description: string
    duration: string
    price: string
  }[]
}

export const MENTOR_SPECIALIZATIONS = [
  { id: "all", label: "Все", count: 82 },
  { id: "dev", label: "Разработка", count: "20+" },
  { id: "qa", label: "Тестирование", count: "20+" },
  { id: "admin", label: "Администрирование", count: "20+" },
  { id: "analytics", label: "Аналитика", count: "20+" },
  { id: "hr", label: "HR", count: "20+" },
  { id: "design", label: "Дизайн", count: "20+" },
  { id: "management", label: "Менеджмент", count: "20+" },
  { id: "marketing", label: "Маркетинг", count: "20+" },
  { id: "content", label: "Контент", count: "20+" },
  { id: "sales", label: "Продажи", count: "20+" },
]

export const MENTORS_DATA: Mentor[] = [
  {
    id: "elena-karpova",
    name: "Карпова Елена",
    role: "Project manager",
    specialization: "management",
    specializationLabel: "Менеджмент",
    location: "Москва",
    company: "VK / Альфа-Банк",
    companyLogos: [
      "/assets/logos/vk.svg",
      "/assets/logos/alfa.svg",
      "/assets/logos/bcs.svg",
      "/assets/logos/tbank.svg",
    ],
    avatar: "/assets/406bd.png",
    rating: 5.0,
    reviewsCount: 84,
    menteesCount: 156,
    price: "3 000 ₽",
    priceNumber: 3000,
    priceZoom: "3 000 ₽ / час занятия в Zoom",
    tags: ["Project manager", "Designer", "Москва"],
    badge: {
      text: "🔥 150+ подопечных",
      variant: "accent",
    },
    bio: "Креативный дизайнер 10 лет и арт-директор > 2 лет. Образование СПбГУ Графический дизайн, Институт Печати художник-дизайнер. Разработала собственную программу обучения основам концептуального дизайна. Преподаю дизайн более 3 лет. Имею обширный опыт работы — как ин-хаус, так и в агентствах, работала с зарубежными заказчиками, руководила самыми различными проектами.",
    helpList: [
      "Расскажу, как быть классным продактом: что нужно знать, чтобы им быть",
      "Расскажу как создавать и пользоваться таск-трекерами Jira/ GitHub",
      "Расскажу, как настроить процесс от получения требований от конечного пользователя до вывода фичи на Prod",
      "Научу общаться с крутыми разработчиками",
      "Научу планировать свое время и время коллег",
      "Научу Work-Life balance",
      "Научу, что делать, если хочешь уволиться",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://jobyte.ru" },
    ],
    isOnline: true,
    services: [
      {
        title: "1:1 Менторская сессия в Zoom",
        description: "Разбор задач, процессов, настройка трекеров, аудит карьерной траектории и портфолио.",
        duration: "60 минут",
        price: "3 000 ₽",
      },
      {
        title: "Подготовка к собеседованию на PM",
        description: "Мок-интервью, разбор кейсов продуктового менеджмента и коммуникации.",
        duration: "75 минут",
        price: "3 500 ₽",
      },
    ],
  },
  {
    id: "mariya-lidina",
    name: "Лидина Мария",
    role: "Head of Product Design",
    specialization: "design",
    specializationLabel: "Дизайн",
    location: "Санкт-Петербург",
    company: "VK / ex-Тинькофф",
    companyLogos: [
      "/assets/logos/vk.svg",
      "/assets/logos/tbank.svg",
      "/assets/logos/ozon.svg",
    ],
    avatar: "/assets/da9a7.png",
    rating: 5.0,
    reviewsCount: 62,
    menteesCount: 112,
    price: "4 000 ₽",
    priceNumber: 4000,
    priceZoom: "4 000 ₽ / час занятия в Zoom",
    tags: ["Product Design", "Design Systems", "Санкт-Петербург"],
    badge: {
      text: "⭐ Топ-ментор по дизайну",
      variant: "purple",
    },
    bio: "Руковожу продуктовым дизайном в экосистеме VK. Автор методик по подготовке дизайн-портфолио, которое продает вас за 30 секунд. Учу мыслить метриками и бизнес-результатом, а не только пикселями.",
    helpList: [
      "Проведу глубокое ревью дизайн-портфолио и устраню слабые места",
      "Помогу подготовиться к Design Challenge и лайв-сессии на Whiteboard",
      "Научу проектировать масштабируемые Design Systems в Figma",
      "Помогу с переходом на грейды Senior и Lead Product Designer",
      "Научу говорить с бизнесом и стейкхолдерами на языке цифр и метрик",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://jobyte.ru" },
    ],
    isOnline: true,
    services: [
      {
        title: "Глубокое портфолио-ревью",
        description: "Анализ кейсов, сторителлинга и визуальной подачи под целевые компании.",
        duration: "60 минут",
        price: "4 000 ₽",
      },
    ],
  },
  {
    id: "artem-ivanov",
    name: "Иванов Артем",
    role: "Principal Go Architect",
    specialization: "dev",
    specializationLabel: "Разработка",
    location: "Москва",
    company: "Т-Банк",
    companyLogos: [
      "/assets/logos/tbank.svg",
      "/assets/logos/avito.svg",
      "/assets/logos/sber.svg",
    ],
    avatar: "/assets/5eee9.png",
    rating: 5.0,
    reviewsCount: 78,
    menteesCount: 134,
    price: "5 500 ₽",
    priceNumber: 5500,
    priceZoom: "5 500 ₽ / час занятия в Zoom",
    tags: ["Go", "System Design", "Москва"],
    badge: {
      text: "⚡ Highload 100k+ RPS",
      variant: "accent",
    },
    bio: "Архитектор финтех-платформы биллинга с нагрузкой свыше 120 000 RPS. Помогаю Middle и Senior разработчикам прокачать System Design, понимание Concurrency, баз данных и закрывать офферы от 450 000 ₽.",
    helpList: [
      "Проведу реальное System Design Mock Interview масштаба Twitter или Uber",
      "Разберу ошибки в понимании Concurrency, каналов и памяти в Go",
      "Помогу оптимизировать архитектуру распределенной базы данных",
      "Подготовлю к сложным секциям архитектуры в бигтех",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://github.com" },
    ],
    isOnline: true,
    services: [
      {
        title: "System Design Mock Interview",
        description: "Реальная сессия проектирования распределенной системы с подробным скорингом.",
        duration: "90 минут",
        price: "5 500 ₽",
      },
    ],
  },
  {
    id: "dmitry-volkov",
    name: "Волков Дмитрий",
    role: "Chief Product Officer (CPO)",
    specialization: "management",
    specializationLabel: "Менеджмент",
    location: "Москва",
    company: "Авито / ex-Яндекс",
    companyLogos: [
      "/assets/logos/avito.svg",
      "/assets/logos/yandex.svg",
      "/assets/logos/ozon.svg",
    ],
    avatar: "/assets/62b76.png",
    rating: 4.9,
    reviewsCount: 45,
    menteesCount: 88,
    price: "6 000 ₽",
    priceNumber: 6000,
    priceZoom: "6 000 ₽ / час занятия в Zoom",
    tags: ["Product Strategy", "Unit Economics", "Москва"],
    badge: {
      text: "💼 CPO Практик",
      variant: "yellow",
    },
    bio: "Управлял продуктовыми кластерами с GMV более 100 млрд рублей. Обучаю продакт-менеджеров продуктовой интуиции, расчету юнит-экономики, продуктовой стратегии и защите роадмапа перед советом директоров.",
    helpList: [
      "Помогу структурировать роадмап и выстроить продуктовую стратегию",
      "Проведу разбор юнит-экономики и монетизации вашего продукта",
      "Подготовлю к собеседованию на Senior PM, Lead PM или CPO",
      "Научу защищать гипотезы перед инвесторами и фаундерами",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://jobyte.ru" },
    ],
    services: [
      {
        title: "Стратегический разбор продукта",
        description: "Анализ метрик, поиск точек кратного роста монетизации.",
        duration: "60 минут",
        price: "6 000 ₽",
      },
    ],
  },
  {
    id: "konstantin-morozov",
    name: "Морозов Константин",
    role: "Staff Frontend Architect",
    specialization: "dev",
    specializationLabel: "Разработка",
    location: "Удаленно",
    company: "Яндекс",
    companyLogos: [
      "/assets/logos/yandex.svg",
      "/assets/logos/jetbrains.svg",
      "/assets/logos/tbank.svg",
    ],
    avatar: "/assets/9ff3d.png",
    rating: 5.0,
    reviewsCount: 56,
    menteesCount: 97,
    price: "4 500 ₽",
    priceNumber: 4500,
    priceZoom: "4 500 ₽ / час занятия в Zoom",
    tags: ["React 19", "Next.js", "Удаленно"],
    badge: {
      text: "⚡ Core Web Vitals 99+",
      variant: "accent",
    },
    bio: "Ведущий архитектор фронтенд-инфраструктуры в Яндексе. Эксперт по React Server Components, Next.js, SSR/SSG оптимизации и ускорению рендеринга высоконагруженных веб-сервисов.",
    helpList: [
      "Проведу Frontend Architecture Mock Interview (State Management, кэширование, Web Vitals)",
      "Помогу настроить производительность тяжелого SPA/SSR приложения",
      "Разберу паттерны микрофронтендов и монорепозиториев",
      "Подготовлю к техническому интервью в бигтех",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://github.com" },
    ],
    isOnline: true,
    services: [
      {
        title: "Frontend Architecture Mock",
        description: "Проектирование сложного клиентского сервиса с обратной связью.",
        duration: "75 минут",
        price: "4 500 ₽",
      },
    ],
  },
  {
    id: "sergey-grigoriev",
    name: "Григорьев Сергей",
    role: "Head of Infrastructure & SRE",
    specialization: "admin",
    specializationLabel: "Администрирование",
    location: "Москва",
    company: "Ozon Tech / Альфа-Банк",
    companyLogos: [
      "/assets/logos/ozon.svg",
      "/assets/logos/alfa.svg",
      "/assets/logos/selectel_clean.svg",
    ],
    avatar: "/assets/da9a7.png",
    rating: 4.9,
    reviewsCount: 39,
    menteesCount: 71,
    price: "5 000 ₽",
    priceNumber: 5000,
    priceZoom: "5 000 ₽ / час занятия в Zoom",
    tags: ["Kubernetes", "DevOps", "Москва"],
    badge: {
      text: "🛡️ 99.999% SLA",
      variant: "secondary",
    },
    bio: "Руковожу SRE-платформой в одном из крупнейших маркетплейсов Европы. Специализируюсь на отказоустойчивости кластеров Kubernetes, FinOps (оптимизации облачных счетов) и построении отказоустойчивых пайплайнов.",
    helpList: [
      "Проведу SRE & DevOps Mock Interview с разбором реальных аварий",
      "Научу траблшутингу сетевых сбоев и узких мест в Linux и Kubernetes",
      "Помогу составить план перехода на грейд Senior DevOps / SRE",
      "Проконсультирую по оптимизации затрат на облачную инфраструктуру",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://jobyte.ru" },
    ],
    services: [
      {
        title: "SRE Mock Interview",
        description: "Практический разбор аварийных сценариев и архитектуры кластера.",
        duration: "80 минут",
        price: "5 000 ₽",
      },
    ],
  },
  {
    id: "anna-kuznetsova",
    name: "Кузнецова Анна",
    role: "Lead AI/ML Research Scientist",
    specialization: "analytics",
    specializationLabel: "Аналитика",
    location: "Москва",
    company: "Сбер AI Lab",
    companyLogos: [
      "/assets/logos/sber.svg",
      "/assets/logos/yandex.svg",
      "/assets/logos/positive.svg",
    ],
    avatar: "/assets/406bd.png",
    rating: 5.0,
    reviewsCount: 31,
    menteesCount: 64,
    price: "6 000 ₽",
    priceNumber: 6000,
    priceZoom: "6 000 ₽ / час занятия в Zoom",
    tags: ["LLM", "Data Science", "Москва"],
    badge: {
      text: "🤖 LLM & Agents Expert",
      variant: "purple",
    },
    bio: "Занимаюсь разработкой агентных ИИ-систем и файнтюнингом больших языковых моделей. Консультирую по переходу в AI-инженерию из классического бэкенда и подготовке к исследовательским собеседованиям.",
    helpList: [
      "Разберу архитектуру RAG-пайплайна и векторных баз данных",
      "Помогу подготовиться к ML System Design собеседованию",
      "Научу техникам оценки и тонкой настройки LLM под бизнес-задачи",
      "Составлю план перехода в Data Science / Machine Learning",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://github.com" },
    ],
    isOnline: true,
    services: [
      {
        title: "ML System Design & RAG",
        description: "Проектирование ИИ-пайплайнов с фокусом на надежность и метрики.",
        duration: "75 минут",
        price: "6 000 ₽",
      },
    ],
  },
  {
    id: "mihail-smirnov",
    name: "Смирнов Михаил",
    role: "Senior Tech Career Strategist",
    specialization: "hr",
    specializationLabel: "HR",
    location: "Москва",
    company: "Jobyte Career Hub / ex-HRD",
    companyLogos: [
      "/assets/logos/alfa.svg",
      "/assets/logos/tbank.svg",
      "/assets/logos/vk.svg",
    ],
    avatar: "/assets/5eee9.png",
    rating: 5.0,
    reviewsCount: 94,
    menteesCount: 210,
    price: "3 500 ₽",
    priceNumber: 3500,
    priceZoom: "3 500 ₽ / час занятия в Zoom",
    tags: ["Карьера", "Офферы", "Москва"],
    badge: {
      text: "💰 +30–50% к офферу",
      variant: "accent",
    },
    bio: "Бывший HR-директор продуктовых IT-компаний. Знаю всю изнанку нанимающих комиссий, грейдинга и зарплатных фондов. Учу кандидатов не соглашаться на первую вилку и выбивать топовые компенсации и sign-on бонусы.",
    helpList: [
      "Научу вести торги по зарплате и грамотно аргументировать контр-оффер",
      "Переупакую ваше резюме под жесткие фильтры ATS-сканеров",
      "Проведу тренировку поведенческого интервью (Behavioral Interview)",
      "Помогу составить стратегию поиска работы на закрытом рынке",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://jobyte.ru" },
    ],
    isOnline: true,
    services: [
      {
        title: "Торги по офферу и стратегия переговоров",
        description: "Анализ оффера, формулирование контр-предложения, стратегия общения с рекрутером.",
        duration: "60 минут",
        price: "3 500 ₽",
      },
    ],
  },
  {
    id: "alina-romanova",
    name: "Романова Алина",
    role: "Lead QA Automation Engineer",
    specialization: "qa",
    specializationLabel: "Тестирование",
    location: "Санкт-Петербург",
    company: "ВК Пэй / ex-Ozon",
    companyLogos: [
      "/assets/logos/vk.svg",
      "/assets/logos/ozon.svg",
      "/assets/logos/tbank.svg",
    ],
    avatar: "/assets/62b76.png",
    rating: 4.9,
    reviewsCount: 48,
    menteesCount: 92,
    price: "3 500 ₽",
    priceNumber: 3500,
    priceZoom: "3 500 ₽ / час занятия в Zoom",
    tags: ["QA Automation", "Python", "Санкт-Петербург"],
    badge: {
      text: "🎯 Топ-тестирование",
      variant: "accent",
    },
    bio: "10+ лет в тестировании распределенных финансовых сервисов. Выстроила фреймворки автотестирования с нуля для 50+ микросервисов. Обучаю переходу из ручного тестирования в автотестирование на Python/TypeScript.",
    helpList: [
      "Помогу перейти из Manual QA в Automation QA за 2 месяца",
      "Разберу ваш код тестов на Playwright, Pytest или Cypress",
      "Проведу тестовое техническое собеседование на позицию Senior QA",
      "Научу выстраивать надежные CI/CD пайплайны тестирования в GitLab/GitHub Actions",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://github.com" },
    ],
    services: [
      {
        title: "QA Mock Interview & Код-ревью",
        description: "Симуляция реального собеседования по автотестам и архитектуре тест-сьюта.",
        duration: "60 минут",
        price: "3 500 ₽",
      },
    ],
  },
  {
    id: "denis-prokhorov",
    name: "Прохоров Денис",
    role: "Head of Growth & Performance Marketing",
    specialization: "marketing",
    specializationLabel: "Маркетинг",
    location: "Москва",
    company: "Авиасейлс / ex-Додо",
    companyLogos: [
      "/assets/logos/aviasales_clean.svg",
      "/assets/logos/dodo_clean.svg",
      "/assets/logos/cian.svg",
    ],
    avatar: "/assets/5eee9.png",
    rating: 5.0,
    reviewsCount: 36,
    menteesCount: 65,
    price: "4 500 ₽",
    priceNumber: 4500,
    priceZoom: "4 500 ₽ / час занятия в Zoom",
    tags: ["Growth Hacking", "Product Marketing", "Москва"],
    badge: {
      text: "🚀 10x Growth",
      variant: "yellow",
    },
    bio: "Специалист по масштабированию привлечения и кратному снижению стоимости CAC. Руководил performance-маркетингом и виральными петлями в потребительских сервисах с миллионными аудиториями.",
    helpList: [
      "Аудит воронки привлечения и поиск точек утечки трафика",
      "Настройка Growth-экспериментов и валидация гипотез роста",
      "Подготовка к собеседованию на Lead Growth / Head of Marketing",
      "Построение сквозной аналитики и юнит-экономики каналов",
    ],
    cases: [
      { label: "Сайт", url: "https://jobyte.ru" },
      { label: "Портфолио", url: "https://jobyte.ru" },
    ],
    services: [
      {
        title: "Разбор Growth-стратегии",
        description: "Глубокий анализ каналов привлечения и поиск точек роста конверсий.",
        duration: "60 минут",
        price: "4 500 ₽",
      },
    ],
  },
]
