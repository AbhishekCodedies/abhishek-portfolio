# Abhishek Kumar — Developer & Data Analytics Portfolio

Personal portfolio website for **Abhishek Kumar** (**Software Developer | Data Analyst**), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Live Demo

Visit the live deployed portfolio: [https://abhishek-portfolio-indol-beta.vercel.app](https://abhishek-portfolio-indol-beta.vercel.app)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **UI & Styling:** React 19, Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom brand SVGs

## Project Structure

```text
├── public/
│   └── Abhishek_Kumar_Resume.pdf   # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts    # Validated contact form API endpoint
│   │   ├── globals.css             # Theme tokens and engineering grid backdrop
│   │   ├── icon.svg                # Custom AK monogram favicon
│   │   ├── layout.tsx              # Fonts (Plus Jakarta Sans, JetBrains Mono) & SEO metadata
│   │   ├── page.tsx                # Main portfolio composition
│   │   ├── robots.ts               # Search crawler rules
│   │   └── sitemap.ts              # XML sitemap generation
│   ├── components/
│   │   ├── ui/                     # Reusable motion, heading, and icon primitives
│   │   ├── Navbar.tsx              # Floating glass navigation + mobile drawer
│   │   ├── HeroSection.tsx         # Identity, CTA actions, social links, metrics
│   │   ├── AboutSection.tsx        # Background & engineering pillars
│   │   ├── SkillsSection.tsx       # Interactive category filters & skill cards
│   │   ├── ExperienceSection.tsx   # Vertical timeline for training & practice
│   │   ├── ProjectsSection.tsx     # Project cards & architecture modal
│   │   ├── EducationSection.tsx    # Academic credentials
│   │   ├── CertificationsSection.tsx # Verified certifications & achievements
│   │   ├── ContactSection.tsx      # Direct links & validated contact form
│   │   └── Footer.tsx              # Minimal footer
│   └── data/
│       └── portfolio.ts            # Single source of truth for all portfolio content
├── .env.example                    # Optional environment variables template
├── next.config.ts
└── package.json
```

## Local Development

```bash
npm install
npm run dev
```

Visit [https://abhishek-portfolio-indol-beta.vercel.app](https://abhishek-portfolio-indol-beta.vercel.app) in your browser.

### Production Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Environment Variables (Optional)

Copy `.env.example` to `.env.local` if you want to configure optional variables:

- `NEXT_PUBLIC_SITE_URL` — Public deployment URL used for canonical metadata, OpenGraph tags, `robots.txt`, and `sitemap.xml`.
- `RESEND_API_KEY` — Optional [Resend](https://resend.com/) API key to deliver contact form submissions directly to your inbox from `/api/contact`. If left unset, the form validates inputs cleanly and provides a direct email fallback.
- `CONTACT_TO_EMAIL` — Destination inbox email (defaults to `abhishekcse556@gmail.com`).

## GitHub Repository Setup

From inside `D:\Projects\Abhishek-Portfolio`:

```bash
git init
git add .
git commit -m "Initial commit: Abhishek Kumar developer portfolio"
git branch -M main
git remote add origin https://github.com/AbhishekCodedies/abhishek-portfolio.git
git push -u origin main
```

## Vercel Deployment Instructions

1. Push the repository to GitHub using the steps above.
2. Sign in to [Vercel](https://vercel.com/) with your GitHub account and click **Add New → Project**.
3. Import your `abhishek-portfolio` repository.
4. Keep the default **Next.js** framework preset (`Build Command: next build`, `Output Directory: .next`).
5. *(Optional)* Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` (your assigned `.vercel.app` URL) and `RESEND_API_KEY` if you want live form email delivery.
6. Click **Deploy**. Every subsequent push to `main` triggers an automatic production build and deployment.
