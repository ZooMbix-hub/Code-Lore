# AGENTS.md

Документационный портал (Code Lore): Next.js 16 App Router + React 19 + TypeScript, Tailwind v4, Base UI (`@base-ui/react`), Drizzle ORM + PostgreSQL, Redis для сессий. Язык: код и идентификаторы — английский, UI-тексты, комментарии и коммиты (`feat: …`) — русский.

Перед правками архитектуры читать [ARCHITECTURE.md](./ARCHITECTURE.md) (правила импортов + шпаргалка «что класть куда»), по БД — [README.md](./README.md).

## Команды

Менеджер пакетов — pnpm (`pnpm-lock.yaml`). БД и Redis поднимаются Docker'ом (`docker-compose.yml`), перед dev/build нужен `DATABASE_URL`/`REDIS_URL` в `.env.local` (шаблон `.env.example`).

```bash
pnpm dev          # дев-сервер
pnpm build        # прод-сборка (нужна поднятая БД)
pnpm lint         # oxlint
pnpm format       # oxfmt (проверка: pnpm format:check)
pnpm test:run     # vitest одноразово
pnpm db:up        # поднять Postgres+Redis (ждёт healthcheck)
pnpm db:migrate   # применить миграции (drizzle-kit)
pnpm db:seed      # сид данных
```

Миграции в `drizzle/` коммитятся; каталог исключён из oxfmt.

## Структура и границы

- `src/app/` — только роутинг; страницы тонкие: `getSession`/`requirePermission` → запрос из `features/` → `<…Page>` из `ui/pages/`.
- `src/features/<домен>/` — вертикальные слайсы: `actions.ts` (`'use server'`), `queries.ts`, `types.ts`; наружу только через `index.ts`. Слайсы друг друга не импортируют.
- `src/ui/` три уровня: `primitives/` (обёртки Base UI, без знания о домене) → `components/` (доменные) → `pages/<роут>/` (presentational-композиции, данные через props).
- `src/lib/`, `src/config/`, `src/db/`, `src/redis/` — утилиты, конфиг, Drizzle, Redis. Drizzle живёт только в `src/db/`.
- Импорты через алиас `@/*`.

## Соглашения

- **Роуты**: `typedRoutes: true` — все ссылки через хелперы из `src/config/routes.ts` (`ROUTES.articleEdit(section, slug)`); новый маршрут = папка в `app/` + хелпер в `ROUTES`.
- **Серверные экшены**: `useActionState` + `FormState` (`{ errors }` / `{ success }`), после мутаций `revalidatePath('/', 'layout')`, затем `redirect()`.
- **Права**: записи guarded-страниц начинаются с `await requirePermission('docs:write')` (`src/features/permissions`); для условного UI — `can((await getSession())?.role, 'docs:write')`.
- **Кнопки**: `ui/primitives/Button.tsx` (варианты `primary | outline | danger`), `IconButton.tsx` для иконок — `label` обязателен (aria-label), варианты `+ ghost/danger` (danger — красный для «удалить»).
- **Иконки**: lucide-react, `aria-hidden` на декоративных.
- **Форматирование**: pre-commit (husky + lint-staged) гоняет `oxlint --fix` и `oxfmt` — коммит с неотформатированным кодом не пройдёт.

## Готчи

- **Имя секции = URL**: `sections.name` пишется как введённый пользователем lowercase (может быть кириллицей и пробелами, напр. `/docs/сеть и api`). Хелперы `ROUTES.*` не кодируют строку — не «чините» это точечно, сломается матчинг `getDoc` по `name`.
- **Сессии dev ≠ prod**: `SESSION_STORAGE` по умолчанию `redis` в dev и `postgres` в prod — войдя на `next start`, вы не залогинены на `next dev` (и наоборот) на одной машине.
- **Дев-сервер может слушать только IPv6**: если `curl http://localhost:3000` отдаёт empty reply — пробуйте `http://[::1]:3000`.
- **`db` — ленивый Proxy**: импорт не открывает соединение, тесты и сборка работают без поднятой БД, но prerender страниц в неё ходит.
- **Сид-пользователи**: `writer` / `admin` / `super-admin` / `reader`, пароль `qwerty1337` (`src/db/seed.ts`).
