# SABER website

The company site for SABER, live at [www.saberetl.com](https://www.saberetl.com). Built with Next.js (App Router), React and Tailwind CSS, in English and Spanish.

## Run it locally

```sh
npm install
npm run dev        # http://localhost:8080
```

`npm run build` makes a production build; `npm run lint` checks the code.

## Where things live

- `src/app/[lang]/`: pages, one set per language (`/en`, `/es`). `/` sends visitors to their browser's language.
- `src/components/sections/`: the home page sections (Hero, Work, Testimonials, About, Contact).
- `src/i18n/translations.ts`: all site copy in both languages.
- `src/i18n/config.ts`: site address, page titles and descriptions, contact links.
- `src/index.css` and `tailwind.config.ts`: colors (LCH tokens) and type scale.
- `public/`: logos, client marks, product screenshots and the share image (`og.jpg`).

## Deploying

Every push to `main` deploys to Vercel automatically.

## Pending

### Contact form (hidden for now)

The form on `/contact` is built but switched off: `CONTACT_FORM_ENABLED = false` in `src/i18n/config.ts`. While it's off, `/contact` shows email and WhatsApp instead, and `/api/contact` answers 404.

A website can't send email by itself, so the form needs an email-sending service. It's written for [Resend](https://resend.com). To turn it on:

1. Sign up at resend.com **with hello@saberetl.com** as the account email. Resend's shared sender (`onboarding@resend.dev`) can then deliver to that address without any DNS setup.
2. In Resend, create an API key.
3. In Vercel, under Settings → Environment Variables, add `RESEND_API_KEY` with that key. Never commit it.
4. Set `CONTACT_FORM_ENABLED = true` and push.

Each message then arrives at hello@saberetl.com with the sender's name, email, company and message; replying answers the sender directly. Optional, later: verify saberetl.com in Resend and set `CONTACT_FROM` (e.g. `SABER website <web@saberetl.com>`) to send from your own domain.

### Web Analytics

`<Analytics />` is already in the page. Turn it on in the Vercel dashboard: the project → Analytics → Enable.
