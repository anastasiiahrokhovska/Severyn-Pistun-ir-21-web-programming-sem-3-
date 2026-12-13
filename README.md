# Web programming labs 1–10 · Variant 1

| | |
|---|---|
| **Студент** | Пістун С. М., група ІР-21 |
| **Викладач** | Іваськів Р. Р. |
| **Варіант 1** | макет Figma `LabWork1-V1` (Landie); клас «Літак»: об'єм паливних баків (л), назва, кількість пасажирів |

Кожна лабораторна робота — окремий коміт і гілка `lab-N`. Щоб подивитися, що змінилося між роботами: вкладка **Commits** на GitHub або `git diff lab-3 lab-4`.

## Зміст

| Лаб. | Завдання | Де лежить | Гілка |
|------|----------|-----------|-----|
| 1 | Simple landing page | `site/` | `lab-1` |
| 2 | Advanced landing: адаптивність, гамбургер, анімації | `site/` | `lab-2` |
| 3 | CRUD JS App: View page | `planes-app/` | `lab-3` |
| 4 | CRUD JS App: Create/Edit pages | `planes-app/` | `lab-4` |
| 5 | CRUD JS App: Backend (REST API) | `planes-app/, api/` | `lab-5` |
| 6 | React.js: Home page | `shop/` | `lab-6` |
| 7 | React.js: Catalog page, маршрутизація | `shop/` | `lab-7` |
| 8 | React.js: Item page, інтерактивність | `shop/` | `lab-8` |
| 9 | React.js: REST API через axios, Spinner | `shop/, api/` | `lab-9` |
| 10 | React.js: Redux, Cart page | `shop/` | `lab-10` |

## Lab 1. Simple landing page

Лендинг Landie за макетом Figma (варіант 1).

- семантична розмітка: `header`, `nav`, `main`, `section`, `footer`, списки `ul`;
- єдина схема іменування класів — БЕМ (`intro__picture`, `btn--accent`);
- кольори макета та ширина контейнера винесені в CSS-змінні;
- адаптивність у цій роботі не вимагається.

Запуск: відкрити `site/index.html`.

## Lab 2. Advanced landing

- **Адаптивність 320px – 2560px.** Контрольні точки в `styles/adaptive.css`: 2000px+ (ширший контейнер для 4K), 1080px, 760px, 380px.
- **Гамбургер-меню** на екранах до 760px зроблено без JavaScript — прихований checkbox і селектор `:checked ~ .main-menu` (`styles/blocks/menu-toggle.css`). Маленький `scripts/menu.js` лише закриває меню після кліку на пункт.
- **Анімації** (`styles/motion.css`): почергова поява тексту першого екрана, виїзд планшета справа, «плавання» ілюстрації, підкреслення пунктів меню, реакція кнопок і тарифів на наведення.
- **Структура стилів.** `styles/main.css` лише підключає частини через `@import`: `base/` (змінні, reset, спільні класи) і `blocks/` (окремий файл на кожен блок сторінки).

Запуск: відкрити `site/index.html` і змінювати ширину вікна браузера.

## Lab 3. CRUD JavaScript App: View Page

Реєстр літаків на чистому JavaScript. Дані — масив об'єктів класу `Plane` (`scripts/planes.js`) з полями варіанту: `name`, `passengers`, `fuelCapacity`.

| Операція | Як зроблено |
|----------|-------------|
| Пошук за назвою | `Array.filter()`, спрацьовує під час введення |
| Сортування (об'єм баків ↑/↓, кількість пасажирів ↓) | `Array.sort()` з набором компараторів |
| Підрахунок пасажирських місць у показаних літаках | `Array.reduce()` |

Рядки таблиці створюються через `Array.map()` і вставляються в DOM (`querySelector`, `innerHTML`). Логіка — у `scripts/view.js`.

Запуск: відкрити `planes-app/index.html`.

## Lab 4. CRUD JavaScript App: Create/Edit Pages

- Нові сторінки `create.html` і `edit.html?id=…`; обидві обслуговує `scripts/planeForm.js`.
- Формат даних заданий **HTML-атрибутами** полів: `required`, `minlength`, `maxlength`, `pattern`, `min`, `max`, `step`, `type="number"`. Стандартні підказки браузера вимкнені (`novalidate`), натомість скрипт читає `field.validity` і складає список помилок.
- Помилки та успішне збереження показує **власне модальне вікно** на нативному елементі `<dialog>` (`scripts/notice.js`, стилі та анімація — у `styles/form.css`), а не `alert()`.
- Поки немає сервера, літаки зберігаються в `localStorage` (`scripts/planeStore.js`).

Запуск: відкрити `planes-app/index.html` → «Add plane» або «Edit» у рядку таблиці.

## Lab 5. CRUD JavaScript App: Backend

Власний REST API на **Node.js без фреймворків** — лише вбудований модуль `http` (`api/server.js`), тому `npm install` не потрібен. Робота з файлом `planes.json` винесена в `api/repository.js`. CORS дозволено заголовками `Access-Control-Allow-*`, preflight-запит `OPTIONS` обробляється окремо.

```
GET    /planes        список літаків
GET    /planes/:id    один літак
POST   /planes        створити           -> 201
PUT    /planes/:id    оновити            -> 200
DELETE /planes/:id    видалити           -> 204
```

Невалідні дані — `400` з переліком проблем, неіснуючий id — `404`.

На фронтенді всі запити зібрані в об'єкті `planeApi` (`planes-app/scripts/planeApi.js`, `fetch` + `async/await`). У таблиці з'явилася кнопка **Delete**, сторінка редагування тепер справді оновлює запис (`PUT`).

Запуск:

```bash
cd api
npm start            # http://localhost:8080/planes
```

Потім відкрити `planes-app/index.html`.

## Lab 6. React.js: Home page

SPA-магазин **AeroMarket** («продаємо» літаки з варіанту 1). Проєкт згенеровано `create-react-app`, файл `public/index.html` не редагувався.

- лише функціональні компоненти, по одному на файл: `layout/SiteHeader`, `layout/MainNav`, `layout/SiteFooter`, `ui/Banner`, `ui/FeatureCard`, `pages/HomePage`;
- стилі — **CSS Modules** (`*.module.css` поруч із компонентом) плюс `styles/global.css` зі змінними;
- сторінка відповідає wireframe: шапка з навігацією, банер, три картки, кнопка «View more», футер.

Запуск:

```bash
cd shop
npm install
npm start            # http://localhost:3000
```

## Lab 7. React.js: Catalog page

- Сторінка `pages/CatalogPage` — список літаків виводиться методом `array.map()` (дані поки що в `src/planes.js`).
- Перемикання сторінок — **react-router-dom**: `BrowserRouter` в `index.js`, `Routes`/`Route` в `App.js`, `NavLink` у меню (активний пункт підсвічується).
- UI-елементи оформлені окремими компонентами: `ui/PrimaryButton.jsx`, `ui/Select.jsx`, `ui/PlaneCard.jsx`, `ui/FilterBar.jsx`.
- Фільтри, пошук і «View more» поки тільки намальовані — логіка додається в Lab 8.

## Lab 8. React.js: Item page

- **Стан.** Список літаків лежить у стані кореневого компонента (`useState` в `App.js`) і передається сторінкам через props; класових компонентів і `this.state` немає.
- **Home.** «View more» дописує ще три картки на ту саму сторінку.
- **Catalog.** Фільтри за типом літака, кількістю пасажирів і ціною застосовуються кнопкою «Apply»; пошук за назвою або виробником працює під час введення. `FilterBar` — керований компонент.
- **Item.** Нова сторінка `/catalog/:planeId` (`useParams`): «View more» на картці відкриває сторінку саме цього літака з даними зі стану. Є лічильник часток (ціна перераховується) і вибір варіанту передачі.

## Lab 9. React.js: Connecting to REST API

- HTTP-запити виконує **axios**; увесь код роботи з API зібрано в одному файлі `shop/src/services/planeService.js`.
- **Catalog** отримує літаки з бекенду: `GET /planes`. Після «Apply» відправляється новий запит, фільтри йдуть URL-параметрами, наприклад `GET /planes?minPassengers=100&maxPrice=50`. Текстовий пошук лишився на клієнті.
- **Item** завантажує один літак: `GET /planes/:id`.
- До отримання відповіді показується компонент **`Spinner`** (CSS-анімація). Щоб його було видно на локальному сервері, API відповідає з паузою 700 мс (`DELAY`).
- API з Lab 5 доповнено: фільтри в query-рядку та поля `maker`, `type`, `price`, `about`.

Запуск у двох терміналах:

```bash
cd api  && npm start                    # http://localhost:8080
cd shop && npm install && npm start     # http://localhost:3000
```

## Lab 10. React.js: Redux — Cart page

- Додано **redux** і **react-redux**. Частини Redux розкладені по окремих файлах у `shop/src/store/`: `actions.js` (типи й action creators), `reducers.js`, `store.js`.
- **Item → «Add to cart»**: `useDispatch()` відправляє action `addPlane(plane, shares, handover)`, reducer кладе літак у store, після цього відкривається кошик.
- **Cart**: рядки беруться зі store хуком `useSelector()`; кнопки «+» / «−» (частка літака) і «Remove» відправляють actions `setShares` і `removePlane`. Функція `connect()` не використовується.
- У меню біля «Cart» показується кількість літаків у кошику, під таблицею — загальна сума.

## Структура репозиторію

| Папка | Лабораторні | Що всередині |
|-------|-------------|--------------|
| `site/` | 1–2 | лендинг Landie за макетом Figma: HTML + CSS |
| `planes-app/` | 3–5 | CRUD-застосунок на чистому JavaScript |
| `api/` | 5, 9 | REST API на Node.js (`http`), дані в `planes.json` |
| `shop/` | 6–10 | SPA на React: router, axios, redux |
