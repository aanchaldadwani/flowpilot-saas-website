# Flowpilot – SaaS Website (Figma to React)

A modern, fully responsive **6-page SaaS website** for an AI project-management app, built from a Figma-style design with **React 19** and **Tailwind CSS v4**.

**Live demo:** https://aanchaldadwani.github.io/flowpilot-saas-website/

Built by [Aanchal Dadwani](https://github.com/aanchaldadwani) – React & Tailwind CSS developer.

## Pages

| # | Page | Highlights |
|---|------|-----------|
| 1 | **Home** | Hero with email sign-up, interactive app dashboard built in React, floating cards, logo marquee, bento feature grid, 3-step process, animated counters, testimonial slider, FAQ, CTA |
| 2 | **Features** | Alternating feature sections with UI illustrations, before/after comparison, integrations grid |
| 3 | **Pricing** | Monthly / yearly toggle (-20%), 3 plans, full comparison table, FAQ |
| 4 | **About** | Photo grid, mission, values, company timeline, team cards |
| 5 | **Blog** | Featured post, category filters, live search, newsletter form + full article page |
| 6 | **Contact** | Validated contact form with topic chips, loading and success states, contact cards, FAQ |

Bonus: a **Design system** page (`/design-system`) that documents the Figma tokens (colours, type scale, buttons, inputs, cards, radius, shadows) as reusable code.

## Features

- Pixel-perfect, mobile-first responsive layout
- Smooth scroll-reveal, hover, floating, marquee and count-up animations
- Interactive dashboard mock-up made entirely from React components (no screenshots)
- Reusable components (`SectionHead`, `PageHero`, `Reveal`, `Counter`, `Faq`, `CTABand` …)
- Form validation with error, loading and success states
- Hash routing so it works on GitHub Pages, Netlify or any static host
- Accessible labels, keyboard-friendly accordions and SEO-friendly page titles

## Tech stack

React 19 · Tailwind CSS v4 · Vite · React Icons

## Run locally

```bash
npm install
npm run dev      # start dev server
npm run build    # production build into /docs
```

The contact form shows a success state in this demo. To receive real emails, connect it to Formspree, EmailJS or your own API in `src/pages/Contact.jsx`.

Photos from [Pexels](https://www.pexels.com). Flowpilot is a fictional product made for this portfolio project.
