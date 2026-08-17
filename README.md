# TRADARUS HUB

Премиум-тёмный каталог ресурсов для GTA / MTA: скрипты, карты, автомобили и сервера.
React 18 + Vite, данные захардкожены в `src/data.js`, слой `src/api.js` имитирует JSON-сервер.

## Запуск локально

```bash
npm install
npm run dev
```

Сборка для продакшена:

```bash
npm run build   # результат в папке dist/
npm run preview # посмотреть собранную версию
```

## Деплой на бесплатный домен через GitHub (GitHub Pages)

### 1. Создайте репозиторий
- Зайдите на https://github.com и нажмите **New repository**.
- Название, например: `tradarus-hub` (или любое другое).
- Оставьте репозиторий **Public** (для бесплатного Pages).

### 2. Загрузите проект
В терминале из папки проекта:

```bash
cd tradarus-hub
git init
git add .
git commit -m "TRADARUS HUB"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/tradarus-hub.git
git push -u origin main
```

(папки `node_modules` и `dist` не попадут в git — они в `.gitignore`)

### 3. Включите GitHub Pages
1. В репозитории откройте **Settings → Pages**.
2. В блоке **Build and deployment → Source** выберите **GitHub Actions**.
3. Перейдите на вкладку **Actions** — там уже запустится workflow `Deploy to GitHub Pages`
   (файл `.github/workflows/deploy.yml` уже в проекте), либо нажмите **Run workflow**.

Через 1–2 минуты сайт будет доступен по адресу:

```
https://ВАШ_ЛОГИН.github.io/tradarus-hub/
```

Это и есть ваш бесплатный «домен» от GitHub. При каждом `git push` в `main`
сайт пересобирается и обновляется автоматически.

### 4. (Опционально) свой домен
Если купите/получите домен (например `hub.example.ru`):
- в **Settings → Pages → Custom domain** впишите домен,
- у регистратора добавьте `CNAME` на `ВАШ_ЛОГИН.github.io`.

### Важно про пути
В `vite.config.js` уже установлен `base: './'`, поэтому все ресурсы (JS/CSS)
загружаются относительными путями и работают на подпути `/tradarus-hub/`.

## Деплой на Render (бесплатный поддомен `*.onrender.com`)

Render подходит лучше всего, если хочется собственный «красивый» адрес вида
`https://tradarus-hub.onrender.com` (а не `логин.github.io/репозиторий`).

> Важно: приложение деплоим как **Static Site** (у него нет серверной части).
> Статические сайты на Render бесплатны, работают без «засыпания» и с глобальным CDN.
> (Бесплатные Web Services, наоборот, засыпают после 15 минут простоя — нам это не нужно.)

### Способ 1 — подключение репозитория (основной)

1. Загрузите проект на GitHub (шаги 1–2 из раздела выше).
2. Зарегистрируйтесь на https://render.com (можно через GitHub-аккаунт).
3. **New + → Static Site** → подключите репозиторий `tradarus-hub`.
4. Заполните поля:
   - **Name**: `tradarus-hub` (должно быть уникально — адрес будет `tradarus-hub.onrender.com`)
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
5. Нажмите **Create Static Site**.

Через 1–2 минуты сайт доступен по адресу `https://tradarus-hub.onrender.com`.
Дальше каждый `git push` в `main` пересобирает сайт автоматически.

### Способ 2 — Blueprint (в один клик)

В проекте уже лежит файл `render.yaml` со всеми настройками:

1. Загрузите проект на GitHub.
2. Render → **New + → Blueprint** → выберите репозиторий.
3. Нажмите **Apply** — Render сам создаст и настроит статический сайт.

### Способ 3 — без GitHub (загрузка папки)

1. Локально выполните `npm run build` (появится папка `dist`).
2. Render → **New + → Static Site → Upload** → перетащите папку `dist`.
3. Готово — сайт сразу публикуется на `*.onrender.com`.

### Бесплатные лимиты Render (2026)
- Статические сайты: бесплатно, без спин-дауна, ~100 ГБ трафика в месяц.
- Build minutes: 500/мес (на частые пересборки хватает с запасом).

Ничего менять в коде не нужно: в `vite.config.js` уже стоит `base: './'`,
поэтому и на GitHub Pages, и на Render, и на Netlify/Vercel всё работает одинаково.

## Бесплатные альтернативы
- **Netlify** — drag-and-drop папки `dist` или подключение репозитория, даёт `*.netlify.app`.
- **Vercel** — подключение репозитория, даёт `*.vercel.app`.

## Демо-доступ
Логин: `demo` · пароль: `demo`
