# Як задеплоїти й тримати сайт живим безкоштовно

Сайт збирається у звичайні статичні файли (HTML, CSS, JS, фото). Сервера немає, тож нічого не «засинає», не падає і не потребує оплати. Хостинг: **Cloudflare Pages**, безкоштовний план.

**Чому Cloudflare Pages, а не Vercel чи GitHub Pages:**

| | Cloudflare Pages | Vercel Hobby | GitHub Pages |
|---|---|---|---|
| Ціна | $0 | $0 | $0 |
| Комерційне використання | ✅ дозволено | ❌ тільки некомерційне за умовами | ⚠️ не для комерції |
| Трафік | без ліміту | 100 GB/міс | 100 GB/міс |
| Адреса | `назва.pages.dev` | `назва.vercel.app` | `логін.github.io/репо` |

Сайт фотографки продає послуги, а це комерція, тому Cloudflare — найчесніший безкоштовний варіант.

> Назви кнопок у панелі Cloudflare іноді змінюються. Якщо щось виглядає інакше, шукайте «Pages» і «Connect to Git».

---

## 1. Залийте код на GitHub

```bash
git add .
git commit -m "Portfolio site"
git push -u origin main
```

## 2. Створіть проєкт у Cloudflare

1. Зареєструйтесь на [dash.cloudflare.com](https://dash.cloudflare.com/sign-up). Картка не потрібна.
2. **Workers & Pages** → **Create** → вкладка **Pages** → **Connect to Git**.
3. Дайте доступ до GitHub і оберіть репозиторій `photography_portfolio`.
4. Налаштування збірки:

   | Поле | Значення |
   |---|---|
   | Production branch | `main` |
   | Framework preset | `Next.js (Static HTML Export)` |
   | Build command | `pnpm build` |
   | Build output directory | `out` |

5. **Environment variables** → додайте:

   | Змінна | Значення |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://назва-проєкту.pages.dev`, без `/` у кінці |
   | `NODE_VERSION` | `24` |

   `NEXT_PUBLIC_SITE_URL` потрібна для SEO: canonical-посилань, sitemap і прев'ю посилань у месенджерах. Назва проєкту видна ще до першого деплою, тож адресу можна вписати одразу.

6. **Save and Deploy**. Через 1–2 хвилини сайт буде на `https://назва-проєкту.pages.dev`.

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
3. Посилання в шапці Instagram: `https://назва-проєкту.pages.dev/uk/`.

## 5. Свій домен (необов'язково, ~$10–15 на рік)

Адреса `*.pages.dev` безкоштовна назавжди. Якщо захочеться свій домен, наприклад `yarzhemska.com`:

1. Купіть домен, найпростіше в Cloudflare (**Domain Registration**): там ціна без націнки.
2. У проєкті Pages → **Custom domains** → **Set up a domain**.
3. Змініть `NEXT_PUBLIC_SITE_URL` на новий домен і перезапустіть деплой (**Deployments** → **Retry deployment**).

## 6. Статистика відвідувань (безкоштовно, без cookie-банера)

Проєкт Pages → **Metrics** → **Web Analytics** → **Enable**. Видно кількість переглядів, джерела трафіку (Instagram, Google) і країни.

## Якщо збірка впала

- Відкрийте **Deployments** → останній деплой → **View build log**. Помилка зазвичай в останніх рядках.
- Перед push перевірте збірку локально: `pnpm build`. Якщо проходить у вас, пройде й на Cloudflare.
- Перевірте, що `NODE_VERSION` дорівнює `24`.
- Якщо в лозі помилка про `pnpm` або `packageManager`, додайте змінну `PNPM_VERSION` = `11.23.0` (ту ж версію, що в `package.json`) і перезапустіть деплой.
