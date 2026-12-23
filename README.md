<div align="center">

# Warattil — ورتّل

### Official website for the Warattil Quran memorization app

**الموقع الرسمي لتطبيق ورتّل لحفظ القرآن الكريم برواية ورش**

[![Website](https://img.shields.io/badge/website-warattil.eu.cc-0f766e?style=for-the-badge)](https://warattil.eu.cc)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[**Visit the live site → warattil.eu.cc**](https://warattil.eu.cc)

</div>

---

## About | حول الموقع

**Warattil (ورتّل)** helps you memorize the Holy Quran in the Warsh narration (رواية ورش عن نافع), the narration most widely recited in Algeria and the Maghreb. This repository contains the source code of its official website, which presents the app, its features and reciters, and provides the Android APK download.

**ورتّل** تطبيق يساعدك على حفظ القرآن الكريم برواية ورش عن نافع، وهي الرواية الأكثر انتشارًا في الجزائر والمغرب العربي. يحتوي هذا المستودع على كود الموقع الرسمي للتطبيق، الذي يعرض مميزاته وقرّاءه ويوفّر رابط تحميل نسخة الأندرويد (APK).

## Features | المميزات

| Feature | Description |
| --- | --- |
| Bilingual interface | Full Arabic and English versions of the site |
| Themes | Light and dark themes for comfortable reading |
| Video showcase | Embedded video presenting the app |
| APK download | Direct download of the Warattil Android app |
| Reciters section | Presentation of the Warsh reciters available in the app |
| Responsive design | Works on phones, tablets and desktops |

## Related projects | مشاريع ذات صلة

| Project | Description |
| --- | --- |
| [wartil-audio](https://github.com/KIRA222847584/wartil-audio) | Warsh recitation audio assets served to the app via GitHub Releases |
| [warattil.eu.cc](https://warattil.eu.cc) | The live website built from this repository |

## Tech stack | التقنيات

- **React 19** + **TypeScript** — user interface
- **Vite 6** — development server and build tool
- **Tailwind CSS 4** — styling
- **Lucide** — icons
- **Cloudflare Pages** — hosting and deployment

## Run locally | التشغيل محليًا

Requirements: [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/KIRA222847584/warattil-site.git
cd warattil-site
npm install
npm run dev
```

Then open the local address printed by Vite (usually `http://localhost:3000`).

### Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Type-check the project with TypeScript |

Copy `.env.example` to `.env.local` if you need to configure environment variables.

## Project structure

```text
warattil-site/
├── public/          Static assets served as-is
├── src/             React application source
├── index.html       Entry page
├── vite.config.ts   Vite configuration
└── package.json     Scripts and dependencies
```

## Contact | تواصل

- Website: [warattil.eu.cc](https://warattil.eu.cc)
- Email: [admin@warattil.eu.cc](mailto:admin@warattil.eu.cc)

## License

All rights reserved. The Warattil name, branding and site content belong to the project owner; please contact [admin@warattil.eu.cc](mailto:admin@warattil.eu.cc) before reusing them.

<div align="center">

Made with care in Algeria — صُنع بحب في الجزائر

</div>
