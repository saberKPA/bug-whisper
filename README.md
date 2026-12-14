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
