# Лендінг Nothing

- **Варіант:** 2 (BEM + ITCSS)
- **Макет (Figma):** [BOSE New Version — сторінка `v2 Nothing`](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6802-139&p=f&t=tAUceb5DWq1YiU9g-0)
- **Демо (GitHub Pages):** <https://makoviichukolena-code.github.io/landing-nothing/>

## Команди запуску

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run images
```

## Декомпозиція сторінки на БЕМ-блоки

- `c-header` — верхня панель навігації: логотип бренду, контактний телефон та бургер-меню.
- `c-hero` — головний екран із заголовком («Bring joy back to the everyday») та банером.
- `c-section-title` — уніфіковані заголовки секцій сторінки.
- `c-products` / `c-product-card` — блок рекомендованих товарів та картки продукції (Phone (1), Ear (2), Ear (stick)).
- `c-categories` / `c-category-card` — розділ перегляду товарів за категоріями та асиметричні картки категорій.
- `c-about` — інформаційний блок про бренд та темний банер.
- `c-button` — перевикористовувані кнопки взаємодії (default / hover / pressed).
- `c-contacts` / `c-field` — форма зворотного зв'язку, поля вводу та контактні дані.
- `c-footer` — підвал сторінки з додатковою інформацією та посиланнями.

Однакові за виглядом елементи є одним блоком із модифікаторами (наприклад, усі картки товарів — це `c-product-card`). Зовнішні відступи й позиціонування блоку задає батьківський блок через мікс.

## Архітектура стилів

Стилі організовано на SCSS за методологією **BEM** (іменування блоків, елементів і модифікаторів) у поєднанні з шаруватою архітектурою **ITCSS**. Проєкт збирається через Vite та Pug.

```text
src/styles/
├── 1-settings/     # дизайн-токени (кольори, шрифти, відступи, брейкпоінти)
├── 2-tools/        # міксини та функції (mobile-first медіазапити)
├── 3-generic/      # скидання стандартних браузерних стилів
├── 4-elements/     # базове оформлення HTML-тегів (без класів)
├── 5-objects/      # структурні об'єкти (.o-container, .o-grid)
├── 6-components/   # БЕМ-блоки компонентів (c-*)
├── 7-utilities/    # утилітарні класи (u-*)
└── main.scss       # головний файл підключення шарів від 1 до 7
```

**Правила іменування:** `block`, `block__element`, `block--modifier`; префікси за шарами — `o-` (об'єкти), `c-` (компоненти), `u-` (утиліти). Один БЕМ-блок — один SCSS-partial.

**Порядок каскаду:** шари підключаються в `main.scss` строго від 1 до 7, тож специфічність зростає від загальних правил до конкретних («перевернутий трикутник»). `!important` дозволено лише в `7-utilities`.

## Сітка: параметри та реалізація

| Ширина макета | Колонки | Ширина колонки | Gutter | Margin (поля)               |
| ------------- | ------- | -------------- | ------ | --------------------------- |
| 320 px        | 2       | 130 px         | 20 px  | 20 px                       |
| 744 px        | 6       | 80 px          | 24 px  | 72 px                       |
| 1260 px (max) | 12      | 63 px          | 24 px  | 120 px (контент — 1020 px)  |

- **Ключові точки адаптивності (breakpoints):** 320 px, 744 px, 1260 px; підхід mobile first, медіазапити — через міксин `mq()`.
- **Реалізація:** сітка побудована на CSS Grid. Контейнер (`.o-container`) обмежує максимальну ширину, а сітка (`.o-grid`) задає 2 / 6 / 12 колонок із відповідними gutter і полями (параметри беруться з дизайн-токенів). Елементи розміщуються по колонках (`grid-column`), повноширинні елементи (hero, нижній банер) виходять за межі сітки.

## Перевірка Pixel Perfect, W3C Validator та PageSpeed Insights

- **W3C Markup Validation:** HTML-розмітка перевірена у W3C Validator без помилок та попереджень (0 errors, 0 warnings).
- **Google PageSpeed Insights:** усі чотири показники в зеленій зоні (90–100) і на мобільному, і на десктопі.

  | Режим   | Performance | Accessibility | Best Practices | SEO |
  | ------- | ----------- | ------------- | -------------- | --- |
  | Mobile  | 97          | 95            | 96             | 100 |
  | Desktop | 100         | 95            | 96             | 100 |

- **Pixel Perfect:** звірка накладання макета на живу верстку виконана на ширинах 320 px, 744 px та 1260 px (допустиме відхилення — до 5 px).

| Перевірка            | Скриншот                                                         |
| -------------------- | ---------------------------------------------------------------- |
| W3C Validator        | ![W3C Validator](screenshots/w3c-validator.jpg)                  |
| PageSpeed Mobile     | ![PageSpeed Mobile](screenshots/pagespeed-mobile.jpg)            |
| PageSpeed Desktop    | ![PageSpeed Desktop](screenshots/pagespeed-desktop.jpg)          |
| Pixel Perfect 320 px | ![Pixel Perfect 320px](screenshots/pixel-perfect-320.jpg)       |
| Pixel Perfect 744 px | ![Pixel Perfect 744px](screenshots/pixel-perfect-744.jpg)       |
| Pixel Perfect 1260 px| ![Pixel Perfect 1260px](screenshots/pixel-perfect-1260.jpg)     |
