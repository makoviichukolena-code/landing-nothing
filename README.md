# Nothing Landing

Адаптивний лендінг магазину **Nothing** за макетом у Figma (варіант 2: **BEM + ITCSS**, без власного JavaScript).

## Посилання

- **Демо (GitHub Pages):** `https://<user>.github.io/landing-nothing/`
- **Макет у Figma:** [Nothing (v2 Nothing)](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6802-139)

## Команди

```bash
npm install        # встановлення залежностей
npm run dev          # локальний сервер розробки
npm run build        # збірка у папку dist/
npm run preview      # перегляд зібраної версії
npm run lint         # перевірка стилів (Stylelint)
npm run format       # форматування / перевірка коду (Prettier)
npm run images       # оптимізація зображень (AVIF, WebP, fallback)
```

## Модульна сітка та Image logic

У макеті три розкладки (mobile first):

| Розкладка | Макс. ширина | Колонки | Ширина колонки | Gutter | Margin                   |
| --------- | ------------ | ------- | -------------- | ------ | ------------------------ |
| Mobile    | 320 px       | 2       | 130 px         | 20 px  | 20 px                    |
| Tablet    | 744 px       | 6       | 80 px          | 24 px  | 72 px                    |
| Desktop   | 1260 px      | 12      | 63 px          | 24 px  | 120 px (контент 1020 px) |

### Розміщення елементів по колонках сітки (Desktop 1260 px)

- **Recommended:** 3 картки товарів у ряд, кожна займає **4 колонки** (`3 × 4 = 12`).
- **Browse Nothing products by category:**
  - Ряд 1 (_All products_): **8 колонок** (широке фото) + **4 колонки** (квадратне фото).
  - Ряд 2 (_Audio_): **4 колонки** + **8 колонок**.
  - Ряд 3 (_Accessories_): **8 колонок** + **4 колонки**.
  - Кнопка _View all_: **4 колонки** зліва.
- **About us:** заголовок зліва (**5 колонок**), текстові абзаци справа (**6 колонок**, з відступом у 1 колонку).
- **Contact us:** форма зліва (**5 колонок**), контактна інформація справа (**5 колонок**, зі зміщенням).

### Кадрування зображень (`Image logic`)

- **Hero:**
  - Mobile / Tablet: `FILL HEIGHT`, `CENTRED VERTICALLY` (зображення заповнює висоту екрана і центрується, обрізаючись по краях).
  - Desktop: `FILL WIDTH`, `CENTRED VERTICALLY` (зображення тягнеться на всю ширину viewport і центрується по вертикалі).
- **Нижній темний банер:** `FILL WIDTH`, `BLOCK SIZE (FIXED HEIGHT)`, `CENTRED VERTICALLY`.
- Реалізовано через `<picture>`, `object-fit: cover` та `object-position`.

## Дизайн-токени

Усі значення винесені у `src/styles/1-settings/`:

- **Шрифти:**
  - Заголовки (`H1`, `H2`, назви товарів, пункти меню): гротеск `[назва з Dev Mode, напр. Space Grotesk / Inter]`
  - Основний текст, описи, ціни, поля форми, контакти: моноширинний `[назва з Dev Mode, напр. Space Mono / Roboto Mono]`
- **Кольори:**
  - Фон сторінки: `#FFFFFF`
  - Фон карток, полів вводу, оверлею меню: `#F8F8FA` / `#E5E5E5` `[уточнити HEX у Dev Mode]`
  - Основний текст і кнопки (default / pressed): `#292929` `[уточнити HEX у Dev Mode]`
  - Текст на кнопках / інверсний: `#FFFFFF`
- **Брейкпоінти:** `mobile: 320px`, `tablet: 744px`, `desktop: 1260px` (використовуються через міксин `mq()`).

## Декомпозиція та архітектура стилів (BEM + ITCSS)

Іменування класів побудовано за **BEM** із префіксами шарів **ITCSS** (`o-` для об'єктів, `c-` для компонентів, `u-` для утиліт). Один BEM-блок — один partial-файл. Зовнішні відступи блоків задаються батьківським контейнером/сіткою через мікси.

### Порядок підключення у `src/styles/main.scss`

1. `1-settings/` — змінні кольорів, типографіки, відступів, параметрів сітки та мапи брейкпоінтів.
2. `2-tools/` — міксини (зокрема `mq()`) та допоміжні функції.
3. `3-generic/` — reset/normalize, `box-sizing: border-box`.
4. `4-elements/` — базові стилі HTML-тегів без класів (`body`, `h1`–`h6`, `a`, `img`).
5. `5-objects/` — об'єкти розкладки без оформлення:
   - `.o-container` — центрування контенту з `max-width: 1260px` та боковими полями (`20px` / `72px` / `120px`).
   - `.o-grid` (та `.o-grid--debug`) — модульна сітка CSS Grid (`2` / `6` / `12` колонок).
6. `6-components/` — незалежні BEM-компоненти інтерфейсу:
   - `.c-header` (`__bar`, `__logo`, `__actions`, `__phone`, `__phone-number`, `__burger`) — шапка сторінки з hover-появою номера телефону.
   - `.c-nav` (`__header`, `__close`, `__list`, `__item`, `__link`, `__phone`, `__cta`) — повноекранне меню-оверлей без JavaScript (`input[type="checkbox"]` + `label`).
   - `.c-hero` (`__picture`, `__image`, `__title`) — перший екран на всю ширину viewport.
   - `.c-section-title` — заголовки секцій (_Recommended_, _Browse Nothing products by category_, _About us_, _Contact us_).
   - `.c-product-card` (`__picture`, `__image`, `__title`, `__description`, `__price`) — картка рекомендованого товару (_Phone (1)_, _Ear (2)_, _Ear (stick)_).
   - `.c-category` (`__media`, `__picture`, `__image`, `__title`) — блок категорії з асиметричною сіткою фото (_All products_, _Audio_, _Accessories_).
   - `.c-button` (`--full`) — кнопки _View all_ та _Send_ зі станами default, `:hover`, `:active`, `:focus-visible`.
   - `.c-banner` (`__picture`, `__image`) — повноширинний темний текстурний банер між секціями.
   - `.c-about` (`__title`, `__content`, `__text`) — секція «About us».
   - `.c-field` (`__label`, `__input`, `__textarea`) — поля вводу форми зі станами default, `:hover`, `:focus-visible`, `:not(:placeholder-shown)`, `:user-invalid`.
   - `.c-contacts` (`__title`, `__form`, `__submit`, `__info`, `__item`, `__label`, `__value`) — форма зворотного зв'язку та контактні дані (`tel:`, `mailto:`, адреса).
7. `7-utilities/` — утилітарні класи (`.u-visually-hidden` тощо; єдиний шар, де дозволено `!important`).

### Схема сторінки

```text
c-header + c-nav (меню-оверлей без JS)
main
├── c-hero
├── section "Recommended" (o-container > o-grid > c-product-card × 3)
├── section "Browse Nothing products by category" (o-container > o-grid > c-category × 3 + c-button)
├── c-banner
├── section "About us" (o-container > o-grid > c-about)
└── section "Contact us" (o-container > o-grid > c-contacts + c-field × 3 + c-button)
```

## Перевірки якості

### Pixel Perfect (відхилення ≤ 5 px)

- **320 px:** `![PerfectPixel 320px](docs/pp-320.png)`
- **744 px:** `![PerfectPixel 744px](docs/pp-744.png)`
- **1260 px:** `![PerfectPixel 1260px](docs/pp-1260.png)`

### W3C Markup Validator

- `![W3C Validator](docs/w3c.png)`

### PageSpeed Insights (Mobile & Desktop)

- **Mobile:** `![PageSpeed Mobile](docs/pagespeed-mobile.png)`
- **Desktop:** `![PageSpeed Desktop](docs/pagespeed-desktop.png)`
