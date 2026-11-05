export interface TelegramChannel {
  id: string
  name: string
  handle: string
  category:
    | "dev"
    | "qa"
    | "analytics"
    | "devops"
    | "hr"
    | "design"
    | "management"
    | "marketing"
    | "gamedev"
    | "overseas"
  categoryLabel: string
  subscribers: string
  subscribersCount: number
  digestPrice: string
  postPrice: string
  description: string
  url: string
  badgeColor: string
  featured?: boolean
}

export const TELEGRAM_CHANNELS: TelegramChannel[] = [
  {
    id: "juniors",
    name: "Jobyte — Джуны и Стажировки",
    handle: "@jobyte_juniors",
    category: "dev",
    categoryLabel: "Разработчик",
    subscribers: "90 512",
    subscribersCount: 90512,
    digestPrice: "3 500 ₽",
    postPrice: "8 000 ₽",
    description: "Здесь 90 512 подписчиков. Можно разместить вакансию в дайджесте за 3 500₽ или отдельным постом за 8 000₽",
    url: "https://t.me/jobyte_juniors",
    badgeColor: "#9fe870",
    featured: true,
  },
  {
    id: "dev-main",
    name: "Jobyte — Разработка (Backend & Frontend)",
    handle: "@jobyte_jobs",
    category: "dev",
    categoryLabel: "Разработчик",
    subscribers: "65 400",
    subscribersCount: 65400,
    digestPrice: "4 500 ₽",
    postPrice: "9 500 ₽",
    description: "Здесь 65 400 подписчиков. Можно разместить вакансию в дайджесте за 4 500₽ или отдельным постом за 9 500₽",
    url: "https://t.me/jobyte_jobs",
    badgeColor: "#ffeb69",
    featured: true,
  },
  {
    id: "qa-testing",
    name: "Jobyte — QA и Автотестирование",
    handle: "@jobyte_qa",
    category: "qa",
    categoryLabel: "QA - Тестировщик",
    subscribers: "28 300",
    subscribersCount: 28300,
    digestPrice: "2 900 ₽",
    postPrice: "6 500 ₽",
    description: "Здесь 28 300 подписчиков. Можно разместить вакансию в дайджесте за 2 900₽ или отдельным постом за 6 500₽",
    url: "https://t.me/jobyte_qa",
    badgeColor: "#8465de",
  },
  {
    id: "analytics-ds",
    name: "Jobyte — Аналитика & Data Science",
    handle: "@jobyte_analytics",
    category: "analytics",
    categoryLabel: "Аналитик/DS",
    subscribers: "34 800",
    subscribersCount: 34800,
    digestPrice: "3 200 ₽",
    postPrice: "7 000 ₽",
    description: "Здесь 34 800 подписчиков. Можно разместить вакансию в дайджесте за 3 200₽ или отдельным постом за 7 000₽",
    url: "https://t.me/jobyte_analytics",
    badgeColor: "#484ce6",
  },
  {
    id: "devops-cloud",
    name: "Jobyte — DevOps, SRE & Cloud",
    handle: "@jobyte_infra",
    category: "devops",
    categoryLabel: "DevOps",
    subscribers: "22 100",
    subscribersCount: 22100,
    digestPrice: "3 900 ₽",
    postPrice: "8 500 ₽",
    description: "Здесь 22 100 подписчиков. Можно разместить вакансию в дайджесте за 3 900₽ или отдельным постом за 8 500₽",
    url: "https://t.me/jobyte_infra",
    badgeColor: "#9fe870",
  },
  {
    id: "hr-recruiters",
    name: "Jobyte — HR & Рекрутмент",
    handle: "@jobyte_hr_hub",
    category: "hr",
    categoryLabel: "HR/Рекрутер",
    subscribers: "18 700",
    subscribersCount: 18700,
    digestPrice: "2 700 ₽",
    postPrice: "5 900 ₽",
    description: "Здесь 18 700 подписчиков. Можно разместить вакансию в дайджесте за 2 700₽ или отдельным постом за 5 900₽",
    url: "https://t.me/jobyte_hr_hub",
    badgeColor: "#ffeb69",
  },
  {
    id: "uiux-design",
    name: "Jobyte — Дизайн & UI/UX",
    handle: "@jobyte_design",
    category: "design",
    categoryLabel: "Дизайнер",
    subscribers: "47 600",
    subscribersCount: 47600,
    digestPrice: "3 800 ₽",
    postPrice: "8 000 ₽",
    description: "Здесь 47 600 подписчиков. Можно разместить вакансию в дайджесте за 3 800₽ или отдельным постом за 8 000₽",
    url: "https://t.me/jobyte_design",
    badgeColor: "#9fe870",
    featured: true,
  },
  {
    id: "product-management",
    name: "Jobyte — Product & Project Management",
    handle: "@jobyte_management",
    category: "management",
    categoryLabel: "Менеджер",
    subscribers: "31 200",
    subscribersCount: 31200,
    digestPrice: "3 500 ₽",
    postPrice: "7 500 ₽",
    description: "Здесь 31 200 подписчиков. Можно разместить вакансию в дайджесте за 3 500₽ или отдельным постом за 7 500₽",
    url: "https://t.me/jobyte_management",
    badgeColor: "#484ce6",
  },
  {
    id: "marketing-growth",
    name: "Jobyte — Маркетинг & Growth",
    handle: "@jobyte_marketing",
    category: "marketing",
    categoryLabel: "Маркетолог",
    subscribers: "19 800",
    subscribersCount: 19800,
    digestPrice: "2 800 ₽",
    postPrice: "6 000 ₽",
    description: "Здесь 19 800 подписчиков. Можно разместить вакансию в дайджесте за 2 800₽ или отдельным постом за 6 000₽",
    url: "https://t.me/jobyte_marketing",
    badgeColor: "#8465de",
  },
  {
    id: "gamedev-3d",
    name: "Jobyte — GameDev & 3D",
    handle: "@jobyte_gamedev",
    category: "gamedev",
    categoryLabel: "GameDev",
    subscribers: "16 400",
    subscribersCount: 16400,
    digestPrice: "2 500 ₽",
    postPrice: "5 500 ₽",
    description: "Здесь 16 400 подписчиков. Можно разместить вакансию в дайджесте за 2 500₽ или отдельным постом за 5 500₽",
    url: "https://t.me/jobyte_gamedev",
    badgeColor: "#ffeb69",
  },
  {
    id: "overseas-remote",
    name: "Jobyte — Вакансии зарубежом & Релокация",
    handle: "@jobyte_remote",
    category: "overseas",
    categoryLabel: "Вакансии зарубежом",
    subscribers: "52 900",
    subscribersCount: 52900,
    digestPrice: "4 900 ₽",
    postPrice: "11 000 ₽",
    description: "Здесь 52 900 подписчиков. Можно разместить вакансию в дайджесте за 4 900₽ или отдельным постом за 11 000₽",
    url: "https://t.me/jobyte_remote",
    badgeColor: "#9fe870",
    featured: true,
  },
]

export const SPECIALIZATION_FILTERS = [
  { id: "all", label: "Все каналы" },
  { id: "dev", label: "Разработчик" },
  { id: "qa", label: "QA - Тестировщик" },
  { id: "analytics", label: "Аналитик/DS" },
  { id: "devops", label: "DevOps" },
  { id: "hr", label: "HR/Рекрутер" },
  { id: "design", label: "Дизайнер" },
  { id: "management", label: "Менеджер" },
  { id: "marketing", label: "Маркетолог" },
  { id: "gamedev", label: "GameDev" },
  { id: "overseas", label: "Вакансии зарубежом" },
]
