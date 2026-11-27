# Portfolio · Diego Pérez

Personal portfolio. Nuxt 4 + Nuxt UI, static site, English at `/` and Spanish at `/es`.
Same look as [nexusdigital.ar](https://www.nexusdigital.ar): dark by default, Poppins, cyan brand color, glass surfaces.

## Develop

```bash
npm install
npm run dev
```

## Edit the content

All the copy (hero, projects, experience, skills) lives in `app/data/content.ts`, once per locale.
Project images go in `public/images/projects` and logos in `public/images/companies`.

## Deploy to Firebase Hosting

```bash
npm run deploy:firebase
```

This runs `nuxt generate` and publishes `.output/public` to the `portfolio-dforce2055` site.
