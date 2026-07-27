# Syed Amer Portfolio

Premium personal portfolio website for **Syed Amer** built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS**.

## Features

- Dark luxury visual system with glassmorphism and gradient lighting
- Responsive hero, about, experience, education, skills, projects, certificates, GitHub, and contact sections
- Downloadable local resume asset
- Embedded professional headshot
- Project filter UI and animated cards
- Framer Motion interactions
- GSAP scroll-reveal hooks
- Lenis smooth scrolling
- EmailJS-ready contact form with validation and success states
- SEO metadata, `robots.ts`, and `sitemap.ts`

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Production build

```bash
npm run build
npm run start
```

## EmailJS configuration

Create a `.env.local` file with:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Without these values, the contact form still shows the validated UX flow but does not send live email.

## Asset locations

- Headshot: `public/assets/headshot.jpg`
- Resume: `public/resume/Syed_Amer_Resume.pdf`

## Deployment

This project is ready for:

- Vercel
- Netlify
- Any Node-compatible host supporting Next.js

## Notes

- Replace `https://example.com` in metadata with the final deployed domain.
- Replace placeholder project demo/case-study URLs with live links when available.
- Certificate cards marked as placeholders should be updated once completion details are available.
