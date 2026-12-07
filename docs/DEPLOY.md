# Як задеплоїти й тримати сайт живим безкоштовно

Сайт збирається у звичайні статичні файли (HTML, CSS, JS, фото). Сервера немає, тож нічого не «засинає», не падає і не потребує оплати. Хостинг: **Cloudflare** (Worker зі статичними файлами), безкоштовний план.

**Чому Cloudflare, а не Vercel чи GitHub Pages:**

| | Cloudflare | Vercel Hobby | GitHub Pages |
|---|---|---|---|
| Ціна | $0 | $0 | $0 |
| Комерційне використання | ✅ дозволено | ❌ тільки некомерційне за умовами | ⚠️ не для комерції |
| Трафік | без ліміту | 100 GB/міс | 100 GB/міс |
| Адреса | `назва.акаунт.workers.dev` | `назва.vercel.app` | `логін.github.io/репо` |

Сайт фотографки продає послуги, а це комерція, тому Cloudflare — найчесніший безкоштовний варіант.

> Назви кнопок у панелі Cloudflare іноді змінюються. Якщо щось виглядає інакше, шукайте «Workers & Pages» та «Import a repository».

---

## 1. Залийте код на GitHub

```bash
git add .
git commit -m "Portfolio site"
git push -u origin main
```

## 2. Створіть проєкт у Cloudflare

Cloudflare тепер створює такі проєкти як **Worker зі статичними файлами**. Що саме віддавати, описано у [`wrangler.jsonc`](../wrangler.jsonc): файли з папки `out/`, а невідомі адреси отримують сторінку 404.

1. Зареєструйтесь на [dash.cloudflare.com](https://dash.cloudflare.com/sign-up). Картка не потрібна.
2. **Workers & Pages** → **Create** → **Import a repository** → оберіть репозиторій `photography_portfolio`.
3. **Project name** має збігатися з `name` у `wrangler.jsonc`. Зараз це `photographer`.
4. Налаштування збірки:

   | Поле | Значення |
   |---|---|
   | Build command | `pnpm build` |
   | Deploy command | `npx wrangler deploy` |

5. **Settings** → **Build** → **Variables and secrets**. Саме тут, не в «Runtime variables»: адреса вшивається в сторінки під час збірки.

   | Змінна | Значення |
   |---|---|
   | `NODE_VERSION` | `24` |
   | `PNPM_VERSION` | `11.23.0` |
   | `NEXT_PUBLIC_SITE_URL` | адреса сайту без `/` у кінці; необов'язково, поки сайт на `https://photographer.valeriia-yarzhemska.workers.dev` (вона вже прописана в `src/config/site.ts`) |

6. **Domains** → увімкніть **workers.dev** для Production. Сайт буде на `https://photographer.valeriia-yarzhemska.workers.dev`.

Далі все автоматично: **кожен `git push` у `main` перезбирає й оновлює сайт**.

## 3. Як оновлювати сайт

| Що змінити | Де |
|---|---|
| Тексти й ціни | `src/content/uk.ts` та `src/content/en.ts` |
| Контакти й посилання | `src/config/site.ts` |
| Фото | Покладіть у `photos-src/<папка>/`, запустіть `pnpm photos`, закомітьте. Деталі в [photos-src/README.md](../photos-src/README.md) |
| Портфоліо: нові альбоми | Нова папка в `photos-src/portfolio/<brands, tests чи personal>/`, потім `pnpm photos` і коміт |
| Портфоліо: порядок, обкладинки, назви | `src/content/portfolio.config.ts` |

Потім:

```bash
git add .
git commit -m "Update photos"
git push
```

## 4. Щоб сайт знаходили в Google (теж безкоштовно)

1. **Google Search Console** ([search.google.com/search-console](https://search.google.com/search-console)) → **Add property** → **URL prefix** → адреса сайту.
   - Оберіть перевірку через **HTML tag** і скопіюйте лише значення `content="…"`.
   - Вставте його в `googleSiteVerification` у `src/config/site.ts`, зробіть push і натисніть **Verify**.
   - **Sitemaps** → додайте `sitemap.xml`.
2. **Google Business Profile** ([business.google.com](https://business.google.com)): картка «Фотограф» у Хмельницькому, з посиланням на сайт. Для локальних запитів на кшталт «фотограф Хмельницький» це дає більше, ніж будь-яке SEO.
3. Посилання в шапці Instagram: `https://photographer.valeriia-yarzhemska.workers.dev/uk/`.

## 5. Свій домен (необов'язково, ~$10–15 на рік)

Адреса `*.workers.dev` безкоштовна назавжди. Якщо захочеться свій домен, наприклад `yarzhemska.com`:

1. Купіть домен, найпростіше в Cloudflare (**Domain Registration**): там ціна без націнки.
2. У проєкті → **Domains** → **Add Domain**.
3. Змініть `NEXT_PUBLIC_SITE_URL` на новий домен і перезапустіть деплой (**Deployments** → перезапустіть останню збірку).

## 6. Статистика відвідувань (безкоштовно, без cookie-банера)

**Web Analytics** у меню акаунта → додайте сайт. Видно кількість переглядів, джерела трафіку (Instagram, Google) і країни.

## Якщо збірка впала

- Відкрийте **Deployments** → останній деплой → **View build log**. Помилка зазвичай в останніх рядках.
- Перед push перевірте збірку локально: `pnpm build`. Якщо проходить у вас, пройде й на Cloudflare.
- Перевірте, що `NODE_VERSION` дорівнює `24`.
- Якщо в лозі помилка про `pnpm` або `packageManager`, додайте змінну `PNPM_VERSION` = `11.23.0` (ту ж версію, що в `package.json`) і перезапустіть деплой.
