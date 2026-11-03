---
name: web-animation-interactive
description: "Руководство по веб-анимации, интерактиву и микровзаимодействиям для Kilo: физика движения (Spring / Easing), Framer Motion, Motion for React, нативные современные CSS-переходы, hover/active эффекты, каскадное появление (stagger), scroll-driven анимации, оптимизация 60 FPS (GPU compositing) и строгое соблюдение prefers-reduced-motion."
license: MIT
metadata:
  author: "Jobyte Motion Engineering"
  focus: "UI Animation & Micro-interactions"
  stack: "CSS / Framer Motion / Web Animations API"
---

# Веб-анимация и интерактив (Web Animation & Interactive Effects)

Данный навык определяет стандарты создания плавной, отзывчивой и производительной анимации в веб-интерфейсах проекта **Jobyte** при работе через Kilo и модель Nematron.

---

## 1. Философия анимации: Назначение, а не Декорация

Хорошая интерфейсная анимация незаметна: пользователь чувствует отзывчивость и физику, но не ждёт окончания эффекта.
- **Подтверждение действия (Feedback)**: мгновенный ответ на клик, тап или наведение (100–150ms).
- **Пространственная ориентация (Continuity)**: объяснение, откуда появился элемент и куда он исчез (выпадающие списки, модальные окна, аккордеоны).
- **Управление вниманием (Focus)**: акцентирование завершения загрузки или успешного отклика на вакансию.

> **Запрет**: Никаких бесконечных трясок, пульсаций, «летающих» букв или задержек, блокирующих взаимодействие пользователя с контентом.

---

## 2. Физика, Кривые и Тайминги

### Стандартная шкала длительности (Duration Scale):
- **Микровзаимодействия (кнопки, чекбоксы, иконки)**: `120ms` – `180ms`.
- **Выпадающие списки, тултипы, поповеры**: `180ms` – `240ms`.
- **Модальные окна, шторки (drawers), диалоги**: `250ms` – `320ms`.
- **Переходы между экранами и страницами**: `300ms` – `400ms`.

### Кривые ускорения (Easing & Curves):
- **Интерфейсный стандарт (Snappy Ease-Out)**:  
  `cubic-bezier(0.16, 1, 0.3, 1)` (в Tailwind: `ease-out` или кастомная пружина).  
  *Быстрый старт с мягким естественным торможением.*
- **Выход элементов (Exit)**:  
  `cubic-bezier(0.4, 0, 1, 1)` (чистый `ease-in` короче по времени: 150ms, чтобы быстрее освободить экран).
- **Spring (Пружины в Framer Motion)**:
  ```tsx
  transition={{ type: "spring", stiffness: 400, damping: 30 }}
  ```
  *Исключает ощущение искусственности, дает живую кинетику.*

---

## 3. Производительность: Железное правило GPU (60 / 120 FPS)

Браузер может анимировать плавно (в отдельном потоке композитинга) **только два свойства**:
1. `transform` (`translate`, `scale`, `rotate`)
2. `opacity`

### ❌ Строго запрещено анимировать:
- `width`, `height` (вызывает перерасчет геометрии всей страницы — Reflow/Layout Thrashing).
- `top`, `left`, `right`, `bottom` (используйте `translate-x` / `translate-y`).
- `margin`, `padding` (сдвигает соседние элементы).
- `box-shadow` (слишком тяжелая перерисовка пикселей на слабых мобильных устройствах).

### ✅ Как анимировать правильно:
```tsx
// Плохо (лагает на смартфонах):
<div className="transition-all duration-300 hover:h-64 hover:mt-4">

// Отлично (аппаратное ускорение на GPU):
<div className="transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-[1.01] will-change-transform">
```

---

## 4. Каскадное появление списков (Staggered Reveals)

При загрузке каталога вакансий, списка менторов или фильтров элементы должны появляться органично:
- Задержка между соседними элементами: `0.04s` – `0.06s` (40–60ms).
- Суммарное время появления всего списка не должно превышать `500ms`.

### Пример на Framer Motion:
```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } 
  },
};
```

---

## 5. Доступность: Режим пониженной динамики (Prefers-Reduced-Motion)

Для пользователей с вестибулярными расстройствами и слабых устройств обязательна поддержка флага `prefers-reduced-motion`.

### В Tailwind CSS:
```tsx
<button className="transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none">
```

### В CSS:
```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 6. Чек-лист проверки анимации (Motion Quality Gate)

- [ ] Анимируются только `transform` и `opacity` (никаких дерганий `width`/`height`/`margin`).
- [ ] Время реакции на действие пользователя (клик, ховер) меньше 200ms.
- [ ] Анимация выхода (Exit) быстрее анимации входа (Enter).
- [ ] Отсутствуют бесконечные циклы анимаций, отвлекающие от чтения текста.
- [ ] Проверено отсутствие мерцания текста (использован `backface-visibility: hidden` при 3D-трансформациях).
- [ ] Поддержан режим `motion-reduce`.
